"use strict";
const $=id=>document.getElementById(id),C=$('view'),G=C.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'}),{sin,cos,PI,hypot,abs,sqrt,floor,max,min,atan2,pow}=Math,T=PI*2;
if(!G)throw Error('Orra requires WebGL 2. Close other apps and reopen Orra to try again.');
let seed=713;
function R(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const clamp=(a,l=0,h=1)=>max(l,min(a,h)),mix=(a,b,f)=>a+(b-a)*f,sm=(l,h,x)=>{let t=clamp((x-l)/(h-l));return t*t*(3-2*t)},add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,n)=>[a[0]*n,a[1]*n,a[2]*n],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>mul(a,1/(sqrt(dot(a,a))||1)),rgb=n=>typeof n==='number'?[(n>>16)/255,(n>>8&255)/255,(n&255)/255]:n,blend=(a,b,t)=>rgb(a).map((x,i)=>mix(x,rgb(b)[i],t)),tint=(a,k)=>mul(rgb(a),k),Y=[0,1,0];
function prog(v,f){
 const p=G.createProgram();
 for(const [s,t] of [[v,G.VERTEX_SHADER],[f,G.FRAGMENT_SHADER]]){
 let a=G.createShader(t);G.shaderSource(a,'#version 300 es\nprecision highp float;\n'+s);G.compileShader(a);if(!G.getShaderParameter(a,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(a));G.attachShader(p,a)}
 G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error(G.getProgramInfoLog(p));return p
}
const shared=`
uniform vec3 eye,fw,rt,up,light,shOrigin,shX,shY;
uniform vec2 lens;
uniform float tm,night,dusk;
uniform sampler2D noiseTex;
float n(vec2 p){return texture(noiseTex,p/256.).r;}
float fb(vec2 p){return n(p)*.5+n(p*2.11)*.26+n(p*4.2)*.145+n(p*8.6)*.07+n(p*16.8)*.035;}
vec3 air(vec3 d){
 float h=max(d.y,0.),s=max(dot(d,normalize(vec3(.56,.322,-1.))),0.);
 vec3 horizon=mix(vec3(.99,.952,.80),vec3(1.,.62,.39),dusk);
 vec3 top=mix(vec3(.068,.41,.735),vec3(.29,.32,.61),dusk);
 vec3 a=mix(horizon,mix(vec3(.28,.736,.934),top,smoothstep(.02,.59,h)),smoothstep(-.07,.19,h));
 a=mix(a,vec3(.037,.063,.17)+vec3(.165,.26,.32)*exp(-h*5.),night);
 return a+(1.-night*.8)*vec3(1.,.78,.42)*(.27*pow(s,9.)+.55*pow(s,120.)+1.6*smoothstep(.9987,.9991,s));
}
vec3 sh(vec3 p){vec3 v=p-shOrigin;return vec3(dot(v,shX)/59.,dot(v,shY)/59.,-dot(v,light)/125.);}
`;
const sky=prog(`out vec2 uv;void main(){uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(uv,1.,1.);}`,shared+`
in vec2 uv; out vec4 outC;
void main(){
 vec3 d=normalize(fw+rt*uv.x*lens.x+up*uv.y*lens.y);
 vec3 c=air(d);
 if(d.y>0.0){
 vec2 st=d.xz/(.075+d.y)*2.25+vec2(.013*tm,4.7);
 float b=fb(st);float w=fb(st*1.63+1.);
 float cloud=smoothstep(.488,.533,b+.14*(w-.5));
 float bright=smoothstep(.48,.64,fb(st+vec2(-.16,.34))+.13*(w-.5));
 vec3 cl=mix(vec3(1.,.995,.904),vec3(.68,.825,.91),bright);
 cl=mix(cl,vec3(.98,.65,.54),dusk*.46);
 cl=mix(cl,vec3(.2,.265,.39),night);
 float s=dot(d,normalize(vec3(.56,.322,-1.)));
 c=mix(c,cl+max(0.,s-.89)*1.6*(1.-night),cloud*smoothstep(.005,.155,d.y)*.95);
 c+=vec3(1.,.8,.45)*pow(max(0.,s),340.)*.46*(1.-night);
 vec2 p=d.xz/(d.y+.45)*360.;
 c+=night*vec3(.8,.9,.97)*(smoothstep(.9988,.999,dot(d,normalize(vec3(-.41,.41,-1.))))+.49*pow(max(0.,dot(d,normalize(vec3(-.41,.41,-1.)))),154.));
 c+=night*(1.-cloud)*step(.987,n(floor(p)+.5))*(1.-smoothstep(.02,.31,length(fract(p)-.5)));
 }
 outC=vec4(c,1.);
}`);
const vert=shared+`
layout(location=0)in vec3 pos;layout(location=1)in vec3 normal;layout(location=2)in vec3 col;layout(location=3)in float kindBits;
out vec3 P,N,clr;flat out float type;
void main(){float kind=kindBits/10.;vec3 p=pos;
if(kind>4.9&&kind<8.){float wind=sin(tm*1.8+p.x*.37+p.z*.32)+.6*sin(tm*2.7+p.z*.65);
 p.x+=(kind-5.)*wind*.065;p.z+=(kind-5.)*wind*.023;}
P=p;N=normal;clr=kind==2.?vec3(col.r*24.-12.,0.,0.):col*1.5;type=kind;
#ifdef SHADOW
gl_Position=vec4(sh(p),1.);
#else
vec3 v=p-eye;float z=dot(v,fw);
gl_Position=vec4(dot(v,rt)/lens.x,dot(v,up)/lens.y,z*1.0002-.160016,z);
#endif
}`;
const shadow=prog('#define SHADOW\n'+vert,'void main(){}');
const world=prog(vert,shared+`
in vec3 P,N,clr;flat in float type;
uniform highp sampler2DShadow shadowMap;
out vec4 outC;
float vis(vec3 p){
 vec3 q=sh(p);float e=smoothstep(.82,.995,max(abs(q.x),abs(q.y)));
 if(e>.999||abs(q.z)>.998)return 1.;
 q=q*.5+.5;q.z-=.00042;vec2 a=vec2(.00075,0.);
 return mix(.25*(texture(shadowMap,q+a.xyy)+texture(shadowMap,q-a.xyy)+texture(shadowMap,q+a.yxy)+texture(shadowMap,q-a.yxy)),1.,e);
}
void main(){
 vec3 v=P-eye;float d=length(v);vec3 dir=v/d;
 if(type==1.||type==5.7){
   vec3 toHero=shOrigin+vec3(0.,1.14,0.)-eye;
   float along=dot(v,toHero)/dot(toHero,toHero);
   float clear=length(v-along*toHero);
   if(along<1.03&&clear<2.25){
     float k=smoothstep(1.16,2.25,clear);
     if(k<fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))+.001)discard;
   }
 }
 vec3 normal=normalize(N);
 float diff=dot(light,normal);
 float sun=(.32*smoothstep(-.16,.15,diff)+.68*max(diff,0.));
 float ss=vis(P+normal*.042);sun*=ss;
 vec3 c=clr*(vec3(.55,.64,.79)+vec3(.65,.54,.33)*sun+normal.y*.082);
 if(type<.5){
 float m=n(P.xz*.17)*.12+n(P.zx*1.4)*.065+n(P.xz*4.)*.045;
 c*=.88+m;
 }
 if(type==2.){
 vec2 a=P.xz*vec2(.51,2.5);
 float w=n(a+tm*vec2(.45,.66))*.6+n(a*1.53-vec2(0.,tm*.69))*.4;
 float shore=clr.r+.25*w;
 float f=pow(1.-max(-dir.y,0.),5.);
 c=mix(vec3(.04,.42,.62),vec3(.125,.817,.76),smoothstep(-6.,-.3,shore));
 c=mix(c,air(reflect(dir,YUP)),f*.72)+(.14*w-.073);
 float spark=smoothstep(.76,.85,w)*(.22+1.9*pow(max(0.,dot(normalize(vec3(.54,0.,-1.)),dir)),12.));
 c+=vec3(1.,.96,.79)*(spark+smoothstep(-.28,.04,shore)*.47+.27*smoothstep(.92,.99,sin(shore*6.+w*8.+tm*2.))*smoothstep(-1.8,0.,shore));
 c*=.69+.31*ss;
 }
 if(type==3.)c=clr*(.92+.25*n(P.xz*4.+vec2(P.y*.04,P.y*.18+tm*1.7)));
 if(type==8.)c=clr;
 if(type>5.65&&type<5.75){
 float h=fb(P.xy*3.5+P.z*.8);
 c*=.8+.29*smoothstep(.26,.61,h)+.11*smoothstep(.57,.61,h);
 }
 if(type==1.)c*=.93+.115*n(P.xz*2.25+vec2(.4,P.y*2.3));
 if(type>=5.&&type<8.)c+=clr*.065;
 c*=mix(vec3(1.),vec3(1.1,.80,.67),dusk);
 c*=mix(vec3(1.),vec3(.4,.545,.72),night);
 if(type==4.)c=clr*1.25;
 if(type==10.)c=mix(c,vec3(1.,.7,.19),night);
 if(type==0.||type>=5.&&type<7.)c*=.79+.21*smoothstep(.06,.58,distance(P.xz,shOrigin.xz)+abs(P.y-shOrigin.y)*.38);
 c+=night*vec3(.28,.166,.045)*max(0.,1.-length(P-shOrigin-vec3(0.,1.,0.))*.23);
 if(type==9.){c=clr*(.81+.34*sun)+vec3(1.,.81,.52)*.2*pow(1.-abs(dot(normal,dir)),3.);}
 float fog=1.-exp(-pow(d*.00358,1.38));
 vec3 haze=mix(vec3(.32,.65,.828),air(dir),smoothstep(96.,520.,d)*.86);
 haze=mix(haze,vec3(.86,.55,.5),dusk*.52);haze=mix(haze,vec3(.105,.19,.325),night);
 c=mix(c,haze,fog*.95);
 outC=vec4(c,1.);
}`.replace("YUP","vec3(0.,1.,0.)"));
const size=1024,fb=G.createFramebuffer(),tex=G.createTexture();
G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D,tex);
function sampler(wrap,filter=G.LINEAR){for(let i of [G.TEXTURE_MIN_FILTER,G.TEXTURE_MAG_FILTER])G.texParameteri(G.TEXTURE_2D,i,filter);for(let i of [G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,i,wrap)}
sampler(G.CLAMP_TO_EDGE);
G.texImage2D(G.TEXTURE_2D,0,G.DEPTH_COMPONENT24,size,size,0,G.DEPTH_COMPONENT,G.UNSIGNED_INT,null);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_COMPARE_MODE,G.COMPARE_REF_TO_TEXTURE);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_COMPARE_FUNC,G.LEQUAL);
G.bindFramebuffer(G.FRAMEBUFFER,fb);G.framebufferTexture2D(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,G.TEXTURE_2D,tex,0);G.drawBuffers([G.NONE]);G.readBuffer(G.NONE);G.bindFramebuffer(G.FRAMEBUFFER,null);
G.activeTexture(G.TEXTURE1);G.bindTexture(G.TEXTURE_2D,G.createTexture());sampler(G.REPEAT);
let noise=Uint8Array.from({length:65536},()=>R()*256);G.texImage2D(G.TEXTURE_2D,0,G.R8,256,256,0,G.RED,G.UNSIGNED_BYTE,noise);
// Mobile vertex stream. Float position plus a packed normal, material and colour.
let data={length:0},kind=1;
let packed=new ArrayBuffer(20*131072),floats=new Float32Array(packed),octets=new Uint8Array(packed);
function put(a,n,c,k){
 const i=data.length/2, at=i*4;
 if(at>=packed.byteLength){
   const old=octets;
   packed=new ArrayBuffer(packed.byteLength*2);
   floats=new Float32Array(packed);
   octets=new Uint8Array(packed);octets.set(old)
 }
 floats[i]=a[0];floats[i+1]=a[1];floats[i+2]=a[2];
 for(let j=0;j<3;j++){
   octets[at+12+j]=Math.round(clamp(n[j],-1,1)*127);
   octets[at+16+j]=Math.round(clamp(k===2?(c[j]+12)/24:c[j]/1.5)*255);
 }
 octets[at+15]=Math.round(k*10);data.length+=10
}
function tri(a,b,c,col,n=null,k=kind){
 n=n||norm(cross(sub(b,a),sub(c,a)));col=rgb(col);put(a,n,col,k);put(b,n,col,k);put(c,n,col,k)
}
function quad(a,b,c,d,col,n=null,k=kind){tri(a,b,c,col,n,k);tri(a,c,d,col,n,k)}
function mesh(){let vao=G.createVertexArray(),buf=G.createBuffer();G.bindVertexArray(vao);G.bindBuffer(G.ARRAY_BUFFER,buf);
 for(let i=0;i<4;i++)G.enableVertexAttribArray(i);
 G.vertexAttribPointer(0,3,G.FLOAT,false,20,0);G.vertexAttribPointer(1,3,G.BYTE,true,20,12);
 G.vertexAttribPointer(2,3,G.UNSIGNED_BYTE,true,20,16);G.vertexAttribPointer(3,1,G.UNSIGNED_BYTE,false,20,15)
 G.bindVertexArray(null);return {vao,buf,len:0}}
