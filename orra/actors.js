const jory={x:-1.62,z:153.5,h:29,i:7};
const player={x:0,z:155,y:29,a:0,walk:0,move:0,vy:0,air:false,glide:false,swim:false,stam:1,hp:5};
let yaw=0,pitch=-.21,zoom=6.5,pulse=0,hurt=0,flash=0;
function figure(p,a,who=-1){
 let hero=who===-1,t=hero?time:time+who,npc=who===7?{color:0x2f5269}:towns[who],s=hero?1:[.97,1.08,.92,1.03,.9,1.06,1,1.08][who];
 let {x,y,z}=p;y-=.045;let sa=sin(a),ca=cos(a),walk=p.walk||0,move=p.move||0,gl=hero&&p.glide,swim=hero&&p.swim,air=hero&&p.air;
 const P=(u,v,w)=>[x+(u*ca-w*sa)*s,y+v*s,z+(u*sa+w*ca)*s];
 const line=(q,r,l,m,c,k=8)=>pole(P(...q),P(...r),s*l,s*m,c,k),B=(u,v,w,l,m,n,c,k=8)=>blob(...P(u,v,w),l*s,m*s,n*s,c,k,5);
 let bob=(hero&&roll>0?-.29*sin(roll/.29*PI):0)+.023*sin(t*2.7)+abs(sin(walk))*.075*move,top=1.44+bob,skin=[0xc27b49,0x9c5938,0xdd9454,0xa86440,0xffc476,0xba704b,0xeb9751,0xb88157][hero?6:who],coat=hero?0x126071:npc.color,shade=0x352538,leather=0x693322,brass=0xffb635,red=hero?0xe92e1a:0xf4cf92;
 kind=9;
 for(let side of [-1,1]){
 let phase=sin(walk)*side*move,back=gl?.35:swim?.58:air?side*.23:phase*.44;
 let hip=[side*.132,.81+bob,0],knee=[side*.134,.47+bob*.45+max(0,-back*.26),back*.5-.078],toe=[side*.157,.124+max(0,back*.62),back];
 line(hip,knee,.127,.097,shade);line(knee,toe,.102,.079,leather);line(knee,add(knee,[0,-.074,.013]),.117,.117,0xbd6a36);
 line(toe,add(toe,[0,-.022,-.15]),.106,.084,0x44212a);
 let sh=[side*.213,top-.12,0],el=[side*(gl?.59:.338),top-(gl?.1:.41),-.02-back*.45],hand=[side*(gl?.91:.368),top-(gl?.05:.66),-.1-back*.9];
 if(hero&&pulse>.62){hand=[side*.64,top+.134,-.33];el=[side*.46,top-.018,-.15]}
 if(hero&&side===1&&S.gear.includes(0)&&equipped()===0&&!gl&&!swim){
   if(swing>0){const k=1-swing/.27;hand=[.52+.4*cos(k*PI),top-.18,-.45-.48*sin(k*PI)];el=[.38,top-.2,-.2];}
   if(!speaker&&!currentRoom){drawGearObject(0,...P(hand[0]+.04,hand[1]+.35,hand[2]),a,.74);kind=9}
 }
 line(sh,el,.125,.083,coat);line(el,hand,.09,.069,leather);B(...hand,.079,.102,.085,skin,6);
 line(el,add(el,[0,-.06,0]),.098,.099,brass)
 }
 line([0,.61+bob,0],[0,1.04+bob,0],hero?.327:.39,.203,coat,10);line([0,.61+bob,0],[0,.654+bob,0],hero?.34:.396,hero?.33:.38,brass,10);
 line([0,.93+bob,0],[0,top-.078,0],.21,.294,coat,10);
 line([0,.892+bob,0],[0,1.01+bob,0],.247,.229,leather,12);
 line([0,top-.1,0],[0,top+.095,0],.136,.11,skin);
 line([-.22,top-.043,-.125],[.205,top-.466,-.157],.044,.055,leather,6);
 line([-.19,top-.069,-.212],[.18,top-.441,-.175],.031,.036,0x935332,6);
 B(-.248,.866+bob,-.038,.116,.122,.087,leather,7);B(-.25,.91+bob,-.092,.114,.061,.051,0xaa5731,7);
 B(0,.954+bob,-.232,.066,.062,.032,brass,7);
 let hair=hero?0x562331:[0x883c20,0x392b33,0xdfdad1,0xbeb2a4,0x222031,0x42313d,0x642521,0xaca390][who];
 B(0,top+.235,-.033,.235,.28,.217,skin,12);
 for(let i of [-1,1]){B(.091*i,top+.216,-.239,.027,cos(time*1.8+who)>.997?.005:.042,.021,shade,6);
 B(.089*i,top+.23,-.254,.009,.013,.007,0xffffdb,5);
 line([i*.064,top+.278,-.241],[i*.126,top+.281,-.225],.009,.011,hair,5);
 B(.145*i,top+.162,-.2,.032,.012,.013,0xe07653,5);B(.224*i,top+.215,0,.053,.083,.048,skin,6);B(i*.238,top+.154,.011,.031,.055,.031,brass,6)}
 if(speaker?.i===who&&!voice.paused)B(0,top+.116,-.218,.041,.005+.021*abs(sin(time*16)),.022,0x772e28,6);
 line([-.043,top+.118,-.223],[.043,top+.118,-.223],.008,.008,0x703239,5);
 B(0,top+.36,.026,.268,.252,.254,hair,11);
 for(let j=0;j<13;j++){
 let f=j*T/13,r=.218,w=cos(f);line([r*sin(f)*.68,top+.49,r*w*.68],[r*sin(f)*1.24-.017,top+.135+sin(5*f)*.04-max(-.83,w)*.15,r*w*1.22],.109,.011,tint(hair,.85+.32*cos(f*5)),6)
 }
 if(hero||who===4||who===6){
 B(.027,top+.56,.135,.143,.126,.156,0x7d3023);line([0,top+.48,.12],[0,top+.591,.2],.097,.077,brass);
 B(-.023,top+.62,.193,.141,.137,.132,hair);
 line([-.04,top+.601,.2],[-.32+.071*sin(t*3),top+.59,.45],.087,.004,0xb44322)
 }else if(who===1||who===3||who===5||who===7){
 B(0,top+.084,-.138,.212,.156,.14,hair);line([0,top+.48,0],[0,top+.53,0],.369,.364,coat);line([0,top+.5,0],[0,top+.72,0],.23,.165,coat)
 }else B(0,top+.49,0,.289,.19,.283,0xffecb4);
 line([0,top-.137,0],[0,top+.043,0],.36,.264,red,12);
 gem(...P(0,top-.11,-.352),.042,.071,brass);
 if(!hero){
 let accent=[0xffefc9,0x194458,0xfea847,0x833d3b,0x6986ad,0x1e3c57,0x38b3d2,0x992620][who];
 line([0,top-.201,0],[0,top-.156,0],.299,.325,accent,12);
 line([0,top-.231,0],[0,top-.201,0],.306,.299,brass,12);
 if(who===0||who===2||who===4){
 let hem=who===0?.54:.27;
 line([0,hem+bob,0],[0,.89+bob,0],.384,.23,accent,12);
 line([0,hem+bob,0],[0,hem+.043+bob,0],.395,.38,brass,12)
 }else{
 for(let i of [-1,1])B(.265*i,top-.156,0,.144,.105,.154,brass,7)
 }
 }
 if(hero){
 line([0,top-.027,0],[0,top+.04,0],.319,.296,0xff601e,12);
 let cape=(q,k)=>P(q*(.288+.197*k)-k*k*(.178+.136*sin(t*2.7+k*3)),top-.041-k*(.86-.26*move)+k*k*.09*abs(q),.195+.107*k+.096*cos(q*8)*k+k*(.16+move*.52)+.05*sin(t*3+k*5)*k);
 for(let j=0;j<8;j++)for(let i=0;i<12;i++){let u=i/6-1,v=j/8;
 quad(cape(u,v),cape(u+1/6,v),cape(u+1/6,v+.125),cape(u,v+.125),j===7||i===0||i===11?brass:tint(red,.84+.24*sin(6*u)),[.32,.4,.8])}
 for(let k of [0,1]){
 let f=(v,d)=>P(-.18-v*(1.2-k*.38),top-.03+.097*sin(v*6-t*3)+.26*v-v*k*.24+d,.16+v*(.36+move*.52)+.09*sin(5*v+t*2));
 for(let j=0;j<13;j++){let l=j/13,r=(j+1)/13,w=k?.067:.115;quad(f(l,0),f(l,w),f(r,w),f(r,0),j===11?brass:k?0xff6519:0xfa3115,[0,.64,.8])}
 }
 let bag=top-.34;
 line([0,bag,.257],[0,bag,.484],.243,.219,leather,12);
 line([0,bag,.465],[0,bag,.497],.211,.211,brass,12);line([0,bag,.497],[0,bag,.51],.164,.164,0x103a4e,12);
 kind=4;gem(...P(0,bag,.533),.064,.13,0x7efade);kind=9;
 if(gl){
 for(let i of [-1,1]){
 let end=P(i*2.12,top+.97,.3);
 let tip=P(0,top+.96,-.61),back=P(0,top+1.02,1.3);
 pole(P(i*.88,top-.04,-.1),end,.028,.024,brass);pole(tip,end,.05,.04,brass);
 for(let j=0;j<6;j++){
 let q=l=>add(mul(end,l),add(mul(back,1-l),[0,.29*sin(l*PI),0]));
 tri(tip,q(j/6),q((j+1)/6),j%2?0xeb4b1e:0xffb745,Y);pole(q(j/6),q((j+1)/6),.036,.036,wood)
 }}
 }
 }
 kind=1
}
function wind(){
 for(let [x,y,z,s] of mills){
 let o=[x,y,z];
 for(let i=0;i<4;i++){
 let f=i*PI/2+time*.36,n=[cos(f),sin(f),0],m=[-sin(f),cos(f),0],p=(j,k)=>add(o,add(mul(n,j*s),mul(m,k*s)));
 pole(o,p(6.7,0),.11*s,.083*s,wood,5);
 quad(p(1.7,0),p(6.6,0),p(6.6,1.15),p(1.7,.47),0xfff2cb,[0,.22,1]);quad(p(5.9,0),p(6.39,0),p(6.39,1.12),p(5.9,1.06),0xb44126,[0,.23,1]);
 }
 blob(x,y,z,.5*s,.5*s,.54*s,wood)
 }
 for(let i=0;i<35;i++){
 let x=sin(time*.125+i*6.11)*(38+i*1.9),y=39+7*sin(i*123)+4*cos(i+time*.44),z=58+cos(i*.62+time*.12)*66;
 let k=.52*sin(time*4+i),s=.52+i*.009;
 for(let j of [-1,1]){tri([x,y,z],[x+j*s,y+k*s*.5+.16,z+.18],[x,y-.035,z+.52],0x233040,Y);tri([x+j*s,y+k*s*.5+.16,z+.18],[x+j*s*1.8,y+k*s,z+.57],[x+j*s*.76,y+k*s*.48+.12,z+.44],0x273344,Y)}
 }
}
