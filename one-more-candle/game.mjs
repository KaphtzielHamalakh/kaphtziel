import {N,key,trace,room,scoreRoom} from './engine.mjs?v=4';
const el=id=>document.getElementById(id);
const svg=el('art'), tiles=el('tiles'), status=el('instruction'), overlay=el('overlay');
const opts={music:true,sound:true,haptic:true};let best=0, saved={}, musicVolume=65;
try{const stored=JSON.parse(localStorage.getItem('omc-options')||'{}')||{};for(const k of Object.keys(opts))if(typeof stored[k]==='boolean')opts[k]=stored[k];if(Number.isFinite(stored.musicVolume))musicVolume=Math.max(0,Math.min(100,stored.musicVolume));best=Number(localStorage.getItem('omc-best-points')||0);saved=JSON.parse(localStorage.getItem('omc-progress-v1')||'{}')||{}}catch{}
const persist=()=>{try{localStorage.setItem('omc-options',JSON.stringify({...opts,musicVolume}));localStorage.setItem('omc-best-points',best);localStorage.setItem('omc-progress-v1',JSON.stringify({level:endlessIndex,points:endlessPoints}))}catch{}};
const music=el('candleMusic'), musicStatus=el('musicStatus');let musicUnlocked=false,musicAttempt=0,musicStarting=false;
function musicMessage(message){musicStatus.textContent=message;musicStatus.hidden=!message;}
const volumeSlider=el('musicVolume'),volumeReadout=el('musicVolumeReadout');
let musicContext,musicGain;
const scaledMusicGain=()=>2.8*(musicVolume/100)**1.4;
function applyMusicVolume(immediate=false){
 if(volumeSlider)volumeSlider.value=String(musicVolume);if(volumeReadout)volumeReadout.textContent=musicVolume+'%';
 if(musicGain){
  const now=musicContext.currentTime;
  musicGain.gain.cancelScheduledValues(now);
  if(immediate)musicGain.gain.setValueAtTime(scaledMusicGain(),now);
  else musicGain.gain.setTargetAtTime(scaledMusicGain(),now,.035);
 }else{music.volume=musicVolume/100;music.muted=musicVolume===0;}
}
function unlockMusicVolume(){
 const C=window.AudioContext||window.webkitAudioContext;
 if(!C)return;
 if(!musicContext){
  try{
   const ctx=new C(),gain=ctx.createGain(),limiter=ctx.createDynamicsCompressor();
   limiter.threshold.value=-10;limiter.knee.value=4;limiter.ratio.value=16;limiter.attack.value=.003;limiter.release.value=.12;
   const source=ctx.createMediaElementSource(music);
   source.connect(gain).connect(limiter).connect(ctx.destination);
   musicContext=ctx;musicGain=gain;music.volume=1;music.muted=false;applyMusicVolume(true);
  }catch{ return; }
 }
 if(musicContext.state!=='running')musicContext.resume().catch(()=>{});
}
applyMusicVolume();
volumeSlider?.addEventListener('input',()=>{
 musicVolume=Number(volumeSlider.value);applyMusicVolume();persist();
 if(opts.music){musicUnlocked=true;syncMusic();}
});
function syncMusic(){
 if(!opts.music||document.hidden||!musicUnlocked){++musicAttempt;musicStarting=false;music.pause();return;}
 unlockMusicVolume();
 if(!music.paused||musicStarting)return;
 const attempt=++musicAttempt;musicStarting=true;
 Promise.resolve(music.play()).then(()=>{if(attempt!==musicAttempt)return;musicStarting=false;musicMessage('');if(!opts.music||document.hidden)music.pause();}).catch(()=>{
  if(attempt!==musicAttempt)return;musicStarting=false;musicMessage('Tap a game control to start the music.');
 });
}
music.addEventListener('error',()=>{if(opts.music&&musicUnlocked)musicMessage('The music track could not load. Sound effects are separate.');});
for(const k of Object.keys(opts)){el(k).checked=opts[k];el(k).onchange=e=>{opts[k]=e.target.checked;persist();if(k==='music'){if(opts.music)musicUnlocked=true;else musicMessage('');syncMusic();}if(k==='sound'&&opts.sound)tone([440]);if(k==='haptic'&&opts.haptic)buzz(16);};}
document.querySelector('main').addEventListener('click',e=>{if(e.isTrusted&&e.target.closest('button')&&!e.target.closest('.audio-settings')){musicUnlocked=true;syncMusic();}});
document.addEventListener('visibilitychange',syncMusic);
window.addEventListener('pagehide',()=>{++musicAttempt;musicStarting=false;music.pause();});
window.addEventListener('pageshow',syncMusic);

