const towns=[
 ['Honeywind','Pella','Baker','Dāna','Generosity',-40,96,7,0xd04a25,'The last loaf'],
 ['Greyhaven','Tor','Harbour warden','Śīla','Ethical conduct',-156,37,3,0x2187a3,'The borrowed boat'],
 ['Copperwood','Annet','Potter','Kṣānti','Patience',-135,-115,19,0xb34026,'Two blue bowls'],
 ['Cloudpass','Bren','Lamplighter','Vīrya','Joyful effort',-18,-203,40,0x435081,'A line of lights'],
 ['Stillwater','Lio','Song keeper','Dhyāna','Meditation',140,-95,12,0x935080,'An answer from afar'],
 ['Sunspire','Eren','Clockmaker','Prajñā','Wisdom',157,81,22,0x148374,'Where sound lives'],
 ['Crown of Tides','Nemi','Your sister','','Tide engine',33,-71,26,0x229cba,'The other shore']
].map(([name,npc,role,skt,virt,x,z,h,color,title],i)=>({name,npc,role,skt,virt,x,z,h,color,title,i}));
const origin={x:0,z:155,h:29,name:'Larkrise'},fields=[...towns,origin],dist=(a,b)=>hypot(a.x-b.x,a.z-b.z),locations=[
 {x:-76,z:119,name:'Old orchard'}, {x:-128,z:15,name:'The wreck'},
 {x:-46,z:-177,name:'West lamp'},{x:-7,z:-151,name:'South lamp'},{x:29,z:-177,name:'East lamp'},
 {x:80,z:107,name:'The first boat'},{x:-219,z:-36,name:'The shell archive'},{x:147,z:-202,name:'The sunken choir'}
];
let blocks=[],mills=[],trees=[],fruit=[],spirits=[];
function grid(x,z){return (x+320)+(z+320)*641}
let heights=new Float32Array(641*641),road=new Float32Array(641*641).fill(50);
function interp(gridVal,x,z){
 x=clamp(x,-319.99,319.99);z=clamp(z,-319.99,319.99);
 let a=floor(x),b=floor(z),u=x-a,v=z-b,i=grid(a,b);
 return mix(mix(gridVal[i],gridVal[i+1],u),mix(gridVal[i+641],gridVal[i+642],u),v)
}
const H=(x,z)=>interp(heights,x,z);
function no(x,z){let a=floor(x),b=floor(z),u=sm(0,1,x-a),v=sm(0,1,z-b),i=a+b*256;return mix(mix(noise[i&65535],noise[i+1&65535],u),mix(noise[i+256&65535],noise[i+257&65535],u),v)/255}
function raw(x,z){
 let d=hypot(x,z),r=hypot(x-4,(z-3)*1.19);
 let g=no(x/49,z/49),m=no(x/16,z/16),n=no(x/6,z/6);
 let coast=min(256+g*43+12*sin(atan2(x,z)*7)-d,r-108+23*(m-.4)+12*sin(atan2(x,z)*5));
 let h=5+17*g+4*m+1.2*n+11*sin(x*.039)*cos(z*.027);
 h+=33*sm(-85,-218,z)+18*sm(192,247,abs(x));
 h=mix(-9,h,sm(-14,42,coast));
 h=max(h,29-1.06*hypot(x-2,z-154)+g*4);
 for(let p of fields){let l=hypot(x-p.x,z-p.z),f=p===origin?5:p.i===6?15:14;h=mix(h,p.h,1-sm(f,f+(p===origin?26:p.i===6?30:23),l))}
 for(let p of locations){let l=hypot(x-p.x,z-p.z);if(l<12)h=mix(h,max(2,h),1-sm(4,12,l))}
 return h
}
function path(...pts){
 for(let i=1;i<pts.length;i++){
 let [ax,az]=pts[i-1],[bx,bz]=pts[i],n=Math.ceil(hypot(bx-ax,bz-az)*1.5);
 for(let j=0;j<=n;j++){
 let x=mix(ax,bx,j/n),z=mix(az,bz,j/n);
 for(let a=floor(x)-5;a<=x+5;a++)for(let b=floor(z)-5;b<=z+5;b++){
 let k=grid(a,b);road[k]=min(road[k],hypot(x-a,z-b))}
 }}}