function upload(m=mesh(),dyn=false){G.bindBuffer(G.ARRAY_BUFFER,m.buf);G.bufferData(G.ARRAY_BUFFER,octets.subarray(0,data.length*2),dyn?G.DYNAMIC_DRAW:G.STATIC_DRAW);m.len=data.length/10;data.length=0;return m}
function draw(m){if(!m.len)return;G.bindVertexArray(m.vao);G.drawArrays(G.TRIANGLES,0,m.len)}
function box(x,y,z,a,b,c,col,angle=0){
 let u=mul([cos(angle),0,sin(angle)],a/2),v=mul([-sin(angle),0,cos(angle)],c/2),p=[x,y-b/2,z];
 let r=[add(add(p,u),v),add(sub(p,u),v),sub(sub(p,u),v),sub(add(p,u),v)],s=r.map(q=>add(q,[0,b,0]));
 quad(...s,col,Y);quad(...r,col,[0,-1,0]);
 for(let i=0;i<4;i++){let j=(i+1)%4;quad(r[i],r[j],s[j],s[i],col,norm(sub(add(r[i],r[j]),mul(p,2))))}
}
function pole(a,b,r,s,col,count=7){
 let dir=norm(sub(b,a)),x=norm(cross(dir,abs(dir[1])<.93?Y:[0,0,1])),z=cross(x,dir),last,prev;
 for(let i=0;i<=count;i++){
 let angle=T*i/count,n=add(mul(x,cos(angle)),mul(z,sin(angle))),l=add(a,mul(n,r)),h=add(b,mul(n,s));
 if(i){let f=norm(cross(sub(h,last[0]),sub(l,last[0])));if(dot(f,n)<0)f=mul(f,-1);tri(last[0],l,h,col,f);if(s){tri(last[0],h,last[1],col,f);tri(last[1],h,b,col,dir)}}
 last=[l,h];prev=n}
}
function cyl(x,y,z,r,s,h,col,count=8){pole([x,y,z],[x,y+h,z],r,s,col,count)}
function blob(x,y,z,w,h,b,col,sides=7,rows=4,rough=0,smooth=false){
 let prev;col=rgb(col);
 for(let j=0;j<=rows;j++){
 let a=j*PI/rows,arr=[];
 for(let i=0;i<sides;i++){
 let k=T*(i+.47*(j%2))/sides,rr=1+rough*(R()-.5),n=[sin(a)*cos(k),-cos(a),sin(a)*sin(k)];
 let q=[x+w*rr*n[0],y+h*n[1],z+b*rr*n[2]];arr.push(q)}
 if(prev)for(let i=0;i<sides;i++){
 let m=(i+1)%sides;
 function face(a,b,c){let n=smooth?norm(sub(mul(add(a,add(b,c)),1/3),[x,y,z])):norm(cross(sub(b,a),sub(c,a)));if(dot(n,sub(b,[x,y,z]))<0)n=mul(n,-1);tri(a,b,c,col,n)}
 if(j>1)face(prev[i],prev[m],arr[i]);if(j<rows)face(arr[i],arr[m],prev[m])}
 prev=arr}
}
function gem(x,y,z,r,h,c){blob(x,y,z,r,h,r,c,5,2)}
function ring(o,x,y,r,w,c,N=48){let last;
 for(let j=0;j<=N;j++){let a=T*j/N,b=add(mul(x,sin(a)),mul(y,cos(a))),p=add(o,mul(b,r)),q=add(o,mul(b,r-w));if(last)quad(p,q,last[1],last[0],c,Y);last=[p,q]}}