let audio;
function tone(notes, gap=.09, kind='sine', volume=.07, duration=.15){
 if(!opts.sound)return;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  audio??=new C();if(audio.state==='suspended')audio.resume().catch(()=>{});
  for(let i=0;i<notes.length;i++){const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*gap;o.type=kind;o.frequency.value=notes[i];g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(volume,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+duration+.01)}
 }catch{}
}
function buzz(pattern){if(opts.haptic&&typeof navigator.vibrate==='function'){try{navigator.vibrate(pattern)}catch{}}}
let mode='endless',index=0,offset=0,p,m,history=[],moves=0,selected=null,showHint=null,solved=false,done=0,previousLit=0,deadline=0,timer=0,run=0,endlessIndex=Math.max(0,Math.floor(Number(saved.level)||0)),roomStarted=0,scoreAnimation=0,points=0,endlessPoints=Math.max(0,Math.floor(Number(saved.points)||0));
const xy=k=>k.split(',').map(Number), coord=n=>47+58*n, pos=pt=>pt.map(coord), fmt=n=>String(n).padStart(2,'0');
const flame=(x,y,lit)=>'<g transform="translate('+x+' '+y+')">'+(lit?'<circle r="28" cy="-7" fill="url(#aura)" /><circle cy="-12" r="14" fill="none" stroke="#ffc257" stroke-width="1" opacity=".45" />':'')+'<path d="M-7 1h14v16H-7z" fill="'+(lit?'#fae1a0':'#caa77b')+'" stroke="#694927"/><path d="M-12 18h24m-20 3H8" stroke="#9d744e" stroke-width="1.5"/><path d="M0 0v-7" stroke="#edd1a0" stroke-width="1.6"/>'+(lit?'<path d="M0-23c1 6 8 9 7 15a7 7 0 1 1-14 0c0-3 4-4 7-15z" fill="#ffba48"/><path d="M0-15c2 4 4 6 3 8a3 3 0 1 1-6 0c0-2 2-4 3-8z" fill="#fff4c7"/>':'')+'</g>';
const titleize=k=>{const [x,y]=xy(k);return 'row '+(y+1)+', column '+(x+1)};
const railFor=k=>p.rails.find(pair=>pair.includes(k));
function render(){
 const result=trace(p,m),{paths,lit,open}=result;
 let out='<defs><pattern id="grain" width="96" height="96" patternUnits="userSpaceOnUse"><path d="M3 7l31-5m29 8 10-4m-16 45 26-3m-78 8 11-2m8 13 56-7m-73 20 30 1m17-50 22-3m-67 1 18-3m39 60 19-2m-1-63 8 1" stroke="#e3af64" stroke-width="1" opacity=".13"/><path d="M2 18l54-4m-46 29 71 2m-68 27 50 2m-14 15 33-1" stroke="#060405" stroke-width="2" opacity=".38"/></pattern><radialGradient id="aura"><stop stop-color="#ffc152" stop-opacity=".75"/><stop offset="1" stop-color="#ffc152" stop-opacity="0"/></radialGradient></defs><rect width="384" height="384" fill="#271b12"/><rect width="384" height="384" fill="url(#grain)"/>';
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=key(x,y);out+='<rect x="'+(18+x*58)+'" y="'+(18+y*58)+'" width="58" height="58" fill="'+(showHint===k?'#aa762c65':(x+y)%2?'#130d0955':'#82552c20')+'" stroke="#9f75534a"/>';}
 for(const [a,b] of p.rails){const [x,y]=pos(xy(a)),[xx,yy]=pos(xy(b));out+='<path d="M'+x+' '+y+'L'+xx+' '+yy+'" stroke="#d69f63" stroke-width="2" stroke-dasharray="2 4"/><circle cx="'+x+'" cy="'+y+'" r="12" fill="none" stroke="#ae8457" stroke-dasharray="3 3"/><circle cx="'+xx+'" cy="'+yy+'" r="12" fill="none" stroke="#ae8457" stroke-dasharray="3 3"/>'}
 for(const [k,trigger] of Object.entries(p.gates??{})){
   const [x,y]=pos(xy(k)),[tx,ty]=pos(xy(trigger)), active=open.has(k);
   out+='<circle cx="'+tx+'" cy="'+ty+'" r="19" stroke="#80dada" stroke-width="2" fill="none" opacity=".9"/>';
   out+='<g transform="translate('+x+' '+y+')"><rect x="-22" y="-24" width="44" height="48" rx="6" fill="'+(active?'#2b565633':'#111313')+'" stroke="#80dada" stroke-width="2"/><path d="'+(active?'M-19 -21v42 M19 -21v42':'M-16 -16h32 M-16 -8h32 M-16 0h32 M-16 8h32 M-16 16h32')+'" stroke="#80dada" stroke-width="2" opacity=".7"/></g>';
 }
 for(const ray of paths){
   const poly=ray.map(pt=>pos(pt).map(n=>Math.max(8,Math.min(376,n))).join(',')).join(' ');
   out+='<polyline points="'+poly+'" fill="none" stroke="#e48627" stroke-width="12" opacity=".19" stroke-linejoin="round"/><polyline points="'+poly+'" fill="none" stroke="#ffb14a" stroke-width="4" opacity=".93" stroke-linejoin="round"/><polyline class="beam" points="'+poly+'" fill="none" stroke="#fff5be" stroke-width="2" stroke-linejoin="round"/>';
 }
 for(const [k,a] of Object.entries(p.splitters??{})){
   const [x,y]=pos(xy(k));out+='<g transform="translate('+x+' '+y+')"><path d="M0-17 17 0 0 17 -17 0Z" fill="#6d451c" stroke="#ffd986" stroke-width="2"/><path d="'+(a===0?'M-9 9 9-9':'M-9-9 9 9')+'" stroke="#fff1af" stroke-width="3"/><circle r="3" fill="#fff9e1"/></g>';
 }
 for(const pt of p.candles){const [x,y]=pos(pt),k=key(...pt);if(!Object.hasOwn(p.gates??{},k)||open.has(k))out+=flame(x,y,lit.has(k))}
 for(const [k,angle] of Object.entries(m)){const [x,y]=pos(xy(k));let ax=angle===0?1:-1;
 out+='<g transform="translate('+x+' '+y+')"><circle r="19" fill="'+(selected===k?'#985f22':'#191512')+'" stroke="'+(selected===k?'#ffe2a6':'#b78455')+'" stroke-width="1.5"/><path d="M'+(-12*ax)+' 12l'+(24*ax)+' -24" stroke="#654b35" stroke-width="8" stroke-linecap="round"/><path d="M'+(-12*ax)+' 12l'+(24*ax)+' -24" stroke="#f4ddb2" stroke-width="3.5" stroke-linecap="round"/></g>'}
 const [sx,sy]=pos(p.s).map(n=>Math.max(8,Math.min(376,n)));out+='<circle cx="'+sx+'" cy="'+sy+'" r="7" fill="#ffcc79" stroke="#fff1b0" stroke-width="2"/>';svg.innerHTML=out;
 for(const btn of tiles.children){const k=btn.dataset.key,mirror=Object.hasOwn(m,k),rail=railFor(k);
 btn.className=mirror||rail?'':'empty';btn.disabled=!(mirror||rail)||solved||!overlay.hidden;btn.toggleAttribute('data-hit',mirror||!!rail);
 if(mirror){btn.setAttribute('aria-label','Turn mirror at '+titleize(k)+(rail?'. Tap its empty rail slot to slide it.':''));btn.setAttribute('aria-pressed',String(selected===k));}
 else if(rail){btn.setAttribute('aria-label','Slide mirror into '+titleize(k));btn.removeAttribute('aria-pressed');}else{btn.setAttribute('aria-label','Empty tile');btn.removeAttribute('aria-pressed');}}
 el('next').hidden=!(solved&&mode==='endless'&&overlay.hidden); el('stage').textContent=mode==='rush'?done:fmt(index+1);el('count').textContent=lit.size+'/'+p.candles.length;if(mode==='endless')el('right').textContent=moves;
 el('undo').disabled=!history.length||solved||!overlay.hidden;el('reset').disabled=solved||!overlay.hidden;el('hint').disabled=solved||!overlay.hidden;el('best').textContent='Rush best: '+best.toLocaleString()+' points';
 return result;
}
function open(tag,headline,body,action,onNext){el('ovTag').textContent=tag;el('ovTitle').textContent=headline;el('ovText').textContent=body;el('ovAction').textContent=action;el('ovAction').onclick=onNext;overlay.hidden=false;render();el('ovAction').focus({preventScroll:true});}
function close(){overlay.hidden=true}
function begin(i,keepClock=false){close();index=i;if(!keepClock)roomStarted=performance.now();el('scorecard').hidden=true; p=room(index,offset);m={...p.mirrors};history=[];moves=0;solved=false;selected=null;showHint=mode==='endless'&&i===0?Object.keys(m)[0]:null;el('room-name').textContent=p.name??(i===0?'First light':p.rails.length?'Sliding mirrors':'A bend in the beam');previousLit=render().lit.size;status.textContent=showHint?'Start here: tap the highlighted mirror to bend the beam up to the last candle.':p.tip??(p.rails.length?'Tap a mirror to turn it. Tap the empty dotted slot to slide it.':'Turn mirrors until the beam touches every candle. Hint highlights your next move.');}
function showPoints(value){el('points').textContent=value.toLocaleString()}
function addPoints(){
  const {base,bonus,total}=scoreRoom(performance.now()-roomStarted);
  const from=points;points+=total;
  if(mode==='endless')endlessPoints=points;
  const display=el('scorecard');display.textContent='+'+total+' points · '+base+' clear + '+bonus+' speed';display.hidden=false;
  const started=performance.now(), n=8, gap=58;
  tone([660,750,820,920,1020,1110,1220,1480],gap/1000,'triangle',.041,.09);
  cancelAnimationFrame(scoreAnimation);
  function tick(t){const step=Math.min(n,1+Math.floor(Math.max(0,t-started)/gap));showPoints(from+Math.round(total*step/n));if(step<n)scoreAnimation=requestAnimationFrame(tick);}
  scoreAnimation=requestAnimationFrame(tick);
}
function finishRoom(){
 solved=true;buzz([18,42,26,48,55]);addPoints();
 if(mode==='rush'){done++;if(points>best){best=points;persist()}status.textContent='All '+p.candles.length+' candles lit!';render();const current=run;setTimeout(()=>{if(mode==='rush'&&run===current&&deadline>performance.now())begin(index+1)},1060);return}
 endlessIndex=index+1;persist();status.textContent='All '+p.candles.length+' candles lit!';render();el('next').focus({preventScroll:true});
}
function turn(k){if(solved||!overlay.hidden||(mode==='rush'&&deadline<=performance.now()))return;const pair=railFor(k),mirror=Object.hasOwn(m,k);
 if(!mirror&&!pair)return;
 history.push({...m});moves++;showHint=null;const prior=previousLit;
 if(mirror){m[k]^=1;selected=pair?k:null;tone([228],.03,'triangle',.045,.05)}
 else {const from=pair.find(v=>v!==k);m[k]=m[from];delete m[from];selected=k;tone([175,294],.035,'triangle',.055,.075)}
 const r=render();previousLit=r.lit.size;
 if(r.win){finishRoom();return}
 if(previousLit>prior){tone(Array.from({length:Math.min(4,previousLit-prior)},(_,i)=>460+i*105));buzz([15,25,15])}
 else buzz(mirror?13:22);
}
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const b=document.createElement('button');b.dataset.key=key(x,y);b.onclick=()=>turn(b.dataset.key);tiles.append(b)}
el('next').onclick=()=>begin(endlessIndex);
el('undo').onclick=()=>{if(!history.length)return;m=history.pop();moves=Math.max(0,moves-1);selected=null;showHint=null;previousLit=render().lit.size;tone([170],.01,'triangle',.04,.08);};
el('reset').onclick=()=>begin(index,true);
el('hint').onclick=()=>{const misplaced=p.rails.find(([a,b])=>!Object.hasOwn(m,a)&&Object.hasOwn(m,b));if(misplaced){showHint=misplaced[0];status.textContent='Hint: slide into the glowing dotted slot.';}else{showHint=Object.keys(p.solution).find(k=>p.solution[k]!==m[k])??null;status.textContent=showHint?'Hint: turn the highlighted mirror.':'Follow the beam.';}render()};
function choose(newMode){
 clearInterval(timer);deadline=0;run++; mode=newMode;cancelAnimationFrame(scoreAnimation);points=newMode==='endless'?endlessPoints:0;showPoints(points);
 for(const k of ['endless','rush'])el(k).setAttribute('aria-pressed',String(k===mode));
 el('label1').textContent=mode==='rush'?'ROOMS CLEARED':'ROOM';el('label3').textContent=mode==='rush'?'TIME':'MOVES';
 if(mode==='endless'){offset=0;begin(endlessIndex);return}
 done=0;offset=1+Math.floor(Math.random()*30);begin(0);el('right').textContent='60s';
 open('SCORE ATTACK','60-second rush','Clear rooms quickly to score more. The 60-second clock starts when you tap Start.','Start',startRush);
}
function startRush(){
 close();render();tone([330,493],.07);
 roomStarted=performance.now();deadline=roomStarted+60000;
 timer=setInterval(()=>{
   const s=Math.ceil(Math.max(0,deadline-performance.now())/1000);el('right').textContent=s+'s';
   if(s>0)return;clearInterval(timer);deadline=0;best=Math.max(best,points);persist();tone([660,440],.13,'triangle',.065,.25);buzz([22,45,32]);
   const showResult=()=>open('TIME’S UP',points.toLocaleString()+' points',done+' '+(done===1?'room':'rooms')+' lit. Your best: '+best.toLocaleString()+' points.','Play again',()=>choose('rush'));
   showResult();
 },100);
}
el('endless').onclick=()=>{if(mode!=='endless')choose('endless')};el('rush').onclick=()=>{if(mode!=='rush')choose('rush')};choose('endless');
