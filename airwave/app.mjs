import {mirrorPoint,outlineHit,drawOutline,debouncedZone} from './instrument-view.mjs?v=1';
const $=s=>document.getElementById(s);
const stage=$('stage'), video=$('video'), canvas=$('screen'), pen=canvas.getContext('2d');
const clamp=(x)=>Math.max(0,Math.min(1,x));
const TRACKING_GRACE_MS=250;
export const keepHeldNote=(time,lastValid,playing)=>playing&&time-lastValid<=TRACKING_GRACE_MS;
export const leadGain=v=>{const x=clamp(v);return x**1.55*(.22+.60*x*x);};
export function softCeiling(v){const magnitude=Math.abs(v);return magnitude<=.78?v:Math.sign(v)*(.78+.21*(1-Math.exp(-(magnitude-.78)/.21)));}
export const lift=y=>clamp((.78-y)/.58);
const scales={pentatonic:[0,2,4,7,9],minorPent:[0,3,5,7,10],major:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],minor:[0,2,3,5,7,8,10],phrygianDom:[0,1,4,5,7,8,10],harmonicMinor:[0,2,3,5,7,8,11],blues:[0,3,5,6,7,10],hamsadhwani:[0,2,4,7,11],bhupali:[0,2,4,7,9],durga:[0,2,5,7,9],malkauns:[0,3,5,8,10],hijaz:[0,1,4,5,7,8,10],nahawand:[0,2,3,5,7,8,11],kurd:[0,1,3,5,7,8,10],rast:[0,2,3.5,5,7,9,10.5],bayati:[0,1.5,3,5,7,8,10]};
export function note(p,mode,root=0){const m=48+36*clamp(p);if(mode==='wide')return 36+72*clamp(p);if(mode==='free')return m;if(!scales[mode])return Math.round(m);const step=scales[mode].some(x=>!Number.isInteger(x))?.5:1,ns=Array.from({length:1+48/step},(_,i)=>i*step+42).filter(k=>scales[mode].includes((k-root+12)%12));return ns.reduce((a,b)=>Math.abs(m-b)<Math.abs(m-a)?b:a);}
export const freq=n=>440*2**((n-69)/12);
const name=n=>{const q=Math.floor(n),half=n-q===.5,m=half?q:Math.round(n);return ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][m%12]+(Math.floor(m/12)-1)+(half?' +50¢':'');};
let audio, osc, color, level, oscBus, articulation, lastStrike=null, lfoDepth, src, tracker, job=0, mode='off', hands=[], px=.5, vol=0, demoV=.55, pointer=null, held=false, flipped=false, muted=false, active=false, last=-1, lastRun=0, lastGoodHands=-Infinity, label='';
const say=t=>{if(t!==label){$('status').textContent=t;label=t;}};
function sound(){
 if(!audio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio is unavailable');try{audio=new AC({latencyHint:'interactive'});}catch{audio=new AC();}osc=audio.createOscillator();color=audio.createBiquadFilter();color.type='lowpass';level=audio.createGain();level.gain.value=0;articulation=audio.createGain();oscBus=audio.createGain();osc.connect(oscBus).connect(color).connect(articulation).connect(level);setupFx();
 const lfo=audio.createOscillator();lfo.frequency.value=5;lfoDepth=audio.createGain();lfo.connect(lfoDepth).connect(osc.detune);lfo.start();osc.start();voice();setupBand();}
 return audio.resume();
}
function voice(){if(!audio)return;const v=$('voice').value;setSampleVoice(v);osc.type='sine';color.frequency.setTargetAtTime(2200,audio.currentTime,.025);lfoDepth.gain.setTargetAtTime(0,audio.currentTime,.03);for(const [o] of layers)o.type='sine';articulation.gain.setTargetAtTime(1,audio.currentTime,.01);}
let cameraZone=null;
function playingNote(p,tuning,root){const n=note(p,tuning,root);return instrumentViewOn&&$('voice').value!=='classic'?Math.round(n):n;}
function discretePlay(){return instrumentViewOn?$('voice').value!=='classic':!['free','wide'].includes($('scale').value);}
function render(p,v,on){const tuning=$('scale').value,root=+$('instrumentKey').value;if(mode==='camera'&&on&&!muted&&v>=.025&&discretePlay()){const zone=playingNote(p,tuning,root);cameraZone=debouncedZone(cameraZone,zone,p,performance.now(),58);p=cameraZone.position;}else cameraZone=null;px=p;vol=v;active=on;const n=playingNote(p,tuning,root);
 if(audio){osc.frequency.setTargetAtTime(freq(n),audio.currentTime,.018);level.gain.setTargetAtTime(muted||!on?0:leadGain(v),audio.currentTime,.016);tuneLayers(n);playRecorded(n,on,v);}
 const meter=(id,b,text,x)=>{$(id).value=text;$(b).style.width=(x*100)+'%';};
 meter('noteRead','pitchBar',on?name(n):'—',on?p:0);
 meter('volumeRead','volumeBar',Math.round((muted||!on?0:v)*100)+'%',muted||!on?0:v);}
function clearInput(){hands=[];lastGoodHands=-Infinity;outlineLastHit=-Infinity;resetGestureFx();pointer=null;touches.clear();stage.classList.remove('splitTouch');held=false;render(px,0,false);}
function stop(){job++;mode='off';clearInput();src?.getTracks().forEach(t=>t.stop());src=null;video.srcObject=null;video.hidden=true;$('camera').textContent='Start camera';$('camera').disabled=false;$('demo').setAttribute('aria-pressed','false');$('center').hidden=false;say('Camera off. The sound and hand tracking run on your device.');}
const base='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21';
const model='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
async function start(){
 if(mode==='camera'||mode==='loading'){stop();return;}stop(); const id=++job;mode='loading';$('camera').textContent='Cancel';$('center').hidden=true;say('Waiting for camera permission…');
 try{await sound();if(id!==job)return;if(!navigator.mediaDevices?.getUserMedia)throw Error('Camera requires a secure browser tab');const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:640},height:{ideal:480}}});if(id!==job){s.getTracks().forEach(t=>t.stop());return;}src=s;video.srcObject=s;video.hidden=false;await video.play();if(id!==job)return;say('Loading hand tracking…');if(!tracker){const {HandLandmarker,FilesetResolver}=await import(base+'/vision_bundle.mjs');const files=await FilesetResolver.forVisionTasks(base+'/wasm');tracker=await HandLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:model,delegate:'CPU'},runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});}
 if(id!==job)return;last=-1;lastRun=0;mode='camera';$('camera').textContent='Stop camera';say('Show both hands to play.');}
 catch(e){if(id!==job)return;console.warn(e);stop();say(e.name==='NotAllowedError'?'Camera access was denied. Allow it in your browser or try without camera.':e.name==='NotFoundError'?'No camera found. Try the mouse or touch demo.':'Camera or hand tracking could not start. Try another browser tab, or use the demo.');}}
