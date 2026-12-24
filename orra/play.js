let followers=[],drag=null,ward=0,cool=0,roll=0,recover=0,burst=0,rollX=0,rollZ=0,slow=0,big=0,healTime=0,saveTime=0,nextHUD=0,battle='',near=null,pulses=[],glints=[];
let cursorTime=0,locationName='',previousTime=0,perf=0;
const maxHP=()=>S.start==='Healer'?6:5;
function resetWorld(){
 clearRoom();resetCombat();for(let f of fruit)f.got=false;
 for(let [i,s] of spirits.entries())Object.assign(s,{x:s.X,z:s.Z,hp:s.monster===2?7:s.monster===1?4:i%4===0?4:2,calm:0,charge:0,cd:.3,lunge:0,stunned:0,hit:0});
 Object.assign(player,{air:false,swim:false,vy:0,stam:1,hp:5,move:0,glide:false});
 ward=cool=roll=recover=pulse=burst=slow=big=healTime=hurt=flash=toastEnd=guideUntil=clock=saveTime=nextHUD=0;
 locationName=battle='';followers=[];pulses=[];glints=[];near=null;
}
function warp(q){
 clearRoom();Object.assign(player,{x:q.x,z:q.z,y:max(-.91,H(q.x,q.z)),vy:0,stam:1,move:0,air:false,glide:false,a:0});
 followers=[];roll=0;hurt=0;clearThrown();meadow(q.x,q.z);for(let s of spirits){s.x=s.X;s.z=s.Z;s.charge=0;s.lunge=0}
}
function initWilds(){
 for(let [x,z] of [[-29,123],[-58,89],[-105,64],[-140,14],[-80,-157],[86,103],[29,-149],[73,-137],[125,-56],[175,56],[53,9],[11,24]]){
 spirits.push({x,z,X:x,Z:z,phase:R()*T,monster:0})}
 for(let [x,z,monster] of [[-64,111,1],[-126,67,2],[-171,3,1],[-110,-137,1],[-51,-182,2],[93,-118,2],[133,34,1],[86,141,1]])spirits.push({x,z,X:x,Z:z,monster,phase:R()*T})
}
function loadState(){
 for(let i of S.fruit)if(fruit[i])fruit[i].got=true;
 for(let i of S.cleared)if(spirits[i])spirits[i].calm=1;
 ward=S.start==='Warden'?1:0
}
function act(){if(mode==='play'&&action)action()}
function tickTasks(){
 let p=player,best=3.95,label='',fn=null;
 function check(t,text,cb){
 let d=dist(p,t);if(d<best&&abs(p.y-H(t.x,t.z))<4){best=d;label=text;fn=cb}
 }
 for(let t of towns){
 if(dist(t,p)<15){
 if(!S.seen.includes(t.i)){S.seen.push(t.i);toast(t.name+'  ·  Travel unlocked');chord();persist()}
 S.last=t.i;if(S.start==="Warden")ward=1;
 }
 check(t,t.i<6?'Speak to '+t.npc:'Enter the tide engine',()=>speakTo(t.i))
 }
 locations.forEach((t,j)=>{
 if(j===0&&!done(0)&&S.steps[0]<2)check(t,'Tend the orchard',()=>investigate(j));
 if(j===1&&!done(1)&&S.steps[1]<2)check(t,'Inspect the wreck',()=>investigate(j));
 if(j>=2&&j<=4&&!S.lamps.includes(j))check(t,'Inspect the ridge lamp',()=>S.steps[3]===1?investigate(j):talk('Ridge lamp','An empty lamp. The wick smells of pine resin. Ask Bren in Cloudpass for a flame.',[['Track Bren',()=>setTrack(3)],closeOpt]));
 if(j>=5)check(t,S.memos.includes(j)?'Listen to the memory':'Examine the tide lock',()=>channel(j))
 });
 const cache=nextCache();if(cache)check(cache,'Discover '+gearNames[S.gear.length],()=>collectGear(S.gear.length));
 const door=clock>=roomCooldown?nearestDoor(p,best):null;if(door)check(door.entry,'Enter '+door.name,()=>enterBuilding(door));
 action=fn;let el=$('prompt');el.hidden=!fn;if(fn)el.textContent=label;
 for(let [i,f] of fruit.entries())if(!f.got&&dist(f,p)<1.77&&abs(p.y-H(f.x,f.z))<2.3){
 f.got=true;S.fruit.push(i);S.stock++;sound(850);sound(1190,.35,.09,.07);toast('Sunfruit  +1    ·    '+S.stock+' carried',1.6);refresh()
 }
}
function eat(){if(S.stock&&player.hp<maxHP()){S.stock--;heal(2);toast('Sunfruit  ·  Health restored');refresh()}else toast(!S.stock?'Walk over sunfruits to gather them':'Hearts are full',1.5)}
function heal(n){player.hp=min(maxHP(),player.hp+n);sound(665,.6,.09);refresh()}
function flare(x,y,z,c,n=12){for(let i=0;i<n;i++){let a=R()*T;glints.push({x,y,z,vx:sin(a)*(1+R()*2),vz:cos(a)*(1+R()*2),vy:R()*4,life:.4+R()*.48,c})}}
function hit(){
 if(roll>0||hurt>0)return;
 if(ward>0){ward--;hurt=1.3;toast('The ward held');sound(433,1,.16);return}
 buzz("hit");hurt=1.32;player.hp--;flash=1;sound(104,.65,.23);refresh();
 if(player.hp<=0){warp(fields[S.last]||origin);player.hp=maxHP();ward=S.start==='Warden'?1:0;hurt=4;refresh();persist();toast('You wake at your last haven. Your party is safe.',4)}
}
function ringPulse(power=1){
 if(currentRoom)return;
 if(power===1&&cool>.01)return;
 let p=player,r=big>0?16:8;
 if(power===1)cool=.84;buzz("pulse");
 pulse=1;sound(330*power,1.3,.18);sound(495*power,.91,.1,.03);
 pulses.push({x:p.x,y:p.y+.9,z:p.z,r,t:0});
 for(let [i,s] of spirits.entries())if(!s.calm&&dist(p,s)<r&&abs(max(0,H(s.x,s.z))-p.y)<8){
 s.hp-=Math.floor(power);s.cd=.72;s.charge=0;s.lunge=0;s.hit=.28;
 let a=atan2(s.x-p.x,s.z-p.z);s.x+=sin(a)*1.35;s.z+=cos(a)*1.35;
 flare(s.x,max(0,H(s.x,s.z))+1,s.z,0xb5fcf0);
 if(s.hp<=0){s.calm=1;S.cleared.push(i);heal(1);toast('Spirit released  ·  +1 heart',2);persist()}
 }
}
function rally(){
 if(currentRoom)return;
 if(!S.party.length){toast('Awaken a bell to recruit a keeper');return}
 if(burst>0){toast('Rally ready in '+Math.ceil(burst)+'s',1.2);return}
 burst=12;
 for(let f of followers){flare(f.x,f.y+1,f.z,0xffcf72,22);pulses.push({x:f.x,y:f.y+1,z:f.z,r:4,t:0})}
 if(able(0))heal(2);if(able(1))ward=1;if(able(2))slow=6;if(able(4))big=10;if(able(5))player.stam=1;
 ringPulse(able(3)?2:1.001);chord();toast(S.party.map(i=>towns[i].npc+'  ·  '+skills[i]).join('     '),2.8)
}
function dir(){
 if(pad.x||pad.z)return [pad.x*cos(yaw)+pad.z*sin(yaw),pad.x*sin(yaw)-pad.z*cos(yaw)];
 let f=+!!held.KeyW-!!held.KeyS,s=+!!held.KeyD-!!held.KeyA,l=hypot(f,s)||1;
 return [(f*sin(yaw)+s*cos(yaw))/l,(s*sin(yaw)-f*cos(yaw))/l]
}
function dodge(){
 if(currentRoom)return;
 if(recover||player.air||player.stam<.18)return;recover=.74;roll=.29;buzz("dodge");player.stam-=.18;
 [rollX,rollZ]=dir();if(!rollX&&!rollZ){rollX=sin(yaw);rollZ=-cos(yaw)}
 sound(233,.3,.08)
}
function advance(dt){
 if(currentRoom){advanceInterior(dt);return}
 let p=player;
 clock+=dt;S.seconds+=dt;
 yaw+=((held.ArrowRight?1:0)-(held.ArrowLeft?1:0))*dt*1.92;
 pitch=clamp(pitch+((held.ArrowUp?1:0)-(held.ArrowDown?1:0))*dt*1.18,-1.15,.38);
 
 let [dx,dz]=dir(),moving=hypot(dx,dz)>.05;
 let fast=(pad.sprint||held.ShiftLeft||held.ShiftRight)&&moving&&p.stam>.018;
 p.glide=!!(p.air&&(held.Space||pad.jump)&&p.vy<0&&p.stam>0&&p.y>H(p.x,p.z)+.41);
 p.swim=p.y<-.2;
 let v=p.glide?12.8:p.swim?fast?8:5.5:fast?11.5:6.65;
 if(p.glide&&!moving){dx=sin(yaw);dz=-cos(yaw);moving=true}
 if(roll>0){v=19;dx=rollX;dz=rollZ;moving=true}
 if(moving){let a=atan2(dx,-dz);p.a+=atan2(sin(a-p.a),cos(a-p.a))*min(1,dt*14);p.walk+=dt*(fast?13:9)}
 p.move=mix(p.move,moving?1:0,min(1,dt*13));
 p.x+=dx*v*dt;p.z+=dz*v*dt;
 for(let [x,z,r] of blocks){
 if(abs(p.x-x)>r+.35||abs(p.z-z)>r+.35)continue;
 let ax=p.x-x,az=p.z-z,l=hypot(ax,az)||.001;
 if(l<r+.32){let t=(r+.32-l)/l;p.x+=ax*t;p.z+=az*t}
 }
 let radius=hypot(p.x,p.z);if(radius>303){p.x*=303/radius;p.z*=303/radius;toast('The current turns you back',1)}
 let g=max(-.91,H(p.x,p.z));
 if(!p.air&&p.y-g<.69){p.y=g;p.vy=0}
 else{p.air=true;p.vy=p.glide?max(-1.65,p.vy-13*dt):p.vy-16*dt;p.y+=p.vy*dt;
 if(p.y<=g){p.air=false;p.y=g;p.vy=0;p.glide=false}}
 if(p.glide||fast){p.stam=clamp(p.stam-(p.glide?.054:.109)*(S.start==='Runner'?.58:1)*dt);healTime=.66}
 else if(healTime<=0)p.stam=clamp(p.stam+.23*dt);
 cool=max(0,cool-dt);healTime-=dt;recover=max(0,recover-dt);hurt=max(0,hurt-dt);flash=max(0,flash-dt*2.5);
 roll=max(0,roll-dt);burst=max(0,burst-dt);slow=max(0,slow-dt);big=max(0,big-dt);
 pulse=max(0,pulse-dt*1.84);
 for(let k of pulses)k.t+=dt*1.65;pulses=pulses.filter(k=>k.t<1);
 for(let k of glints){k.life-=dt;k.x+=dt*k.vx;k.y+=dt*k.vy;k.z+=dt*k.vz}glints=glints.filter(k=>k.life>0);
 updateCombat(dt);updateSpirits(dt);updateParty(dt);
 if(clock>saveTime){saveTime=clock+4;persist()}
 if(clock>nextHUD){nextHUD=clock+.08;tickTasks();drawMap(radar,true)}
}
function updateParty(dt){
 followers.length=S.party.length;
 for(let [j,id] of S.party.entries()){
 let side=j?1:-1,p=player;
 let x=p.x+side*2.1*cos(yaw)-sin(yaw)*1.48,z=p.z+side*2.1*sin(yaw)+cos(yaw)*1.48;
 let f=followers[j]??={x,z,a:p.a,move:0,walk:0};f.id=id;
 let d=hypot(x-f.x,z-f.z),k=min(1,dt*(d>5?6:3));
 if(d>.25)f.a+=tauDiff(atan2(x-f.x,f.z-z)-f.a)*min(1,dt*10);
 else f.a+=tauDiff(yaw-f.a)*min(1,dt*3);
 f.x=mix(f.x,x,k);f.z=mix(f.z,z,k);f.y=max(-.87,H(f.x,f.z));f.move=sm(.14,1.4,d);f.walk+=f.move*dt*10;
 }
}
function updateSpirits(dt){
 let p=player;near=null;let closest=18;
 for(let [i,s] of spirits.entries()){
 if(s.calm)continue;let d=dist(s,p);if(d>48)continue;
 if(d<closest){closest=d;near=s}
 let a=atan2(p.x-s.x,p.z-s.z);
 if(fields.some(t=>dist(t,p)<10)){
 near=null;s.x=mix(s.x,s.X,dt*2);s.z=mix(s.z,s.Z,dt*2);s.charge=0;s.lunge=0;continue
 }
 s.hit=max(0,(s.hit||0)-dt);s.cd=max(0,s.cd-dt);
 s.stunned=max(0,(s.stunned||0)-dt);if(slow>0||s.stunned>0){s.lunge=s.charge=0;continue}
 if(s.lunge>0){
 s.x+=sin(s.a)*dt*(s.monster===1?20:16);s.z+=cos(s.a)*dt*(s.monster===1?20:16);s.lunge-=dt;
 if(dist(s,p)<1.86&&abs(max(0,H(s.x,s.z))-p.y)<2.1){hit();s.lunge=0}
 }else if(s.charge>0){
 s.charge-=dt;if(s.charge<=0){s.lunge=.41;s.cd=1.85;sound(145,.34,.09)}
 }else if(d<16&&hypot(s.x-s.X,s.z-s.Z)<21){
 if(d<6&&!s.cd){s.charge=s.monster===1?.64:s.monster===2?1.12:.88;s.a=a;sound(186,.5,.11)}
 else if(d>2.6){s.x+=dt*sin(a)*3.3;s.z+=dt*cos(a)*3.3}
 }else{s.x=mix(s.x,s.X+.99*sin(clock+s.phase),dt);s.z=mix(s.z,s.Z+.89*cos(clock+s.phase),dt)}
 }
}
function things(){
 let p=player;
 wind();
 for(let t of towns){
 let {x,z,h,i}=t,d=dist(t,p);
 if(d<67&&(i===6?count()===6:!able(i)||speaker===t))figure({x,y:h,z},speaker===t?atan2(eye[0]-x,z-eye[2])+.34:atan2(p.x-x,z-p.z),i);
 if(done(i)){kind=4;gem(x+4,h+15.7+.4*sin(time*2),z-5,.77,1.3,0xfedc74);kind=1}
 }
 if(started&&!speaker)for(let f of followers)figure(f,f.a,f.id);
 if(started&&speaker===jory)figure({x:jory.x,z:jory.z,y:jory.h},atan2(eye[0]-jory.x,jory.z-eye[2])+.34,7);
 if(dist(towns[6],p)<87)engineWheel();
 if(started&&p.swim){kind=4;for(let j=0;j<2;j++){let v=(time*.77+j*.5)%1;ring([p.x,.049,p.z],[1,0,0],[0,0,1],.36+v*1.18,.035*(1-v),0x87d9db,28)}kind=1}
 for(let j=0;j<locations.length;j++){
 let o=locations[j],{x,z}=o;if(dist(o,p)>75)continue;
 let y=H(x,z);
 if(j>=2&&j<=4){if(!S.lamps.includes(j))continue;kind=4;gem(x,y+2.92,z,.5,.85+sin(time*6)*.21,0xff902f);kind=1}
 else if(j>=5||j===1){kind=4;gem(x,y+1.95+sin(time*2)*.14,z,.17,.39,0xffcf9c);kind=1}
 }
 if(started)for(let f of fruit){
 if(f.got||dist(f,p)>37)continue;
 let {x,z}=f,y=H(x,z)+.64+.09*sin(time*3+x);kind=4;blob(x,y,z,.218,.22,.218,0xff9621,7,4);kind=1;
 pole([x,y+.165,z],[x+.17,y+.319,z],.089,.02,0x457637,5);cyl(x,H(x,z)-.05,z,.031,.026,.55,0x658331,4)
 }
 if(started)for(let [i,s] of spirits.entries()){
 let {x,z}=s,d=dist(p,s);if(d>65||s.calm)continue;
 let y=max(0,H(x,z))+1.19+.19*sin(time*3+s.phase),a=atan2(p.x-x,p.z-z),w=s.monster===2?1.56:s.monster===1?1.14:i%4===0?1.24:.87,c=s.charge>0?0xe23d4b:(slow>0||s.stunned>0)?0x3a93be:s.monster===2?0x53536a:s.monster===1?0x6d563b:0x443051;
 let P=(u,v,b)=>[x+w*(u*cos(a)+b*sin(a)),y+w*v,z+w*(-u*sin(a)+b*cos(a))];
 kind=1;blob(x,y,z,w*.7,w*.79,w*.66,s.hit>0?0xfde8cd:c,10,6,.06);
 for(let j of [-1,1]){
 pole(P(j*.3,.47,0),P(j*.8,1,-.24),.24,.015,c);kind=4;
 gem(...P(j*.23,.1,.61),.088,.165,0xff8e5a);kind=1
 }
 if(s.monster===1){for(let j of [-1,1]){pole(P(j*.31,-.12,0),P(j*.9,-.5,.33+.28*sin(time*6+j)),.17,.12,c);pole(P(j*.53,.02,0),P(j*1.15,.21,.78),.22,.04,0xc7824a)}}
 if(s.monster===2){for(let j of [-1,1]){blob(...P(j*.6,.2,.25),.38,.53,.39,0x647384,7,4);pole(P(j*.45,-.55,-.1),P(j*.55,-1.18,.35),.21,.18,c);gem(...P(j*.5,.8,0),.19,.42,0xa7a9bd)}}
 if(i%4===0||s.monster===2){
 kind=4;ring(P(0,1.06,0),[1,0,0],[0,0,1],.89,.065,0xffbf83,18);
 for(let j of [-1,0,1])gem(...P(j*.28,1.09+.12*cos(j*3),.43),.075,.19,0xffc68d);
 kind=1
 }
 for(let k=0;k<6;k++){let f=k*T/6+time;gem(...P(.87*sin(f),.26*sin(f*3)+.11,.87*cos(f)),.1,.19,0xae4781)}
 if(s.charge>0){kind=4;ring([x,y-.6,z],[1,0,0],[0,0,1],1.76*s.charge+.63,.06,0xff463a);kind=1}
 }
 kind=4;
 for(let r of pulses){for(let j of [1,.91])ring([r.x,r.y,r.z],[1,0,0],[0,.055,1],r.t*r.r*j,.13*(1-r.t)+.022,j===1?0x9bfaff:0xffdd72)}
 for(let k of glints)gem(k.x,k.y,k.z,.06*k.life,.15*k.life,k.c);
 if(ward&&started)for(let j=0;j<3;j++)gem(p.x+.65*sin(j*2.1+time),p.y+.81,p.z+.65*cos(j*2.1+time),.046,.094,0x65f0ff);
 kind=1;drawCombat();if(!speaker||dist(p,speaker)>1.38)figure(p,speaker?atan2(speaker.x-p.x,p.z-speaker.z):p.a)
}
function follow(){
 let p=player;
 if(!started){camera([-1.32,31.67,160.82],(innerWidth<innerHeight?.06:-.082)+.013*sin(time*.15),-.098+.006*sin(time*.31),innerWidth<innerHeight?1.25:.99);return}
 if(speaker){
 let o=speaker,theta=atan2(p.x-o.x,p.z-o.z)+.96;
 if(o.i===6)theta=clamp(tauDiff(theta),-.45,.65);
 let bX=sin(theta),bZ=cos(theta),sep=dist(p,o),width=sep<1.38?0:min(.99,sep*.39);
 let pos=[o.x+4.38*bX-width*bZ,o.h+1.76,o.z+4.38*bZ+width*bX];
 camera(pos,-theta,-.19,.76);return
 }
 let focus=max(.54,p.y+1.47),l=zoom;
 for(let i=.55;i<=zoom;i+=.41){
 let x=p.x-sin(yaw)*i*cos(pitch),z=p.z+cos(yaw)*i*cos(pitch),y=focus-i*sin(pitch);
 if(H(x,z)>y+.38||y<.15){l=max(3.5,i-.51);break}
 
 }
 let x=p.x-sin(yaw)*l*cos(pitch),z=p.z+cos(yaw)*l*cos(pitch),y=max(.27,H(x,z)+.46,focus-l*sin(pitch));
 camera([x,y,z],yaw,atan2(focus-y,l*cos(pitch))+.054,1.01)
}
function engineWheel(){
 let z=-76.02,o=[33,29.58,z],t=time*(.04+.018*count()),r=[1,0,0];
 kind=1;box(33,28.2,z-1.26,8.85,8,2,0x123948);box(33,29.542,z-.2,7.61,7.6,.21,0x205267);
 ring(o,r,Y,4.82,.31,0xbc6928);ring(o,r,Y,4.51,.083,0xffdd7c);
 ring(o,r,Y,3.65,.32,0xca7a2b);ring(o,r,Y,2.98,.091,0xffd785);
 for(let j=0;j<36;j++){
 let a=t+j*T/36;
 let point=(b,d,k)=>[33+sin(b)*d,29.58+cos(b)*d,z+k];
 quad(point(a-.043,3.52,.01),point(a+.043,3.52,.01),point(a+.043,3.93,.01),point(a-.043,3.93,.01),0xf4a83b,[0,0,1]);
 if(j%6===0){
 let c=done(j/6)?0x8dfefe:0x849ca1;
 pole(o,point(a,3.36,.075),.095,.148,0xe1ae52,6);
 kind=4;gem(...point(a,2.5,.29),.212,.42,c);kind=1
 }}
 pole(o,add(o,[0,0,.51]),1.35,1.09,0xffb54e,12);kind=4;
 gem(33,29.59,z+.52,.652,.932,count()===6?0xabffe8:0x395068);kind=1
}
