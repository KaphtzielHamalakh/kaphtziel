import {synthesizeVoice} from './voice-client.js';
import {fitFricative} from './fricative.js';
import {assetUrl} from './paths.js';
import {chantMarkup,melodyFor,notePlan,midiFile,PHRASE_ENDS} from './engine.js';
export function download(data,name,type){const u=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),30000);}
const wordPause=(word,settings)=>(word.last ? .4 : PHRASE_ENDS.has(word.trope)? .16:.045)+(Number(settings.gap)||0);
function trimVoiceSilence(buffer,context){
  // DECtalk flushes each request with extra silence. Keep a short margin around
  // the actual word so browser playback uses our explicit phrase/word pauses.
  const samples=buffer.getChannelData(0),threshold=2/32768,margin=Math.ceil(buffer.sampleRate*.012);
  let start=0,end=samples.length-1;while(start<end&&Math.abs(samples[start])<=threshold)start++;while(end>start&&Math.abs(samples[end])<=threshold)end--;
  start=Math.max(0,start-margin);end=Math.min(samples.length,end+margin+1);
  const result=context.createBuffer(buffer.numberOfChannels,end-start,buffer.sampleRate);
  for(let channel=0;channel<buffer.numberOfChannels;channel++)result.copyToChannel(buffer.getChannelData(channel).subarray(start,end),channel);
  return result;
}
export class Player {
  constructor(){this.generation=0;this.cache=new Map();this.sources=new Set();this.playing=false;}
  async init(){this.context ||= new AudioContext();this.gain ||= this.context.createGain();if(!this.connected){this.gain.connect(this.context.destination);this.connected=true;}await this.context.resume();}
  stop(){this.generation++;this.playing=false;for(const s of this.sources){try{s.stop();}catch{}}this.sources.clear();this.onState?.('idle');}
  setVolume(n){if(this.gain)this.gain.gain.value=n/10;}
  async renderVoice(markup){
    const decode=async text=>trimVoiceSilence(await this.context.decodeAudioData(await synthesizeVoice({text,voice:markup.voice})),this.context);
    if(!markup.segments)return decode(markup.text);
    this.fricative ||= fetch(assetUrl('voice/kh.wav')).then(r=>{if(!r.ok)throw new Error('Could not load the Hebrew consonant recording.');return r.arrayBuffer();}).then(bytes=>this.context.decodeAudioData(bytes)).catch(e=>{this.fricative=null;throw e;});
    const recorded=await this.fricative,buffers=[];
    for(const segment of markup.segments){
      if(segment.text)buffers.push(await decode(segment.text));
      else buffers.push(segment);
    }
    let energy=0,count=0;
    for(const b of buffers)if(b.getChannelData){const samples=b.getChannelData(0);for(const value of samples)energy+=value*value;count+=samples.length;}
    const targetRms=Math.max(.008,Math.min(.06,Math.sqrt(energy/Math.max(1,count))*.22));
    for(let i=0;i<buffers.length;i++)if(!buffers[i].getChannelData){
        const samples=fitFricative(recorded.getChannelData(0),this.context.sampleRate,buffers[i].milliseconds,targetRms);
        const buffer=this.context.createBuffer(1,samples.length,this.context.sampleRate);
        buffer.copyToChannel(samples,0);buffers[i]=buffer;
    }
    const combined=this.context.createBuffer(1,buffers.reduce((n,b)=>n+b.length,0),this.context.sampleRate);
    let offset=0;
    for(const buffer of buffers){combined.copyToChannel(buffer.getChannelData(0),0,offset);offset+=buffer.length;}
    return combined;
  }
  async voiceBuffer(plan,settings){
    const markup=chantMarkup(plan,settings);const key=JSON.stringify(markup);
    if(!this.cache.has(key)){
      const task=this.renderVoice(markup).then(buffer=>{
        return {buffer,rate:2**(markup.octave/12)};
      });this.cache.set(key,task);task.catch(()=>this.cache.delete(key));if(this.cache.size>400)this.cache.delete(this.cache.keys().next().value);
    }
    return this.cache.get(key);
  }
  instrument(plan,ctx=this.context){
    const length=plan.flatMap(s=>s.notes).reduce((n,v)=>n+v.seconds,0)+.08;
    const buffer=ctx.createBuffer(1,Math.ceil(length*ctx.sampleRate),ctx.sampleRate),a=buffer.getChannelData(0);let start=0;
    for(const s of plan)for(const n of s.notes){
      const size=Math.floor(n.seconds*ctx.sampleRate),hz=440*2**((n.midi-69)/12);
      for(let i=0;i<size;i++){const t=i/ctx.sampleRate,env=Math.min(1,t/.015)*Math.min(1,(n.seconds-t)/.045)*Math.exp(-t*1.1);a[start+i]=.25*env*(Math.sin(2*Math.PI*hz*t)+.3*Math.sin(4*Math.PI*hz*t)+.12*Math.sin(6*Math.PI*hz*t));}start+=size;
    }
    return {buffer,rate:1};
  }
  async play(words,start,end,system,settings,{onWord,onState,onError,live=false}={}){
    this.stop();const generation=this.generation;this.onState=onState;this.playing=true;onState?.('loading');
    try{await this.init();}catch(e){if(generation===this.generation){this.stop();onError?.(e.message);}return;}
    if(generation!==this.generation)return;this.setVolume(settings.volume??7);
    const current=()=>live?{...settings,...this.liveSettings}:settings;
    const getPlan=i=>{const base=live?(this.systems?.find(s=>s.id===current().system)||system):system;const m=melodyFor(words,i,base,current());return notePlan(words[i],m.notes,m.system||base,current());};
    const get=i=>current().sound==='melody'?Promise.resolve(this.instrument(getPlan(i))):this.voiceBuffer(getPlan(i),current());
    try {
      do {
        for(let i=start;i<=end;i++){
          if(generation!==this.generation)return;
          const plan=getPlan(i);if(!plan.length)throw new Error(`No playable melody for ${words[i].trope||'this word'} in ${system.name}.`);
          onState?.('loading');const {buffer,rate}=await get(i);if(generation!==this.generation)return;
          // Warm one word ahead without overlapping the serialized voice engine.
          if(i<end)get(i+1).catch(()=>{});
          onState?.('playing');onWord?.(i);
          await new Promise(resolve=>{const source=this.context.createBufferSource();source.buffer=buffer;source.playbackRate.value=rate;source.connect(this.gain);this.sources.add(source);source.onended=()=>{this.sources.delete(source);resolve();};source.start();});
          if(generation!==this.generation)return;
          const pause=wordPause(words[i],current());
          await new Promise(r=>setTimeout(r,pause*1000));
        }
      }while(current().repeat&&generation===this.generation);
      this.playing=false;onState?.('idle');
    }catch(e){if(generation===this.generation){this.stop();onError?.(e.message);}}
  }
  async playNotes(notes,system,settings){
    const word={analysis:{stress:0,syllables:[{onsetPhones:[],vowelPhones:['aa'],codaPhones:[],transliteration:'ah'}]},trope:'ETNACHTA',group:'ETNACHTA',ref:'CHART1:1',sourceIndex:1,last:true,text:'אַ'};
    // Chart audition includes every upbeat, including on a one-syllable vowel.
    const sys={...system,tropes:[{name:'ETNACHTA',contexts:[{conditions:{default:'TRUE'},notes:notes.map(n=>({...n,upbeat:false}))}]}],special_passages:[]};
    return this.play([word],0,0,sys,{...settings,repeat:false},{onError:e=>this.onError?.(e)});
  }
  async export(words,start,end,system,settings,format,onProgress){
    const generation=this.generation;
    const plans=words.slice(start,end+1).map((_,j)=>{const m=melodyFor(words,start+j,system,settings);return notePlan(words[start+j],m.notes,m.system||system,settings);});
    const unavailable=plans.findIndex(p=>!p.length);
    if(unavailable>=0)throw new Error(`No playable melody for ${words[start+unavailable].trope||'this word'} in ${system.name}. Choose another system or range.`);
    const pauses=words.slice(start,end+1).map(w=>wordPause(w,settings));
    if(format==='midi'){download(midiFile(plans,100,pauses),'trope-study.mid','audio/midi');return;}
    if(plans.reduce((total,p,i)=>total+p.flatMap(s=>s.notes).reduce((n,x)=>n+x.seconds,0)+pauses[i],0)>1800)throw new Error('Choose a range shorter than 30 minutes for one WAV file.');
    await this.init();const parts=[];
    for(let i=0;i<plans.length;i++){if(generation!==this.generation)throw new Error('Audio export canceled.');parts.push(settings.sound==='melody'?this.instrument(plans[i]):await this.voiceBuffer(plans[i],settings));onProgress?.(i+1,plans.length);}
    const sr=22050,total=parts.reduce((s,p,i)=>s+p.buffer.duration/p.rate+pauses[i],0);
    if(total>1800)throw new Error('Choose a range shorter than 30 minutes for one WAV file.');
    const offline=new OfflineAudioContext(1,Math.ceil(total*sr),sr),gain=offline.createGain();gain.gain.value=(settings.volume??7)/10;gain.connect(offline.destination);let t=0,i=0;
    for(const p of parts){const s=offline.createBufferSource();s.buffer=p.buffer;s.playbackRate.value=p.rate;s.connect(gain);s.start(t);t+=p.buffer.duration/p.rate+pauses[i++];}
    const rendered=await offline.startRendering();if(generation!==this.generation)throw new Error('Audio export canceled.');download(wavBytes(rendered.getChannelData(0),sr),'trope-study.wav','audio/wav');
  }
}
export function wavBytes(samples,sr){const b=new ArrayBuffer(44+samples.length*2),v=new DataView(b);const str=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));str(0,'RIFF');v.setUint32(4,b.byteLength-8,true);str(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,samples.length*2,true);for(let i=0;i<samples.length;i++)v.setInt16(44+2*i,Math.max(-1,Math.min(1,samples[i]))*32767,true);return b;}