$('camera').onclick=start;
$('demo').onclick=async()=>{if(mode==='demo'){stop();return;}stop();const id=job;try{await sound();}catch{say('Audio could not start in this browser.');return;}if(id!==job)return;mode='demo';$('center').hidden=true;$('demo').setAttribute('aria-pressed','true');say(matchMedia('(pointer:coarse)').matches?'Touch the right half for pitch. Add a finger on the left to control volume.':'Drag to play: left to right changes pitch, up and down changes volume.');if(matchMedia('(pointer:coarse)').matches)stage.classList.add('splitTouch');stage.focus({preventScroll:true});};
$('voice').onchange=voice;
$('scale').onchange=()=>render(px,vol,active);
$('scale').addEventListener('change',()=>{
 const tones={hamsadhwani:'Sa · Re · Ga · Pa · Ni',bhupali:'Sa · Re · Ga · Pa · Dha',durga:'Sa · Re · Ma · Pa · Dha',malkauns:'Sa · komal Ga · Ma · komal Dha · komal Ni'}[$('scale').value];
 const maqam=['hijaz','nahawand','kurd','rast','bayati'].includes($('scale').value);
 $('ragaHint').hidden=!tones&&!maqam;if(tones)$('ragaHint').textContent=tones+'. Sa follows Instrument key. These presets guide pitch; Free glide gives you room for slides and ornaments.';
 else if(maqam)$('ragaHint').textContent='Tonic follows Instrument key. Rast and Bayati use approximate 50-cent steps, shown with dashed frets. These are pitch guides, not full maqam phrasing.';
});
$('swap').onclick=()=>{flipped=!flipped;$('swap').setAttribute('aria-pressed',String(flipped));$('leftTag').textContent=(flipped?'Right':'Left')+' · volume';$('rightTag').textContent=(flipped?'Left':'Right')+' · pitch';clearInput();};
$('mute').onclick=()=>{muted=!muted;$('mute').setAttribute('aria-pressed',String(muted));$('mute').textContent=muted?'Unmute':'Mute';bandVolume();fxMix();render(px,vol,active);};
function drag(e){const b=stage.getBoundingClientRect();demoV=clamp(1-(e.clientY-b.top)/b.height);if(instrumentViewOn){const p=hitInstrument(e.clientX-b.left,e.clientY-b.top,b.width,b.height);render(p??px,.72,p!==null);return;}render(clamp((e.clientX-b.left)/b.width),demoV,true);}
const touches=new Map();
function touchMove(e){const b=stage.getBoundingClientRect();const item=touches.get(e.pointerId);if(!item)return;
 item.y=clamp(1-(e.clientY-b.top)/b.height);
 if(instrumentViewOn)item.hit=hitInstrument(e.clientX-b.left,e.clientY-b.top,b.width,b.height);renderTouches();}
