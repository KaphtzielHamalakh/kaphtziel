const span=(x,a,b)=>(x-a)/(b-a),clamp=x=>Math.max(0,Math.min(1,x));
export function mirrorPoint(p,w,h,vw,vh){
 if(!vw||!vh)return null;const s=Math.min(w/vw,h/vh),a=vw*s,b=vh*s;
 return [(w-a)/2+(1-p.x)*a,(h-b)/2+p.y*b];
}
const bounds={
 piano:[.08,.28,.92,.77],guitar:[.36,.38,.89,.62],electric:[.36,.38,.89,.62],sitar:[.30,.40,.91,.60],oud:[.34,.40,.88,.60],
 flute:[.12,.40,.88,.61],classic:[.60,.15,.92,.73]
};
const divs={flute:8,guitar:14,electric:14,sitar:14,oud:14};
export function outlineHit(voice,x,y,w,h,count=25){
 const k=voice in bounds?voice:'classic',[a,b,c,d]=bounds[k];x/=w;y/=h;
 if(!Number.isFinite(x+y)||x<a||x>c||y<b||y>d)return null;
 if(k==='classic')return clamp(1-span(y,b,d));
 const n=k==='piano'?count:divs[k];
 const raw=clamp(span(x,a,c)),i=Math.min(n-1,Math.floor(raw*n));
 return i/(n-1);
}
export function drawOutline(ctx,voice,w,h,p,playing,count=25,accidentals=[]){
 const k=voice in bounds?voice:'classic',[a,b,c,d]=bounds[k];const W=w,H=h;
 const line=(points,close=false)=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x*W,y*H):ctx.moveTo(x*W,y*H));if(close)ctx.closePath();ctx.stroke();};
 const rect=(x,y,ww,hh)=>ctx.strokeRect(x*W,y*H,ww*W,hh*H);
 const oval=(x,y,rx,ry)=>{ctx.beginPath();ctx.ellipse(x*W,y*H,rx*W,ry*H,0,0,2*Math.PI);ctx.stroke();};
 const box=(x,y,ww,hh)=>ctx.fillRect(x*W,y*H,ww*W,hh*H);
 ctx.save();ctx.strokeStyle='#a8dfce';ctx.fillStyle='#a8dfce66';ctx.lineWidth=1.5;
 const n=k==='piano'?count:divs[k], idx=Math.round(clamp(p)*(n-1));
 if(k==='piano'){
  if(playing)box(a+(c-a)*idx/n,b,(c-a)/n,d-b);
  rect(a,b,c-a,d-b);line([[a,.19],[c,.19],[c,b],[a,b]],true);
  for(let i=1;i<n;i++)line([[a+(c-a)*i/n,b],[a+(c-a)*i/n,d]]);
  const keyWidth=(c-a)/n;
  for(let i=0;i<n;i++)if(accidentals[i]){ctx.fillStyle=i===idx&&playing?'#afe7c0':'#47685c';box(a+i*keyWidth+keyWidth*.20,b,keyWidth*.60,(d-b)*.43);}
 }else if(k==='flute'){
  line([[a,.44],[c,.44],[c,.57],[a,.57]],true);oval(.15,.50,.017,.035);
  for(let i=0;i<n;i++){const x=a+(c-a)*(i+.5)/n;oval(x,.505,.012,.035);if(playing&&i===idx)box(x-.012,.48,.024,.05);}
 }else if(k==='classic'){
  rect(.22,.73,.60,.12);line([[.76,.73],[.76,.15]]);oval(.28,.51,.12,.046);line([[.28,.555],[.28,.73]]);
  if(playing){ctx.fillStyle='#baf7db';box(.65,d-(d-b)*p,.22,.012);}
 }else{
  if(k==='electric')line([[.36,.40],[.29,.31],[.18,.24],[.14,.36],[.07,.38],[.06,.64],[.13,.76],[.26,.73],[.36,.60]],false);
  else if(k==='oud')oval(.22,.50,.15,.29);
  else if(k==='sitar'){oval(.20,.52,.13,.26);oval(.33,.36,.048,.085);}
  else{line([[.36,.39],[.31,.28],[.21,.26],[.17,.35],[.09,.31],[.05,.48],[.08,.68],[.18,.74],[.28,.70],[.36,.61]]);oval(.24,.50,.043,.079);}
  rect(a,b,c-a,d-b);line([[c,b],[.96,b-.035],[.96,d+.035],[c,d]]);
  if(playing)box(a+(c-a)*idx/n,b,(c-a)/n,d-b);
  if(k!=='oud')for(let i=1;i<n;i++)line([[a+(c-a)*i/n,b],[a+(c-a)*i/n,d]]);
  const strings=k==='sitar'?7:6;
  for(let i=0;i<strings;i++){const y=b+(d-b)*(i+.5)/strings;line([[a,y],[c,y]]);}
 }
 ctx.restore();
}

// Camera zone transitions require a short stable observation; first contact is immediate.
export function debouncedZone(state,zone,position,now,delay=75){
 if(!state)return {zone,position,pending:null,since:now};
 if(zone===state.zone)return {zone,position,pending:null,since:now};
 if(zone!==state.pending)return {...state,pending:zone,since:now};
 if(now-state.since<delay)return state;
 return {zone,position,pending:null,since:now};
}
