import {TUNINGS,noteName,octave,frequency,cents,closest,pitch} from './pitch.mjs';
const el=id=>document.getElementById(id), meter=document.querySelector('.meter');
let prefs={};
try{prefs=JSON.parse(localStorage.getItem('pocketTunerPrefs')||'{}')||{}}catch{}
let inst=Object.hasOwn(TUNINGS,prefs.inst)?prefs.inst:'guitar';
let selected=null,detected=null,smoothed=null,stableCount=0,lastHz=0,lastHit=0,muteUntil=0;
let ctx,stream,source,analyser,buffer,frame,osc,oscGain,startToken=0;
const mic=el('mic'),tone=el('tone'),strings=el('strings'),hints=el('guidance');
let tuning;
function say(s){if(hints.textContent!==s)hints.textContent=s}
function paintTarget(){
 const target=selected??detected,midi=tuning.notes[target];
 for(const [i,b] of [...strings.children].entries()){
   b.classList.toggle('target',i===target);
   b.setAttribute('aria-pressed',String(i===selected));
 }
 el('auto').setAttribute('aria-pressed',String(selected===null));
 tone.disabled=false;
 tone.textContent=midi===undefined?'Play reference A':'Play '+noteName(midi)+octave(midi);
}
function neutral(message){
 meter.dataset.state='idle';el('needle').style.left='50%';
 const midi=tuning.notes[selected??detected];el('note').textContent=midi===undefined?'–':noteName(midi);
 el('octave').textContent=midi===undefined?'':octave(midi);
 el('amount').textContent=midi===undefined?'A4 = 440 Hz':frequency(midi).toFixed(1)+' Hz target';
 say(message);
}
function remember(){
 prefs.inst=inst;prefs[inst]=tuning.id;
 try{localStorage.setItem('pocketTunerPrefs',JSON.stringify(prefs))}catch{}
}
function makeStrings(){
 selected=null;detected=null;smoothed=null;stableCount=0;lastHz=0;lastHit=0;
 strings.style.setProperty('--strings',tuning.notes.length);strings.replaceChildren();
 tuning.notes.forEach((n,i)=>{
  const b=document.createElement('button');b.type='button';
  b.innerHTML=noteName(n)+'<small>'+octave(n)+'</small>';
  b.setAttribute('aria-label','Lock onto '+noteName(n)+octave(n));
  b.onclick=()=>{selected=i;detected=null;smoothed=null;stableCount=0;lastHit=0;paintTarget();neutral('Pluck '+noteName(n)+octave(n)+'.')};
  strings.append(b);
 });
 paintTarget();neutral(stream?'Pluck one string.':'Start the mic and pluck one string.');remember();
}
function instrument(value){
 inst=value;for(const k of Object.keys(TUNINGS))el(k).setAttribute('aria-pressed',String(k===inst));
 const list=TUNINGS[inst];
 tuning=list.find(t=>t.id===prefs[inst])??list[0];
 el('tuning').replaceChildren(...list.map(t=>new Option(t.name,t.id)));el('tuning').value=tuning.id;makeStrings();
}
el('tuning').onchange=()=>{tuning=TUNINGS[inst].find(t=>t.id===el('tuning').value);makeStrings()};
for(const k of Object.keys(TUNINGS))el(k).onclick=()=>instrument(k);
el('auto').onclick=()=>{if(selected===null)return;selected=null;detected=null;smoothed=null;stableCount=0;lastHit=0;paintTarget();neutral(stream?'Pluck one string.':'Start the mic and pluck one string.')};
function getAudio(){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw new Error('Web Audio unavailable');return ctx??=new C()}
function display(hz){
 const i=selected??closest(hz,tuning.notes),n=tuning.notes[i], delta=cents(hz,n);
 if(selected===null&&Math.abs(delta)>210){stableCount=0;return false}
 if(selected!==null&&Math.abs(delta)>350){stableCount=0;neutral('Check that you’re plucking '+noteName(n)+octave(n)+'.');return false}
 const prev=detected, jumped=lastHz&&Math.abs(1200*Math.log2(hz/lastHz))>80;
 if(i!==prev||jumped||smoothed===null){smoothed=delta;stableCount=1}else{smoothed=.64*smoothed+.36*delta;stableCount++}
 lastHz=hz;detected=i;if(i!==prev)paintTarget();
 if(stableCount<2)return false;
 const rounded=Math.round(smoothed),ok=Math.abs(smoothed)<=4;
 meter.dataset.state=ok?'ok':'live';
 el('needle').style.left=(50+Math.min(49,Math.max(-49,smoothed*.98)))+'%';
 el('note').textContent=noteName(n);el('octave').textContent=octave(n);
 el('amount').textContent=(rounded>0?'+':'')+rounded+' cents · '+hz.toFixed(1)+' Hz';
 say(ok?'In tune':smoothed<0?'Flat · raise pitch':'Sharp · lower pitch');return true;
}
function listen(){
 frame=0;if(!stream)return;
 const now=performance.now();
 if(now>=muteUntil){
  analyser.getFloatTimeDomainData(buffer);
  const result=pitch(buffer,ctx.sampleRate);
  if(result&&display(result.hz))lastHit=now;
  else if(now-lastHit>660&&meter.dataset.state!=='idle'){
    smoothed=null;stableCount=0;neutral('Pluck one string.');
  }
 }
 frame=setTimeout(listen,100);
}
function stopMic(message='Microphone off.'){
 ++startToken;clearTimeout(frame);stream?.getTracks().forEach(t=>t.stop());source?.disconnect();
 stream=null;source=null;analyser=null;mic.disabled=false;mic.textContent='Start microphone';
 smoothed=null;stableCount=0;lastHit=0;neutral(message);
}
async function startMic(){
 if(!navigator.mediaDevices?.getUserMedia){say('Open this page in Safari or Chrome to use the microphone.');return}
 const token=++startToken;mic.disabled=true;mic.textContent='Waiting for permission…';
 try{
   const audio=getAudio();if(audio.state!=='running')audio.resume().catch(()=>{});
   const input=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false});
   if(token!==startToken){input.getTracks().forEach(t=>t.stop());return}
   stream=input;
   if(audio.state!=='running')await audio.resume();
   if(token!==startToken)return;
   source=audio.createMediaStreamSource(stream);analyser=audio.createAnalyser();analyser.fftSize=4096;
   source.connect(analyser);buffer=new Float32Array(analyser.fftSize);
   input.getAudioTracks().forEach(t=>t.addEventListener('ended',()=>{if(input===stream)stopMic('Microphone disconnected. Tap Start to try again.')},{once:true}));
   mic.disabled=false;mic.textContent='Stop microphone';neutral('Listening · pluck one string.');listen();
 }catch(error){
   if(token!==startToken)return;
   stopMic(error.name==='NotAllowedError'?'Microphone blocked. Allow it in your browser, then try again.':error.name==='NotFoundError'?'No microphone found. You can still play a reference tone.':'Couldn’t start the microphone. Try again.');
 }
}
mic.onclick=()=>stream?stopMic():startMic();
tone.onclick=async()=>{
 try{
  const audio=getAudio();await audio.resume();
  if(osc){try{osc.stop()}catch{}}
  const midi=tuning.notes[selected??detected]??69;
  const t=audio.currentTime;
  osc=audio.createOscillator();oscGain=audio.createGain();osc.type='triangle';
  osc.frequency.value=frequency(midi);oscGain.gain.setValueAtTime(.0001,t);
  oscGain.gain.exponentialRampToValueAtTime(.22,t+.025);
  oscGain.gain.exponentialRampToValueAtTime(.0001,t+1.4);
  osc.connect(oscGain).connect(audio.destination);osc.start(t);osc.stop(t+1.45);
  muteUntil=performance.now()+1650;smoothed=null;stableCount=0;neutral('Playing '+noteName(midi)+octave(midi)+' reference.');
  const end=muteUntil;
  setTimeout(()=>{if(end===muteUntil)say(stream?'Pluck one string.':'Start the mic and pluck one string.')},1690);
 }catch{say('Couldn’t play audio. Try turning up your volume and tapping again.')}
};
window.addEventListener('pagehide',()=>{if(stream||mic.disabled)stopMic()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(stream||mic.disabled))stopMic()});
instrument(inst);