stage.onpointerdown=e=>{if(mode!=='demo')return;if(e.pointerType==='touch'){const b=stage.getBoundingClientRect();stage.classList.add('splitTouch');touches.set(e.pointerId,{left:instrumentViewOn?[...touches.values()].some(t=>!t.left):e.clientX<b.left+b.width/2,y:0,hit:null});stage.setPointerCapture(e.pointerId);touchMove(e);return;}if(pointer!==null)return;pointer=e.pointerId;stage.setPointerCapture(e.pointerId);drag(e);};
stage.onpointermove=e=>{if(mode!=='demo')return;if(e.pointerType==='touch')touchMove(e);else if(e.pointerId===pointer)drag(e);};
for(const event of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(event,e=>{if(touches.delete(e.pointerId))renderTouches();if(e.pointerId===pointer){pointer=null;render(px,0,held);}});
function renderTouches(){const p=[...touches.values()].find(t=>!t.left),v=[...touches.values()].find(t=>t.left);const pitch=instrumentViewOn?p?.hit:p?.y;render(pitch??px,v?.y??.58,pitch!==null&&pitch!==undefined);}
stage.onkeydown=e=>{if(mode!=='demo'||![' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();if(e.key===' ')held=true;
 if(e.key==='ArrowUp')demoV=clamp(demoV+.05);if(e.key==='ArrowDown')demoV=clamp(demoV-.05);
 render(clamp(px+(e.key==='ArrowRight'?.035:e.key==='ArrowLeft'?-.035:0)),held?demoV:0,held);};
stage.onkeyup=e=>{if(e.key===' '&&held){held=false;render(px,0,false);}};
window.addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();if(document.hidden)stopBand();});
function tracking(t){if(video.readyState<2||video.currentTime===last||t-lastRun<29){if(active&&!keepHeldNote(t,lastGoodHands,active))clearInput();return;}last=video.currentTime;lastRun=t;const r=tracker.detectForVideo(video,t);
 hands=(r.landmarks||[]).map((points,i)=>{const h=r.handedness?.[i]?.[0];return {points,side:h?.categoryName,score:h?.score??0,y:(points[0].y+points[5].y+points[9].y+points[17].y)/4};});
 const side=s=>hands.filter(h=>h.side===s).sort((a,b)=>b.score-a.score)[0];
 const p=side(flipped?'Left':'Right');const v=side(flipped?'Right':'Left');
 if(p&&v){lastGoodHands=t;updateGestureFx(p.points,v.points);if(instrumentViewOn){const w=stage.clientWidth,h=stage.clientHeight,point=mirrorPoint(p.points[8],w,h,video.videoWidth,video.videoHeight);const hit=point?hitInstrument(...point,w,h):null;if(hit!==null)outlineLastHit=t;const playing=hit!==null||(active&&t-outlineLastHit<=120);render(hit??px,lift(v.y),playing);say(!playing?'Point into the outline with your pitch hand.':'Playing the outline · raise or lower your volume hand.');}else{render(lift(p.y),lift(v.y),true);say('Playing · raise either hand to increase its control.');}}
 else if(!keepHeldNote(t,lastGoodHands,active)){resetGestureFx();render(px,0,false);say(p?'Show your volume hand to play.':v?'Show your pitch hand to play.':'Show both hands to play.');}}
const bones=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
let instrumentViewOn=false,pianoMemo={},outlineLastHit=-Infinity;
function pianoBank(){
 const tuning=$('scale').value,root=+$('instrumentKey').value,k=tuning+root;
 if(pianoMemo.key===k)return pianoMemo.bank;
 const bank=[];let last=null;
 for(let i=0;i<=240;i++){
  const v=i/240,n=note(v,tuning,root);const degree=['free','wide'].includes(tuning)?Math.round(v*24):n;
  if(last!==degree){bank.push(v);last=degree;}
 }
 return (pianoMemo={key:k,bank}).bank;
}
function hitInstrument(x,y,w,h){
 const voice=$('voice').value,bank=voice==='piano'?pianoBank():null;
 const hit=outlineHit(voice,x,y,w,h,bank?.length);
 return hit===null?null:bank?bank[Math.round(hit*(bank.length-1))]:hit;
}
function drawInstrument(w,h,playing){
 const voice=$('voice').value,bank=voice==='piano'?pianoBank():null;
 const slot=bank?bank.reduce((best,p,i)=>Math.abs(p-px)<Math.abs(bank[best]-px)?i:best,0):null;
 const accidentals=bank?.map(p=>[1,3,6,8,10].includes(playingNote(p,$('scale').value,+$('instrumentKey').value)%12));
 drawOutline(pen,voice,w,h,bank?slot/(bank.length-1):px,playing,bank?.length,accidentals);
 if(playing){const n=playingNote(px,$('scale').value,+$('instrumentKey').value);pen.fillStyle='#bbf6dc';pen.font='600 15px system-ui';pen.textAlign='center';pen.fillText(name(n),w/2,h*.91);pen.textAlign='start';}
}
$('instrumentView').onclick=()=>{
 instrumentViewOn=!instrumentViewOn;clearInput();
 stage.classList.toggle('instrumentOutline',instrumentViewOn);
 $('instrumentView').setAttribute('aria-pressed',String(instrumentViewOn));
 $('instrumentView').textContent=instrumentViewOn?'Hide instrument outline':'Play instrument outline';
 $('instrumentHint').hidden=!instrumentViewOn;
 if(mode==='demo')stage.focus({preventScroll:true});
};
function draw(t){const w=stage.clientWidth,h=stage.clientHeight,d=Math.min(devicePixelRatio||1,2);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);}
 pen.setTransform(d,0,0,d,0,0);pen.clearRect(0,0,w,h);const playing=active&&!muted;const a=playing?8+25*vol:4;
 if(instrumentViewOn)drawInstrument(w,h,playing);
 else{pen.strokeStyle=playing?'#f6b777bb':'#a8dfce50';pen.lineWidth=2;pen.beginPath();for(let x=0;x<=w;x+=3){const f=x/w, y=h*.52+Math.sin(f*(14+px*20)-t*.004)*Math.sin(Math.PI*f)*a; if(!x)pen.moveTo(x,y);else pen.lineTo(x,y);}pen.stroke();}
 if(mode!=='camera'||!video.videoWidth)return;
 const to=p=>mirrorPoint(p,w,h,video.videoWidth,video.videoHeight);
 for(const hnd of hands){const c=hnd.side===(flipped?'Left':'Right')?'#f6b777':'#a8dfce';pen.strokeStyle=c;pen.fillStyle=c;pen.beginPath();for(const [i,j] of bones){pen.moveTo(...to(hnd.points[i]));pen.lineTo(...to(hnd.points[j]));}pen.stroke(); for(const i of [0,4,8,12,16,20]){const [x,y]=to(hnd.points[i]);pen.beginPath();pen.arc(x,y,3.2,0,Math.PI*2);pen.fill();}}}
function tick(t){if(mode==='camera'){try{tracking(t);}catch(e){console.warn(e);stop();say('Hand tracking stopped. Restart the camera or use the demo.');}}updateNoteGate();draw(t);requestAnimationFrame(tick);}
requestAnimationFrame(tick);

