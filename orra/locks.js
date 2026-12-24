// Brass channel locks in the three pieces of the old tide engine
const routes=[[3,4,1,2],[0,1,4,3,6,7,8],[6,7,4,3,0,1,2,5,8]];
const rotateMask=m=>((m<<1)&15)|(m>>3);
const direc=d=>({'-3':1,1:2,3:4,'-1':8}[d]);
function designLock(j){
 let route=routes[j-5],model=[6,9,5,12,3,10,9,5,6];
 route.forEach((v,i)=>{model[v]=(i?direc(route[i-1]-v):8)|(i<route.length-1?direc(route[i+1]-v):2)});
 let cells=model.map((m,i)=>{for(let k=0;k<(i*j+i+j)%3+1;k++)m=rotateMask(m);return m});
 if(cells[route[0]]&8)cells[route[0]]=rotateMask(cells[route[0]]);
 return {route,cells,model}
}
function traceLock({route,cells}){
 let i=route[0],entry=8,lit=new Set();
 while(!lit.has(i)&&(cells[i]&entry)){
 lit.add(i);let exit=cells[i]^entry;
 if(exit===2&&i===route[route.length-1])return {lit,solved:true};
 if(exit===2&&i%3===2||exit===8&&i%3===0)break;
 i+=({1:-3,2:1,4:3,8:-1})[exit];entry=rotateMask(rotateMask(exit))
 }
 return {lit,solved:false}
}
function channel(j){
 if(S.memos.includes(j))return investigate(j);
 let o=designLock(j),name=locations[j].name,source=o.route[0],target=o.route.at(-1),won=false;
 setMode('talk');$('modal').className='';
 $('modal').innerHTML='<section class="panel lock"><div class="kicker">Lost memory · '+(j-4)+' of 3</div><h2>'+name+'</h2><p class="note">'+['Six seats, three brass channels under each bench. A drop of water rolls against the tilt of the deck.','Under the shells you find a miniature of the sea wall. A line of names is hidden behind the last gate.','An old instrument has been built into the cliff. Its pipes carry water, and something like a human voice.'][j-5]+' Rotate the tiles to guide water from the left inlet to the right outlet.</p><div id="lockGrid"></div><div class="actions" style="justify-content:center"><button id="assist" class="choice">Align one tile</button><button class="choice" onclick="back()">Step away</button></div></section>';
 let grid=$('lockGrid');
 function paint(){
 let {lit,solved}=traceLock(o);won=solved;
 grid.innerHTML=o.cells.map((m,i)=>{
 let color=lit.has(i)?'#7df4de':'#edca87';
 let path=[1,2,4,8].map((k,n)=>m&k?['M50 50V0','M50 50H100','M50 50V100','M50 50H0'][n]:'').join(' ');
 return '<button class="pipe" aria-label="Turn tile '+(i+1)+'">'+(i===source?'<em>➤</em>':i===target?'<em class="out">➤</em>':'')+'<svg viewBox="0 0 100 100"><path stroke="#061a26" stroke-width="20" d="'+path+'"/><path stroke="'+color+'" stroke-width="10" d="'+path+'"/><circle cx="50" cy="50" r="16" fill="#0b2532" stroke="'+color+'" stroke-width="4"/><text x="50" y="56" text-anchor="middle" fill="'+color+'" font-size="18" font-family="Georgia">'+(i+1)+'</text></svg></button>'
 }).join('');
 choices=[...grid.querySelectorAll('button')].map((b,i)=>{let turn=()=>{if(won)return;o.cells[i]=rotateMask(o.cells[i]);sound(280+i*28,.36,.115);paint()};b.onclick=turn;return ['',turn]});
 if(won){let id=dialogSerial;setTimeout(()=>{if(id===dialogSerial)investigate(j)},520)}
 }
 $('assist').onclick=()=>{if(won)return;let v=o.route.find(k=>o.cells[k]!==o.model[k]);if(v!==undefined)o.cells[v]=o.model[v];sound(637);paint()};
 paint()
}
