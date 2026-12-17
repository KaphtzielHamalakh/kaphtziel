export const N=6;
const rooms=[
 [[-1,2],[3,2],[3,0]],
 [[-1,4],[2,4],[2,1],[5,1]],
 [[-1,1],[4,1],[4,4],[1,4],[1,2]],
 [[-1,3],[1,3],[1,1],[4,1],[4,4],[5,4]],
 [[-1,4],[3,4],[3,2],[1,2],[1,0],[4,0]],
 [[-1,0],[4,0],[4,2],[2,2],[2,5],[5,5]]
];
export const key=(x,y)=>x+','+y;
const inside=([x,y])=>x>=0&&x<N&&y>=0&&y<N;
const direction=(a,b)=>[Math.sign(b[0]-a[0]),Math.sign(b[1]-a[1])];
// A splitter sends one ray straight and one through a fixed reflection.
export function trace(p,mirrors) {
 const candles=new Set(p.candles.map(pt=>key(...pt))), open=new Set();
 const gates=p.gates??{}, splitters=p.splitters??{};
 let paths,lit,changed;
 do {
   paths=[];lit=new Set();changed=false;
   const seen=new Set(), stack=[[p.s,p.d]];
   while(stack.length){
     let [[x,y],[dx,dy]]=stack.pop();
     const path=[[x,y]];paths.push(path);
     for(;;){
       x+=dx;y+=dy;path.push([x,y]);
       if(!inside([x,y]))break;
       const k=key(x,y),sig=k+':'+dx+':'+dy;
       if(seen.has(sig))break;
       seen.add(sig);
       if(Object.hasOwn(gates,k)&&!open.has(k))break;
       if(candles.has(k))lit.add(k);
       const reflect=a=>a===0?[-dy,-dx]:[dy,dx];
       if(Object.hasOwn(splitters,k))stack.push([[x,y],reflect(splitters[k])]);
       if(Object.hasOwn(mirrors,k))[dx,dy]=reflect(mirrors[k]);
     }
   }
   for(const [gate,trigger] of Object.entries(gates)){
      if(lit.has(trigger)&&!open.has(gate)){open.add(gate);changed=true}
   }
 }while(changed);
 return {paths,lit,open,win:lit.size===candles.size};
}

const specials=[
 { mirrors:{'1,2':1,'1,3':1}, candles:[[2,3],[5,3],[4,0]], splitters:{'4,3':0},
   s:[-1,2], d:[1,0], name:'Split the light', tip:'A gold splitter sends the beam in two directions.'},
 { mirrors:{'1,2':1,'1,3':1,'4,1':1}, candles:[[2,3],[5,3],[3,1]], splitters:{'4,3':0},
   s:[-1,2], d:[1,0], name:'Two paths', tip:'Follow both branches. One needs a second turn.'},
 { mirrors:{'1,2':1,'1,3':1,'4,1':1}, candles:[[2,3],[5,3],[3,1]], splitters:{'4,3':0}, gates:{'5,3':'3,1'},
   s:[-1,2], d:[1,0], name:'Open the shutter', tip:'Light the blue-ringed candle to open the shutter.'},
 { mirrors:{'1,2':1,'1,3':1,'4,1':1,'2,1':0}, candles:[[5,3],[2,4],[3,4]], splitters:{'4,3':0,'2,4':1}, gates:{'5,3':'3,4'},
   s:[-1,2], d:[1,0], rail:['2,1','2,0'], name:'Chain reaction', tip:'Use a rail, two splitters and a shutter to finish the chain.'}
];
// Rotate and reflect advanced rooms without changing their optical behavior.
function special(level,offset,ix){
 const b=specials[ix], variant=level<8&&!offset?0:(Math.floor(level/4)+offset)%8;
 const pt=([x,y])=>{if(variant>=4)x=N-1-x;for(let t=0;t<variant%4;t++)[x,y]=[N-1-y,x];return [x,y]};
 const k=s=>key(...pt(s.split(',').map(Number)));
 const flip=(variant%2)^(variant>=4?1:0);
 const angles=items=>Object.fromEntries(Object.entries(items).map(([src,a])=>[k(src),a^flip]));
 const solution=angles(b.mirrors),mirrors={...solution};
 for(const src of Object.keys(solution))mirrors[src]^=1;
 const rails=b.rail?[b.rail.map(k)]:[];
 if(rails.length){const [[a,z]]=rails;mirrors[z]=mirrors[a];delete mirrors[a]}
 const next=b.s.map((c,i)=>c+b.d[i]);
 return {s:pt(b.s),d:direction(pt(b.s),pt(next)),candles:b.candles.map(pt),splitters:angles(b.splitters),
 gates:Object.fromEntries(Object.entries(b.gates??{}).map(([gate,trigger])=>[k(gate),k(trigger)])),
 solution,mirrors,rails,name:b.name,tip:b.tip};
}

export function room(level,offset=0){
 if(level>=4 && (level<8 || (level-8)%6<4)) return special(level,offset,level<8?level-4:(level-8)%6);
 const order=level+offset, ix=level<3&&offset===0?level:order%rooms.length;
 const raw=rooms[ix], turns=level<2&&offset===0?0:Math.floor(order/3)%4;
 const corners=raw.map(([x,y])=>{if(Math.floor(order/7)%2)x=N-1-x;for(let t=0;t<turns;t++) [x,y]=[N-1-y,x];return [x,y]});
 const solution={}, occupied=new Set(), allCandles=[], rails=[];
 for(let i=0;i<corners.length-1;i++){
   const [dx,dy]=direction(corners[i],corners[i+1]);let [x,y]=corners[i];
   for(let j=1;x!==corners[i+1][0]||y!==corners[i+1][1];j++){
     x+=dx;y+=dy;if(!inside([x,y]))continue;occupied.add(key(x,y));
     if(x!==corners[i+1][0]||y!==corners[i+1][1]||i===corners.length-2) allCandles.push([x,y]);
   }
   if(i<corners.length-2){
      const [ex,ey]=direction(corners[i+1],corners[i+2]);
      solution[key(...corners[i+1])]=ex===-dy&&ey===-dx?0:1;
   }
 }
 const candles=[...new Map(allCandles.filter((_,j)=>j===allCandles.length-1||j%3===1).map(pt=>[key(...pt),pt])).values()];
 const mirrors={...solution};Object.keys(mirrors).forEach((k,i)=>{if(level===0||i%2===order%2)mirrors[k]^=1});
 if(level>=2){
   for(const [x,y] of corners.slice(1,-1)){
     const dest=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].find(pt=>inside(pt)&&!occupied.has(key(...pt)));
     if(dest){const src=key(x,y), dst=key(...dest);rails.push([src,dst]);mirrors[dst]=solution[src]^(order%2);delete mirrors[src];break}
   }
 }
 const p={s:corners[0],d:direction(corners[0],corners[1]),candles,mirrors,solution,rails};
 if(trace(p,mirrors).win){const f=Object.keys(mirrors)[0];mirrors[f]^=1;}
 return p;
}

export function scoreRoom(ms){const seconds=Math.floor(Math.max(0,ms)/1000);const bonus=Math.max(0,100-5*seconds);return {base:100,bonus,total:100+bonus};}