let eye,fw,rt,up,lens,time=0,night=0,dusk=0,stage=[],live=mesh(),grasses=[],quality=1;
const light=norm([.74,.88,-.38]),shX=norm(cross(light,Y)),shY=cross(shX,light);
function camera(o,yaw,pitch,fov){
 eye=o;fw=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)];rt=[cos(yaw),0,sin(yaw)];up=cross(rt,fw);
 let l=Math.tan(fov/2);lens=[l*C.width/C.height,l]
}
function uniforms(p,center){
 G.useProgram(p);let loc=s=>G.getUniformLocation(p,s);
 for(let [key,val] of Object.entries({eye,fw,rt,up,light,shOrigin:center,shX,shY}))G.uniform3fv(loc(key),val);
 G.uniform2fv(loc('lens'),lens);G.uniform1f(loc('tm'),time);G.uniform1f(loc('night'),night);G.uniform1f(loc('dusk'),dusk);G.uniform1i(loc('noiseTex'),1);G.uniform1i(loc('shadowMap'),0)
}
function render(center){
 const w=C.width,h=C.height;
 G.enable(G.DEPTH_TEST);G.depthFunc(G.LEQUAL);G.bindFramebuffer(G.FRAMEBUFFER,fb);G.viewport(0,0,size,size);G.clear(G.DEPTH_BUFFER_BIT);uniforms(shadow,center);
 for(let m of stage)if(!m.skip&&(!m.loc||hypot(center[0]-m.loc[0],center[2]-m.loc[1])<135))draw(m);draw(live);
 G.bindFramebuffer(G.FRAMEBUFFER,null);G.viewport(0,0,w,h);G.clear(G.DEPTH_BUFFER_BIT);G.disable(G.DEPTH_TEST);G.bindVertexArray(null);uniforms(sky,center);G.drawArrays(G.TRIANGLES,0,3);
 G.enable(G.DEPTH_TEST);uniforms(world,center);for(let m of stage) {
 if(m.loc){
  let dx=m.loc[0]-eye[0],dz=m.loc[1]-eye[2],depth=fw[0]*dx+fw[2]*dz;
  if(depth < -78-abs(fw[1])*90)continue
 }
 draw(m)
 }
 for(let m of grasses)draw(m);draw(live)
}
function project(v){let p=sub(v,eye),z=dot(p,fw);return [(dot(p,rt)/z/lens[0]+1)*innerWidth/2,(1-dot(p,up)/z/lens[1])*innerHeight/2,z]}
