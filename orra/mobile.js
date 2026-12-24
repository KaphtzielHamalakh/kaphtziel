// The bridge only passes commands to the local iOS host.
const nativeApp=Boolean(window.webkit?.messageHandlers?.orra)
const pad={x:0,z:0,sprint:false,jump:false,id:null,look:null,finger:null,paused:false}
let lastDraw=0
function postGame(action,value='',body=''){
 if(nativeApp)window.webkit.messageHandlers.orra.postMessage({action,value,body})
}
function buzz(style){if(prefs.haptics)postGame('haptic',style)}
function restStick(){
 pad.id=null;pad.x=pad.z=0;pad.sprint=false;
 $('stick').classList.remove('sprint','active');
 $('stick').querySelector('b').style.transform='';
 $('stick').style.transform=''
}
function releasePad(){
 restStick();pad.look=null;pad.jump=false;pad.finger=null;
 for(let k of ['jump','dash','pulse','call','fruit','weapon','gearSwap'])$(k).classList.remove('down')
}
function updatePad(){
 refreshGear();
 $('guide').hidden=!!currentRoom||clock>Math.min(guideUntil,8)||near!==null||!!action;
 if(!$('guide').hidden&&!$('guide').textContent)$('guide').innerHTML='Left stick to move &nbsp; · &nbsp; Drag to look<br>Push farther to sprint &nbsp; · &nbsp; Hold Jump to glide';
 for(let [id,v] of [['dash',recover],['pulse',cool],['call',burst]]){
   let btn=$(id);
   btn.classList.toggle('busy',v>.02);
   if(id==='call'){
    let label=v>.02?Math.ceil(v)+'s':'Rally';
    if(btn.lastElementChild.textContent!==label)btn.lastElementChild.textContent=label
   }
 }
}
function bindPad(){
 let zone=$('padArea'),stick=$('stick'),knob=stick.querySelector('b');
 function down(e){e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId)}
 function releaseAt(el,fn){for(let name of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(name,fn)}
 zone.onpointerdown=e=>{
   if(mode!=='play'||pad.id!==null)return;
   down(e);restStick();pad.id=e.pointerId;
   let rect=stick.getBoundingClientRect();
   let cx=rect.x+rect.width*.5,cy=rect.y+rect.height*.5;
   let away=hypot(e.clientX-cx,e.clientY-cy)>.6*rect.width;
   pad.ox=away?e.clientX:cx;pad.oy=away?e.clientY:cy;
   stick.style.transform='translate('+(pad.ox-cx)+'px,'+(pad.oy-cy)+'px)';
   pad.radius=rect.width*.37;
   stick.classList.add('active');moveStick(e);resumeAudio()
 };
 function moveStick(e){
   if(pad.id!==e.pointerId)return;
   let dx=(e.clientX-pad.ox)/pad.radius,dy=(e.clientY-pad.oy)/pad.radius;
   let r=hypot(dx,dy),f=clamp((r-.1)/.72)/Math.max(.001,r);
   pad.x=dx*f;pad.z=-dy*f;
   pad.sprint=r>(pad.sprint?.83:1.03);
   stick.classList.toggle('sprint',pad.sprint);
   let k=pad.radius/max(1,r);
   knob.style.transform='translate('+dx*k+'px,'+dy*k+'px)'
 }
 zone.onpointermove=moveStick;
 releaseAt(zone,e=>{if(pad.id===e.pointerId)restStick()});
 C.onpointerdown=e=>{
   if(mode!=='play'||pad.look!==null)return;
   down(e);pad.look=e.pointerId;pad.x0=e.clientX;pad.y0=e.clientY;resumeAudio()
 };
 C.onpointermove=e=>{
   if(e.pointerId!==pad.look||mode!=='play')return;
   yaw+=(e.clientX-pad.x0)*3.48/Math.max(390,Math.min(innerWidth*.62,655));
   pitch=clamp(pitch-(e.clientY-pad.y0)*.0047,-1.15,.38);
   pad.x0=e.clientX;pad.y0=e.clientY
 };
 releaseAt(C,e=>{if(e.pointerId===pad.look)pad.look=null});
 for(let [id,fn] of Object.entries({pulse:ringPulse,dash:dodge,call:rally,fruit:eat,weapon:attack,gearSwap:switchGear,jump:()=>{
   if(!currentRoom&&!player.air){player.vy=7.55;player.air=true;sound(304,.27,.046);buzz('jump')}
 }})){
   const btn=$(id);
   btn.onpointerdown=e=>{
     if(mode!=='play'||(id==='jump'&&pad.finger!==null))return;
     down(e);btn.classList.add('down');
     if(id==='jump'){pad.jump=true;pad.finger=e.pointerId}
     fn()
   };
   btn.onclick=e=>{if(e.detail===0&&mode==='play')fn()};
   releaseAt(btn,e=>{btn.classList.remove('down');if(e.pointerId===pad.finger){pad.jump=false;pad.finger=null}})
 }
}
window.orraEvent=(event,value)=>{
 switch(event){
 case 'voiceEnd':voice.paused=true;break;
 case 'import':offerSave(value);break;
 case 'exportError':talk('Save unavailable','There was a problem writing the backup.',[['Return',back]]);break;
 case 'saveError':toast('Couldn’t save. Export a backup from Settings.',5);break;
 case 'pause':
   if(pad.paused)return;
   pad.paused=true;releasePad();held={};persist();
   if(!nativeApp){music.pause();voice.pause()}
   if(mode==='play')menu('Settings');
   break;
 case 'resume':pad.paused=false;lastDraw=performance.now();if(started)resumeAudio();break
 }
};