let bandGain, trackSource, trackUrl, timer, nextBeat=0, beat=0, bandMode=new Set(), groove=null, noise;
const track=$('backing');
function setupBand(){bandGain=audio.createGain();bandGain.gain.value=0;bandGain.connect(masterMix);trackSource=audio.createMediaElementSource(track);trackSource.connect(bandGain);bandVolume();}
function bandVolume(){if(bandGain)bandGain.gain.setTargetAtTime(muted?0:+$('bandVol').value/100,audio.currentTime,.035);}
function stopBand(){++recordingRev;droneStopAll();bandMode.clear();for(const id of ['drone','tabla','blues'])$(id).setAttribute('aria-pressed','false');track.pause();setGroove(null);if(timer){clearInterval(timer);timer=null;}}
const estimatedRecordingKeys={1:4,2:2,3:0,4:7,5:7,6:9,7:9,8:2,9:7,10:4,11:4};
export function backingRate(source,target){return 2**((((target-source+18)%12)-6)/12);}
function shiftBacking(){
 track.preservesPitch=false;track.webkitPreservesPitch=false;track.mozPreservesPitch=false;
 track.playbackRate=backingRate(+$('recordingKey').value,+$('backingKey').value);
 $('keyHint').textContent='Recording keys are estimates. In the browser, transposing also changes tempo ('+Math.round(track.playbackRate*100)+'% speed).';
}
$('recordingKey').onchange=$('backingKey').onchange=shiftBacking;
$('matchKey').onclick=()=>{$('instrumentKey').value=$('backingKey').value;render(px,vol,active);};
let activeRecording=null, recordingRev=0;
function setRecording(next){
 ++recordingRev;track.pause();track.removeAttribute('src');track.load();
 if(trackUrl){URL.revokeObjectURL(trackUrl);trackUrl=null;}
 activeRecording=next; $('filePlay').disabled=!next;
 $('backInfo').textContent=next?'Ready: '+next.label:'Choose a Suno track or local audio file.';
}
$('sunoTrack').onchange=()=>{
 const select=$('sunoTrack'); $('file').value='';
 if(select.value){const key=estimatedRecordingKeys[parseInt(select.value,10)]??0;$('recordingKey').value=key;$('backingKey').value=key;shiftBacking();}
 setRecording(select.value?{url:'./backings/'+encodeURIComponent(select.value),label:select.selectedOptions[0].textContent}:null);
};
$('file').onchange=()=>{
 const file=$('file').files[0]; $('sunoTrack').value='';
 $('recordingKey').value=$('backingKey').value=0;shiftBacking();
 setRecording(file?{file,label:file.name}:null);
};
track.onplay=()=>$('filePlay').textContent='Pause track';track.onpause=()=>$('filePlay').textContent='Play track';
$('filePlay').onclick=async()=>{
 if(!track.paused){++recordingRev;track.pause();return;}
 const rev=++recordingRev, recording=activeRecording;if(!recording)return;
 try{
  const ready=sound();if(groove)setGroove(null);
  for(const id of ['blues','tabla']){bandMode.delete(id);$(id).setAttribute('aria-pressed','false');}
  if(timer&&!bandMode.size){clearInterval(timer);timer=null;}
  if(!track.getAttribute('src')){if(recording.file)trackUrl=URL.createObjectURL(recording.file);track.src=recording.url||trackUrl;}
  shiftBacking();await Promise.all([ready,track.play()]);
  if(rev===recordingRev)$('backInfo').textContent='Looping '+recording.label+'. Use Match instrument key if you want the same tonic.';
 }catch(e){if(rev===recordingRev)$('backInfo').textContent='This audio could not play. Choose another track or try an MP3 or WAV.';}
};
$('bandVol').oninput=bandVolume;
$('instrumentKey').onchange=()=>render(px,vol,active);
$('key').onchange=()=>refreshDrones();
for(const id of ['tabla','blues'])$(id).onclick=async()=>{try{await sound();}catch{$('backInfo').textContent='Audio could not start.';return;}if(groove)setGroove(null);if(bandMode.has(id))bandMode.delete(id);else{if(id==='blues'){bandMode.delete('tabla');$('tabla').setAttribute('aria-pressed','false');$('scale').value='blues';render(px,vol,active);beat=0;}if(id==='tabla'){bandMode.delete('blues');$('blues').setAttribute('aria-pressed','false');}bandMode.add(id);}$(id).setAttribute('aria-pressed',String(bandMode.has(id)));if(!timer&&bandMode.size){beat=0;nextBeat=audio.currentTime+.035;timer=setInterval(schedule,35);schedule();}if(!bandMode.size&&timer){clearInterval(timer);timer=null;}};
function pulse(t,n,d,a,type='triangle',end=0,filterHz=1700){
 const o=audio.createOscillator(),g=audio.createGain(),f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=filterHz;
 o.type=type;o.frequency.setValueAtTime(freq(n),t);if(end)o.frequency.exponentialRampToValueAtTime(freq(n+end),t+Math.min(.09,d*.6));
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(a,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(f).connect(g).connect(bandGain);o.start(t);o.stop(t+d+.02);
}
function schedule(){if(!audio||(!bandMode.size&&!groove))return;if(audio.currentTime-nextBeat>.35)nextBeat=audio.currentTime+.02;
 while(nextBeat<audio.currentTime+.11){const root=+$('key').value;
 if((groove?.drone&&!tamburaOn)&&beat%2===0){const n=36+root+[7,12,12,0][Math.floor(beat/2)%4];pulse(nextBeat,n,1.78,.15,'triangle');pulse(nextBeat,n+12,1.2,.025,'sine');}
 if(bandMode.has('tabla')||groove?.tabla){const step=beat%8;if([0,3,4,6].includes(step))pulse(nextBeat,35,.22,.26,'sine',-8);if([0,1,2,4,5,7].includes(step)){pulse(nextBeat,55+root,.135,.16,'triangle',-1);pulse(nextBeat+.005,67+root,.055,.05,'sine');}}
 if(bandMode.has('blues')||groove?.kind==='shuffle'||groove?.kind==='minorBlues'){const bar=Math.floor(beat/4)%12, q=beat%4, n=36+root+[0,0,0,0,5,5,0,0,7,5,0,7][bar];
 pulse(nextBeat,n,.34,.17,'triangle',0,1200);pulse(nextBeat+.026,n+12+((groove?.kind==='minorBlues')?[7,3,10,5]:[7,9,10,9])[q],.14,.10,'sawtooth',0,920);pulse(nextBeat+.31,n+12+[7,9,10,9][q],.105,.065,'triangle');
 if(q===1||q===3)pulse(nextBeat+.012,n+10,.12,.072,'triangle',0,1120);}
 if(groove?.chords) playGroove(nextBeat,beat,root,groove); nextBeat+=60/(groove?.bpm??(bandMode.has('blues')?106:86));beat++;}
}


const grooves={
 tamburaTabla:{bpm:86,drone:true,tabla:true,tuning:'phrygianDom'},
 eveningRaga:{bpm:61,drone:true,tuning:'harmonicMinor'},
 chicago:{bpm:106,kind:'shuffle',tuning:'blues'},
 minorBlues:{bpm:76,kind:'minorBlues',tuning:'blues'},
 reggae:{bpm:82,kind:'reggae',tuning:'major',chords:[[0,4],[5,4],[0,4],[7,4]]},
 dub:{bpm:73,kind:'reggae',tuning:'minor',chords:[[0,3],[10,4],[8,4],[10,4]],echo:true},
 garage:{bpm:135,kind:'rock',tuning:'minorPent',chords:[[0,3],[0,3],[3,4],[5,4]]},
 arena:{bpm:112,kind:'rock',tuning:'minor',chords:[[0,3],[8,4],[3,4],[10,4]],open:true},
 boomBap:{bpm:91,kind:'hiphop',tuning:'dorian',chords:[[0,3],[5,4],[3,4],[7,3]]},
 lofi:{bpm:73,kind:'hiphop',tuning:'major',chords:[[0,4,11],[9,3,10],[2,3,10],[7,4,10]],soft:true}
};
function setGroove(value){groove=value?grooves[value]:null;$('groovePlay').textContent=groove?'Stop backing':'Start backing';$('groovePlay').setAttribute('aria-pressed',String(Boolean(groove)));}
function grooveHome(){for(const id of bandMode)$(id).setAttribute('aria-pressed','false');bandMode.clear();beat=0;nextBeat=audio.currentTime+.04;}
async function startGroove(){const id=$('groove').value;if(!id){setGroove(null);if(timer&&!bandMode.size){clearInterval(timer);timer=null;}return;}try{await sound();}catch{$('backInfo').textContent='Audio could not start.';return;}++recordingRev;track.pause();grooveHome();setGroove(id);
 if($('scale').value!=='wide'){$('scale').value=groove.tuning;render(px,vol,active);}
 $('backInfo').textContent=$('groove').selectedOptions[0].textContent+' · '+groove.bpm+' BPM';if(!timer)timer=setInterval(schedule,35);schedule();}
$('groove').onchange=()=>{if(groove)startGroove();};
$('groovePlay').onclick=()=>{if(groove){setGroove(null);$('backInfo').textContent='Backing stopped.';if(timer){clearInterval(timer);timer=null;}return;}if(!$('groove').value)$('groove').value='reggae';return startGroove();};
function brush(t,amp,decay,hz){if(!noise){noise=audio.createBuffer(1,Math.round(audio.sampleRate*.18),audio.sampleRate);const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;}
 const b=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();b.buffer=noise;f.type='bandpass';f.frequency.value=hz;g.gain.setValueAtTime(amp,t);g.gain.exponentialRampToValueAtTime(.0001,t+decay);b.connect(f).connect(g).connect(bandGain);b.start(t);b.stop(t+decay+.005);}
function playGroove(t,beat,root,g){
 const bar=Math.floor(beat/4)%g.chords.length,q=beat%4,s=60/g.bpm;
 const [shift,third,seventh]=g.chords[bar],bass=36+root+shift,chord=bass+12;
 if(g.kind==='reggae'){
  if(q!==1)pulse(t+.025,bass+(q===3?7:0),s*.56,.27,'sine');
  if(q===2){pulse(t,31,.18,.21,'sine',-6);brush(t,.15,.10,1600);}
  brush(t+s*.25,.038,.055,2900);
  for(const n of [chord, chord+third,chord+7]){pulse(t+s*.5,n,.12,.074,'triangle');if(g.echo)pulse(t+s*.875,n,.095,.020,'triangle');}
 }else if(g.kind==='rock'){
  if(q%2===0){pulse(t,29,.19,.30,'sine',-7);pulse(t+s*.48,31,.11,.18,'sine',-6);}else{brush(t,.24,.15,1450);pulse(t,45,.09,.092,'triangle',-5);}
  brush(t+.01,.095,.05,3900);brush(t+s*.5,.065,.035,3600);
  pulse(t,bass,.43,.18,'triangle',0,620);
  for(const n of [bass+12,bass+19,bass+24]){pulse(t+.007,n,g.open?s*.94:s*.38,.065,'sawtooth',0,1560);if(!g.open)pulse(t+s*.5,n,s*.27,.047,'sawtooth',0,1410);}
 }else{
  if(q===0||q===2)pulse(t,31,.16,.25,'sine',-8);
  if(q===2)pulse(t+s*.52,33,.13,.16,'sine',-6);
  if(q===1||q===3){brush(t,g.soft?.13:.23,.13,1600);pulse(t,44,.085,.075,'triangle',-4);}
  brush(t+.015,.065,.048,4100);brush(t+s*.57,.043,.035,4500);
  if(q===0||q===2){pulse(t,bass+(q===2?7:0),s*.54,.19,'triangle',0,450);
   [0,third,7,seventh??10].forEach((n,i)=>pulse(t+.025+i*.013,chord+n,g.soft?s*1.10:s*.49,.036,'triangle',0,1370));}
 }
}


let reverbWet, echoWet, leadOut, masterMix, finalMix, layers=[];
function setupFx(){
 masterMix=audio.createGain();
 // Leave ordinary peaks alone and bound exceptionally loud summed transients.
 const scale=audio.createGain(), ceiling=audio.createWaveShaper();scale.gain.value=.25;
 ceiling.curve=Float32Array.from({length:4097},(_,i)=>softCeiling(4*(2*i/4096-1)));
 ceiling.oversample='2x';masterMix.connect(scale).connect(ceiling).connect(audio.destination);finalMix=ceiling;
 const leadLimiter=audio.createDynamicsCompressor();
 leadLimiter.threshold.value=-5;leadLimiter.knee.value=6;leadLimiter.ratio.value=12;
 leadLimiter.attack.value=.003;leadLimiter.release.value=.14;
 leadOut=audio.createGain();leadOut.connect(leadLimiter).connect(masterMix);level.connect(leadOut);
 const rev=audio.createConvolver(), len=Math.floor(audio.sampleRate*2.1), ir=audio.createBuffer(2,len,audio.sampleRate);
 for(let ch=0;ch<2;ch++){const out=ir.getChannelData(ch);for(let i=Math.floor(audio.sampleRate*.015);i<len;i++)out[i]=(Math.random()*2-1)*(1-i/len)**3.5;}
 rev.buffer=ir;reverbWet=audio.createGain();level.connect(rev).connect(reverbWet).connect(leadOut);
 const delay=audio.createDelay(.8), feedback=audio.createGain(), damping=audio.createBiquadFilter();
 delay.delayTime.value=.28;feedback.gain.value=.26;damping.type='lowpass';damping.frequency.value=1700;
 echoWet=audio.createGain();level.connect(delay).connect(echoWet).connect(leadOut);delay.connect(damping).connect(feedback).connect(delay);
 for(let i=0;i<3;i++){const o=audio.createOscillator(),g=audio.createGain();g.gain.value=0;o.connect(g).connect(oscBus);o.start();layers.push([o,g]);}
 fxMix();
}
function fxMix(){if(!audio||!leadOut)return;const t=audio.currentTime;
 reverbWet.gain.setTargetAtTime(Math.max(+$('reverb').value*.009,wetPinch?.68:0),t,.08);echoWet.gain.setTargetAtTime(+$('echo').value*.005,t,.04);leadOut.gain.setTargetAtTime(muted?0:1,t,.024);}
export function chordIntervals(n,style,tuning,root){if(style==='off')return [];if(style==='fifth')return [7];if(style==='minor')return [3,7];
 if(style!=='scale'||!scales[tuning])return [4,7];
 const pc=((n-root)%12+12)%12,pcs=scales[tuning],up=pcs.map(degree=>((degree-pc+12)%12)||12).sort((a,b)=>a-b);
 return [up[1]??3,up[3]??7];
}
function tuneLayers(n){const oct=octPinch?12:+$('octave').value, t=audio.currentTime;
 const ints=[oct||null,...chordIntervals(n,$('chords').value,$('scale').value,+$('instrumentKey').value)];
 layers.forEach(([o,g],i)=>{const k=ints[i];o.frequency.setTargetAtTime(freq(n+(k??0)),t,.029);g.gain.setTargetAtTime(k==null?0:i===0?.29:.23,t,.025);});}
for(const id of ['reverb','echo'])$(id).oninput=fxMix;
for(const id of ['octave','chords'])$(id).onchange=()=>render(px,vol,active);

let gestures=false, octPinch=false, wetPinch=false;
export const pinched=(pts,prior=false)=>{
 const distance=(a,b)=>Math.hypot(pts[a].x-pts[b].x,pts[a].y-pts[b].y);
 const palm=distance(0,9);
 return palm>.022 && distance(4,8)/palm<(prior?.46:.32);
};
function updateGestureFx(p,v){if(!gestures)return;octPinch=pinched(p,octPinch);const was=wetPinch;wetPinch=pinched(v,wetPinch);if(was!==wetPinch)fxMix();
 $('gestures').textContent=octPinch&&wetPinch?'Octave + reverb active':octPinch?'Octave gesture active':wetPinch?'Reverb gesture active':'Gesture effects on';}
function resetGestureFx(){if(!octPinch&&!wetPinch)return;octPinch=false;wetPinch=false;fxMix();$('gestures').textContent=gestures?'Gesture effects on':'Gesture effects off';}
$('gestures').onclick=()=>{gestures=!gestures;resetGestureFx();$('gestures').setAttribute('aria-pressed',String(gestures));$('gestures').textContent=gestures?'Gesture effects on':'Gesture effects off';render(px,vol,active);};

const recordedNotes={piano:[48,60,72,84],guitar:[40,52,60,76],flute:[64,76],sitar:[36,43,48,53,57,60,64,67,72,76,79],electric:[40,45,52,64,71,74,82],oud:[43,45,48]};
const sampleCache=new Map();
let sampleSet=null,sampleTag=null,noteGate=null,sampleSources=[];
// The one-shot attack plays once. The recorded tone then loops internally until release.
export function sustainBounds(y,sr,hz){
 const period=sr/hz, a=Math.floor(Math.min(.21,y.length/sr*.23)*sr);
 const fade=Math.max(16,Math.min(Math.floor(a/2),Math.round(period*2.5)));
 const center=Math.min(y.length-1, a+Math.round(Math.min(.34,y.length/sr*.41)*hz)*period);
 const radius=Math.ceil(period*1.4);let b=Math.round(center),score=Infinity;
 for(let j=Math.max(a+fade*2,b-radius);j<Math.min(y.length,center+radius);j++){
  let diff=0,energy=0;
  for(let k=0;k<fade;k+=4){const x=y[a-fade+k],z=y[j-fade+k];diff+=(x-z)*(x-z);energy+=x*x+z*z;}
  const e=diff/(1e-12+energy);if(e<score){score=e;b=j;}
 }
 return {a,b,fade};
}
// Preserve the pluck, then gently bring low-level sustained material up to a playable level.
export function sustainBoost(rms,peak){
 return Math.max(1,Math.min(4,.09/Math.max(.0001,rms),.75/Math.max(.0001,peak)));
}
function sustainSample(original,pitch){
 const sr=original.sampleRate,{a,b,fade}=sustainBounds(original.getChannelData(0),sr,freq(pitch));
 const buffer=audio.createBuffer(original.numberOfChannels,b,sr);
 let energy=0,peak=0;
 for(let c=0;c<original.numberOfChannels;c++){
  const y=original.getChannelData(c);
  for(let j=Math.max(0,a-fade);j<b;j++){const v=y[j];energy+=v*v;peak=Math.max(peak,Math.abs(v));}
 }
 const rms=Math.sqrt(energy/(Math.max(1,b-a+fade)*original.numberOfChannels));
 const boost=sustainBoost(rms,peak);
 const rampEnd=Math.max(1,a-fade),rampStart=Math.max(0,rampEnd-Math.round(sr*.10));
 // Remove slow level drift within the loop, not the sound's fast texture or initial pluck.
 const lo=Math.max(0,a-fade),hop=Math.max(16,Math.round(sr*.008)),radius=Math.max(hop,Math.round(sr*.035));
 const channels=Array.from({length:original.numberOfChannels},(_,c)=>original.getChannelData(c));
 const power=new Float64Array(b-lo+1);
 for(let j=lo;j<b;j++){let p=0;for(const y of channels)p+=y[j]*y[j];power[j-lo+1]=power[j-lo]+p;}
 const gains=[];
 for(let off=0;off<=b-lo+hop;off+=hop){
  const center=Math.min(b-lo-1,off),l=Math.max(0,center-radius),r=Math.min(b-lo,center+radius+1);
  const local=Math.sqrt((power[r]-power[l])/Math.max(1,(r-l)*channels.length));
  const correction=rms<.004?1:Math.max(.52,Math.min(2.1,(rms/Math.max(.004,local))**.88));
  gains.push(Math.min(6,boost*correction));
 }
 for(let c=0;c<buffer.numberOfChannels;c++){
  const y=channels[c],out=buffer.getChannelData(c);
  for(let j=0;j<b;j++){
   const x=Math.max(0,j-lo)/hop,k=Math.floor(x),fraction=x-k;
   const target=gains[k]*(1-fraction)+gains[k+1]*fraction;
   const blend=clamp((j-rampStart)/Math.max(1,rampEnd-rampStart));
   out[j]=y[j]*(1+(target-1)*blend*blend*(3-2*blend));
  }
  for(let k=0;k<fade;k++){const w=k/Math.max(1,fade-1);out[b-fade+k]=out[b-fade+k]*(1-w)+out[a-fade+k]*w;}
 }
 return {buffer,loopStart:a/sr,loopEnd:b/sr};
}
function setSampleVoice(v){
 sampleTag=v;sampleSet=null;noteGate=null;stopSamples();
 oscBus.gain.setTargetAtTime(recordedNotes[v]?0:1,audio.currentTime,.02);
 if(!recordedNotes[v]){$('voice').setAttribute('aria-busy','false');return;}
 let load=sampleCache.get(v);
 if(!load){load=Promise.all(recordedNotes[v].map(async pitch=>{const r=await fetch('./samples/'+v+'-'+pitch+'.m4a');if(!r.ok)throw Error('Sample fetch failed');return {pitch,...sustainSample(await audio.decodeAudioData(await r.arrayBuffer()),pitch)};}));sampleCache.set(v,load);load.catch(()=>sampleCache.delete(v));}
 $('voice').setAttribute('aria-busy','true');
 load.then(set=>{if(sampleTag!==v)return;sampleSet=set;$('voice').setAttribute('aria-busy','false');render(px,vol,active);}).catch(e=>{if(sampleTag!==v)return;console.warn(e);$('voice').setAttribute('aria-busy','false');say('Recording could not load. Try switching instruments and back.');});
}
const noteLengths={short:.22,natural:.85,long:2.8,hold:Infinity};
const repeatEvery=.5, stableTolerance=.24;
let repeatOn=false;
function rawPitch(){return px*($('scale').value==='wide'?72:36);}
export function noteEnvelope(age,length){const seconds=noteLengths[length]??Infinity;if(!Number.isFinite(seconds))return 1;const fade=Math.min(.3,seconds*.6),p=clamp((age-(seconds-fade))/fade);return 1-p*p*(3-2*p);}
function gateOpen(on,v){return on&&!muted&&v>=.025;}
function retireSample(entry,t){
 if(!entry)return;
 entry.gain.gain.cancelScheduledValues(t);
 entry.gain.gain.setTargetAtTime(0,t,.022);
 try{entry.source.stop(t+.15);}catch{}
}
function stopSamples(){if(!audio)return;const t=audio.currentTime;for(const entry of sampleSources)retireSample(entry,t);sampleSources=[];}
export function nearSample(samples,n){return samples.reduce((a,b)=>Math.abs(b.pitch-n)<Math.abs(a.pitch-n)?b:a);}
function laySample(m,t,pluck){
 const {pitch,buffer,loopStart,loopEnd}=nearSample(sampleSet,m);
 const source=audio.createBufferSource(),gain=audio.createGain();
 source.buffer=buffer;source.loop=true;source.loopStart=loopStart;source.loopEnd=loopEnd;
 source.playbackRate.value=2**((m-pitch)/12);gain.gain.value=0;
 source.connect(gain).connect(level);
 source.onended=()=>{source.disconnect();gain.disconnect();};
 source.start(t,pluck?0:loopStart);
 return {source,gain,pitch,note:m,target:0};
}
function applyRecordedNotes(notes,t,pluck=false){
 if(pluck)stopSamples();
 for(let i=0;i<notes.length;i++){
  const m=notes[i];let entry=sampleSources[i];
  const closest=nearSample(sampleSet,m).pitch;
  if(!entry||(closest!==entry.pitch&&Math.abs(m-entry.pitch)>5.5&&Math.abs(m-entry.pitch)-Math.abs(m-closest)>1.5)){
   retireSample(entry,t);entry=laySample(m,t,pluck);sampleSources[i]=entry;
  }else if(Math.abs(m-entry.note)>.001){
   entry.source.playbackRate.setTargetAtTime(2**((m-entry.pitch)/12),t,.026);entry.note=m;
  }
 }
 for(const entry of sampleSources.splice(notes.length))retireSample(entry,t);
}
function paintEnvelope(now){
 if(!noteGate)return;
 const volume=noteEnvelope(now-noteGate.attack,$('noteLength').value);
 sampleSources.forEach((entry,i)=>{
  const target=volume*(i===0?1:.42);if(Math.abs(target-entry.target)<.001)return;
  entry.target=target;entry.gain.gain.setTargetAtTime(target,now,volume>.98?.012:.022);
 });
}
function playRecorded(n,on,v){
 if(!sampleSet)return;
 if(!gateOpen(on,v)){if(noteGate){stopSamples();noteGate=null;}return;}
 const oct=octPinch?12:+$('octave').value;
 const harmonies=chordIntervals(n,$('chords').value,$('scale').value,+$('instrumentKey').value);
 const notes=[n,...(oct?[n+oct]:[]),...harmonies.map(i=>n+i)], t=audio.currentTime, raw=rawPitch();
 if(!noteGate||(discretePlay()&&Math.abs(n-noteGate.notes[0])>.001)){noteGate={notes,attack:t,stable:t,raw};applyRecordedNotes(notes,t,true);}
 else{
  if(Math.abs(raw-noteGate.raw)>stableTolerance){noteGate.raw=raw;noteGate.stable=t;}
  noteGate.notes=notes;applyRecordedNotes(notes,t);
 }
 paintEnvelope(t);
}
function updateNoteGate(){
 if(!audio||!sampleSet||!noteGate||!gateOpen(active,vol))return;
 const now=audio.currentTime;
 if(repeatOn&&now-noteGate.stable>=repeatEvery&&now-noteGate.attack>=repeatEvery){
  noteGate.attack=now;applyRecordedNotes(noteGate.notes,now,true);
 }
 paintEnvelope(now);
}
$('repeatNotes').onclick=()=>{
 repeatOn=!repeatOn;const button=$('repeatNotes');button.textContent=repeatOn?'Repeat on':'Repeat off';
 button.setAttribute('aria-pressed',String(repeatOn));if(noteGate)noteGate.stable=audio.currentTime;
};
$('noteLength').onchange=()=>{if(audio)paintEnvelope(audio.currentTime);};

// Sampled drone box: independent sustained reeds plus a transposable string recording.
const droneNames=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
let tamburaOn=false, shrutiOn=false, shrutiFollow=true;
let reeds=new Set([0,7]), loadedDrones={}, droneReload=0;
const droneSources=new Map();
export function nearestPitchShift(key,base){return ((key-base+18)%12)-6;}
export function droneTargetRate(pitch,reference){return freq(pitch)/reference;}
function paintReeds(){
 $('shrutiBadge').textContent=shrutiOn?'· on':'· off';
 $('shrutiPower').textContent=shrutiOn?'Stop drone':'Start drone';
 $('shrutiPower').setAttribute('aria-pressed',String(shrutiOn));
 $('drone').setAttribute('aria-pressed',String(tamburaOn));
 for(const b of $('shrutiKeys').children)b.setAttribute('aria-pressed',String(reeds.has(+b.dataset.note)));
}
function followKey(){const n=+$('key').value;reeds=new Set([n,(n+7)%12]);}
for(let i=0;i<12;i++){
 const b=document.createElement('button');b.type='button';b.dataset.note=i;b.textContent=droneNames[i];
 if([1,3,6,8,10].includes(i))b.className='accidental';
 b.onclick=()=>{shrutiFollow=false;if(reeds.has(i))reeds.delete(i);else reeds.add(i);refreshDrones();};
 $('shrutiKeys').append(b);
}
$('shrutiPreset').onclick=()=>{shrutiFollow=true;refreshDrones();};
$('shrutiClear').onclick=()=>{shrutiFollow=false;reeds.clear();refreshDrones();};
$('shrutiOct').onchange=refreshDrones;
$('shrutiPower').onclick=()=>{shrutiOn=!shrutiOn;refreshDrones(true);};
$('drone').onclick=()=>{tamburaOn=!tamburaOn;refreshDrones(true);};
function droneStopAll(){shrutiOn=false;tamburaOn=false;refreshDrones();}
function droneSample(kind){
 return loadedDrones[kind]??=(fetch('./samples/'+kind+'-loop.m4a').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}).then(b=>audio.decodeAudioData(b)).catch(e=>{delete loadedDrones[kind];throw e;}));
}
async function refreshDrones(unlock=false){
 const rev=++droneReload;if(shrutiFollow)followKey();paintReeds();
 if(!audio&&!unlock)return;
 const target=new Map();const key=+$('key').value;
 if(tamburaOn)target.set('tambura',{kind:'tanpura',rate:droneTargetRate(40+nearestPitchShift(key,4),80.9),gain:.37});
 if(shrutiOn)for(const n of reeds){const midi=48+n+(shrutiFollow&&n<key?12:0)+ +$('shrutiOct').value;target.set('reed'+n,{kind:'shruti',rate:droneTargetRate(midi,132),gain:.41/Math.sqrt(reeds.size)});}
 try{
  if(unlock)await sound();
  if(rev!==droneReload||!audio)return;
  const now=audio.currentTime;
  for(const [id,o] of droneSources)if(!target.has(id)){
   o.gain.gain.setTargetAtTime(0,now,.03);o.source.stop(now+.18);droneSources.delete(id);
  }
  for(const [id,t] of target){
   const o=droneSources.get(id);if(o){o.source.playbackRate.setTargetAtTime(t.rate,now,.045);o.gain.gain.setTargetAtTime(t.gain,now,.045);}
  }
  const toLoad=[...target].filter(([id])=>!droneSources.has(id));
  await Promise.all(toLoad.map(async([id,t])=>{
   const buffer=await droneSample(t.kind);
   if(rev!==droneReload||droneSources.has(id))return;
   const source=audio.createBufferSource(), gain=audio.createGain();source.buffer=buffer;source.loop=true;
   source.playbackRate.value=t.rate;gain.gain.value=0;source.connect(gain).connect(bandGain);
   source.start();gain.gain.setTargetAtTime(t.gain,audio.currentTime,.045);
   droneSources.set(id,{source,gain});
  }));
  if(rev===droneReload)$('droneStatus').textContent=[
    tamburaOn?'Tambura: '+droneNames[key]:'',
    shrutiOn?'Shruti: '+([...reeds].map(n=>droneNames[n]).join(' + ')||'no reeds'):'',
   ].filter(Boolean).join(' · ')||'Tap reeds to latch notes. Sa + Pa follows the main Key.';
 }catch(e){if(rev===droneReload){$('droneStatus').textContent='A drone sample could not load. Tap the drone switch to try again.';console.warn(e);}}
}
paintReeds();