function ground(x,z,h,rd,steep){
 let c=blend(0x398055,0xa2c845,no(x*.052,z*.052)*.94);
 c=blend(c,0xc9d951,.44*no(x*.19,z*.19));
 let autumn=sm(-45,-115,z)*sm(-44,-103,x);
 c=blend(c,0xde9142,autumn*.68);c=blend(c,0x678d8e,sm(27,46,h));c=blend(c,0xe5f5f4,sm(35,44,h+3*no(x/9,z/9)));
 if(steep>.56)c=blend(c,blend(0x565369,0x9c9986,no(x*.12,z*.12)),sm(.56,1.5,steep));
 c=blend(0xe7c887,c,sm(.55,2.4,h));
 return blend(c,tint(0xdab26e,.9+no(x*.39,z*.39)*.17),.95*(1-sm(1.05,2.4,rd+.67*no(x*.8,z*.8)))*sm(.1,1,h))
}
function terrain(){
 for(let x=-320;x<=320;x++)for(let z=-320;z<=320;z++)heights[grid(x,z)]=raw(x,z);
 path([0,155],[-7,147],[-18,139],[-21,126],[-34,117],[-40,96],[-67,95],[-100,80],[-123,78],[-156,37],[-173,4],[-154,-39],[-166,-75],[-135,-115],[-82,-161],[-18,-203],[55,-173],[98,-123],[140,-95],[158,-61],[133,-20],[144,45],[157,81],[117,130],[70,137],[44,162],[0,155]);
 path([-40,96],[-76,119]);path([-156,37],[-128,15]);path([55,-173],[33,-125],[33,-71]);path([-46,-177],[-7,-151],[29,-177]);
 for(let a=-320;a<320;a+=80)for(let b=-320;b<320;b+=80){
 let step=abs(a+40)>235||abs(b+40)>235?2:1;
 for(let x=a;x<a+80;x+=step)for(let z=b;z<b+80;z+=step){
 let k=grid(x,z),h=heights[k],u=heights[k+step],v=heights[k+step*641],m=heights[k+step*642];
 if(max(h,u,v,m)<-.55)continue;
 let A=[x,h,z],B=[x+step,u,z],D=[x,v,z+step],E=[x+step,m,z+step],i=[k,k+step,k+step*641,k+step*642];
 let colors=i.map((q,j)=>{let X=x+(j%2)*step,Z=z+(j>1?step:0);return ground(X,Z,heights[q],road[q],.5*hypot(heights[q+1]-heights[q-1],heights[q+641]-heights[q-641])||0)});
 let n=norm(cross(sub(D,A),sub(B,A))),n2=norm(cross(sub(B,E),sub(D,E)));
 put(A,n,colors[0],0);put(D,n,colors[2],0);put(B,n,colors[1],0);put(E,n2,colors[3],0);put(B,n2,colors[1],0);put(D,n2,colors[2],0)
 }
 if(data.length)stage.push(Object.assign(upload(),{loc:[a+40,b+40]}))
 }
 function sea(x,z){put([x,.015,z],Y,[H(x,z),0,0],2)}
 for(let x=-460;x<460;x+=4)for(let z=-460;z<460;z+=4){
 if(H(x,z)>8&&abs(x)<288&&abs(z)<288)continue;
 sea(x,z);sea(x,z+4);sea(x+4,z);sea(x+4,z);sea(x,z+4);sea(x+4,z+4)}
 stage.push(Object.assign(upload(),{skip:true}));
 // jagged distant mountain chain
 for(let j=0;j<115;j++){
 let a=j*2.4,r=340+R()*111,x=r*sin(a),z=r*cos(a),w=42+R()*71,h=48+R()*106;
 let prev;
 for(let i=0;i<=10;i++){
 let arr=[],p=i/10;
 for(let s=0;s<23;s++){
 let f=T*s/23,l=w*(1-p)*(.73+.37*sin(s*34+j)+R()*.2);
 arr.push([x+l*cos(f)+w*p*.22,-5+p*h+(R()-.5)*11,z+l*sin(f)])}
 if(prev)for(let s=0;s<23;s++){let k=(s+1)%23;
 let c=arr[s][1]>83+R()*26?0xe7f4ff:arr[s][1]>55?0x738397:0x3b7987;
 tri(prev[s],arr[s],prev[k],c);tri(arr[s],arr[k],prev[k],c)}
 prev=arr}
 }
 stage.push(Object.assign(upload(),{skip:true}))
}
function tree(x,z,s,style=0){
 if(z>114&&z<137&&abs(x-(z-155)*.654)<6)x+=9;
 let y=H(x,z)-.35,wood=0x654434;
 if(style===1){
 cyl(x,y,z,.23*s,.07*s,6*s,wood,5);
 for(let i=0;i<4;i++)cyl(x,y+(1.5+i*1.02)*s,z,(2.03-i*.33)*s,.04,3.15*s,tint(0x19685d,.72+i*.15),8)
 }else{
 let f=R()*2-1;
 pole([x,y,z],[x+f*s,y+4.6*s,z],.44*s,.17*s,wood);
 let c=style===2?[0xf08524,0xd9471d,0xffb524][floor(R()*3)]:style===3?0xf698ae:[0x72ab32,0x418636,0x84b935,0x3d9e62][floor(R()*4)];
 for(let i=0;i<6;i++){
 let a=i*2.4,X=x+(f+sin(a)*(i?1.56:0))*s,Z=z+cos(a)*(i?1.44:0)*s,L=y+(i?4+R()*1.6:6.1)*s;
 if(i)pole([x+f*s*.5,y+2*s,z],[X,L,Z],.16*s,.07*s,wood,5);
 kind=5.7;blob(X,L,Z,2.11*s,(1.6+R()*.52)*s,2.25*s,tint(c,.78+R()*.35),7,4,.48,true);kind=1;
 }}
 blocks.push([x,z,s*.35]);trees.push([x,z,s,style])
}
const stone=0xbab399,roof=0x245371,gold=0xfdbd48,wood=0x744335;
function cottage(x,z,c,scale=1,building=null){
 let y=H(x,z),s=scale;
 box(x,y+.64*s,z,5*s,3.9*s,4*s,0xffdc9a);box(x,y+2.64*s,z,5.38*s,.26*s,4.48*s,wood);
 for(let a of [-1,1]){
 let v=x+2.92*s*a;quad([v,y+2.68*s,z-2.5*s],[v,y+2.68*s,z+2.5*s],[x,y+5.2*s,z+2.5*s],[x,y+5.2*s,z-2.5*s],c,norm([a,.98,0]));
 for(let b of [-1,1]){let d=z+2.02*s*b;
 box(x+2.34*a*s,y+1.25*s,d,.23*s,2.7*s,.22*s,wood);
 box(x+1.5*a*s,y+1.48*s,d,.93*s,1*s,.2*s,0x693937);
 kind=10;box(x+1.5*a*s,y+1.48*s,d+.01*b,.68*s,.76*s,.22*s,0xffb356);kind=1;
 box(x+1.5*a*s,y+1.48*s,d+.02*b,.083*s,.83*s,.24*s,wood);
 if(a>0){box(x,y+.85*s,d,1.1*s,1.9*s,.23*s,wood);tri([x-2.9*s,y+2.68*s,d],[x+2.9*s,y+2.68*s,d],[x,y+5.2*s,d],0xfad79f,[0,0,b])}
 }}
 box(x,y+5.17*s,z,.24*s,.21*s,5.2*s,wood);box(x+1.45*s,y+4.12*s,z-.72*s,.72*s,2.4*s,.72*s,stone);
 blocks.push([x,z,2.86*s]);if(building)registerBuilding(...building,x,z,2.86*s,c,building.town,[0,PI],2.06*s)
}
function belfry(x,z,c,s,building=null){
 let y=H(x,z);
 cyl(x,y-3,z,2.5*s,1.98*s,3+3*s,stone);
 for(let i=0;i<4;i++){let a=i*PI/2+.785;box(x+2*cos(a)*s,y+5*s,z+2*sin(a)*s,.51*s,4.5*s,.51*s,wood)}
 cyl(x,y+2.97*s,z,2.48*s,2.48*s,.32*s,wood);cyl(x,y+7*s,z,3*s,1.5*s,1.32*s,c);
 cyl(x,y+8.3*s,z,2*s,.08*s,3.2*s,c);
 cyl(x,y+11.4*s,z,.11*s,.07*s,2*s,gold);gem(x,y+12.65*s,z,.31*s,.61*s,gold);
 cyl(x,y+4.6*s,z,1.23*s,.64*s,1.85*s,gold);cyl(x,y+4.51*s,z,1.35*s,1.35*s,.23*s,gold);cyl(x,y+6.4*s,z,.34*s,.34*s,1*s,wood);gem(x,y+4.42*s,z,.32*s,.53*s,0xb36c30);
 blocks.push([x,z,2.26*s]);if(building)registerBuilding(...building,x,z,2.26*s,c,building.town,[0,-PI/2,PI/2,PI],2.19*s)
}
function windmill(x,z,s,building=null){
 let y=H(x,z);cyl(x,y-3,z,3*s,1.93*s,3+9*s,0xffdeb1,12);
 for(let j of [1,6,8.8])cyl(x,y+j*s,z,(2.8-j*.07)*s,(2.8-j*.07)*s,.22*s,wood,12);
 cyl(x,y+9*s,z,2.86*s,0,4*s,0xb73e28,12);
 mills.push([x,y+8.08*s,z+2.9*s,s]);blocks.push([x,z,2.91*s]);if(building)registerBuilding(...building,x,z,2.91*s,0xb73e28,building.town,[0,-PI/2,PI/2,PI],2.76*s)
}
function crown(){
 let x=33,z=-84,y=H(x,z);
 for(let j=0;j<11;j++){
 let a=T*j/10,r=j?10+R()*9:0,X=x+r*sin(a),Z=z+r*cos(a),w=j?2+R()*2:6,h=j?13+R()*19:49;
 if(j&&Z>z+7)continue;
 let c=j?0xddd5b9:0xffecc7;
 cyl(X,y-33,Z,w*1.4,w,33+h,c,10);
 for(let t of [0,.7,.95])cyl(X,y+h*t,Z,w*1.24,w*1.1,w*.47,stone,10);
 for(let k=0;k<7;k++){let b=T*k/7;box(X+w*sin(b),y+h-1.15*w,Z+w*cos(b),.38*w,1.44*w,.35*w,0x294765,-b)}
 for(let k=0;k<10;k++){
 let b=T*k/10;let A=X+sin(b)*w*1.02,B=Z+cos(b)*w*1.02;
 cyl(A,y-6,B,w*.176,w*.14,h+6,0xeee2bf,5);cyl(A,y+h,B,w*.23,0,w*.98,gold,5);
 let f=b+PI*.1;
 for(let i=1;i<4;i++)box(X+w*1.056*sin(f),y+h*i*.194,Z+w*1.056*cos(f),w*.3,h*.116,w*.27,0x345474,-f)
 }
 for(let i=1;i<=3;i++)cyl(X,y+h*i*.201+w*.58,Z,w*1.23,w*1.23,.68,gold,10);
 cyl(X,y+h,Z,w*1.34,w*.55,w*1.25,roof);cyl(X,y+h+w*1.25,Z,w*.78,0,w*2.04,roof);
 cyl(X,y+h+3*w,Z,.26*w,0,2*w,gold);blocks.push([X,Z,w*1.2]);registerBuilding('crown-'+j,j?'Crown watchtower '+j:'Tide archive',j?'tower':'archive',X,Z,w*1.2,roof,'Crown of Tides',[PI/2,-PI/2,PI,0],w*1.08)}
 kind=4;ring([33,62,-88],[1,0,0],Y,23,.79,0xffce58);ring([33,62,-88],[1,0,0],Y,21.8,.18,0xffecab);
 for(let a=0;a<16;a++)gem(33+23*sin(a*T/16),62+23*cos(a*T/16),-88,.86,1.65,0xffce54);kind=1;
 for(let j=0;j<31;j++){
 let x=33+(R()-.5)*137,z=-80+R()*32,y=36+R()*45,s=.65+R()**3*5;
 if(abs(x-33)<27)continue;
 blob(x,y-.64*s,z,s,1.07*s,s,0x514f61,7,4,.42);
 for(let k=0;k<4;k++)cyl(x+.5*sin(k*2)*s,y-s*(1.2+R()),z+.5*cos(k*2)*s,.06,.56*s,1.36*s,0x525565,5);cyl(x,y,z,s,s*.94,.41*s,0x78a465,5);
 if(s>3){kind=3;cyl(x,-1,z+s*.7,.7,.39,y+1,0x97edff);kind=1}
 }
}
function build(){
 terrain();crown();
 for(let t of towns.slice(0,6)){
 let {x,z,color:c,i}=t;
 const record=(id,name,type)=>Object.assign([i+'-'+id,name,type],{town:t.name});
 belfry(x+4,z-5,c,1.1,record('bell',t.name+' bell house','belfry'));
 if(i===0)windmill(x-8,z-7,1.63,record('craft',craftNames[i],craftTypes[i]));
 else if(i===1)windmill(x-12,z-14,1.14,record('craft',craftNames[i],craftTypes[i]));
 else cottage(x-8,z-6,c,1.35,record('craft',craftNames[i],craftTypes[i]));
 cottage(x+12,z+2,c,1,record('home-0',homeNames[0],'cottage'));
 cottage(x-10,z+5,c,1.1,record('home-1',homeNames[1],'cottage'));
 cottage(x-3,z-14,c,.87,record('home-2',homeNames[2],'cottage'));
 if(i===1||i===5){for(let a of [-17,18]){let X=x+a,Z=z-15;cyl(X,H(X,Z)-9,Z,4,2.1,27,0xffeacc);cyl(X,H(X,Z)+18,Z,3,0,7,c);blocks.push([X,Z,3]);registerBuilding(i+'-watch-'+a,(a<0?'West':'East')+' watchtower','tower',X,Z,3,c,t.name,[0,PI/2,-PI/2,PI],3.35)}}
 }
 // Wayside posts, town lanterns and fences
 for(let t of towns.slice(0,6)){
 let {x,z,h}=t;
 for(let q of [-1,1]){
 let X=x+q*4.8,Z=z+7;
 cyl(X,h-.65,Z,.125,.089,3.8,wood);cyl(X,h+2.3,Z,.34,.32,.15,gold);kind=10;cyl(X,h+2.45,Z,.25,.25,.58,0xffcf68);kind=1;cyl(X,h+3.03,Z,.44,0,.43,roof);
 for(let j=0;j<4;j++){
 let A=x+q*(6.7+j*1.71),B=z+8.36;
 cyl(A,h-.51,B,.111,.096,1.62,wood,6);
 if(j)for(let k of [.45,.91])box(A-q*.853,h+k,B,1.8,.1,.13,wood)
 }
 }
 }
 for(let i of [0,2,3,4,6,7]){let {x,z}=locations[i],y=H(x,z);
 if(!i){tree(x+2,z-2,1.25,3);tree(x-4,z+2,1.1,2)}
 else if(i<5){cyl(x,y-1,z,1,.48,3,stone);cyl(x,y+2,z,.65,1,.43,wood)}
 else {for(let k=-1;k<=1;k+=2)box(x+2*k,y+2,z,1,6,1,stone);box(x,y+5,z,5.6,1,1,stone);cyl(x,y-.4,z,.9,.7,1.5,stone)}
 }
 for(let i of [1,5]){let {x,z}=locations[i],y=H(x,z);for(let a of [-1,1])pole([x-3,y+.86,z],[x,y+.6,z+a*1.1],.24,.31,wood,5),pole([x,y+.6,z+a*1.1],[x+3,y+.86,z],.31,.24,wood,5);for(let k of [-1,0,1])box(x+k*1.35,y+.61,z,.65,.16,1.6,0xffab51)}
 for(let i=0;i<14;i++){
 let a=T*i/14;let x=210*sin(a),z=210*cos(a);if(H(x,z)<2)continue;
 for(let j=-2;j<=2;j++){let X=x+j*3;box(X,H(X,z)+1.6,z,1.75,4+R()*6,1.8,stone);blocks.push([X,z,1])}}
 stage.push(upload());
 for(let i=0;i<2250;i++){
 let x=R()*550-275,z=R()*550-275,y=H(x,z);
 if((abs(x)<28&&z>125&&z<153)||y<1.1||interp(road,x,z)<3.8||fields.some(t=>hypot(x-t.x,z-t.z)<(t===origin?13:15))||locations.some(t=>hypot(x-t.x,z-t.z)<6))continue;
 let s=.48+R()*.97;
 if(R()<.34){blob(x,y-.4,z,1.9*s,1.8*s,1.5*s,0x787969,6,3,.63);blocks.push([x,z,1.38*s])}
 else if(R()<.85)tree(x,z,s,z< -70&&x< -66?2:z< -60&&x>67&&R()<.62?3:y>29||R()<.58?1:R()<.16?2:0);
 if(data.length>630000)stage.push(upload())
 }
 tree(9.2,157.4,1.36,2);tree(-13,153,1.32);tree(13,138,1.28);tree(-27,101,1.5,2);
 for(let [x,z,s] of [[4,153,1.05],[5.3,153.3,.7],[-5,155,.9],[-7,152,1.5]]){blob(x,H(x,z)-.25,z,1.17*s,s,s,0x707362,8,4,.5);blocks.push([x,z,s])}
 stage.push(upload());
 for(let [x,z] of [[-5,147],[-15,138],[-23,123],[-37,109],[-60,110]])fruit.push({x,z});
 for(let i=0;i<150;i++){let x=R()*474-237,z=R()*474-237;if(H(x,z)>1.8)fruit.push({x,z})}
 for(let i=0;i<42;i++){let x=R()*420-210,z=R()*420-210;if(fields.every(t=>hypot(t.x-x,t.z-z)>31))spirits.push({x,z,X:x,Z:z,phase:R()*T,charge:0,calm:0})}
 finalizeDoors()
}
let grassKey='';
function meadow(x,z){
 let X=floor(x/14),Z=floor(z/14);if(grassKey===X+','+Z)return;grassKey=X+','+Z;
 let prev=grasses;grasses=[];
 for(let a=X-2;a<=X+2;a++)for(let b=Z-2;b<=Z+2;b++){
 let key=a+','+b,m=prev.find(k=>k.key===key);if(m){grasses.push(m);continue}
 let seed0=seed;seed=(a*5993+b*177991+7839)>>>0;
 for(let j=0;j<490;j++){
 let x=14*(a+R()),z=14*(b+R()),y=H(x,z)-.052;if(y<.45||y>39||interp(road,x,z)<(hypot(x,z-155)<6?.58:1.26)+R()*.77)continue;
 let h=.16+R()*.39,g=no(x*.28,z*.28),c=blend(0x459336,0xd9dc44,R()*.52+g*.42);
 for(let i=0;i<4;i++){
 let u=x+R()-.5,v=z+R()-.5,w=.032+R()*.062,t=R()*T,l=H(u,v)-.048,n=[.23*cos(t),1,.18*sin(t)];
 put([u-w*cos(t),l,v-w*sin(t)],n,mul(c,.64),5);put([u+w*cos(t),l,v+w*sin(t)],n,mul(c,.72),5);put([u+R()*.33-.075,l+h*(.5+R()*.58),v+.13],n,mul(c,1.22),6.7)
 }
 if(R()<.092||g>.66&&R()<.56){
 let p=[x,y+h+.06,z],c=g>.8?0xff8722:R()<.5?0xfff6ce:0xbca4ff;
 tri([x-.026,y,z],[x+.026,y,z],p,0x48712a,Y,6);
 for(let i=0;i<5;i++){let t=i*T/5;tri(p,[x+.105*cos(t),p[1]+.06,z+.105*sin(t)],[x+.112*cos(t+.96),p[1]+.015,z+.112*sin(t+.96)],c,Y,6)}
 }
 }
 seed=seed0;
 let reuse=prev.find(k=>!k.used&&(abs(k.a-X)>2||abs(k.b-Z)>2));if(reuse)reuse.used=true;
 grasses.push(Object.assign(upload(reuse||mesh()),{key,a,b,used:false}))
 }
}
