// Orra's original fantasy combat: each tool is found on the road, never granted up front.
const gearNames=['Tide sword','Gull-wing boomerang','Storm bombs'];
const gearIcons=[
 'M7 25l4-4M6 20l6 6M11 20L25 6l1 6L15 24z',
 'M6 6Q16 4 25 7L28 13 16 12 12 25 5 28 7 15z',
 'M20 9l4-6 4 2M20 9a11 11 0 1 0 6 9 10 10 0 0 0-6-9zM12 17l-2 4m8-5 2 4'
];
const caches=[
 {x:-11,z:145,name:'Larkrise waystone',hint:'Follow the first trail out of Larkrise.',lore:'A silver blade lies in the old ferry guard’s stone chest. It hums softly in your hand.'},
 {x:-99,z:81,name:'Gullkeeper’s cache',hint:'Follow the coastal road between Honeywind and Greyhaven.',lore:'A curved wing of bright driftwood hangs inside the brass lockbox. It remembers the path back to your hand.'},
 {x:-84,z:-161,name:'Stormglass shrine',hint:'Search the mountain road from Copperwood toward Cloudpass.',lore:'Five stormglass orbs rest in the shrine. Their contained thunder can release hardened monsters and fragile seals.'}
];
const trials=[
 {x:-113,z:67,name:'Gullkeeper’s chime',gear:1,hint:'Strike the suspended bell with your returning boomerang.'},
 {x:-65,z:-155,name:'Stormglass seal',gear:2,hint:'Open the crystalline seal with a storm bomb.'}
];
let gearCooldown=0,swing=0,boomer=null,bombs=[],bursts=[];
const equipped=()=>S.gear[S.gearSlot];
function resetCombat(){gearCooldown=swing=0;boomer=null;bombs=[];bursts=[]}
function clearThrown(){boomer=null;bombs=[];bursts=[];gearCooldown=swing=0}
function nextCache(){return caches[S.gear.length]||null}
function collectGear(i){
 if(S.gear.length!==i)return;
 S.gear.push(i);S.gearSlot=i;if(i===2)S.bombStock=5;
 persist();refresh();chord();talk(gearNames[i],caches[i].lore+' '+['Tap Sword to strike close monsters. Face them and time your swing.','Tap Boomerang to throw it, stun monsters, and ring distant chimes. It flies back automatically.','Tap Bomb to throw a stormglass orb. Stay clear of its glow. Your pouch refills at visited havens.'][i],[['Continue',back]],'Equipment discovered');
}
function chooseGear(id){
 let i=S.gear.indexOf(id);if(i<0)return false;
 S.gearSlot=i;persist();refreshGear();return true
}
function switchGear(){
 if(currentRoom||mode!=='play'||S.gear.length<2)return;
 S.gearSlot=(S.gearSlot+1)%S.gear.length;persist();refreshGear();sound(660,.19,.065);toast(gearNames[equipped()]+' equipped',1.25)
}
function refreshGear(){
 let id=equipped(),b=$('weapon');b.hidden=id===undefined;$('gearSwap').hidden=S.gear.length<2;
 if(id!==undefined){$('weaponIcon').setAttribute('d',gearIcons[id]);b.lastElementChild.textContent=['Sword','Boomerang','Bomb '+S.bombStock][id];b.setAttribute('aria-label','Use '+gearNames[id]);}
 b.classList.toggle('busy',gearCooldown>.02||(id===1&&!!boomer));
 b.classList.toggle('locked',id===2&&!S.bombStock);
}
function attack(){
 if(currentRoom||mode!=='play'||gearCooldown>0||equipped()===undefined)return;
 const p=player,id=equipped(),aim=[sin(p.a),-cos(p.a)];
 if(p.swim||p.air){toast('Find solid footing before using your gear',1.6);return}
 // Forgiving aim towards a foe already close to the direction of movement.
 let target=null,best=id===0?3.8:id===1?13:9;
 for(const s of spirits){
   let d=dist(p,s);if(s.calm||d>best||d<.01||abs(H(s.x,s.z)-p.y)>4)continue;
   let nx=(s.x-p.x)/d,nz=(s.z-p.z)/d;
   if(nx*aim[0]+nz*aim[1]>.12||d<1.6){target=s;best=d}
 }
 // A line-of-sight trial gets priority when the player faces it.
 if(id>0&&!S.trials.includes(id-1)){
   const t=trials[id-1],d=dist(p,t);
   if(d>.01&&d<(id===1?11:8)&&((t.x-p.x)*aim[0]+(t.z-p.z)*aim[1])/d>.68){target=t;best=d;}
 }
 if(target){aim[0]=(target.x-p.x)/best;aim[1]=(target.z-p.z)/best}
 if(id===0){
   gearCooldown=.48;swing=.27;buzz('pulse');sound(286,.22,.10);
   for(const [i,s] of spirits.entries()){
     let d=dist(p,s);if(s.calm||d>3.8||abs(H(s.x,s.z)-p.y)>3)continue;
     if(d<1.7||((s.x-p.x)*aim[0]+(s.z-p.z)*aim[1])/(d||1)>.08)damageMonster(s,i,2,1.18)
   }
 }else if(id===1){
   if(boomer)return;
   gearCooldown=.31;buzz('pulse');sound(610,.34,.10);
   boomer={x:p.x+aim[0],z:p.z+aim[1],y:p.y+1.1,dx:aim[0],dz:aim[1],age:0,returning:false,hits:new Set()};
 }else{
   if(S.bombStock<=0){toast('Refill storm bombs at a haven.',2);return}
   S.bombStock--;gearCooldown=.9;buzz('pulse');sound(410,.25,.1);
   bombs.push({x:p.x,z:p.z,y:p.y+1.1,dx:aim[0],dz:aim[1],age:0});persist();refreshGear()
 }
}
function damageMonster(s,i,power,knock=0,stun=0){
 if(s.calm)return;
 s.hp-=power;s.cd=.75;s.charge=s.lunge=0;s.hit=.28;s.stunned=max(s.stunned||0,stun);
 if(knock){const d=dist(s,player)||1;s.x+=(s.x-player.x)*knock/d;s.z+=(s.z-player.z)*knock/d}
 flare(s.x,max(0,H(s.x,s.z))+1,s.z,0xffcf72,16);
 sound(190+power*80,.25,.11);
 if(s.hp<=0){s.calm=1;if(!S.cleared.includes(i))S.cleared.push(i);heal(1);chord();toast('Monster released · +1 heart',2);persist()}
}
function solveTrial(i){
 if(S.trials.includes(i))return;
 S.trials.push(i);heal(maxHP());chord();toast(trials[i].name+' opened · Hearts restored',3);persist()
}
function updateCombat(dt){
 gearCooldown=max(0,gearCooldown-dt);swing=max(0,swing-dt);
 const p=player;
 if(boomer){
   const b=boomer;b.age+=dt;
   if(!b.returning&&b.age>.75){b.returning=true;b.hits.clear()}
   if(b.returning){
     const d=dist(b,p);
     if(d<1||b.age>3.2){boomer=null;sound(775,.13,.065)}
     else {b.dx=(p.x-b.x)/d;b.dz=(p.z-b.z)/d;}
   }
   if(boomer){
     b.x+=b.dx*dt*(b.returning?19:15);b.z+=b.dz*dt*(b.returning?19:15);b.y=mix(b.y,max(-.2,H(b.x,b.z))+1.25,min(1,dt*7));
     for(const [i,s] of spirits.entries())if(!s.calm&&!b.hits.has(i)&&dist(s,b)<1.72&&abs(H(s.x,s.z)+1.2-b.y)<3){b.hits.add(i);damageMonster(s,i,1,.3,1.7)}
     if(dist(b,trials[0])<2.2)solveTrial(0);
   }
 }
 for(const b of bombs){
   b.age+=dt;
   if(b.age<.38){b.x+=b.dx*dt*12;b.z+=b.dz*dt*12; b.y=max(-.1,H(b.x,b.z))+.35+sin(b.age/.38*PI)*1.8;}
   else b.y=max(-.1,H(b.x,b.z))+.34;
   if(b.age>=1.35){
     bursts.push({x:b.x,z:b.z,y:b.y,t:0});flare(b.x,b.y,b.z,0xffad55,36);buzz('hit');sound(102,.7,.22);
     for(const [i,s] of spirits.entries())if(!s.calm&&dist(s,b)<5.5&&abs(H(s.x,s.z)-b.y)<4)damageMonster(s,i,4,1.65,1);
     if(dist(b,trials[1])<5.5)solveTrial(1);
     if(dist(b,p)<3.2&&abs(p.y-b.y)<3)hit()
   }
 }
 bombs=bombs.filter(b=>b.age<1.35);
 for(const b of bursts)b.t+=dt;bursts=bursts.filter(b=>b.t<.55);
 if(S.gear.includes(2)&&S.bombStock<5&&fields.some(t=>dist(t,p)<8)){S.bombStock=5;persist();toast('Storm bomb pouch refilled',1.9)}
}
function drawGearObject(id,x,y,z,angle=0,scale=1){
 const P=(u,v,w)=>[x+scale*(u*cos(angle)+w*sin(angle)),y+scale*v,z+scale*(w*cos(angle)-u*sin(angle))];
 if(id===0){
   pole(P(0,-.5,0),P(0,.1,0),.09*scale,.08*scale,0xb07b43,6);
   pole(P(-.3,.1,0),P(.3,.1,0),.065*scale,.065*scale,0xe3aa58,6);
   pole(P(0,.1,0),P(0,1.07,0),.15*scale,.011*scale,0xd0f2f2,4);
   kind=4;gem(...P(0,.12,.12),.07*scale,.12*scale,0x7ee6ed);kind=1
 }else if(id===1){
   pole(P(-.52,.07,0),P(0,.1,.15),.12*scale,.11*scale,0xc18c49,6);
   pole(P(0,.1,.15),P(.33,.07,-.42),.11*scale,.075*scale,0xdea55a,6);
   kind=4;gem(...P(0,.15,.15),.09*scale,.1*scale,0x9ff8dd);kind=1
 }else{
   blob(x,y,z,.27*scale,.27*scale,.27*scale,0x30476a,8,6);
   kind=4;gem(x,y+.08*scale,z,.15*scale,.22*scale,0xffae57);kind=1
 }
}
function drawCombat(){
 if(!started)return;
 let c=nextCache();if(c&&dist(player,c)<80){
   let y=H(c.x,c.z);kind=1;box(c.x,y+.32,c.z,1.8,.65,1.8,0x5b5366);box(c.x,y+.68,c.z,1.4,.13,1.4,0xc0924d);
   kind=4;ring([c.x,y+.76,c.z],[1,0,0],[0,0,1],.76,.05,0xffd179,20);kind=1;
   drawGearObject(S.gear.length,c.x,y+1.62+.13*sin(time*2),c.z,time*.9,.83);
 }
 for(const [i,t] of trials.entries()){
   if(S.trials.includes(i)||!S.gear.includes(t.gear)||dist(player,t)>75)continue;
   const y=H(t.x,t.z);
   if(i===0){pole([t.x,y,t.z],[t.x,y+2.8,t.z],.12,.09,0x947043,7);pole([t.x,y+2.7,t.z],[t.x+.9,y+2.7,t.z],.08,.07,0xbfa264,6);blob(t.x+.9,y+2.26,t.z,.34,.48,.34,0xc99341);}
   else for(let j=0;j<7;j++){let a=j*T/7;gem(t.x+.7*cos(a),y+.55+sin(j*2)*.15,t.z+.7*sin(a),.36,.84,0x875fab)}
   kind=4;ring([t.x,y+.12,t.z],[1,0,0],[0,0,1],1.2,.06,0xf9da93,22);kind=1
 }
 if(boomer)drawGearObject(1,boomer.x,boomer.y,boomer.z,time*15,.9);
 for(const b of bombs){
   drawGearObject(2,b.x,b.y,b.z,time,1);
   if(b.age>.38){kind=4;ring([b.x,b.y-.16,b.z],[1,0,0],[0,0,1],3.2,.036+.024*sin(time*19),0xff9966,25);kind=1}
 }
 for(const b of bursts){
   kind=4;ring([b.x,b.y+.15,b.z],[1,0,0],[0,0,1],.8+9*b.t,.25*(1-b.t),0xffb863,40);blob(b.x,b.y+.1,b.z,.4+5*b.t,.45+2*b.t,.4+5*b.t,0xffb65f,9,5);kind=1
 }
 if(swing>0){
   const p=player, a=p.a+(1-swing/.27)*2.2-1.1;
   kind=4;for(let j=0;j<7;j++){let aa=a+j*.13;
   pole([p.x+sin(aa)*1.2,p.y+1,p.z-cos(aa)*1.2],[p.x+sin(aa)*2.2,p.y+1.04,p.z-cos(aa)*2.2],.04,.012,0xfff0ad,4)}
   kind=1
 }
}
