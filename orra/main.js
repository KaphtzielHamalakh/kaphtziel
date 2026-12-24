const screen2=$('overlay').getContext('2d'),tauDiff=a=>atan2(sin(a),cos(a));
function resize(){
 let m=min(devicePixelRatio||1,prefs.detail?2:1.40,(prefs.detail?1810:1220)/Math.max(innerWidth,innerHeight));
 C.width=innerWidth*m;C.height=innerHeight*m;let s=min(devicePixelRatio||1,1.5);
 $('overlay').width=innerWidth*s;$('overlay').height=innerHeight*s;
 screen2.setTransform(s,0,0,s,0,0)
}
function fx(){
 let W=innerWidth,h=innerHeight,c=screen2,p=player;
 c.clearRect(0,0,W,h);
 if(hidden&&started)return;
 if(currentRoom){if(mode==='play'){$('stam').style.width=(p.stam*100)+'%';$('toast').hidden=time>toastEnd;updatePad();$('battle').hidden=true}return}
 function spark(x,y,r,color){
 c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.26,y-r*.2);c.lineTo(x+r*.78,y);c.lineTo(x+r*.19,y+r*.2);c.lineTo(x,y+r);c.lineTo(x-r*.18,y+r*.18);c.lineTo(x-r*.78,y);c.lineTo(x-r*.23,y-r*.17);c.closePath();c.fillStyle=color;c.fill()
 }
 c.save();c.shadowBlur=10;c.shadowColor='#ffe592';
 for(let i=1;i<(started?51:100);i++){
 let x=(i*713.36+time*(8+i%23))%(W+20),y=(h+20)-((i*131.73+time*(2+i%14))%(h*.68))+12*sin(i+time*.7);
 c.globalAlpha=.47+.43*cos(time*1.9+i);spark(x,y,1+i%4,'#fffabc')
 }
 c.restore();if(mode!=='play')return;
 const q=objective(),a=tauDiff(atan2(q.x-p.x,p.z-q.z)-yaw),d=dist(q,p);
 let html='<em>▼</em>';
 for(let i=0;i<32;i++){let b=tauDiff(i*T/32-yaw);if(abs(b)<1.45)html+='<b style="left:'+(50+35*b)+'%">'+(i%8===0?'NESW'[i/8]:'·')+'</b>'}
 html+='<b style="color:#ffdc73;left:'+clamp(50+a*35,8,92)+'%;top:18px">◆</b>';if(cursorTime>clock+1)cursorTime=0;if(clock>cursorTime){$('compass').innerHTML=html;cursorTime=clock+.05}
 $('stam').style.width=(p.stam*100)+'%';$('toast').hidden=time>toastEnd;
 updatePad();
  $('battle').hidden=!near;
 if(near)$('battle').textContent=(near.monster===2?'Stoneback':near.monster===1?'Reefclaw':'Restless spirit')+' · '+(near.charge>0?'Dodge now':near.stunned>0?'Stunned':equipped()===undefined?'Pulse':gearNames[equipped()])+'   '+ '◆'.repeat(Math.ceil(near.hp))+(burst>0?'   ·   Rally '+Math.ceil(burst)+'s':'');
 c.save();c.shadowColor='#0b2738';c.shadowBlur=6;c.font='600 13px Avenir Next, sans-serif';c.textAlign='center';
 function marker(t,title,focus){
 let [x,y,z]=project([t.x,H(t.x,t.z)+(focus&&d>26?5:2.77),t.z]);
 if(z<.5||x<22||x>W-22||y<55||y>h-44)return false;
 if(abs(x-W*.5)<W*.087&&y>h*.386&&y<h*.847)y=h*.374;
 let size=focus?10:7;c.lineWidth=2;c.strokeStyle=focus?'#fff6c7':'white';c.fillStyle=focus?'#ffc948':'#66d9b6';
 y+=3*sin(time*2);c.save();c.translate(x,y);c.rotate(.785);c.fillRect(-size*.5,-size*.5,size,size);c.strokeRect(-size*.88,-size*.88,size*1.76,size*1.76);c.restore();
 c.fillStyle='#fffbea';c.fillText(title,x,y-19);return true
 }
 if(d>3.8&&!marker(q,(d>20?q.name+'   ':'')+Math.round(d)+' m',true)){
 let x=a<0?35:W-35,y=h*.51;c.fillStyle='#fff2af';c.font='bold 27px Georgia';c.fillText(a<0?'‹':'›',x,y);c.font='600 12px Avenir';c.fillText(Math.round(d)+' m',x,y+20)
 }
 for(const door of buildings.filter(b=>b.entry&&dist(b.entry,p)<18).sort((a,b)=>dist(a.entry,p)-dist(b.entry,p)).slice(0,2))marker(door.entry,'◇ '+door.name,false);
 const cache=nextCache();if(cache&&dist(cache,p)<55)marker(cache,'✦ '+gearNames[S.gear.length],false);
 for(const [i,t] of trials.entries())if(!S.trials.includes(i)&&S.gear.includes(t.gear)&&dist(t,p)<38)marker(t,t.name,false);
 for(let t of towns)if((t!==q||d<=3.8)&&dist(t,p)<30&&!able(t.i))marker(t,t.i===6?'Crown of Tides':t.npc,false);
 for(let [j,t] of locations.entries())if(t!==q&&dist(t,p)<18&&(j>=5||j<=1||S.steps[3]===1&&!S.lamps.includes(j)))marker(t,t.name,false);
 c.restore()
}
function step(ms){
 let dt=min(.06,(ms-previousTime)/1000||.016);previousTime=ms;
 if(document.hidden||pad.paused){requestAnimationFrame(step);return}
 const limit=(mode==='menu'||mode==='home')?30:(prefs.detail?60:30);
 if(ms-lastDraw<1000/limit-1.5){requestAnimationFrame(step);return}
 dt=min(.075,(ms-lastDraw)/1000||.016);lastDraw=ms;
 time+=dt;
 if(mode==='play')advance(dt);
 let u=!started||prefs.day?1:cos((S.seconds-54)*T/620);
 night=1-sm(-.62,.12,u);dusk=.84*(1-sm(.01,.53,abs(u-.08)));
 if(!nativeApp&&!music.paused)music.volume=mix(music.volume,prefs.music*.0058*(voice.paused?1:.28),min(1,dt*6));
 $('wash').style.boxShadow=flash>0?'inset 0 0 145px rgba(229,38,41,'+flash*.72+')':'none';
 if(currentRoom){followInterior();indoorThings();upload(live,true);renderInterior([player.x,player.y,player.z])}
 else{follow();meadow(player.x,player.z);things();upload(live,true);render([player.x,player.y,player.z])}
 fx();requestAnimationFrame(step)
}
function keydown(e){
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 let k=e.code;
 if(e.key==='Tab')return;
 if(e.target.tagName==='INPUT'&&k!=='Escape')return;
 if(e.target.tagName==='BUTTON'&&(k==='Enter'||k==='Space'))return;
 if(k==='Space'||k.startsWith('Arrow'))e.preventDefault();
 if(e.repeat)return;
 if(mode==='home'){if(k==='Enter')begin();return}
 if(mode==='talk'){
 if(k.startsWith('Digit'))selectChoice(+e.key-1);else if(['KeyE','Enter','Space'].includes(k)&&choices.length===1)selectChoice(0);
 else if(k==='Escape'&&S.start)back();
 return
 }
 let tab={KeyM:'Map',KeyP:'Party',KeyJ:'Journal',Escape:'Settings',KeyI:'Guide'}[k];
 if(tab){if(mode==='menu'&&(tab===page||k==='Escape'))back();else if(started)menu(tab);return}
 if(mode!=='play')return;
 held[k]=true;
 if(k==='Space'&&!currentRoom&&!player.air){player.vy=7.55;player.air=true;sound(304,.27,.046)}
 if(k==='KeyH'){hidden=!hidden;$('hud').hidden=hidden;$('buttons').hidden=hidden}
 if(k==='KeyK')attack();if(k==='KeyX')switchGear();if(/^Digit[123]$/.test(k))chooseGear(+k.at(-1)-1);if(k==='KeyF')ringPulse();if(k==='KeyQ')dodge();if(k==='KeyR')rally();if(k==='KeyC')eat();if(k==='KeyE')act()
}
window.addEventListener('keydown',keydown);window.addEventListener('keyup',e=>held[e.code]=false);
bindPad();
C.onwheel=e=>{if(mode==='play')zoom=clamp(zoom+e.deltaY*.006,3.6,10)};
window.addEventListener('blur',()=>{releasePad();held={};drag=null;persist()});
window.addEventListener('pagehide',persist);
document.addEventListener('visibilitychange',()=>window.orraEvent(document.hidden?'pause':'resume'));
C.addEventListener('webglcontextlost',e=>{e.preventDefault();persist();if(nativeApp)postGame('restart');else location.reload()});
window.addEventListener('resize',resize);
resize();build();paintMap();initWilds();home();$('startWait').hidden=true;postGame('ready');requestAnimationFrame(step)