// Record the final app mix, with no microphone or camera stream.
const recButton=$('recordMix'), recLink=$('saveMix'), recShare=$('shareMix'), recStatus=$('recordState');
const recTypes=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/ogg;codecs=opus','audio/webm'];
let take=null, openingTake=false, savedTake=null, takeURL=null;
function stopTake(){
 if(take?.state!=='recording')return;
 recButton.disabled=true;
 recStatus.textContent='Finishing recording…';
 take.stop();
}
function offerTake(blob){
 if(!blob.size){recStatus.textContent='No audio captured. Try a longer take.';return;}
 const ext=blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm';
 const file=new File([blob],'Airwave-'+new Date().toISOString().replace(/[:.]/g,'-')+'.'+ext,{type:blob.type});
 if(takeURL)URL.revokeObjectURL(takeURL);
 savedTake=file;
 takeURL=URL.createObjectURL(file);
 recLink.href=takeURL;
 recLink.download=file.name;
 recLink.hidden=false;
 recShare.hidden=true;
 try { recShare.hidden=!(navigator.canShare?.({files:[file]})); } catch {}
 recStatus.textContent='Recording ready to export.';
}
async function recordTake(){
 if(take||openingTake)return;
 openingTake=true;recButton.disabled=true;
 let bus,timer,failed=false,closed=false;
 const clean=()=>{
  if(closed)return;
  closed=true;
  clearTimeout(timer);
  if(bus){
   try{finalMix.disconnect(bus);}catch{}
   bus.stream.getTracks().forEach(t=>t.stop());
  }
  take=null;
  recButton.textContent='Record mix';
  recButton.setAttribute('aria-pressed','false');
  recButton.disabled=false;
 };
 try{
  if(typeof MediaRecorder!=='function')throw Error('This browser does not support recording. Try Safari, Chrome or Firefox.');
  await sound();
  if(audio.state!=='running')throw Error('Start Airwave audio first, then try recording again.');
  bus=audio.createMediaStreamDestination();
  finalMix.connect(bus);
  const mimeType=recTypes.find(type=>MediaRecorder.isTypeSupported?.(type));
  const recorder=new MediaRecorder(bus.stream,mimeType?{mimeType}:undefined);
  const parts=[];
  recorder.addEventListener('dataavailable',({data})=>{if(data.size)parts.push(data);});
  recorder.addEventListener('error',()=>{failed=true;clean();recStatus.textContent='Could not save that take. You can try again.';});
  recorder.addEventListener('stop',()=>{clean();if(!failed)offerTake(new Blob(parts,{type:recorder.mimeType||parts[0]?.type||'audio/webm'}));});
  recorder.start(1000);
  take=recorder;
  timer=setTimeout(stopTake,15*60*1000);
  recButton.textContent='Stop recording';
  recButton.setAttribute('aria-pressed','true');
  recStatus.textContent='Recording the app mix…';
 }catch(e){clean();recStatus.textContent=e.message||'Could not start recording.';}
 finally{openingTake=false;recButton.disabled=false;}
}
recButton.onclick=()=>take?stopTake():recordTake();
recShare.onclick=async()=>{
 if(!savedTake||!navigator.share)return;
 try{await navigator.share({files:[savedTake]});}
 catch(e){if(e.name!=='AbortError')recStatus.textContent='Sharing was unavailable. Use Download recording instead.';}
};
// Finalize rather than hold an incomplete take if a mobile browser suspends.
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTake();});
