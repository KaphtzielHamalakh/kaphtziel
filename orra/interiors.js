// Walkable furnished rooms. The outdoors retain their original coordinates and simulation.
// A room stores its own local position; the save's x,z always remain a valid exterior point.
const buildings=[],buildingById=new Map();
let currentRoom=null,roomCooldown=0,returnYaw=0,returnPitch=-.29,returnZoom=6.25;
const roomKinds={
 cottage:{w:8.8,d:8.4,theme:'A quiet home'},
 bakery:{w:11,d:10,theme:'Bakery and mill'},
 harbour:{w:10.5,d:9.4,theme:'Harbour workshop'},
 pottery:{w:11,d:10,theme:'Pottery studio'},
 lantern:{w:10.5,d:9.8,theme:'Lamplighter’s workshop'},
 music:{w:11,d:10,theme:'Listening room'},
 clock:{w:10.7,d:9.7,theme:'Clockmaker’s workshop'},
 belfry:{w:8.8,d:9.5,theme:'Bell house'},
 tower:{w:8.2,d:9.2,theme:'Watchtower'},
 archive:{w:13,d:11.5,theme:'Tide archive'},
}
const craftNames=['Pella’s mill & bakery','Tor’s harbour mill','Annet’s pottery studio','Bren’s lantern workshop','Lio’s listening room','Eren’s clock workshop'];
const craftTypes=['bakery','harbour','pottery','lantern','music','clock'];
const homeNames=['Lantern cottage','Hearth cottage','Travellers’ cottage'];
function registerBuilding(id,name,type,x,z,r,color,town,faces=[0],surface=r-.15){
 const b={id,name,type,x,z,r,color,town,faces,surface,room:null,entry:null};
 buildings.push(b);buildingById.set(id,b);return b
}
function outsideClear(x,z){
 return H(x,z)>.35&&hypot(x,z)<301&&blocks.every(([bx,bz,r])=>hypot(x-bx,z-bz)>r+.39)
}
// Resolve a usable approach after trees, walls and every other collision circle are final.
// Doors are drawn on the selected exterior wall. Cottages already have front and back doors.
function finalizeDoors(){
 const oldSeed=seed;
 for(const b of buildings){
   const angles=b.faces.length?b.faces:Array.from({length:16},(_,i)=>i*T/16);
   let chosen=null;
   for(const a of angles){
     for(const extra of [.72,1.15,1.6,2.1]){
       let x=b.x+sin(a)*(b.r+extra),z=b.z+cos(a)*(b.r+extra);
       if(!outsideClear(x,z)||buildings.some(q=>q.entry&&dist(q.entry,{x,z})<1.5))continue;
       chosen={x,z,a};break
     }
     if(chosen)break
   }
   // For unusually close towers, a clear approach may be around the side. No unreachable doors.
   if(!chosen)for(let j=0;j<32;j++){
     let a=j*T/32,x=b.x+sin(a)*(b.r+1.75),z=b.z+cos(a)*(b.r+1.75);
     if(outsideClear(x,z)&&!buildings.some(q=>q.entry&&dist(q.entry,{x,z})<1.5)){chosen={x,z,a};break}
   }
   if(!chosen)continue;
   b.entry={x:chosen.x,z:chosen.z,y:H(chosen.x,chosen.z),a:chosen.a};
   const a=chosen.a,x=b.x+sin(a)*b.surface,z=b.z+cos(a)*b.surface,y=H(x,z);
   const w=b.type==='archive'?1.8:1.28,h=b.type==='archive'?3.15:2.3;
   // A timber lintel and soft amber threshold distinguish real entrances from windows.
   const P=(u,v,k)=>[x+u*cos(a)+k*sin(a),y+v,z-u*sin(a)+k*cos(a)];
   let old=kind;
   kind=11;box(...P(0,h*.48,.04),w,h,.14,0x654030,-a);
   for(const s of [-1,1])box(...P(s*(w*.5+.10),h*.51,.16),.18,h+.22,.2,0x8a5735,-a);
   box(...P(0,h+.1,.16),w+.43,.27,.23,0xc39353,-a);
   box(...P(w*.26,h*.46,.17),.12,.12,.11,0xffcc6e,-a);
   kind=10;box(...P(0,h+.35,.17),.33,.24,.15,0xf6c26a,-a);
   kind=11;box(chosen.x,b.entry.y+.03,chosen.z,1.34,.09,.84,0xb59365,-a);
   kind=4;box(chosen.x,b.entry.y+.085,chosen.z,.34,.018,.34,0xffd28c,-a);
   kind=old;
 }
 seed=oldSeed;if(data.length)stage.push(upload())
}
function makeRoom(b){
 const def=roomKinds[b.type],w=def.w,d=def.d,h=3.9,hw=w/2,hd=d/2;
 const tone=b.type==='cottage'?0xe5b978:0xb1a38a,woodDark=0x5c3b2d,woodWarm=0x9e6541,woodLight=0xbd8857,brass=0xe6b969;
 const room={...def,h,building:b,exit:{x:0,z:hd-.52},props:[],walls:[],mesh:null};
 const oldSeed=seed,oldKind=kind;
 // Room decoration is deterministic and does not consume the exterior RNG sequence.
 seed=([...(b.id)].reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0),713))>>>0;
 const plank=0x7b583c;
 kind=11;box(0,-.22,0,w+.30,.44,d+.30,0x584c41);
 kind=0;
 const rows=Math.ceil(d/.54);
 for(let i=0;i<rows;i++){
   const z=-hd+(i+.5)*d/rows;
   box(0,.012,z,w-.055,.034,d/rows-.035,tint(plank,.9+R()*.21));
   if(i%3===0)box(-hw+(i%5+1)*w/6,.036,z,.035,.017,d/rows-.08,0x44352a)
 }
 kind=11;
 // A border and central woven rug make each small house readable in cutaway view.
 const rw=min(3.9,w*.42),rd=min(3.35,d*.37),rz=.42;
 box(0,.055,rz,rw+.24,.027,rd+.24,0x593b3b);box(0,.074,rz,rw,.025,rd,b.color);
 for(let s of [-1,1]){
   box(s*(rw/2-.18),.091,rz,.14,.018,rd-.26,0xf6cf80);
   box(0,.091,rz+s*(rd/2-.17),rw-.32,.018,.12,0xf6cf80);
   for(let j=0;j<6;j++)box(-rw/2+.3+j*(rw-.6)/5,.089,rz+s*(rd/2+.14),.062,.023,.20,0xe9c691)
 }
 for(let k=0;k<3;k++)box(0,.102,rz,(rw*.43)*(1-k*.25),.02,(rw*.43)*(1-k*.25),k===1?0x442e39:0xe8bd6e,PI*.25);
 // Build furniture and interactable points together. Physical pieces block motion.
 function prop(x,z,a,c,name,lore){
   const p={x,z,a,c,name,lore};room.props.push(p);return p
 }
 function table(x,z,a=1.8,c=1.1,height=.92){
   box(x,height,z,a,.15,c,woodLight);
   for(let dx of [-1,1])for(let dz of [-1,1])box(x+dx*(a*.5-.13),(height-.13)/2,z+dz*(c*.5-.13),.13,height-.12,.13,woodDark);
 }
 function stool(x,z){
   cyl(x,.04,z,.115,.11,.43,woodDark,6);cyl(x,.47,z,.32,.30,.10,woodLight,8)
 }
 function chest(x,z,a=1.4,c=.74){
   box(x,.40,z,a,.73,c,woodDark);box(x,.81,z,a+.06,.15,c+.07,woodWarm);
   for(const s of [-1,1]) box(x+s*(a*.32),.49,z+c*.51,.06,.76,.035,brass);
   box(x,.59,z+c*.54,.16,.19,.06,brass)
 }
 function shelf(x,z,a=2.8,height=2.3){
   box(x,height/2,z,a,height,.18,woodDark);
   for(const s of [-1,1])box(x+s*(a/2-.08),height/2,z+.27,.16,height,.57,woodWarm);
   for(let y of [.25,.92,1.58,height-.10])box(x,y,z+.26,a,.11,.63,woodLight)
 }
 function pot(x,y,z,r=.28,color=0xaa613d){
   cyl(x,y,z,r*.58,r*.9,r*.28,color,8);blob(x,y+r*.65,z,r,r*.58,r,color,8,4);cyl(x,y+r*.95,z,r*.67,r*.6,r*.18,0x68412c,8)
 }
 function lamp(x,y,z){
   cyl(x,y,z,.11,.10,.13,brass,7);cyl(x,y+.12,z,.05,.05,.19,woodDark,6);cyl(x,y+.31,z,.18,.16,.08,brass,7);
   kind=10;cyl(x,y+.39,z,.12,.10,.24,0xffc65a,7);kind=11;cyl(x,y+.63,z,.20,.04,.11,brass,8)
 }
 function books(x,y,z,n=5){
   for(let j=0;j<n;j++){let k=[0x964f45,0x4d7473,0xc29a55,0x6b5a82][j%4],ht=.27+.14*R();
     box(x+j*.18,y+ht/2,z,.14,ht,.31,k);box(x+j*.18,y+ht*.14,z+.164,.10,.035,.015,brass)
   }
 }
 function hearth(x,z){
   box(x,.31,z,2.25,.55,1.1,0x8c7b68);box(x,1.26,z-.38,2.24,2.1,.45,0x9c8b70);
   for(let s of [-1,1])box(x+s*.79,.92,z+.05,.61,1.47,.8,0x766861);
   box(x,1.67,z+.02,2.3,.18,1,0xb6a289);
   box(x,2.45,z-.36,1.10,1.45,.61,0x9c8b70);box(x,.61,z+.08,1.1,.51,.65,0x312e2d);
   for(let s of [-1,1])box(x+s*.12,.38,z+.39,.51,.10,.12,0x392922,s*.45);
   kind=4;blob(x,.56,z+.38,.28,.36,.18,0xf59638,5,3);blob(x,.58,z+.46,.12,.22,.12,0xffdb74,6,3);kind=11
 }
 function bed(x,z){
   box(x,.27,z,1.45,.43,2.75,woodDark);box(x,.55,z,1.35,.27,2.56,0xffecce);
   box(x,.72,z+.48,1.43,.17,1.65,b.color);box(x,.75,z+.48,1.43,.05,.11,brass);
   box(x,.77,z-.89,.95,.21,.47,0xffedcf);box(x,.83,z-1.35,1.56,1.03,.12,woodWarm)
 }
 function desk(x,z,a=2.1,c=.95){
   table(x,z,a,c,.98);box(x,.54,z-c*.37,a-.13,.68,.13,woodDark);box(x,.82,z+c*.46,a-.15,.22,.12,woodWarm);
   box(x,.87,z+c*.535,.15,.075,.06,brass)
 }
 function gearwheel(x,y,z,r=.63,col=0xba914c){
   ring([x,y,z],[1,0,0],Y,r,.13,col,24);
   for(let j=0;j<8;j++){let a=j*T/8;
     pole([x,y,z],[x+sin(a)*r*.92,y+cos(a)*r*.92,z],.037,.043,col,5);
     box(x+sin(a)*r,y+cos(a)*r,z,.16,.15,.14,col,a)
   }
   cyl(x,y-.09,z,.12,.12,.18,col,8)
 }
 // Each kind has furnishings, walkways and a few little world details (no quest changes).
 if(b.type==='cottage'){
   hearth(0,-hd+1.02);prop(0,-hd+1.02,2.3,1.38,'Warm hearth','A small fire keeps the sea damp out of the timber. Someone has left dry kindling for the next visitor.');
   bed(-hw+1.04,-.72);prop(-hw+1.04,-.72,1.56,2.78,'Woven blanket','The blanket is woven in the colours of '+b.town+'. Its edges have been carefully mended.');
   shelf(hw-1.7,-hd+.44,2.35,2.05);books(hw-2.58,.98,-hd+.7,6);pot(hw-.7,1.65,-hd+.66,.23,b.color);
   prop(hw-1.7,-hd+.57,2.42,1.03,'Household shelf','Pressed flowers, a few well-loved books, and a bowl of shells record ordinary days on Orra.');
   const tx=hw-1.36,tz=hd-2.3;table(tx,tz,1.64,1);lamp(tx,.99,tz);pot(tx+.4,.99,tz-.15,.17,0x557f79);
   stool(tx-.95,tz);prop(tx,tz,1.74,1.27,'Evening table','Two places are set at the table. The amber lantern is still burning.');
 }else if(b.type==='bakery'){
   hearth(-hw+1.43,-hd+1.24);prop(-hw+1.43,-hd+1.24,2.4,1.45,'Bakery oven','Warm stone carries the scent of fresh bread and honey. The mill still turns on the hill.');
   table(0,-hd+2.02,3.3,1.34);
   for(let j=0;j<5;j++)blob(-1.25+j*.59,1.13,-hd+2.02,.24,.18,.32,0xd4964c,8,4);
   pot(1.22,1.04,-hd+2.45,.19,0xcba86f);prop(0,-hd+2.02,3.4,1.55,'Baker’s bench','Flour dusts the bench beside five golden loaves. Pella’s work supplies the village.');
   shelf(hw-1.75,-hd+.45,2.5);for(let i=0;i<3;i++)pot(hw-2.55+i*.80,.97,-hd+.71,.30,0xd7bc87);
   prop(hw-1.75,-hd+.6,2.65,1.04,'Grain & flour','Clay storage jars hold rye, wheat and seeds saved for spring.');
   table(-hw+1.13,.97,1.4,2.4,1.02);gearwheel(-hw+1.13,1.42,1,.66);prop(-hw+1.13,.97,1.57,2.54,'Mill gears','The wooden teeth turn in time with the windmill outside.');
 }else if(b.type==='harbour'){
   table(0,-hd+1.25,3.6,1.45);
   for(const s of [-1,1])pole([-1.38,1.17,-hd+1.25],[1.42,1.05,-hd+1.25+s*.48],.11,.14,woodWarm,6);
   ring([-.25,1.05,-hd+1.4],[1,0,0],[0,0,1],.48,.08,0xdbc79a,24);prop(0,-hd+1.25,3.72,1.6,'Boatyard bench','A half-built model boat shows how the harbour repairs its fishing craft.');
   chest(-hw+1.12,-1.0,1.42,1.25);prop(-hw+1.12,-1.0,1.56,1.43,'Rope chest','Spare ropes, brass fastenings and weathered canvas are neatly coiled inside.');
   desk(hw-1.28,-.84,1.60,1.17);box(hw-1.28,1.085,-.9,1.15,.035,.75,0xe8d5a8);box(hw-1.28,.1+1.02,-.9,.58,.035,.48,0x6f9b9a);
   lamp(hw-1.76,1.07,-1.12);prop(hw-1.28,-.84,1.75,1.3,'Tide chart','Ink traces the changing passages through the shallows, and notes mark the safest crossings.');
 }else if(b.type==='pottery'){
   table(0,-hd+1.34,3.75,1.4);for(let j=0;j<5;j++)pot(-1.45+j*.69,1.05,-hd+1.35,.21+.05*(j%2),j%2?0x6795bc:0xcd8957);
   prop(0,-hd+1.34,3.87,1.53,'Glazing bench','Little bowls dry side by side. Every glaze has a slightly different colour.');
   cyl(-hw+1.29,.06,-.4,.57,.48,.76,woodDark,9);cyl(-hw+1.29,.81,-.4,.63,.63,.12,woodLight,12);pot(-hw+1.29,.93,-.4,.29,0xc88861);
   prop(-hw+1.29,-.4,1.37,1.38,'Potter’s wheel','Fresh clay waits on the wheel. The potter has left a water dish and a handful of tools.');
   hearth(hw-1.53,-.24);prop(hw-1.53,-.24,2.27,1.37,'Kiln','Warm bricks surround the opening. It takes time for a bowl to cool enough to touch.');
 }else if(b.type==='lantern'){
   table(0,-hd+1.4,3.5,1.35);for(let j=0;j<4;j++)lamp(-1.2+j*.8,1.0,-hd+1.4);
   prop(0,-hd+1.4,3.64,1.5,'Lantern bench','Glass lanterns have been cleaned and filled. The light in each is a tiny point of warmth.');
   shelf(-hw+1.6,-.8,2.15);for(let j=0;j<3;j++){pot(-hw+.95+j*.64,.97,-.53,.22,0x657b81);lamp(-hw+.95+j*.64,1.64,-.5)}
   prop(-hw+1.6,-.8,2.32,1.09,'Lightkeepers’ supplies','Oil jars and lantern frames are sorted for maintenance trips along the ridge.');
   desk(hw-1.22,-.35,1.56,.9);lamp(hw-1.22,1.06,-.45);books(hw-1.7,1.06,-.47,4);
   prop(hw-1.22,-.35,1.73,1.12,'Watch ledger','Each careful entry in the ledger marks a lamp checked, cleaned, or relit.');
 }else if(b.type==='music'){
   // Quiet instrument models and an archive; no new synthesized soundtrack.
   table(0,-hd+1.5,3.3,1.12);
   for(let j=0;j<5;j++)box(-1.25+j*.63,1.12,-hd+1.5,.42,.12,.63-j*.055,[0x9d6d41,0xd9ab68][j%2]);
   for(const s of [-1,1])stool(1.1*s,-hd+2.45);
   prop(0,-hd+1.5,3.42,1.28,'Wooden chimes','Different lengths of polished wood hold different tones. In the quiet room, even footsteps are noticeable.');
   shelf(-hw+1.6,-.2,2.25,2.18);books(-hw+.64,.97,.06,7);pot(-hw+2.24,1.62,.05,.20,0x599aaa);
   prop(-hw+1.6,-.2,2.39,1.0,'A shelf of songs','Each slim folio records a tune from a different shore. A ribbon marks one still being learned.');
   table(hw-1.10,-.3,1.5,1.65);lamp(hw-1.10,.99,-.3);
   prop(hw-1.10,-.3,1.63,1.82,'Listening place','A simple seat looks towards the window. The room asks nothing except a little time.');
 }else if(b.type==='clock'){
   desk(0,-hd+1.35,3.35,1.37);for(let j=0;j<3;j++)gearwheel(-.91+j*.92,1.43,-hd+1.29,.42+.06*j);
   lamp(1.2,1.06,-hd+1.35);prop(0,-hd+1.35,3.48,1.5,'Clockmaker’s bench','Tiny gears wait beside a dismantled clock. Their fine teeth must meet precisely.');
   for(let s of [-1,1]){let x=s*(hw-1.15);box(x,1.38,-.48,1.32,2.64,.75,woodDark);
     box(x,2.0,-.04,1.03,1.04,.1,0xd9c38f);gearwheel(x,2.0,.055,.39);pole([x,2.0,.08],[x+.21*s,2.27,.08],.025,.025,0x423c30,4);
     prop(x,-.48,1.48,1.04,s<0?'Longcase clock':'Harbour clock','The clock’s pendulum marks the passage of the day, one steady swing at a time.')
   }
 }else if(b.type==='belfry'){
   table(0,-hd+1.6,3.4,1.2);for(let j=0;j<3;j++){let x=-.96+j*.96;cyl(x,1.08,-hd+1.6,.34,.16,.60,brass,10);cyl(x,1.05,-hd+1.6,.38,.38,.08,0xe1ae55,10)}
   prop(0,-hd+1.6,3.55,1.48,'Handbells','Small practice bells rest on the table. The tower’s great bell remains outside above the square.');
   for(let j=0;j<4;j++){box(-hw+1.12,.35+j*.40,-.96,1.35,.18,.89,woodWarm);box(-hw+.69,.69+j*.40,-.96,.12,.62,.89,woodDark)}
   prop(-hw+1.12,-.96,1.52,1.08,'Bell stair','Wooden steps lead upwards to the bell chamber, which is maintained by the town’s keeper.');
   chest(hw-1.30,.06,1.55,1.2);prop(hw-1.30,.06,1.65,1.36,'Keeper’s chest','Soft cleaning cloths and a roll of rope keep the bell in good repair.');
 }else if(b.type==='tower'){
   desk(0,-hd+1.30,2.75,1.25);box(0,1.06,-hd+1.25,2.05,.05,.9,0xe0ce9b);lamp(.98,1.07,-hd+1.7);
   prop(0,-hd+1.30,2.9,1.4,'Watch map','The watch has marked landmarks on the coast and the routes that remain above the water.');
   for(let j=0;j<5;j++)box(-hw+.95,.33+j*.4,-.3,1.2,.21,.78,woodWarm);
   prop(-hw+.95,-.3,1.36,.97,'Lookout stair','The staircase rises toward the watch post. The stone walls keep the wind at bay.');
   chest(hw-1.09,.13,1.35,.95);prop(hw-1.09,.13,1.55,1.08,'Watch supplies','A wool coat, spare lantern and folded cloth wait for the next shift.');
 }else{
   desk(0,-hd+1.43,4.0,1.38);for(let j=0;j<3;j++)gearwheel(-1.2+j*1.15,1.44,-hd+1.46,.47+.08*j);lamp(1.65,1.06,-hd+1.4);
   prop(0,-hd+1.43,4.15,1.55,'Tide diagrams','Old diagrams describe the motion of tides, wind and counterweights. Their annotations belong to many different keepers.');
   for(const s of [-1,1]){let x=s*(hw-1.8);shelf(x,-.56,2.7,2.62);books(x-1.05,.98,-.31,8);books(x-1.05,1.64,-.31,7);
     prop(x,-.56,2.86,1.06,s<0?'Archive of maps':'Records of the shore','These worn volumes trace the long work of living alongside the sea. Some pages have been written over many times.')
   }
 }
 // A floor pad and illuminated lintel unmistakably mark the exit.
 kind=11;box(0,.05,hd-.63,1.7,.035,1.14,0x634331);kind=4;box(0,.082,hd-.63,1.23,.027,.13,0xffce78);kind=11;
 room.mesh=upload();
 // Exterior-facing wall meshes are omitted only when they would hide the hero. No roof.
 function wallMesh(side){
   const isX=side==='east'||side==='west',positive=side==='east'||side==='south';
   const span=isX?d:w;
   const P=(u,v,k=0)=>isX?[(positive?hw:-hw)+(positive?-k:k),v,u]:[u,v,(positive?hd:-hd)+(positive?-k:k)];
   function slab(u,v,along,vertical,thickness,col,k=0){box(...P(u,v,k),isX?thickness:along,vertical,isX?along:thickness,col)}
   const door=side==='south',window=side!=='north'&&!door;
   if(door){
     for(const s of [-1,1])slab(s*(span*.25+.41),h/2,span/2-.82,h,.18,tone);
     slab(0,3.24,1.65,1.32,.18,tone);slab(0,1.22,1.58,2.45,.17,woodDark,.14);
     for(const s of [-1,1])slab(s*.87,1.32,.19,2.77,.25,woodWarm,.19);
     slab(0,2.65,2.05,.19,.30,brass,.20);kind=10;slab(0,2.91,.38,.27,.13,0xffcf79,.26);kind=11;
     slab(.57,1.16,.13,.15,.14,brass,.29);
   }else if(window){
     for(const s of [-1,1])slab(s*(span*.25+.73),h/2,span/2-1.45,h,.18,tone);
     slab(0,.72,2.9,1.44,.18,tone);slab(0,3.52,2.9,.76,.18,tone);
     slab(0,2.14,2.9,1.40,.14,0x657a7b,.05);kind=10;slab(0,2.14,2.63,1.21,.08,0x9bc2bc,.18);kind=11;
     for(const s of [-1,1]){slab(s*1.4,2.14,.18,1.6,.19,woodDark,.23);slab(0,2.14+s*.71,2.98,.16,.21,woodDark,.23)}
     slab(0,2.14,.075,1.37,.11,woodWarm,.25);slab(0,2.14,2.65,.075,.11,woodWarm,.25);
     slab(0,1.36,3.03,.18,.44,woodLight,.29)
   }else{slab(0,h/2,span,h,.18,tone)}
   slab(0,.20,span,.29,.23,woodDark,.12);slab(0,h-.16,span,.31,.25,woodDark,.12);
   for(const s of [-1,1]){slab(s*(span/2-.12),h/2,.23,h,.24,woodDark,.14)}
   room.walls.push({side,mesh:upload()})
 }
 for(const side of ['north','east','south','west'])wallMesh(side);
 kind=oldKind;seed=oldSeed;return room
}
function roomWalkable(r,x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z)||abs(x)>r.w*.5-.33||abs(z)>r.d*.5-.33)return false;
 return !r.props.some(p=>abs(x-p.x)<p.a*.5+.29&&abs(z-p.z)<p.c*.5+.29)
}
function nearestDoor(p,maxDist=3.9){
 let best=null,d=maxDist;for(const b of buildings){if(!b.entry)continue;let t=dist(p,b.entry);
  if(t<d&&abs(p.y-b.entry.y)<2.6){best=b;d=t}}
 return best
}
function clearRoom(){
 currentRoom=null;roomCooldown=0;action=null;$('hud').classList.remove('indoors');$('roomExit').hidden=true;
}
function outsidePosition(){return currentRoom?.building.entry||player}
function enterBuilding(b,restore=false){
 if(!b?.entry||currentRoom||!started||(!restore&&(mode!=='play'||clock<roomCooldown)))return;
 const r=b.room??(b.room=makeRoom(b));
 returnYaw=yaw;returnPitch=pitch;returnZoom=zoom;currentRoom=r;
 const x=restore&&roomWalkable(r,S.rx,S.rz)?S.rx:0;
 const z=restore&&roomWalkable(r,S.rx,S.rz)?S.rz:r.d*.5-1.1;
 Object.assign(player,{x,z,y:.05,a:restore?S.ryaw||0:0,vy:0,air:false,glide:false,swim:false,move:0,stam:player.stam});
 yaw=restore&&Number.isFinite(S.ryaw)?S.ryaw:0;pitch=-.53;zoom=5.4;
 releasePad();held={};drag=null;followers=[];roll=recover=0;near=null;hurt=flash=0;pulses=[];glints=[];clearThrown();action=null;
 $('hud').classList.add('indoors');$('roomExit').hidden=false;$('roomExit').textContent=b.name+' · Leave ↗';$('roomExit').setAttribute('aria-label','Leave '+b.name);
 $('prompt').hidden=true;$('guide').hidden=true;$('battle').hidden=true;
 roomCooldown=clock+.3;
 if(!restore){toast(b.town+' · '+b.name,2.5);buzz('success');sound(505,.28,.055)}
 persist();drawMap(radar,true)
}
function leaveBuilding(){
 if(!currentRoom||mode!=='play')return;
 const q=currentRoom.building.entry;
 clearRoom();warp(q);yaw=returnYaw;pitch=returnPitch;zoom=returnZoom;player.a=q.a;
 releasePad();held={};drag=null;roomCooldown=clock+.5;action=null;$('prompt').hidden=true;
 toast('Back outside',1.3);sound(402,.25,.045);persist();drawMap(radar,true)
}
function roomPersistFields(){
 if(!currentRoom)return {x:player.x,z:player.z,yaw,room:'',rx:0,rz:0,ryaw:0};
 return {x:currentRoom.building.entry.x,z:currentRoom.building.entry.z,yaw:returnYaw,room:currentRoom.building.id,rx:player.x,rz:player.z,ryaw:yaw}
}
function restoreBuilding(){
 const b=buildingById.get(S.room);if(!b?.entry)return false;
 enterBuilding(b,true);return !!currentRoom
}
function tickInterior(){
 const r=currentRoom;if(!r)return;
 const p=player;
 let text='',fn=null,best=2.05;
 if(dist(p,r.exit)<2.20){text='Leave '+r.building.name;fn=leaveBuilding;best=0}
 for(const item of r.props){
   const dx=max(0,abs(p.x-item.x)-item.a/2),dz=max(0,abs(p.z-item.z)-item.c/2),d=hypot(dx,dz);
   if(d<best){best=d;text='Examine '+item.name.toLowerCase();fn=()=>talk(item.name,item.lore,[['Continue exploring',back]],r.building.name)}
 }
 action=clock<roomCooldown?null:fn;
 $('prompt').hidden=!action;if(action)$('prompt').textContent=text
}
function advanceInterior(dt){
 const r=currentRoom,p=player;
 clock+=dt;S.seconds+=dt;
 yaw+=((held.ArrowRight?1:0)-(held.ArrowLeft?1:0))*dt*1.92;
 pitch=clamp(pitch+((held.ArrowUp?1:0)-(held.ArrowDown?1:0))*dt*1.18,-.82,-.25);
 let [dx,dz]=dir(),moving=hypot(dx,dz)>.05;
 let fast=(pad.sprint||held.ShiftLeft||held.ShiftRight)&&moving&&p.stam>.02,v=fast?6.3:4.2;
 if(moving){const a=atan2(dx,-dz);p.a+=tauDiff(a-p.a)*min(1,dt*14)}
 const x=clamp(p.x+dx*v*dt,-r.w*.5+.37,r.w*.5-.37),z=clamp(p.z+dz*v*dt,-r.d*.5+.37,r.d*.5-.37);
 let ox=p.x,oz=p.z;
 if(roomWalkable(r,x,p.z))p.x=x;if(roomWalkable(r,p.x,z))p.z=z;
 const actual=hypot(p.x-ox,p.z-oz)>.002;
 p.move=mix(p.move,actual?1:0,min(1,dt*13));if(actual)p.walk+=dt*(fast?13:9);
 p.air=false;p.y=.05;p.vy=0;p.swim=p.glide=false;
 p.stam=clamp(p.stam+(fast&&actual?-.07:.20)*dt);
 cool=max(0,cool-dt);burst=max(0,burst-dt);recover=max(0,recover-dt);hurt=max(0,hurt-dt);flash=max(0,flash-2.5*dt);
 slow=max(0,slow-dt);big=max(0,big-dt);pulse=max(0,pulse-dt*1.8);
 near=null;
 if(clock>saveTime){saveTime=clock+4;persist()}
 if(clock>nextHUD){nextHUD=clock+.08;tickInterior();drawMap(radar,true)}
}
function followInterior(){
 const p=player;
 const v=clamp(pitch,-.82,-.25),l=clamp(zoom,3.8,6.8),focus=1.1;
 camera([p.x-sin(yaw)*l*cos(v),focus-l*sin(v),p.z+cos(yaw)*l*cos(v)],yaw,v+.02,innerWidth<innerHeight?1.21:1.03)
}
function indoorThings(){
 figure(player,player.a)
}
function renderInterior(center){
 const r=currentRoom,day=night,twilight=dusk;
 // Warm, daylight-independent interior lighting and a cutaway when the camera is behind a wall.
 night=0;dusk=.09;
 const walls=r.walls.filter(({side})=>side==='north'?eye[2]>-r.d*.5+.20:side==='south'?eye[2]<r.d*.5-.20:side==='east'?eye[0]<r.w*.5-.20:eye[0]>-r.w*.5+.20);
 G.enable(G.DEPTH_TEST);G.depthFunc(G.LEQUAL);G.bindFramebuffer(G.FRAMEBUFFER,fb);G.viewport(0,0,size,size);G.clear(G.DEPTH_BUFFER_BIT);uniforms(shadow,center);
 draw(r.mesh);for(const w of walls)draw(w.mesh);draw(live);
 G.bindFramebuffer(G.FRAMEBUFFER,null);G.viewport(0,0,C.width,C.height);G.clearColor(.042,.085,.099,1);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
 uniforms(world,center);draw(r.mesh);for(const w of walls)draw(w.mesh);draw(live);
 night=day;dusk=twilight
}
function drawRoomMap(ctx){
 const r=currentRoom,p=player,W=ctx.canvas.width,f=W/(max(r.w,r.d)+2.2);
 ctx.save();ctx.clearRect(0,0,W,W);ctx.fillStyle='#14363f';ctx.fillRect(0,0,W,W);
 ctx.translate(W/2,W/2);ctx.scale(f,f);
 ctx.fillStyle='#8a6548';ctx.fillRect(-r.w/2,-r.d/2,r.w,r.d);
 ctx.strokeStyle='#edc68c';ctx.lineWidth=.13;ctx.strokeRect(-r.w/2,-r.d/2,r.w,r.d);
 ctx.fillStyle='#c58f51';for(const o of r.props)ctx.fillRect(o.x-o.a/2,o.z-o.c/2,o.a,o.c);
 ctx.fillStyle='#ffe1a1';ctx.fillRect(-.65,r.d/2-.35,1.3,.32);
 ctx.translate(p.x,p.z);ctx.rotate(yaw);ctx.beginPath();ctx.moveTo(0,-.49);ctx.lineTo(.37,.34);ctx.lineTo(0,.20);ctx.lineTo(-.37,.34);ctx.closePath();
 ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#213a42';ctx.lineWidth=.07;ctx.stroke();ctx.restore()
}
