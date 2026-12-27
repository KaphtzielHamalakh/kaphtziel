(async function bootKitsune(){

'use strict';
const $=id=>document.getElementById(id);
const icons={"Volume2":"<svg class=\"volume2\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/></svg>","VolumeX":"<svg class=\"volumex\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><line x1=\"22\" x2=\"16\" y1=\"9\" y2=\"15\"/><line x1=\"16\" x2=\"22\" y1=\"9\" y2=\"15\"/></svg>","ArrowUp":"<svg class=\"arrowup\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/></svg>","ChevronRight":"<svg class=\"chevronright\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m9 18 6-6-6-6\"/></svg>","ArrowLeft":"<svg class=\"arrowleft\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/></svg>","Settings":"<svg class=\"settings\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>","Map":"<svg class=\"map\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"/><path d=\"M15 5.764v15\"/><path d=\"M9 3.236v15\"/></svg>","BookMarked":"<svg class=\"bookmarked\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 2v8l3-3 3 3V2\"/><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/></svg>","BookOpen":"<svg class=\"bookopen\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/></svg>","ScrollText":"<svg class=\"scrolltext\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 12h-5\"/><path d=\"M15 8h-5\"/><path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/></svg>","Check":"<svg class=\"check\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"/></svg>","X":"<svg class=\"x\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/></svg>","Headphones":"<svg class=\"headphones\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"/></svg>","CalendarCheck":"<svg class=\"calendarcheck\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m9 16 2 2 4-4\"/></svg>","Play":"<svg class=\"play\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/></svg>","Music2":"<svg class=\"music2\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"18\" r=\"4\"/><path d=\"M12 18V2l7 4\"/></svg>","ChevronDown":"<svg class=\"chevrondown\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\"/></svg>","RotateCcw":"<svg class=\"rotateccw\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/></svg>","Star":"<svg class=\"star\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/></svg>","Flame":"<svg class=\"flame\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/></svg>","Trophy":"<svg class=\"trophy\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978\"/><path d=\"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978\"/><path d=\"M18 9h1.5a1 1 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/><path d=\"M6 9H4.5a1 1 0 0 1 0-5H6\"/></svg>","Sparkles":"<svg class=\"sparkles\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/></svg>","CircleHelp":"<svg class=\"circlehelp\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/></svg>","Timer":"<svg class=\"timer\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/></svg>","Target":"<svg class=\"target\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/></svg>","PenLine":"<svg class=\"penline\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M13 21h8\"/><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/></svg>","ListChecks":"<svg class=\"listchecks\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M13 5h8\"/><path d=\"M13 12h8\"/><path d=\"M13 19h8\"/><path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/></svg>","ShieldCheck":"<svg class=\"shieldcheck\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/></svg>","Clock3":"<svg class=\"clock3\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/></svg>","CircleCheck":"<svg class=\"circlecheck\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/></svg>","Compass":"<svg class=\"compass\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/></svg>","CalendarDays":"<svg class=\"calendardays\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/></svg>","ChevronLeft":"<svg class=\"chevronleft\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m15 18-6-6 6-6\"/></svg>","Repeat2":"<svg class=\"repeat2\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m2 9 3-3 3 3\"/><path d=\"M13 18H7a2 2 0 0 1-2-2V6\"/><path d=\"m22 15-3 3-3-3\"/><path d=\"M11 6h6a2 2 0 0 1 2 2v10\"/></svg>","Keyboard":"<svg class=\"keyboard\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/></svg>","Download":"<svg class=\"download\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/></svg>","Backpack":"<svg class=\"backpack\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"/><path d=\"M8 10h8\"/><path d=\"M8 18h8\"/><path d=\"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6\"/><path d=\"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\"/></svg>","Mic":"<svg class=\"mic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 19v3\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\"/></svg>","Activity":"<svg class=\"activity\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/></svg>","Footprints":"<svg class=\"footprints\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/></svg>"};
const ico=n=>icons[n];
const face='./assets/art-e7d825a23c.png';
// The lesson data in this file is shared under CC BY-SA 4.0. See Study journal → Sources.
const complete=(data)=>!!data&&Array.isArray(data.catalog)&&Array.isArray(data.templates)&&[0,1,2,3,4].every(i=>Array.isArray(data.catalog[i])&&data.catalog[i].length===4&&Array.isArray(data.templates[i]));
let lessons=window.kitsuneLessons;
if(!complete(lessons)) {
 try {
  const response=await fetch('./lesson-data.json.gz');
  if(!response.ok||!response.body)throw new Error('Lesson data download failed');
  lessons=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
 } catch(error) { console.warn('Kitsune could not recover its lesson data',error); }
}
if(!complete(lessons)) {
 document.body.insertAdjacentHTML('afterbegin','<p role="alert" style="position:fixed;z-index:9999;top:0;left:0;right:0;padding:14px;background:#fff;color:#111">Kitsune’s lesson data could not load. Please refresh the page.</p>');
 return;
}
const {catalog,templates}=lessons;
delete window.kitsuneLessons;
const grammarBook=[];
const deck=catalog.map(([kanji,vocabulary,patterns,original],w)=>{
 const k=kanji.map(([word,en,strokes,on,kun,examples,radical])=>{
  const common=examples[0],kana=(on[0]||kun[0]||word).replace(/[.-]/g,'');
  return {id:'k'+word,w,k:0,word,en,kana,strokes,on,kun,radical,examples,speak:common?.[1]||kana};
 });
 const v=vocabulary.map(([id,word,kana,en,pos,band,roman,examples=[]])=>({id,w,k:1,word,kana,en,pos,band,roman,examples}));
 let book=grammarBook[w]=patterns.map(([key,pattern,meaning,formation,note,examples,roman],no)=>({key,pattern,meaning,formation,note,examples,roman,no,label:pattern.replace(/（[a-zA-Z][^）]*）/g,'')}));
 let g=book.flatMap((point,p)=>point.examples.map(([ja,en,furigana],i)=>({
  id:'p'+w+'-'+point.key+'-'+i,w,k:2,point,p,word:ja,kana:ja,furigana,en,why:point.meaning+' · '+point.formation,family:'p'+p
 })));
 g.push(...original.map(c=>({...c,family:c.id})));
 templates[w].forEach(([slots,lines],group)=>lines.forEach(([ja,answers,gloss,why],line)=>{
  slots.forEach(([forms,english],idx)=>{
   const fill=text=>text.replace(/@(n0|b0|[mdtaniz])?/g,(_,s)=>forms[s||'']);
   const word=fill(ja),choices=answers.map(fill),en=gloss.replace(/@(past|pp|gerund)?/,(_,form)=>form?forms[form]:english).replace(/\ba ([aeiou])/gi,(_,ch)=>'an '+ch).replace(/^./,c=>c.toUpperCase());
   g.push({id:'f'+w+group+'-'+line+'-'+idx,w,k:2,word,choices,en,why,kana:word.replace('_',choices[0]),family:'f'+group+'-'+line,slot:group+'-'+idx});
  })
 }));
 return [k,v,g]
});
const allCards=deck.flat(2);
const byId=new Map(allCards.map(c=>[c.id,c]));
const nf=n=>n.toLocaleString('en-US');
const fold=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96)).replace(/[.\- 　’'～〜]/g,'').replaceAll('𠮟','叱').replaceAll('剝','剥');
for(let c of allCards)c.index=fold([c.word,c.kana,c.en,c.roman,c.pos,c.on?.join(' '),c.kun?.join(' '),c.point?.pattern,c.point?.roman,c.point?.meaning,c.choices?.[0],c.why].filter(Boolean).join('|'));

// Instancing keeps the village and the small grass and flower shapes inexpensive.
const T=THREE, V=(...a)=>new T.Vector3(...a), TAU=2*Math.PI, {sin,cos,min,max,abs,sqrt,hypot}=Math;
const clamp=(x,a,b)=>max(a,min(x,b));
const themes=[
 {name:'Sakura Village',jp:'桜の里',key:'N5',level:'Beginner',grass:'#aaca60',shrub:'#64a045',leaf:['#ff8eac','#ffacc4','#ffcfda','#ffe5ec'],path:'#f1d4ab',fog:'#b7e3ef',tint:'#fff2d7',sky:'#fff8ff',sun:2.06,light:2.18},
 {name:'Bamboo Valley',jp:'竹の谷',key:'N4',level:'Elementary',grass:'#70b98b',shrub:'#348c69',leaf:['#479e75','#6ec568','#b5df63','#d5ef8b'],path:'#e2d4ac',fog:'#abe2ce',tint:'#fff4bb',sky:'#edfff8',sun:1.9,light:2.16},
 {name:'Maple Pass',jp:'紅葉峠',key:'N3',level:'Intermediate',grass:'#dbac5c',shrub:'#9f713a',leaf:['#ca4045','#ff633c','#ff9233','#ffcf55'],path:'#efbf87',fog:'#ffbc9c',tint:'#ffb977',sky:'#ffdbf4',sun:2.25,light:1.95},
 {name:'Snowfall Peak',jp:'雪の峰',key:'N2',level:'Upper intermediate',grass:'#e0f6ff',shrub:'#7195ac',leaf:['#96aadc','#b9d2ff','#e4eeff','#ffffff'],path:'#b7cce1',fog:'#bfcff9',tint:'#ffdece',sky:'#b6ccff',sun:1.88,light:1.91},
 {name:'Moonlit Castle',jp:'月夜の城',key:'N1',level:'Advanced',grass:'#588a96',shrub:'#48669c',leaf:['#8563c1','#a669d7','#c883e4','#efb3fa'],path:'#8f93bb',fog:'#525790',tint:'#adcaff',sky:'#b09df7',sun:1.28,light:1.46}
];
let scene,cam,renderer,sun,hero,head,body,feet=[],tail,scarf,shade,petals,particles=[],tokens=[],world,theme,seed=827,stick={x:0,y:0},nav=null,near=-1;
const stations=[{x:-5.35,z:-4.85},{x:0,z:-10.8},{x:5.35,z:-4.85}];
const routes=[[-5.35,-4.85], [0,-10.8],[5.35,-4.85],[0,6]];
let player={x:0,z:.4,y:0,jump:0,angle:Math.PI,steps:0},yaw=0,pitch=.176,zoom=1,keys={},time=0,drag=null,walking=false,home=false;
const aspect=()=>innerWidth/innerHeight;
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const R=(a,b)=>a+rnd()*(b-a), pick=a=>a[Math.floor(rnd()*a.length)];
const col=(hex,scale=1)=>new T.Color(hex).multiplyScalar(scale);
const shape={box:new T.BoxGeometry(1,1,1),tube:new T.CylinderGeometry(.5,.5,1,12),taper:new T.CylinderGeometry(.36,.5,1,10),cone:new T.ConeGeometry(.5,1,10),ball:new T.SphereGeometry(.5,22,16),rock:new T.DodecahedronGeometry(.5),orb:new T.SphereGeometry(.5,9,7),tile:new T.PlaneGeometry(1,1),blade:new T.ConeGeometry(.5,1,3),roof:new T.CylinderGeometry(.20,.5,1,4,1,false,Math.PI/4)};
const surface=new T.MeshLambertMaterial(),lit=new T.MeshBasicMaterial(),batches=new Map(),aux=new T.Object3D(),newGeo=[],newMats=[],newTex=[];
function put(type,c,x,y,z,w,h=w,d=w,rx=0,ry=0,rz=0,m=surface,casts=true){
 const id=type+'-'+m.id+'-'+casts;
 if(!batches.has(id))batches.set(id,{geometry:shape[type],m,casts,parts:[]});
 aux.position.set(x,y,z);aux.rotation.set(rx,ry,rz,'YXZ');aux.scale.set(w,h,d);aux.updateMatrix();
 batches.get(id).parts.push([aux.matrix.clone(),col(c)]);
}
function batch(){
 for(let {geometry,m,casts,parts} of batches.values()){
  let inst=new T.InstancedMesh(geometry,m,parts.length);
  parts.forEach(([tr,color],i)=>{inst.setMatrixAt(i,tr);inst.setColorAt(i,color)});
  inst.castShadow=casts;inst.receiveShadow=m===surface&&casts;world.add(inst);
 }
 batches.clear();
}
function bar(c,a,b,w,d=w,model='box'){
 let mid=V(...a).lerp(V(...b),.5),dir=V(...b).sub(V(...a)),rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.clone().normalize()),'YXZ');
 put(model,c,...mid.toArray(),w,dir.length(),d,rot.x,rot.y,rot.z);
}
function canvasTex(w,h,draw){
 let cn=document.createElement('canvas');cn.width=w;cn.height=h;draw(cn.getContext('2d'),w,h);
 let tex=new T.CanvasTexture(cn);tex.colorSpace=T.SRGBColorSpace;newTex.push(tex);return tex;
}
function material(props,light=false){let m=light?new T.MeshLambertMaterial(props):new T.MeshBasicMaterial(props);newMats.push(m);return m}
function plane(x,y,z,w,h,m,rx=0,ry=0){
 let p=new T.Mesh(shape.tile,m);p.position.set(x,y,z);p.rotation.set(rx,ry,0,'YXZ');p.scale.set(w,h,1);p.receiveShadow=true;world.add(p);return p;
}
function pathDist(x,z){
 let shortest=100;
 for(let [a,b] of routes){let t=clamp((x*a+z*b)/(a*a+b*b),0,1);shortest=min(shortest,hypot(x-t*a,z-t*b))}
 return shortest;
}
function ground(){
 const snow=wi===3;
 let tex=canvasTex(2048,2048,(g,w,h)=>{
   g.translate(w/2,h*.65);g.scale(67,67);
   g.fillStyle=theme.grass;g.fillRect(-16,-22,32,34);
   function dot(x,z,r,c){g.beginPath();g.ellipse(x,z,r,r*.78,0,0,TAU);g.fillStyle=c;g.fill()}
   for(let i=0;i<4700;i++){let x=R(-15,15),z=R(-19,11);dot(x,z,R(.1,1),pick(['#ffffff12','#fff48120','#1445510b','#236e6612']))}
   function path(stroke,size){
    g.strokeStyle=stroke;g.lineCap='round';g.lineWidth=size;
    for(let [a,b] of routes){g.beginPath();g.moveTo(0,0);g.lineTo(a*1.12,b*1.12);g.stroke()}
   }
   path('#70504724',3.93);path(theme.path,3.68);
   for(let i=0;i<7200;i++){
    let x=R(-8,8),z=R(-13,7),d=pathDist(x,z);
    if(d<1.95)dot(x,z,R(.012,d>1.68?.14:.055),pick(['#703c3412','#fff9ce47','#ffffff52','#985a3319']));
    if(d>1.76&&d<2.2)dot(x,z,R(.02,.12),theme.grass);
   }
   // Broken edges and inset highlights on each flagstone
   function stone(x,z,w,h){
    g.save();g.translate(x,z);g.rotate(R(-.045,.045));
    let k=R(.09,.21),p=new Path2D();p.moveTo(-w+k,-h);p.lineTo(w-k,-h);p.lineTo(w,-h+k*.65);p.lineTo(w-R(0,.035),h-.08);p.lineTo(w-.12,h);p.lineTo(-w+.09,h);p.lineTo(-w,h-k);p.lineTo(-w,-h+k*.7);p.closePath();
    g.translate(0,.045);g.fillStyle='#6f493957';g.fill(p);g.translate(0,-.045);
    g.fillStyle=snow?pick(['#e8f3fa','#dbeaf0','#cee0eb']):wi===4?pick(['#aca6c3','#9696af','#afafc4']):pick(['#edd8ba','#f6e3c8','#ead6bd','#ffebcb','#f1dac1']);
    g.fill(p);g.lineWidth=.017;g.strokeStyle='#fff9dcaa';g.stroke(p);g.clip();
    for(let j=0;j<8;j++)dot(R(-w,w),R(-h,h),R(.01,.075),pick(['#fff9e648','#8a693313']));g.restore()
   }
   for(let z=-11.9;z<=6.8;z+=.69){
    let x=-9+R(-.6,.6);while(x<9){let w=R(.36,.72);x+=w;
     if(pathDist(x,z)<1.37)stone(x,z,w-.025,R(.282,.328));x+=w;
    }
   }
   for(let j=0;j<1400;j++){
     let x=R(-10,10),z=R(-14,6);if(pathDist(x,z)<1.5&&rnd()<.65)continue;
     g.save();g.translate(x,z);g.rotate(R(0,TAU));g.scale(1,.5);dot(0,0,R(.02,.069),pick(theme.leaf.slice(1)));g.restore();
   }
 });
 tex.anisotropy=4;
 plane(0,-.018,-.15*2048/67,2048/67,2048/67,material({map:tex},true),-Math.PI/2);
 plane(0,-.04,0,120,120,material({color:theme.grass},true),-Math.PI/2);
}
function foliageMat(){
 const tex=canvasTex(256,192,(g,w,h)=>{
  let centers=[];
  for(let j=0;j<37;j++){
   let t=j*2.4,r=sqrt((j+.1)/37);let x=128+cos(t)*r*99,y=99+sin(t)*r*65;centers.push([x,y,R(12,31)]);
  }
  centers.sort((a,b)=>b[1]-a[1]);
  for(let [x,y,r] of centers){
    let base=1-y/770;
    for(let j=0;j<142;j++){let a=R(0,TAU),s=sqrt(rnd())*r,u=cos(a)*s,v=sin(a)*s*.86;
      let l=clamp(base+R(-.08,.12)-v/r*.085,.55,1);g.fillStyle='rgb('+[l*255+18,l*255,l*255+10].map(Math.round)+')';
      g.beginPath();g.ellipse(x+u,y+v,R(1.5,5.5),R(1.2,4.7),a,0,TAU);g.fill()
    }
  }
 });
 return material({map:tex,alphaTest:.43,side:T.DoubleSide});
}
let leaves;
const bark='#6c403e',dark='#393045',wood='#934634',red='#dc3829',gold='#ffbd45',roof='#344060',rice='#ffebca';
function tree(x,z,h,kind=theme.leaf){
 const k=h/6,t1=R(-.55,.55),t2=R(-.4,.4),s=R(.82,1.26);
 let base=[x,-.06,z],fork=[x+t1,h*.39,z+t2],top=[x+t1*.3,h*.71,z];
 bar(bark,base,fork,k*.63,k*.59,'taper');bar('#603740',fork,top,.46*k,.43*k,'taper');
 for(let i=0;i<5;i++){
  let a=i*1.256;bar(bark,[x+cos(a)*.69*k,0,z+sin(a)*.69*k],[x+t1*.3,.64*k,z+t2*.3],.29*k,.22*k,'taper');
 }
 for(let i=0;i<8;i++){
  let a=i*2.4,x1=x+cos(a)*k*R(1.38,2.4)*s,z1=z+sin(a)*k*R(1.5,2.4),y=h*(.62+i*.039+R(-.04,.04));
  if(i===7){x1=x;z1=z;y=h}
  let mid=[(x1+fork[0])*.5,y*.72,(z1+fork[2])*.5];
  bar(bark,i<4?fork:top,mid,k*.28,k*.24,'taper');bar(bark,mid,[x1,y,z1],.19*k,.18*k,'taper');
  for(let j=0;j<7;j++){
   let b=j*2.4,xx=x1+cos(b)*R(.25,1.27)*k,zz=z1+sin(b)*R(.3,.94)*k,yy=y+(j/7-.45)*k*.98;
   let c=kind[Math.floor(j/2)];
   let scale=k*R(1.75,2.72);
   put('tile',c,xx,yy,zz,scale,scale*R(.48,.7),1,R(-.44,.52),R(-1.35,1.35),R(-.25,.25),leaves,true);
   put('tile',c,xx,yy,zz,scale*.97,scale*.66,1,1.4,b,0,leaves,true);
  }
 }
}
function pine(x,z,h){
 put('tube',bark,x,h*.31,z,h*.068,h*.62,h*.068);
 for(let k=0;k<5;k++){
  let r=h*(.47-k*.067),y=h*(.42+.125*k);
  put('cone',k%2?'#3c8074':'#275c64',x,y,z,r,h*.37,r,0,k);
  if(wi===3)put('cone','#d5edff',x,y+h*.043,z,r*.92,h*.325,r*.92,0,k);
 }
}
function bamboo(x,z,h){
 let c=pick(['#347755','#729a4c','#83b75f']),tilt=R(-.14,.14);
 for(let k=0;k<h;k++){
  bar(c,[x+tilt*k,k,z],[x+tilt*(k+1),k+1,z],.18,.18,'tube');put('tube','#cadd83',x+tilt*k,k,z,.198,.064,.198);
  if(k>2)for(let j=0;j<12;j++){
   let a=R(0,TAU),r=R(.19,.84);put('rock',pick(theme.leaf),x+tilt*k+sin(a)*r,k+R(-.18,.28),z+cos(a)*r,.14,.06,.85,R(-.45,.45),a,0,surface,false)
  }
 }
}
function garden(){
 for(let j=0;j<280;j++){
  let x=R(-12,12),z=R(-15,6);if(pathDist(x,z)<2.9||abs(x)<2.7||(abs(x)<6.12&&z>2.2))continue;
  let s=R(.4,1.48);put('rock',pick(['#748586','#968d87','#777483']),x,.03,z,s,s*.86,s*.87,R(0,1),R(0,6));
  for(let i=0;i<4;i++)put('tile',col(theme.shrub,R(.9,1.45)),x+R(-.64,.64),s*.24,z+R(-.64,.64),1.36*s,s,1,R(-.65,.35),R(-1,1),0,leaves,false)
 }
 for(let j=0;j<3100;j++){
  let x=R(-10,10),z=R(-12.9,5);let dist=pathDist(x,z);
  if(dist<1.69||dist>3.8&&rnd()<.74)continue;
  if(wi===3&&rnd()<.71)continue;
  let c=pick(wi===3?['#abc6d6','#ecf9ff']:['#478944','#599545','#95bf42','#bbd854',theme.shrub]),h=R(.085,.28);
  for(let i=-1;i<2;i++)put('blade',c,x+i*.06,h*.4,z,.067,h*R(.78,1.25),.07,R(-.4,.4),R(-.4,.4),-i*.56,surface,false);
  if(rnd()<.26){
   let hue=pick(wi===4?['#e18cff','#96dfff','#ffc598']:['#ff7095','#ffeb90','#fffaf4','#ff94b3','#fdcf34','#fafafa']);
   let z1=z+.02;
   for(let i=0;i<5;i++){let a=i*TAU/5;put('orb',hue,x+.054*cos(a),h+.052*sin(a)+.035,z1-.032*sin(a),.082,.079,.05,0,0,0,lit,false)}
   put('orb','#ffac18',x,h+.038,z1+.026,.052,.052,.047,0,0,0,lit,false)
  }
 }
}
function glow(x,y,z,size){
 if(!world.glow){
  let map=canvasTex(64,64,g=>{let gg=g.createRadialGradient(32,32,0,32,32,32);gg.addColorStop(0,'#ffb358dc');gg.addColorStop(.28,'#ff962969');gg.addColorStop(1,'#ff842000');g.fillStyle=gg;g.fillRect(0,0,64,64)});
  world.glow=material({map,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
 }
 put('tile','#ffffff',x,y,z,size,size,1,0,0,0,world.glow,false)
}
function lamp(x,z,k=1){
 let block=(c,y,w,h,d=w)=>put('box',c,x,k*y,z,w*k,h*k,d*k);
 block('#686578',.1,.59,.2);block('#b9ad9a',.24,.46,.12);block(dark,.62,.28,.76);
 block(red,.85,.32,.1);block(dark,1,.65,.13);
 put('box','#ffdc83',x,1.34*k,z,.48*k,.57*k,.48*k,0,0,0,lit);
 for(let a of [-1,1])for(let b of [-1,1])put('box',wood,x+a*.235*k,1.35*k,z+b*.235*k,.05*k,.62*k,.05*k);
 block('#ad5333',1.65,.67,.09);put('roof',roof,x,k*1.8,z,1.24*k,k*.27,1.24*k);
 block(dark,1.95,.4,.09);put('orb',gold,x,2.07*k,z,.2*k,.22*k,.2*k);glow(x,k*1.3,z+.3*k,k*1.51)
}
function lantern(x,y,z,k){
 put('ball','#fa4130',x,y,z,.52*k,.7*k,.52*k,0,0,0,lit);
 for(let i=-3;i<=3;i++)put('tube',i%3?'#db3325':'#ff9b47',x,y+i*.085*k,z,(.53-.015*i*i)*k,.019*k,(.53-.015*i*i)*k,0,0,0,lit);
 for(let r of [-1,1])put('tube',dark,x,y+r*.345*k,z,.255*k,.091*k,.255*k);
 put('tube',gold,x,y-.485*k,z,.055*k,.23*k,.055*k);glow(x,y,z+.29*k,k*1.36);
}
function fence(x,z,x1,z1,n,k=1){
 for(let i=0;i<=n;i++){
  let u=x+(x1-x)*i/n,v=z+(z1-z)*i/n;
  put('box',wood,u,.46*k,v,.19*k,.92*k,.19*k);put('box',dark,u,.94*k,v,.22*k,.16*k,.22*k);put('orb',gold,u,1.045*k,v,.13*k);
 }
 for(let h of [.29,.73])bar(red,[x,h*k,z],[x1,h*k,z1],.135*k,.155*k)
}
function board(x,y,z,label,back,fg,scale){
 let tex=canvasTex(192,300,(g,w,h)=>{g.fillStyle=back;g.fillRect(0,0,w,h);g.lineWidth=6;g.strokeStyle=fg;g.strokeRect(9,9,w-18,h-18);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='bold 109px "Hiragino Mincho ProN",serif';Array.from(label).forEach((c,j)=>g.fillText(c,96,90+120*j))});
 plane(x,y,z,scale,scale*1.56,material({map:tex}));
}
function gate(x,z,s){
 for(let a of [-1,1]){
  let xx=x+a*2.42*s;
  put('tube',red,xx,2.64*s,z,.52*s,5.36*s,.52*s);
  for(let [y,r,h,c] of [[.34,.68,.68,dark],[.72,.62,.095,gold],[4.85,.6,.09,gold],[5.08,.71,.23,dark]])put('tube',c,xx,y*s,z,r*s,h*s,r*s);
  lantern(x+a*1.62*s,3.39*s,z,s*1.18);put('tube',dark,x+a*1.62*s,3.92*s,z,s*.044,s*.46,s*.044)
 }
 for(let [c,y,w,h,d] of [[red,4.15,6.78,.29,.37],[red,4.62,.31,1.08,.31],[red,5.24,7.1,.31,.55],[dark,5.49,7.1,.25,.77],[gold,5.36,7.1,.047,.72]])put('box',c,x,y*s,z,w*s,h*s,d*s);
 for(let a of [-1,1])for(let [y,c,h,d] of [[5.24,red,.304,.58],[5.49,dark,.27,.77],[5.35,gold,.048,.72]])put('box',c,x+a*3.82*s,(y+.074)*s,z,.73*s,h*s,d*s,0,0,a*.206);
 board(x,4.67*s,z+.4*s,'学問',dark,'#ffd878',.61*s);
 let last=[x-2.42*s,4*s,z+.25*s];
 for(let j=1;j<=16;j++){
  let next=[x+(j-8)*.3025*s,(4-.62*sin(Math.PI*j/16))*s,z+.25*s];bar('#c88542',last,next,.074*s,.074*s,'tube');last=next;
  if(j%2===0&&j<16)for(let l=0;l<3;l++)put('box',rice,next[0]+(l%2)*.069*s,next[1]-(.074+l*.11)*s,next[2],.101*s,.17*s,.021*s,0,0,.35*s)
 }
}
function building(x,z,w,floors,accent,idx=0){
 let y=0;
 for(let f=0;f<floors;f++){
  let h=f?2.1:3.05,d=w*.65;
  put('box',rice,x,y+h*.5,z,w,h,d);
  for(let a of [-1,1]){
   for(let i=0;i<=4;i++){
    let xx=x+(i/4-.5)*w,zz=z+a*(d/2+.06);
    put('box',wood,xx,y+h/2,zz,.17,h,.18);
    if(i===4)continue;
    put('box',f||idx?dark:'#612a27',xx+w/8,y+h*.48,zz,w*.215,h*.73,.12);
    put('box',wi>=3?'#ffbb61':'#ffdb92',xx+w/8,y+h*.55,zz+.072*a,w*.192,h*.48,.06,0,0,0,lit);
    for(let j=-2;j<=2;j++)put('box',wood,xx+w/8+w*j*.032,y+h*.55,zz+.124*a,.046,h*.48,.045);
    for(let j=-1;j<=1;j++)put('box',wood,xx+w/8,y+h*(.55+j*.127),zz+.134*a,w*.22,.055,.055);
   }
   for(let b of [0,.89,1])put('box',wood,x,y+h*b,z+a*(d*.5+.135),w+.26,.14,.23);
   put('box',wood,x+a*w*.5,y+h*.45,z,.13,h*.9,.14);
   if(!f){lantern(x+a*w*.44,y+h*.74,z+d/2+.55,1.16)}
  }
  if(!f){
   for(let j=-2;j<=2;j++){
    put('box',accent,x+j*w*.139,y+h*.76,z+d*.5+.41,w*.133,.7,.052);
    put('box',rice,x+j*w*.139,y+h*.68,z+d*.5+.447,w*.132,.041,.02)
   }
   put('box','#733b2a',x,.19,z+d/2+.35,w+.38,.34,1.6)
  }
  y+=h;
  const top=wi===3?'#e1eeff':roof;
  put('box',dark,x,y+.045,z,w+1.51,.23,d+1.56);
  for(let a of [-1,1]){
   let half=d*.25+.51,hh=.92,ang=Math.atan2(hh,half*2);
   put('box',top,x,y+.58,z+a*half,w+1.95,.2,hypot(half*2,hh),ang*a);
   for(let j=-.5;j<=.501;j+=.042)put('box',wi===3?rice:'#465171',x+(w+1.9)*j,y+.692,z+a*half,.085,.08,hypot(half*2,hh),ang*a);
   put('box',red,x,y,z+a*(d/2+.78),w+1.66,.11,.11)
  }
  put('box',dark,x,y+1.13,z,w+2.07,.25,.27);
  for(let a of [-1,1])put('orb',gold,x+a*(w/2+1.04),y+1.25,z,.21);
  y+=.94;w*=.83;
 }
 if(floors>1){put('cone',gold,x,y+1,z,.3,1.92,.3);for(let i=0;i<6;i++)put('tube',gold,x,y+.33+i*.22,z,.62-i*.069,.085,.62-i*.069)}
}
function fox(){
 const group=(p,x=0,y=0,z=0)=>{let o=new T.Group();o.position.set(x,y,z);p.add(o);return o};
 const fur='#fffaf1',brown='#42282c',sc='#e83524',pink='#ff8b81',coat='#2d5b84';
 function part(p,c,kind,x,y,z,w,h=w,d=w,rz=0,rx=0){
   let mesh=new T.Mesh(shape[kind],material({color:c},true));mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.set(rx,0,rz);p.add(mesh);return mesh
 }
 hero=group(world);body=group(hero,0,.44);head=group(body,0,.75,.035);
 part(body,coat,'ball',0,.045,0,.64,.78,.55);
 part(body,fur,'ball',0,.06,.175,.465,.6,.31);
 part(body,'#2d314c','tube',0,-.06,0,.66,.115,.58);
 part(body,gold,'box',0,-.06,.3,.115,.091,.04);
 part(head,fur,'ball',0,0,0,1.15,.93,.92);
 for(let i of [-1,1]){
  let ear=group(head,i*.342,.278,0);ear.rotation.z=-i*.414;
  part(ear,fur,'cone',0,.16,0,.5,.715,.33);
  part(ear,brown,'cone',0,.423,0,.143,.216,.097);
  part(ear,pink,'cone',0,.145,.075,.309,.483,.157);
  for(let j=0;j<3;j++){
    part(head,fur,'cone',i*(.498-.044*j),-.083-.09*j,0,.26,.359,.326,-i*(1.16+.39*j));
    part(head,sc,'ball',i*(.346-.006*j),-.091-j*.051,.342-j*.014,.144-j*.023,.025,.052,i*(.36-j*.29))
  }
  part(head,brown,'ball',i*.205,.01,.43,.139,.193,.061);
  part(head,'#a55128','ball',i*.205,-.025,.453,.095,.099,.025);
  part(head,'#fff','ball',i*.205-.021,.043,.456,.049);
  part(body,coat,'ball',i*.306,.047,.023,.206,.465,.253,i*.27);
  part(body,fur,'ball',i*.375,-.117,.067,.176,.219,.219);
 }
 part(head,sc,'box',0,.229,.405,.098,.098,.039,.785);
 part(head,fur,'ball',0,-.122,.412,.358,.208,.179);
 part(head,brown,'ball',0,-.077,.503,.11,.071,.057);
 part(head,brown,'ball',0,-.157,.496,.083,.03,.016);
 for(let i=-1;i<=1;i++)part(head,fur,'cone',i*.093,.438,0,.248,.278+(i===0?.089:0),.261,.55);
 part(body,sc,'ball',0,.347,0,.94,.303,.871);
 part(body,'#f64827','ball',0,.403,.012,.913,.268,.89,.063);
 part(body,gold,'ball',0,.244,.441,.162);
 scarf=group(body,.345,.354,-.219);
 part(scarf,'#e52c18','ball',.28,0,0,.71,.21,.155,.33);
 part(scarf,'#ff5730','ball',.226,-.166,-.02,.58,.17,.14,-.35);
 // A little leather satchel with a brass clasp.
 part(body,'#5d3933','box',0,.062,-.264,.505,.414,.186);
 part(body,'#a15432','box',0,.069,-.285,.467,.379,.186);
 part(body,'#cd7540','box',0,.143,-.319,.488,.198,.172);
 part(body,'#6d3831','box',0,.105,-.412,.095,.245,.04);
 part(body,gold,'orb',0,.036,-.439,.071);
 tail=group(body,-.085,-.061,-.185);
 part(tail,fur,'ball',-.232,.042,-.317,.384,.386,.707,0,.32).rotation.y=.81;
 part(tail,fur,'ball',-.555,.213,-.514,.471,.636,.478,-.01,.22).rotation.z=-5.77;
 part(tail,fur,'cone',-.67,.457,-.574,.452,.592,.426,.24,-.16);
 part(tail,'#ee5531','cone',-.717,.655,-.61,.163,.246,.181,.24,-.16);
 feet=[-1,1].map(i=>{let f=group(hero,i*.154,.355,0);part(f,fur,'ball',0,-.143,0,.216,.336,.234);part(f,brown,'ball',0,-.255,.055,.225,.154,.31);return f});
 let map=canvasTex(128,128,g=>{let a=g.createRadialGradient(64,64,5,64,64,64);a.addColorStop(0,'#2d1037b8');a.addColorStop(.52,'#39172068');a.addColorStop(1,'#2e162400');g.fillStyle=a;g.fillRect(0,0,128,128)});
 shade=plane(0,.008,0,1.89,1.3,material({map,transparent:true,depthWrite:false}),-Math.PI/2);
}
// Each network defines its junctions, walkable trails and three destinations.
// The same network drives the 3D surfaces, player boundaries and auto-walk.
const maps=[null,
 {nodes:[[0,4],[0,-3.7],[-6,-3.7],[-6,-9.2],[1.75,-9.2],[1.75,-14.1],[6,-3.7],[6,-6.1]],edges:[[0,1],[1,2],[2,3],[3,4],[1,4],[4,5],[1,6],[6,7],[7,4]],spots:[3,5,7],width:1.36},
 {nodes:[[0,5],[0,-2.3],[-5.3,-4.6],[2.2,-6.7],[6.9,-9.25],[-1.3,-12.5],[-5.3,-10.9],[5.8,-2.5]],edges:[[0,1],[1,2],[2,6],[6,5],[1,3],[3,4],[3,5],[4,7],[7,1],[6,3]],spots:[2,4,5],width:2.14},
 {nodes:[[0,5],[0,-1.6],[-6.9,-7],[0,-8.1],[6,-3.9],[-1.4,-14.8],[6.5,-11],[-5.9,1]],edges:[[0,1],[1,2],[1,3],[1,4],[4,6],[2,3],[2,5],[3,5],[3,6],[6,5],[7,1],[7,2],[0,7]],spots:[5,2,4],width:2.5},
 {nodes:[[0,5],[0,-5.6],[-5.8,-5.6],[5.8,-5.6],[5.8,-11.4],[-5.8,-11.4],[0,-11.4],[0,-16.25]],edges:[[0,1],[1,2],[1,3],[3,4],[2,5],[5,6],[4,6],[1,6],[6,7],[2,6],[3,6]],spots:[4,7,2],width:1.88}
];
let network=null,animations=[];
function assignLayout(){
 network=maps[wi];animations=[];
 stations.forEach((s,i)=>{let [x,z]=network?network.nodes[network.spots[i]]:routes[i];s.x=x;s.z=z});
}
function closestTrail(x,z){
 let best={d:Infinity};
 for(const [a,b] of network.edges){
  let [x0,z0]=network.nodes[a],[x1,z1]=network.nodes[b],u=x1-x0,v=z1-z0;
  let t=clamp(((x-x0)*u+(z-z0)*v)/(u*u+v*v),0,1),px=x0+t*u,pz=z0+t*v,d=hypot(px-x,pz-z);
  if(d<best.d)best={x:px,z:pz,d,a,b}
 }
 return best
}
function safePoint(x,z){
 let p=closestTrail(x,z),scale=min(1,network.width/max(p.d,.001));
 return {x:p.x+(x-p.x)*scale,z:p.z+(z-p.z)*scale}
}
function navigate(x,z,k){
 const goal=safePoint(x,z),nodes=network.nodes.slice(),start=nodes.length,end=start+1;
 nodes.push([player.x,player.z],[goal.x,goal.z]);
 let edges=network.edges.slice(),d=nodes.map(()=>Infinity),before=[],work=new Set(nodes.keys());
 for(let i of [start,end]){let t=closestTrail(...nodes[i]);edges.push([t.a,i],[t.b,i])}
 const pass=(a,b)=>{
  let [x,z]=nodes[a],[u,v]=nodes[b];
  for(let i=0;i<45;i++)if(closestTrail(x+(u-x)*i/45,z+(v-z)*i/45).d>network.width+.001)return false;
  return true
 };
 if(pass(start,end))edges.push([start,end]);
 d[start]=0;
 while(work.size){
  let i=[...work].sort((a,b)=>d[a]-d[b])[0];work.delete(i);if(i===end)break;
  for(const [a,b] of edges){
   if(i!==a&&i!==b)continue;
   let j=i===a?b:a,t=d[i]+hypot(nodes[i][0]-nodes[j][0],nodes[i][1]-nodes[j][1]);
   if(t<d[j]){d[j]=t;before[j]=i}
  }
 }
 nav={...goal,k};
 for(let i=before[end];i!==start&&i!=null;i=before[i])nav={x:nodes[i][0],z:nodes[i][1],next:nav}
}
function starsForWorld(){
 if(!network)return [[0,-6.64],[-1.73,-9.6],[1.73,-9.6],[-2.7,-2.48],[2.7,-2.48],[-4.26,3.72],[4.26,3.72]];
 return network.edges.filter(([a])=>a!==0).slice(0,7).map(([a,b])=>network.nodes[a].map((n,i)=>(n+network.nodes[b][i])/2));
}
function pieces(fn){
 for(const [a,b] of network.edges){
  const [x,z]=network.nodes[a],[u,v]=network.nodes[b],length=hypot(u-x,v-z),angle=Math.atan2(u-x,v-z);
  fn(x,z,u,v,length,angle)
 }
}
function sparklePool(tone,area=34,level=-.29){
 const mat=material({map:canvasTex(768,768,(g,w,h)=>{
  g.fillStyle=tone;g.fillRect(0,0,w,h);
  for(let j=0;j<3700;j++){
   let x=R(0,w),z=R(0,h);g.fillStyle=pick(['#47d3db25','#ffffff14','#31558917','#dbfff523']);g.beginPath();g.ellipse(x,z,R(6,58),R(.4,4),0,0,TAU);g.fill()
  }
  for(let j=0;j<500;j++){g.fillStyle='#e8ffff7a';g.fillRect(R(0,w),R(0,h),R(1,11),R(.4,1.2))}
 })},true);
 plane(0,level,-5,area,area,mat,-Math.PI/2);
 for(let i=0;i<230;i++)put('orb',wi===4?'#7799dd':'#b2fff7',R(-16,16),level+.018,R(-17,7),R(.035,.42),.012,.039,0,R(-.28,.28),0,lit,false);
}
function bambooWorld(){
 sparklePool('#38aca5',95,-.38);sparklePool('#39b3ab',39,-.35);
 pieces((x,z,u,v,len,ang)=>{
   let n=Math.ceil(len/.39);
   for(let j=0;j<n;j++){
    let t=(j+.5)/n,xx=x+(u-x)*t,zz=z+(v-z)*t;
    put('box',pick(['#bc7b49','#d68d50','#ce8d5c','#d49969','#c58961']),xx,-.095,zz,3.25,.16,len/n-.012,0,ang);
    for(let a of [-1,1])put('tube','#6b493b',xx+cos(ang)*a*1.37,-.011,zz-sin(ang)*a*1.37,.044,.008,.044)
   }
   for(let a of [-1,1]){
    let dx=cos(ang)*1.61*a,dz=-sin(ang)*1.61*a;
    for(let j=1;j<len/1.57;j++){
     let t=j/(len/1.57),xx=x+(u-x)*t+dx,zz=z+(v-z)*t+dz;
     if(closestTrail(xx,zz).d<1.49)continue;
     put('tube','#805238',xx,.014,zz,.193,1.29,.193);
     for(let h of [.37,.44,.51])put('tube','#ffd08c',xx,h,zz,.225,.055,.225);
     put('tube','#f0b974',xx,.66,zz,.18,.026,.18)
    }
   }
 });
 for(let [i,[x,z]] of network.nodes.entries()){
  let s=network.spots.includes(i)?4.26:3.36;
  for(let j=-4;j<=4;j++)put('box',j%2?'#c58b50':'#d99855',x,-.066,z+j*s/9,s,.13,s/9-.012);
  if(s>4){for(let a of [-1,1])lamp(x+a*1.82,z-1.4,.92)}
 }
 for(let a of [-1,1]){
  for(let j=0;j<43;j++){
   let x=a*R(8.7,15),z=R(-21,8);
   put('rock',pick(['#4e846b','#3b6e6d','#91bf65']),x,-.58,z,R(2.1,4.1),R(1.6,3.9),R(1.6,3));
   bamboo(x,z,R(5.6,11.1))
  }
  for(let j=0;j<16;j++)bamboo(a*R(4.8,11),R(-20,-14.6),R(6,11));
  for(let j=0;j<6;j++)bamboo(a*R(4.3,5.7),R(1,4),R(4,9));
  tree(a*10,-13,7);
  for(let j=0;j<13;j++)put('rock',pick(['#607978','#508468','#5b857e']),a*R(3.8,9),R(-1.3,.25),R(-16,-12.2),R(1.1,3),R(1.5,3.2),R(1.4,2.7));
 }
 for(let j=0;j<190;j++){
  let x=R(-10,10),z=R(-15,6);if(closestTrail(x,z).d<1.95)continue;
  let r=R(.32,1.12);put('tube',pick(['#5bba66','#9ad65f','#77c871']),x,-.30,z,r,.038,r*.78,0,R(0,TAU));
  if(j%4===0)for(let n=0;n<8;n++)put('orb',n%2?'#ff93bd':'#ffdfed',x+cos(n*.785)*.095,-.19,z+sin(n*.785)*.095,.129,.238,.13,0,-n*.785,-.91,lit,false)
 }
 // Small tea houses on the far bank beyond the piers.
 for(let a of [-1,1]){
  let x=a*6.74,z=-16.77;
  put('rock','#54746c',x,-1.02,z,8.1,2.47,6.85);
  building(x,z,4.46,1,'#246e70');
  fence(x-2.06,-14.08,x+2.06,-14.08,4,.82)
 }
 // A winding mountain stream drops past mossy outcrops in three ribbons.
 for(let j=0;j<52;j++){
  let x=R(-4.4,4.2),h=R(3.3,6.2)-abs(x)*.39,z=R(-21.2,-18.6),r=R(1.4,4);
  put('rock',pick(['#436f6d','#56766f','#416568']),x,h*.29,z,r,h*1.36,r);
  put('rock',pick(['#67a843','#69bb56','#8fbd4a']),x,h*.9,z,r*.84,h*.16,r*.78)
 }
 for(let [x,h,z,width] of [[-.46,5.35,-16.98,2.19],[-2.44,4.15,-16.87,1.18],[1.38,3.35,-16.63,.87]]){
  for(let i=0;i<18;i++){
   let dx=x+(i/17-.5)*width;
   put('orb',i%2?'#acedef':'#9be7ef',dx,h-.064+R(-.034,.08),z-.091,.29,.21,.61,0,0,0,lit,false);
  }
  for(let a of [-1,1]){
   put('rock','#446f72',x+a*width*.79,h*.48,z-.39,.71,h*1.16,.76);
   put('orb','#70ad55',x+a*width*.79,h*1.032,z-.39,1.04,.33,1.14)
  }
  for(let j=0;j<26;j++)put('box',pick(['#a6eeee','#d5f9fe','#70d8ea','#cbffff']),x+width*(j/25-.5),h*.5-.17,z+R(-.17,.17),width*.06,h+.29,.32,0,0,0,lit);
  for(let j=0;j<27;j++)put('orb','#d3ffff',x+R(-.82,.82)*width,R(-.22,.14),z+R(.12,.72),R(.24,1.09),R(.35,.91),R(.45,1.44),0,0,0,lit,false)
 }
 const foam=new T.InstancedMesh(shape.orb,material({color:'#f2ffff'}),86);world.add(foam);foam.frustumCulled=false;
 animations.push(t=>{for(let j=0;j<86;j++){aux.scale.set(.048,.36+(j%5)*.081,.062);aux.position.set(-1.48+(j%18)*.12,5.11-(t*4+j*3.86)%5.37,-16.53);aux.rotation.set(0,0,0);aux.updateMatrix();foam.setMatrixAt(j,aux.matrix)}foam.instanceMatrix.needsUpdate=true});
 for(let [x,z] of [[-2.14,-1.28],[2.07,.25],[3.75,-10.5],[-7.83,-3.5]]){
  put('tube','#815333',x,.94,z,.122,2.68,.122);
  let a=x<0?.69:-.69;bar('#6b4934',[x,2.11,z],[x+a,2.11,z],.096);
  lantern(x+a*.75,1.72,z,.97)
 }
}
function trailSurface(){
 const isSnow=wi===3,terrain=canvasTex(2048,2048,(g,w,h)=>{
  g.translate(1024,1280);g.scale(56,56);g.fillStyle=isSnow?'#edf8ff':'#ac763f';g.fillRect(-20,-26,40,42);
  g.lineCap='round';
  for(let [width,color] of (isSnow?[[5.8,'#d4e6ff'],[5.1,'#c3dcf1'],[4.7,'#d5e6fa']]:[[5.15,'#be874c'],[4.74,'#d59e5e'],[4.37,'#efbf82']])){
   g.lineWidth=width;g.strokeStyle=color;
   pieces((x,z,u,v)=>{g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.stroke()})
  }
  for(let j=0;j<14000;j++){
   let x=R(-16,16),z=R(-20,9);g.fillStyle=pick(isSnow?['#ffffffa9','#eeeefe6b','#7d99d62b']:['#ffe9bd40','#af632c24','#b7733920']);g.beginPath();g.ellipse(x,z,R(.02,.18),R(.01,.09),R(0,TAU),0,TAU);g.fill()
  }
  if(!isSnow)for(let i=0;i<2500;i++){
   let x=R(-13,13),z=R(-18,6);g.save();g.translate(x,z);g.rotate(R(0,6));g.fillStyle=pick(['#ffb427','#e34c1e','#d9471b','#f28224']);g.beginPath();for(let j=0;j<12;j++){let r=j%2?.036:.087;g.lineTo(r*sin(j*.524),r*cos(j*.524))}g.closePath();g.fill();g.restore()
  }
 });
 plane(0,-.02,-256/56,2048/56,2048/56,material({map:terrain},true),-Math.PI/2);
 plane(0,-.05,0,140,140,material({color:isSnow?'#c5ddff':'#ac763f'},true),-Math.PI/2)
}
function stall(x,z,hue,label){
 const s=3.35;
 put('box',wood,x,.5,z,s,1,1.48);put('box','#ecaf76',x,1,z,s+.15,.12,1.56);
 for(let a of [-1,1])put('box','#64342e',x+a*1.55,1.48,z,.105,2.95,.13);
 for(let i=-4;i<=4;i++){
  let c=i%2?hue:'#ffdfa5',u=x+i*.425;
  put('box',c,u,2.71,z,.433,.086,2.28,.219);
  put('box',c,u,2.32,z+1.09,.432,.35,.07);put('orb',c,u,2.18,z+1.09,.434,.247,.081);
  put('box',i%2?'#733c29':'#a3633d',u*.94+x*.06,.51,z+.755,.39,.82,.038)
 }
 for(let i=-1;i<=1;i++){
  let u=x+i*.99;put('box','#b86f3d',u,1.16,z+.22,.94,.22,.87);
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)put('orb',pick([['#f03523','#ee5526'],['#ffbe25','#f89421'],['#92cc47','#aed046']][i+1]),u+(a-1)*.268,1.35+(a===1&&b===1?.12:0),z+.21+(b-1)*.252,.284,.265,.286)
 }
 board(x-1.38,1.61,z+.99,label,hue,rice,.55);lantern(x+1.38,1.76,z+.89,.86)
}
function umbrella(x,z,r){
 put('tube',wood,x,1.32,z,.095,2.68,.095);put('cone','#e33125',x,2.73,z,r*2,.62,r*2,0,.4);
 for(let i=0;i<10;i++){let a=i*TAU/10+.4;bar('#ffc582',[x,3.06,z],[x+sin(a)*r,2.436,z+cos(a)*r],.032,.032,'tube')}
 put('orb',gold,x,3.09,z,.15);put('box',wood,x,.3,z,2.4,.38,.86);put('box','#eb3d29',x,.51,z,2.49,.07,.91)
}
function market(){
 trailSurface();
 stall(-8.91,-7.74,'#b02929','林檎');stall(6.96,-12.53,'#276b77','果物');stall(-1.32,-15.36,'#985187','甘味');stall(2.81,-15.15,'#d04426','茶屋');
 umbrella(-5.1,-.16,1.69);umbrella(5.12,1.02,1.56);
 for(let [x,z] of [[-8.9,-3.8],[9.61,-5.35],[-8.96,-13],[6.84,-15.6],[-11,1.4],[8.57,3],[-5.3,-18.6],[11,-14]])tree(x,z,R(6.9,9));
 building(-10.9,-19.9,5.4,4,'#c7351e');building(11.9,-19.69,6.1,2,'#f1c330');
 for(let [z,top,span] of [[-4.5,5.72,8.48],[-12.76,5.35,9.16]]){
  for(let a of [-1,1])put('tube','#904929',span*a,top*.5,z,.16,top+.2,.16);
  let point=i=>[i*span/9,top-1.52*(1-(i/9)**2),z];
  for(let i=-9;i<=9;i++){
   let [x,y]=point(i);
   if(i<9)bar(dark,point(i),point(i+1),.036,.036,'tube');
   if(i%2===0)lantern(x,y-.325,z,.89);
   else{let c=pick(['#ffe089','#1f9188','#f54a26']);put('blade',c,x,y-.264,z,.56,.539,.09,0,0,Math.PI,lit)}
  }
 }
 for(let a of [-1,1]){
  for(let j=0;j<15;j++){let x=a*R(3,18);put('rock',pick(['#973831','#e76b20','#c54123']),x,.44,-20+R(-2,2),R(2,6),R(2,6),R(3,6))}
  for(let j=0;j<6;j++){let x=a*(9.75+R(0,1)),z=-14+3.36*j;lamp(x,z,.99)}
  for(let j=0;j<11;j++)tree(a*R(12.2,23),R(-27,12),R(4,8.5));
  for(let j=0;j<3;j++)lamp(a*(3.12+j*2.18),4.95,.73);
 }
 for(let i=0;i<280;i++){
  let x=R(-12,12),z=R(-18,6);if(closestTrail(x,z).d<2.84)continue;
  let s=R(.5,1.52);put('rock',pick(['#aa5131','#de671c','#de922f','#714e32','#ac3b1b']),x,.14,z,s,s*.85,s)
 }
}
function lodge(x,z,s){
 // Steep thatched gables and warm timber framing under a heavy blanket of snow.
 const snow='#f2fcff',log='#824339',trim='#412f3b',amber='#ffb549';
 function block(c,u,y,v,w,h,d,roll=0,m=surface){
  put('box',c,x+u*s,y*s,z+v*s,w*s,h*s,d*s,0,0,roll,m)
 }
 block('#746376',0,.29,0,5.83,.59,4.71);
 for(let j=0;j<20;j++)block(j%2?'#a75734':log,0,.66+j*.269,0,Math.min(5.4,(20-j)*.31),.275,4.5);
 for(let side of [-1,1]){
  block(trim,3.19*side*.51,3.17,0,.46,7.06,5.93,side*.5);
  block(snow,3.19*side*.51+.3*side,3.38,0,.45,7.24,6.09,side*.5);
  for(let j=0;j<13;j++)put('orb',snow,x+3.54*side*s,.38*s,z+(j-6)*s*.45,s*.7,s*.7,s*.7);
  block(trim,1.28*side,1.65,2.31,1.39,1.68,.12);
  block(amber,1.28*side,1.65,2.39,1.11,1.31,.08,0,lit);
  block(log,1.28*side,1.65,2.45,.087,1.36,.08);
  block(log,1.28*side,1.71,2.45,1.17,.084,.08);
  block(snow,1.28*side,.96,2.49,1.4,.156,.23);
  block(trim,side*.44,3.71,2.31,.77,1.02,.12);block('#ffdd85',side*.44,3.71,2.39,.64,.86,.06,0,lit);
  glow(x+1.28*side*s,1.71*s,z+2.53*s,2.55*s);
 }
 block(trim,0,1.37,2.37,1.22,2.35,.17);block(log,0,1.31,2.49,.97,2.19,.15);
 block('#ffde78',0,1.88,2.61,.66,.53,.09,0,lit);block(trim,0,2.69,2.67,3.98,.23,.92);
 block(snow,0,2.84,2.67,3.94,.19,.91);block(log,0,.13,2.77,2.3,.28,.9);
 block(trim,-1.21,5.42,-.1,.79,2.81,.84);block(log,-1.21,6.87,-.1,.97,.27,1.09);
 block(snow,-1.21,7.07,-.1,.96,.15,1.09)
}
function snowPal(x,z,c){
 put('ball','#ffffff',x,.64,z,1.47,1.55,1.45);put('ball','#ffffff',x,1.59,z,1.11,1.08,1.11);
 put('tube',c,x,1.21,z,1.11,.2,1.11);put('box',c,x+.31,.93,z+.63,.22,.71,.115,0,.08,.09);
 put('tube',c,x,2.03,z,1.16,.12,1.16);put('taper',c,x,2.29,z,.84,.49,.84);
 put('orb','#ffbd4c',x,2.56,z,.21);
 for(let a of [-1,1]){
  put('ball',dark,x+a*.21,1.72,z+.502,.112);bar(wood,[x+a*.42,.92,z],[x+a*1.14,1.56,z+.09],.068,.075,'tube');
  put('orb','#ff8e88',x+a*.33,1.55,z+.431,.17,.094,.069)
 }
 put('cone','#ff711c',x,1.59,z+.69,.15,.47,.15,1.52);
 for(let j=0;j<3;j++)put('orb',dark,x,.36+.24*j,z+.701,.105);
}
function snowWorld(){
 trailSurface();
 lodge(-7.98,-13.53,1.13);lodge(7.11,-17.6,1.25);lodge(-2.3,-22.9,1.48);lodge(12.63,-6,.89);
 for(let a of [-1,1]){
  for(let j=0;j<22;j++)pine(a*R(11.9,24),R(-26,14),R(5,12));
  for(let j=0;j<19;j++)pine(a*R(1.3,16),R(-37,-23.2),R(5,13));
  for(let j=0;j<48;j++){
   let x=a*R(.6,14),z=R(-20,9);if(closestTrail(x,z).d<4.14)continue;
   put('rock',pick(['#dceaff','#ebfcff','#f9faff']),x,-.45,z,R(2.4,4.06),R(1.1,2.8),R(2,4));
  }
 }
 for(let [x,z,h] of [[-10.8,-4,9.1],[-11.96,-8,8],[-4.7,-17.9,7.1],[3.05,-15.6,8.57],[10.3,-9.6,9.13],[7.1,1.2,6],[5.52,2.52,4],[4.32,-17,6.73]])pine(x,z,h);
 for(let [x,z] of [[-2.98,-7.54],[3.57,-11.91],[-3.66,-16.44],[-9.88,-6],[2.79,2.31],[-3,4.56],[9.14,-3.22]]){
  if(closestTrail(x,z).d<2.84)continue;
  lamp(x,z,.93);put('orb','#fffaff',x,1.8,z,.73,.26,.72)
 }
 snowPal(-9.54,-3.61,'#ba1f36');snowPal(4.57,-.35,'#204779');
 // The red aerial tram follows the same shallow catenary as the cable.
 const wire=u=>[u*19,7.44+1.47*u*u-u*.84,-14+u*1.85];
 for(let j=-30;j<30;j++)bar('#343450',wire(j/30),wire((j+1)/30),.065,.065,'tube');
 const car=new T.Group();world.add(car);
 function carPart(c,y,w,h,d,x=0,z=0){
  const m=new T.Mesh(shape.box,material({color:c},true));m.position.set(x,y,z);m.scale.set(w,h,d);car.add(m)
 }
 carPart(dark,-.55,.121,1.24,.18);carPart('#ef3433',-2.11,2.32,1.92,1.56);
 carPart('#3b4c72',-1.12,2.51,.24,1.74);carPart('#e5fbff',-.99,2.42,.12,1.72);
 carPart('#a6e2ff',-1.85,2.35,.91,1.611);carPart('#ffdda0',-2.45,2.34,.18,1.62);
 for(let a of [-1,0,1])carPart('#3c4158',-1.85,.097,.94,1.63,a*1.11,0);
 car.rotation.y=-.097;car.position.set(...wire(-.26));animations.push(t=>car.position.set(...wire(sin(.161*t-.27)*.60)));
}
function keep(x,z,s,floors){
 const ink='#231f4d',shell='#f3eef7',slate='#364379',rim='#ffb75e';
 function block(c,u,y,v,w,h,d,angle=0,m=surface){
  put('box',c,x+u*s,y*s,z+v*s,w*s,h*s,d*s,0,0,angle,m)
 }
 let y=0,w=10.2;
 for(let j=0;j<5;j++){
  let r=6.41-j*.204;
  block(j%2?'#59628c':'#474c76',0,y+.242,0,r*2,.501,r*1.37);
  for(let i=-4;i<=4;i++)block(i%2?'#5f6a91':'#717ca1',i*r*.211,y+.242,r*.685,r*.206,.44,.145);
  y+=.49
 }
 for(let j=0;j<floors;j++){
  let d=w*.64,h=j?1.96:2.43,v=d*.5;
  block(shell,0,y+h*.5,0,w,h,d);
  for(let a of [-1,1]){
   block(ink,a*w*.48,y+h*.5,0,.18,h,d+.16);
   for(let i=-3;i<=3;i++){
    let b=i*w*.123;
    block(ink,b,y+h*.535,a*(v+.074),w*.094,h*.59,.12);
    block(j===0?'#ffac38':'#ffdf87',b,y+h*.535,a*(v+.136),w*.071,h*.476,.057,0,lit);
    block(ink,b,y+h*.53,a*(v+.177),.054,h*.52,.04);
    block(ink,b,y+h*.55,a*(v+.178),w*.091,.072,.048);
   }
   for(let i of [.08,.94])block(ink,0,y+h*i,a*v,w+.18,.16,.46)
  }
  y+=h;
  let e=w*.5+1.24;
  block(ink,0,y,0,e*2,.22,d+2.17);
  put('roof',slate,x,(y+.73)*s,z,e*2.89*s,1.36*s,(d+2.44)*1.417*s);
  for(let a of [-1,1]){
   block(rim,0,y-.047,a*(v+1.09),e*2,.086,.074,0,lit);
   block(slate,a*(e+.53),y+.27,0,1.43,.28,d+2.22,a*.39);
   block(rim,a*(e+.53),y+.176,v+1.12,1.42,.082,.083,a*.39,lit);
   put('cone',gold,x+a*(e+1.15)*s,(y+.78)*s,z+(v+1.1)*s,.29*s,.81*s,.31*s,0,0,-a*.42,lit);
   block(ink,a*w*.131,y+.7,v+.78,w*.327,.22,.76,-a*.425);
   block(rim,a*w*.131,y+.69,v+1.167,w*.327,.086,.064,-a*.425,lit)
  }
  y+=1.03;w*=.80
 }
 block(ink,0,y+.47,0,w+.75,.26,.52);
 for(let a of [-1,1]){block(rim,a*w*.57,y+.81,0,.35,1.07,.38,-a*.37,lit);put('ball',rim,x+a*w*.62*s,(y+1.36)*s,z,.28*s,.28*s,.28*s,0,0,0,lit)}
}
function castleWorld(){
 sparklePool('#243a7a',108,-.57);
 const tile='#8589c5',ivory='#bcc6ea';
 function deckTile(x,z,w,d){
  put('box','#383b6a',x,-.58,z,w+.12,1.04,d+.12);
  const rows=Math.ceil(d/1.21),cols=Math.ceil(w/1.52);
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   put('box',pick([tile,'#828bc1','#858ec7','#8990c8']),x+(j+.5-cols/2)*w/cols,-.06,z+(i+.5-rows/2)*d/rows,w/cols-.027,.11,d/rows-.026)
  }
 }
 deckTile(0,-8.5,16.12,10.23);deckTile(0,-16.49,6.21,5.75);
 put('box','#663452',0,-.23,1.8,4.93,.37,10.4);
 for(let i=0;i<23;i++)put('box',i%2?'#b54b46':'#a64445',0,-.037,-3.171+i*.451,4.74,.067,.44);
 for(let a of [-1,1]){
  fence(a*2.28,-3.45,a*2.28,6.8,8,1.24);
  fence(a*7.98,-3.41,a*7.98,-13.59,8,.89);
  fence(a*2.26,-3.46,a*8.03,-3.46,5,.89);
  fence(a*2.88,-13.6,a*2.88,-18.81,5,.93);
  put('box','#ffd483',a*1.91,.002,1.8,.079,.008,10.34,0,0,0,lit,false);
  for(let z of [4.47,-.6,-3.48,-13.47,-17.46])lamp(a*(z< -9?2.81:2.34),z,1.1);
  for(let z of [-4.38,-12.61])for(let x of [3.6,7.52])lamp(a*x,z,.96);
  for(let i=0;i<5;i++)put('box',ivory,a*7.45,-.002,-5.12-i*1.69,.106,.018,1.51);
  for(let i=0;i<4;i++){
   let x=a*(i%2?11.72:10.54),z=-14+i*5.63;
   put('rock','#494778',x,-1.62,z,6,4.46,6);tree(x,z,6.8+i*.42)
  }
  keep(a*12.3,-20.1,.71,2);keep(a*21.3,-28,.75,3);
  for(let i=0;i<6;i++)tree(a*R(7.21,23.4),R(-33,-24),R(5,12));
  put('box','#53598e',a*10,-.12,-18.44,14,2.79,2.44);
  for(let i=0;i<9;i++)lantern(a*(3.81+i*1.56),1.52,-17.45,.87)
 }
 keep(0,-24.31,.821,3);
 // Entry through the stone base at the end of the narrow causeway.
 put('box','#201d43',0,1.27,-20.15,3.76,2.56,1.86);
 put('box','#a93136',0,1.13,-19.16,3.09,2.25,.16);
 for(let j=-5;j<=5;j++)put('box','#521e38',j*.302,1.14,-19.05,.048,2.26,.059);
 put('box',gold,0,2.29,-19.02,3.57,.08,.18,0,0,0,lit);
 put('roof','#34406c',0,2.77,-19.26,7.22,.81,3.29);
 put('box',dark,0,2.41,-19.26,4.98,.1,2.24);
 for(let a of [-1,1]){lantern(a*1.78,1.73,-18.81,.94);put('orb',gold,a*.198,1.07,-18.96,.21,.21,.11,0,0,0,lit)}
 // Gilded chrysanthemum inlay at the center of the court.
 for(let i=0;i<16;i++){
  let a=i*TAU/16;
  put('orb','#ffd28a',1.14*sin(a),.004,-8.58+1.14*cos(a),.29,.012,1.56,0,a,0,lit,false)
 }
 put('tube','#ffb84a',0,.002,-8.58,.66,.02,.66,0,0,0,lit,false);
 for(let i=0;i<80;i++){
  let x=R(-19,19),y=R(1.91,12.72),z=R(-34,-6);if(abs(x)<3.9&&y<9)continue;
  let s=R(.17,.43);put('taper',i%3?'#ffb340':'#ff805f',x,y,z,s,s*1.49,s,0,0,Math.sin(i)*.14,lit,false);
  glow(x,y,z+s*.5,s*3.2)
 }
}

function prizes(){
 let path=new T.Shape();
 for(let i=0;i<10;i++){
  let r=i%2?.144:.26,a=i*Math.PI/5;path[i?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)
 }
 path.closePath();
 const geo=new T.ExtrudeGeometry(path,{bevelEnabled:true,depth:.064,bevelSegments:2,steps:1,bevelSize:.026,bevelThickness:.031});newGeo.push(geo);
 let metal=material({color:'#ffbe22',emissive:'#f08807',emissiveIntensity:.55},true),middle=material({color:'#fff596'});
 tokens=[];
 for(let [i,[x,z]] of starsForWorld().entries()){
  let g=new T.Group();g.position.set(x,.66,z);
  let m=new T.Mesh(geo,metal);g.add(m);let a=new T.Mesh(geo,middle);a.scale.setScalar(.7);a.position.z=.064;g.add(a);
  let light=new T.Mesh(shape.tile,world.glow);light.scale.setScalar(1.16);light.position.z=-.1;g.add(light);
  let shadow=plane(x,.002,z,.65,.49,shade.material,-Math.PI/2);
  g.visible=shadow.visible=!state.stars[wi+'-'+i];
  world.add(g);tokens.push({x,z,g,shadow,id:i})
 }
}
function landscape(){
 if(exploreActive){exploreLandscape();return}
 leaves=foliageMat();assignLayout();if(wi===0){ground();
 for(let a of [-1,1]){
  let s=a===1?2:0;
  building(a*6.9,-8.64,5.83,wi===4||wi===2&&a<0?2:1,s?'#485598':'#cf3736',s);
  board(a*7.91,2.26,-6.01,s?'文法':'漢字',s?'#465089':'#b82e2e','#ffeabe',.63);
  lamp(a*3.59,1.53,.98);
  lamp(a*2.53,-6.86,.92);lamp(a*3.56,-4.93,.69);
  fence(a*3.45,1.72,a*8.5,1.72,4,.93);fence(a*2.44,-7.46,a*2.44,-11.4,4,.86);
  fence(a*3,5.83,a*8.67,5.83,5);lamp(a*2.68,5.94,.87);
  for(let j=0;j<5;j++){let u=a*(2.51+j*1.15);lamp(u,-15.1,.83)}
  tree(a*8.18,-1.64,6.74+a*.22);
  tree(a*7.5,-11.19,6.75+a*.4);
  tree(a*8.63,4.33,7.8);
  tree(a*11.87,-5,6.5);
  for(let j=0;j<9;j++){
   let z=R(-19,7),x=R(11,16)*a;pine(x,z,R(5,10));
   if(wi===1)for(let k=0;k<3;k++)bamboo(a*R(9.8,12.3),z,R(5,10));
  }
  if(wi===1)for(let j=0;j<9;j++)bamboo(a*R(3.3,5.6),R(-14,-11.4),7+R(0,4));
  if(wi===2||wi===4)for(let j=0;j<7;j++)lantern(a*(1+j*.93),4.95-.86*sin(Math.PI*j/6),-9.3,.97);
  if(wi===3)for(let j=0;j<7;j++)pine(a*R(5,10),R(-13,-10),R(6,10));
 }
 for(let j=0;j<24;j++){let x=R(-24,24);if(abs(x)>6.9)pine(x,R(-25,-17),R(5,11))}
 building(-11.7,-19,5.4,wi===1?1:4,'#c82d2f');
 building(11,-16,5.1,wi===4?5:2,'#c82d2f');
 building(0,-22,7.75,[1,1,2,2,4][wi],'#02857e');gate(0,-14.6,1.13);
 if(wi===2)for(let j=0;j<3;j++)gate(0,-15.2-j*1.44,1.08-j*.09);
 for(let j=0;j<10;j++){let x=R(-16,16);if(abs(x)>3)tree(x,R(9,14),R(4.6,7.4))}
 fence(-8,7.35,8,7.35,12);garden();
 }else [null,bambooWorld,market,snowWorld,castleWorld][wi]();
 batch();buildDockGatewayVisual();
 fox();prizes();
 let m=material({color:wi===3?'#fff':wi===4?'#ffe588':theme.leaf[2],side:T.DoubleSide});
 petals=new T.InstancedMesh(shape.rock,m,218);world.add(petals);petals.frustumCulled=false;
 particles=Array.from({length:218},()=>[R(-10,10),R(0,9),R(-14,6.1),R(.04,.137),R(.47,1.18)]);
}
function initGfx(){
 try{
  renderer=new T.WebGLRenderer({canvas:$('view'),alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
  scene=new T.Scene();cam=new T.PerspectiveCamera(50,aspect(),.11,88);
  sun=new T.DirectionalLight('#fff',2);sun.position.set(-9,16,6);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.1,far:49});
  sun.shadow.normalBias=.023;sun.shadow.bias=-.00032;sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun);resize();buildWorld();
 } catch(e){console.error(e);gfxFallback(e)}
}
function buildWorld(){
 theme=themes[wi];seed=238+wi*14;dockGatewayModel=null;
 if(world){scene.remove(world);world.traverse(n=>{if(n.isInstancedMesh)n.dispose();if(n.isSkinnedMesh)n.skeleton.dispose()});[...newGeo,...newMats,...newTex].forEach(a=>a.dispose());newGeo.length=newMats.length=newTex.length=0}
 world=new T.Group();scene.add(world);world.add(new T.HemisphereLight(theme.sky,wi>=3?'#b09dc9':'#edc4b4',theme.light));
 sun.color.set(theme.tint);sun.intensity=theme.sun;
 if(wi>=2)sun.position.set(-15,13,-3);else sun.position.set(-10,18,5);
 scene.fog=new T.FogExp2(theme.fog,wi===3?.029:.021);
 renderer.shadowMap.needsUpdate=true;
 setSky();exploreMarkerEls.forEach(e=>e.remove());exploreMarkerEls=[];landscape();resetPosition();if(exploreActive)restoreExplorePosition();else if(portalArrival){Object.assign(player,portalArrival);portalArrival=null}exploreRefreshControls();
}
function resetPosition(){Object.assign(player,{x:0,z:.4,y:0,jump:0,angle:Math.PI,steps:0});yaw=0;pitch=.176;zoom=1;nav=null;near=-1;keys={};stick.x=stick.y=0;home=false}
function setSky(){
 $('sky').className='sky'+wi;
 $('sky').style.backgroundPositionY=wi?['','0.2%','33.45%','66.55%','99.8%'][wi]:'50%';
}
function resize(){
 if(!renderer)return;
 renderer.setPixelRatio(min(devicePixelRatio,1.66,Math.sqrt(2700000/(innerWidth*innerHeight))));
 renderer.setSize(innerWidth,innerHeight,false);cam.aspect=aspect();cam.fov=aspect()<1?59:50;cam.updateProjectionMatrix();
}
const between=(a,b)=>Math.atan2(sin(b-a),cos(b-a));
// A safe crossing on the main path keeps automatic routes clear of buildings.
function walkable(x,z){
 if(exploreActive)return exploreWalkable(x,z)?{x,z}:resolveExplorePoint(player,x,z);
 if(network)return safePoint(x,z);
 let zz=clamp(z,-11.78,4.8),edge=zz< -5.28?1.96:6.54;
 return {x:clamp(x,-edge,edge),z:zz}
}
function routeTo(x,z,k){
 if(exploreActive)return exploreRoute(x,z,k);
 if(network)return navigate(x,z,k);
 let goal={...walkable(x,z),k},p=player,way=[];
 if(p.z< -5.15&&abs(goal.x)>1.71)way.push({x:0,z:-3.4});
 if(goal.z< -5.15&&abs(p.x)>1.71)way.push({x:0,z:-3.4});
 if(goal.z>=-5.15&&p.z>=-5.15&&abs(goal.x-p.x)>6.4)way.push({x:0,z:-1.35});
 if(p.z>1.33&&abs(p.x)>2.51&&goal.z<1.52)way.unshift({x:1.97*Math.sign(p.x),z:2.64});
 if(goal.z>1.9&&abs(goal.x)>2.51&&p.z<1.9)way.push({x:1.97*Math.sign(goal.x),z:2.64});
 nav=way.reverse().reduce((next,spot)=>({...spot,next}),goal)
}
function walk(dt,t){
 let p=player,dx=stick.x+(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dz=stick.y+(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 if(dx||dz)nav=null;
 if(home){yaw+=between(yaw,0)*min(1,dt*8);pitch+=(.176-pitch)*min(1,dt*8);zoom+=(1-zoom)*min(1,dt*8);if(abs(between(yaw,0))<.001){yaw=0;pitch=.176;zoom=1;home=false}}
 if(keys.q||keys.e){home=false;yaw+=((keys.q?1:0)-(keys.e?1:0))*dt*1.96}
 let vx=dx*cos(yaw)+dz*sin(yaw),vz=dz*cos(yaw)-dx*sin(yaw);
 if(nav){
  vx=nav.x-p.x;vz=nav.z-p.z;
  if(hypot(vx,vz)<(nav.k!=null?.95:.19)){
   let go=nav.k;nav=nav.next||null;vx=vz=0;
   if(go!=null&&activateNearby(go)===true)return;
  }
 }
 let len=hypot(vx,vz);walking=len>.036;
 if(walking){
  const beforeX=p.x,beforeZ=p.z;
  let speed=nav?min(1,5.85*dt/len):(keys.shift?5.85:4.24)*dt/max(len,1);
  if(exploreActive)Object.assign(p,resolveExplorePoint(p,p.x+vx*speed,p.z+vz*speed));else if(network)Object.assign(p,safePoint(p.x+vx*speed,p.z+vz*speed));else{
  let nextX=clamp(p.x+vx*speed,-6.54,6.54),nextZ=clamp(p.z+vz*speed,-11.78,4.8);
  if(abs(nextX)>1.96&&nextZ< -5.28){
   if(p.z< -5.28)nextX=1.96*Math.sign(nextX);else nextZ=-5.28;
  }
  if(!nav&&p.y<.76&&abs(nextX)>3.12&&nextZ>1.22&&nextZ<2.05){
   if(abs(p.x)<=3.12)nextX=3.12*Math.sign(nextX);else nextZ=p.z<=1.22?1.22:2.05
  }
  p.x=nextX;p.z=nextZ;}
  if(portalCrossed(beforeX,beforeZ,p.x,p.z))return;
  p.angle+=between(p.angle,Math.atan2(vx,vz))*min(1,dt*15);
  let before=p.steps;p.steps+=dt*(nav?15:12);
  if(Math.floor(before/Math.PI)!==Math.floor(p.steps/Math.PI)&&!p.y)fx('step');
 }
 if(p.jump||p.y){p.jump-=dt*14;p.y=max(0,p.y+p.jump*dt);if(!p.y)p.jump=0}
 let wave=walking?sin(p.steps):0;
 hero.position.set(p.x,p.y,p.z);hero.rotation.y=p.angle;hero.rotation.x=walking?.123:0;
 shade.position.set(p.x,.009,p.z);body.position.y=.455+(walking?.082*abs(wave):.02*sin(t*2.4));
 head.rotation.z=.036*sin(2*t);feet[0].rotation.x=.96*wave;feet[1].rotation.x=-.96*wave;
 scarf.rotation.x=sin(t*4)*.1;scarf.rotation.y=.44+.22*sin(4*t)+(walking?.31:0);tail.rotation.y=.29*sin(t*2.9);tail.rotation.x=.18*sin(t*4.3);
 for(let {x,z,g,shadow,id} of tokens){
  if(!g.visible)continue;
  g.position.y=.71+.112*sin(t*2.76+id);g.rotation.y=yaw+sin(t*2.48+id)*.62;g.rotation.z=.18*sin(t*2+id);
  if(hypot(p.x-x,p.z-z)<.78&&p.y<1){state.stars[wi+'-'+id]=true;g.visible=shadow.visible=false;state.xp+=5;save();hud();fx('coin');floatXP(5)}
 }
 let r=(aspect()>.99?7.56:8.45)*zoom;
 cam.position.set(p.x+sin(yaw)*r,3.51*zoom,p.z+cos(yaw)*r);cam.rotation.set(-pitch,yaw,0,'YXZ');cam.updateMatrixWorld();updateDockGatewayVisibility();
 // Slice away walls and foliage only when they stand between the traveler and the camera.
 let cut=exploreActive?explorationCameraCut(r,p):.11;
 for(let i=.83;i>.02;i-=.04){
   let x=p.x+sin(yaw)*r*i,z=p.z+cos(yaw)*r*i;
   if(exploreActive ? false : network ? closestTrail(x,z).d>network.width+1.31 : (abs(x)>3.52&&z< -5.53&&z> -11.55)||(abs(x)>6.6&&z<3.1)||z>8.68||z< -14.3){
    cut=r*(1.01-i)+.38;break;
   }
 }
 let nearPlane=clamp(cut,.11,r*.81);
 if(abs(cam.near-nearPlane)>.012){cam.near=nearPlane;cam.updateProjectionMatrix()}
 const v=innerHeight,h=innerWidth;
 let sky=$('sky');let sh=Math.max(v*.717,h/(wi?3.94:2.69));
 sky.style.height=sh+'px';sky.style.top=Math.round(Math.min(0,v*(.25-.94*pitch)-sh*(wi===4?.14:.385)))+'px';sky.style.backgroundPositionX='calc(50% + '+Math.round(yaw*sh*1.06-p.x*2+(wi===0?-.19*sh:wi===4?.405*sh:0))+'px)';
 if(exploreActive)updateExploreUI();else updatePins();
}
function tick(t0){
 requestAnimationFrame(tick);
 if(!renderer||!hero||document.hidden||modal){last=t0;return}
 if(t0-last<(reduceMotion?32:14))return;
 let dt=min(.06,(t0-last)/1000);last=t0;time+=dt;
 checkDate();walk(dt,time);
 for(let i=0;i<particles.length;i++){
  let [x,y,z,s,v]=particles[i],t=time*v;
  aux.position.set(x+sin(t*.5+i)*1.64,(y+9-t*(wi===4?-.34:.69)%9)%9,z+cos(t+i));
  aux.rotation.set(t,i+t*1.3,t*2);aux.scale.set(s,.018,s*(wi===3?.9:.5));aux.updateMatrix();petals.setMatrixAt(i,aux.matrix);
 }
 petals.visible=!reduceMotion;petals.instanceMatrix.needsUpdate=true;if(!reduceMotion)for(let animate of animations)animate(time);updateExploreActors(time,!reduceMotion);renderer.render(scene,cam)
}
let last=0;

// Original retellings inspired by public-domain collections. Reference editions: Yei Theodora Ozaki, Japanese Fairy Tales (1903), https://www.gutenberg.org/ebooks/4018 ; Lafcadio Hearn, Kwaidan (1904), https://www.gutenberg.org/ebooks/1210 . No quotations, modern art, audio or protected adaptations.
const FOLKLORE_WORLDS=[
  {
    "name": "Sakura Countryside",
    "jp": "桜の野",
    "description": "Peach orchards, village farms, a sparrow grove and the white hare’s spring.",
    "accent": "#d95575",
    "ground": "#b1c778",
    "characters": [
      [
        "momotaro",
        "Momotarō",
        "桃太郎",
        "Peach Orchard",
        "#e55b45",
        "boy",
        "川子友",
        "An elderly couple found me inside a huge peach that floated down the river. When ogres troubled my village, I left home with millet dumplings. A dog, a monkey and a pheasant joined me after I shared my food. Together we overcame the ogres and brought treasure home.",
        "Find three stones about the river, a child and friendship.",
        "ozaki",
        "Momotaro, or the Story of the Son of a Peach"
      ],
      [
        "hanasaka",
        "Hanasaka Jiisan",
        "花咲か爺さん",
        "Blossom Shrine",
        "#79a25d",
        "elder",
        "木日山",
        "My wife and I loved our little dog. It led us to buried treasure, but a spiteful neighbor tried to imitate us and failed. After our dog died, its spirit showed me how to make bare trees bloom again. I scattered ashes over the branches, and flowers opened.",
        "Follow the grove and find the stones for tree, sun/day and mountain.",
        "ozaki",
        "The Story of the Old Man Who Made Withered Trees to Flower"
      ],
      [
        "sparrow",
        "The Sparrow",
        "舌切り雀",
        "Sparrow Grove",
        "#9c724b",
        "bird",
        "小休食",
        "A gentle old man became my friend. His wife was unkind to me, so I flew away into the hills. When he came searching, my family welcomed him. We offered him two baskets, and he chose the smallest. His kindness brought him gifts; greed brought only trouble.",
        "Find the stones for small, rest and eat among the sparrow’s home.",
        "ozaki",
        "The Tongue-Cut Sparrow"
      ],
      [
        "hare",
        "White Hare of Inaba",
        "因幡の白兎",
        "Hare’s Spring",
        "#e9e6d5",
        "hare",
        "水白人",
        "I wanted to cross the sea, so I tricked the crocodiles into lining up. They punished me when they learned the truth. A kind traveler helped me wash in fresh water and rest on soft cattail pollen. I was grateful and foretold a happy future for him.",
        "Find water, white and person, then return to the spring.",
        "ozaki",
        "The White Hare and the Crocodiles"
      ]
    ]
  },
  {
    "name": "Bamboo Riverlands",
    "jp": "竹の川辺",
    "description": "A shining bamboo grove, fisher boats, a mirror garden and the river shrine.",
    "accent": "#329e80",
    "ground": "#8ec6a0",
    "characters": [
      [
        "kaguya",
        "Princess Kaguya",
        "かぐや姫",
        "Moon Bamboo Grove",
        "#d3b1ec",
        "princess",
        "明家帰",
        "A bamboo cutter found me inside a shining stalk and raised me in his home. Many suitors arrived, but my true home lay beyond the earth. One moonlit night a celestial procession took me back to the moon, and I left my earthly family with sorrow.",
        "Find brightness, home and return.",
        "ozaki",
        "The Bamboo-Cutter and the Moon-Child"
      ],
      [
        "urashima",
        "Urashima Tarō",
        "浦島太郎",
        "Turtle Shore",
        "#447cb6",
        "fisher",
        "海旅界",
        "I rescued a turtle and visited a beautiful palace beneath the sea. Its princess gave me a welcome fit for a guest of honor. When I longed for home, she gave me a box and warned me never to open it. On my return, I discovered generations had passed. Lost time caught up with me when I opened the box.",
        "Find sea, journey and world.",
        "ozaki",
        "The Story of Urashima Taro, the Fisher Lad"
      ],
      [
        "mirror",
        "The Daughter of Matsuyama",
        "松山の鏡",
        "Mirror Garden",
        "#c27692",
        "girl",
        "親思心",
        "Before she died, my mother gave me a mirror. I looked into it whenever I missed her and imagined I could see her face. Someone misunderstood my secret ritual, but my father discovered its meaning. The mirror gave me a place to remember her.",
        "Find parent, thought and heart.",
        "ozaki",
        "The Mirror of Matsuyama"
      ],
      [
        "fisher",
        "The Skillful Fisher",
        "海幸彦",
        "River Shrine",
        "#b98e4f",
        "fisher",
        "魚力物",
        "My brother and I exchanged our hunting and fishing tools for a day. He lost my precious fishhook. As he searched for it, his journey took him to the sea king’s palace, where he found help. Our rivalry taught us that borrowed things carry responsibilities.",
        "Find fish, strength and thing.",
        "ozaki",
        "The Happy Hunter and the Skillful Fisher"
      ]
    ]
  },
  {
    "name": "Maple Mountain Road",
    "jp": "紅葉の山道",
    "description": "Autumn forest, a rice storehouse, mountain dojo and hidden animal clearing.",
    "accent": "#b94c44",
    "ground": "#d4a264",
    "characters": [
      [
        "hidesato",
        "Fujiwara no Hidesato",
        "藤原秀郷",
        "Rice Storehouse",
        "#944a32",
        "warrior",
        "米戦勝",
        "On a bridge I met a great serpent that revealed itself as the Dragon King. He asked for help against an enormous centipede threatening his palace. With courage and cleverness I succeeded, and the grateful king gave me wonderful gifts, including a bag of rice that never emptied.",
        "Find rice, battle and victory.",
        "ozaki",
        "My Lord Bag of Rice"
      ],
      [
        "kintaro",
        "Kintarō",
        "金太郎",
        "Mountain Dojo",
        "#e55b39",
        "boy",
        "成活伝",
        "I grew up among the animals of a mountain forest. My strength was unusual, but my childhood was also full of play. A warrior discovered me and brought me into the human world, where I became a retainer. Children have been hearing about my mountain adventures for generations.",
        "Find growth, activity and transmission.",
        "ozaki",
        "The Adventures of Kintaro, the Golden Boy"
      ],
      [
        "badger",
        "The Badger",
        "狸",
        "Animal Clearing",
        "#92735d",
        "tanuki",
        "化選対",
        "I am the troublesome badger of an old folktale. A clever hare used tricks and disguises to bring me to account after I harmed a farmer’s family. Storytellers tell my ending in different ways. Even cleverness can become cruel when we forget how others feel.",
        "Find transformation, choice and opposition.",
        "ozaki",
        "The Farmer and the Badger"
      ],
      [
        "yamato",
        "Prince Yamato Takeru",
        "日本武尊",
        "Maple Sacred Gate",
        "#b49ad9",
        "warrior",
        "神約守",
        "I traveled through the land on a long and dangerous journey. At Ise, a wise woman entrusted me with a sacred sword and a small bag, and these gifts helped me escape a fire in the grasslands. My adventures became legends.",
        "Find deity, promise and protection.",
        "ozaki",
        "The Story of Prince Yamato Take"
      ]
    ]
  },
  {
    "name": "Snowfall Highland",
    "jp": "雪の高原",
    "description": "Winter woods, mountain lodges, a sacred cherry tree and a snowy lantern road.",
    "accent": "#6996be",
    "ground": "#d8edf8",
    "characters": [
      [
        "yuki",
        "Yuki-onna",
        "雪女",
        "Snow Spirit Forest",
        "#e4f9ff",
        "spirit",
        "氷凍温",
        "On a freezing night I appeared before two woodcutters sheltering from a storm. I spared the younger man when he promised never to reveal what he saw. Years later, he told his wife the secret. I was that same snow woman. When he broke his promise, I vanished into the winter night.",
        "Find ice, freeze and warmth.",
        "hearn",
        "Yuki-Onna"
      ],
      [
        "sakura",
        "The Cherry Tree Keeper",
        "十六桜",
        "Winter Cherry Shrine",
        "#eb9bad",
        "elder",
        "祈承季",
        "A samurai cared for a cherry tree for many years. When it died, he offered his own life so its spirit could live on. The legend says the tree bloomed each year on the sixteenth day of the first month, even in the cold.",
        "Find prayer, receiving/inheriting and season.",
        "hearn",
        "Jiu-Roku-Zakura"
      ],
      [
        "longlife",
        "The Immortality Seeker",
        "不老長寿の旅人",
        "Highland Lodge",
        "#a49bc9",
        "elder",
        "寿永極",
        "I feared death so much that I set out to find a land where people lived forever. When I arrived, I discovered something unexpected: endless life could become a burden. I had to reconsider what made a mortal life precious.",
        "Find longevity, eternity and limit/extreme.",
        "ozaki",
        "The Story of the Man Who Did Not Wish to Die"
      ],
      [
        "otei",
        "O-Tei",
        "お貞",
        "Lantern Road",
        "#b58ca5",
        "girl",
        "恋再境",
        "My beloved and I were promised to one another before I grew ill. I asked him to trust that we might meet again. Years after my death, a young woman spoke words that recalled our old promise. The tale remembers a love that reaches across the boundary between lives.",
        "Find love, again and boundary.",
        "hearn",
        "The Story of O-Tei"
      ]
    ]
  },
  {
    "name": "Moonlit Castle Province",
    "jp": "月夜の城下",
    "description": "A lantern castle town, misty willow grove, spirit temple and a dream palace.",
    "accent": "#8e79c5",
    "ground": "#72929f",
    "characters": [
      [
        "hoichi",
        "Hōichi",
        "芳一",
        "Spirit Temple",
        "#ad9372",
        "monk",
        "霊魂護",
        "I was a blind storyteller, known for reciting the history of the Heike. One night a mysterious court summoned me to perform. I did not know my listeners were spirits. Temple priests tried to protect me by writing sacred characters on my body. Words have a strange power.",
        "Find spirit, soul and protection.",
        "hearn",
        "The Story of Mimi-Nashi-Hoichi"
      ],
      [
        "mujina",
        "The Faceless Stranger",
        "むじな",
        "Lantern Alley",
        "#756c83",
        "spirit",
        "怪幻影",
        "A merchant saw me weeping beside a road at night. When I turned, he saw that my face had no features. He ran to a vendor for help, but there he encountered another apparition. Familiar streets can hold mysteries when darkness falls.",
        "Find mystery, illusion and shadow.",
        "hearn",
        "Mujina"
      ],
      [
        "aoyagi",
        "Aoyagi",
        "青柳",
        "Willow Grove",
        "#71ad92",
        "princess",
        "柳霧離",
        "A young samurai found shelter in the mountain house where I lived. We fell in love and lived happily together, until I felt a dreadful pain and disappeared. He learned that my life had been bound to an old willow tree. In my story, love and the natural world belong together.",
        "Find willow, mist and separation.",
        "hearn",
        "The Story of Aoyagi"
      ],
      [
        "akinosuke",
        "Akinosuke",
        "秋之助",
        "Dream Palace",
        "#d9b95f",
        "warrior",
        "宮幽秘",
        "While I dozed under a tree, messengers carried me to a magnificent palace. I lived through a lifetime of joys and losses as a governor in a distant land. Yet when I woke, I discovered a tiny world below me. Perhaps there are other realms within our own.",
        "Find palace, hidden spirit and secrecy.",
        "hearn",
        "The Dream of Akinosuke"
      ]
    ]
  }
];
const FOLKLORE_SOURCES={ozaki:{name:'Yei Theodora Ozaki · Japanese Fairy Tales (1903)',url:'https://www.gutenberg.org/ebooks/4018'},hearn:{name:'Lafcadio Hearn · Kwaidan (1904)',url:'https://www.gutenberg.org/ebooks/1210'}};


const FOLKLORE_LINES={"momotaro": ["川に大きな桃が流れてきました。", "A large peach floated down the river."], "hanasaka": ["木に花が咲きました。", "Flowers bloomed on the tree."], "sparrow": ["小さいかごをもらいました。", "He received the small basket."], "hare": ["白いうさぎは水を探しました。", "The white hare looked for water."], "kaguya": ["かぐや姫は月へ帰りました。", "Princess Kaguya returned to the moon."], "urashima": ["海の底に不思議な世界がありました。", "There was a mysterious world beneath the sea."], "mirror": ["母のことを思い出しました。", "She remembered her mother."], "fisher": ["借りた物を大切にしましょう。", "Let’s take care of things we borrow."], "hidesato": ["米がなくならない袋をもらったそうです。", "It is said that he received a bag that never ran out of rice."], "kintaro": ["山で動物たちと暮らしながら成長しました。", "He grew up living with the animals in the mountains."], "badger": ["だれかを傷つける選択には気をつけよう。", "Be careful about choices that hurt someone."], "yamato": ["神聖な贈り物が旅人を守りました。", "A sacred gift protected the traveler."], "yuki": ["凍る夜に交わした約束が運命を変えた。", "A promise made on a freezing night changed his fate."], "sakura": ["季節が巡るたび、その祈りが花に宿る。", "Every season, that prayer lives in the blossoms."], "longlife": ["永遠の命を求める旅は、生きる意味を問い直すことになった。", "The search for eternal life led him to reconsider the meaning of living."], "otei": ["二人は生と死の境を越えて再び出会った。", "The two met again across the boundary of life and death."], "hoichi": ["文字には魂を護る力があると信じられていた。", "It was believed that written characters had the power to protect a soul."], "mujina": ["闇に潜む怪異は、幻なのか現実なのか。", "Is the strange apparition lurking in darkness an illusion, or reality?"], "aoyagi": ["柳の命が絶えると、愛する者との別離が訪れた。", "When the willow’s life ended, separation from her beloved followed."], "akinosuke": ["夢の宮殿には、人知れぬ世界の秘密が隠されていた。", "A secret of an unknown world was concealed within the dream palace."]};

/* Folklore sentence readings: contextual kana, modified Hepburn romanization. */
const FOLKLORE_READING={
 "momotaro": [
  [
   [
    "川",
    "かわ"
   ],
   [
    "に"
   ],
   [
    "大",
    "おお"
   ],
   [
    "きな"
   ],
   [
    "桃",
    "もも"
   ],
   [
    "が"
   ],
   [
    "流",
    "なが"
   ],
   [
    "れてきました。"
   ]
  ],
  "Kawa ni ōkina momo ga nagarete kimashita."
 ],
 "hanasaka": [
  [
   [
    "木",
    "き"
   ],
   [
    "に"
   ],
   [
    "花",
    "はな"
   ],
   [
    "が"
   ],
   [
    "咲",
    "さ"
   ],
   [
    "きました。"
   ]
  ],
  "Ki ni hana ga sakimashita."
 ],
 "sparrow": [
  [
   [
    "小",
    "ちい"
   ],
   [
    "さいかごをもらいました。"
   ]
  ],
  "Chīsai kago o moraimashita."
 ],
 "hare": [
  [
   [
    "白",
    "しろ"
   ],
   [
    "いうさぎは"
   ],
   [
    "水",
    "みず"
   ],
   [
    "を"
   ],
   [
    "探",
    "さが"
   ],
   [
    "しました。"
   ]
  ],
  "Shiroi usagi wa mizu o sagashimashita."
 ],
 "kaguya": [
  [
   [
    "かぐや"
   ],
   [
    "姫",
    "ひめ"
   ],
   [
    "は"
   ],
   [
    "月",
    "つき"
   ],
   [
    "へ"
   ],
   [
    "帰",
    "かえ"
   ],
   [
    "りました。"
   ]
  ],
  "Kaguya-hime wa tsuki e kaerimashita."
 ],
 "urashima": [
  [
   [
    "海",
    "うみ"
   ],
   [
    "の"
   ],
   [
    "底",
    "そこ"
   ],
   [
    "に"
   ],
   [
    "不思議",
    "ふしぎ"
   ],
   [
    "な"
   ],
   [
    "世界",
    "せかい"
   ],
   [
    "がありました。"
   ]
  ],
  "Umi no soko ni fushigi na sekai ga arimashita."
 ],
 "mirror": [
  [
   [
    "母",
    "はは"
   ],
   [
    "のことを"
   ],
   [
    "思",
    "おも"
   ],
   [
    "い"
   ],
   [
    "出",
    "だ"
   ],
   [
    "しました。"
   ]
  ],
  "Haha no koto o omoidashimashita."
 ],
 "fisher": [
  [
   [
    "借",
    "か"
   ],
   [
    "りた"
   ],
   [
    "物",
    "もの"
   ],
   [
    "を"
   ],
   [
    "大切",
    "たいせつ"
   ],
   [
    "にしましょう。"
   ]
  ],
  "Karita mono o taisetsu ni shimashō."
 ],
 "hidesato": [
  [
   [
    "米",
    "こめ"
   ],
   [
    "がなくならない"
   ],
   [
    "袋",
    "ふくろ"
   ],
   [
    "をもらったそうです。"
   ]
  ],
  "Kome ga nakunaranai fukuro o moratta sō desu."
 ],
 "kintaro": [
  [
   [
    "山",
    "やま"
   ],
   [
    "で"
   ],
   [
    "動物",
    "どうぶつ"
   ],
   [
    "たちと"
   ],
   [
    "暮",
    "く"
   ],
   [
    "らしながら"
   ],
   [
    "成長",
    "せいちょう"
   ],
   [
    "しました。"
   ]
  ],
  "Yama de dōbutsutachi to kurashi nagara seichō shimashita."
 ],
 "badger": [
  [
   [
    "だれかを"
   ],
   [
    "傷",
    "きず"
   ],
   [
    "つける"
   ],
   [
    "選択",
    "せんたく"
   ],
   [
    "には"
   ],
   [
    "気",
    "き"
   ],
   [
    "をつけよう。"
   ]
  ],
  "Dareka o kizutsukeru sentaku ni wa ki o tsukeyō."
 ],
 "yamato": [
  [
   [
    "神聖",
    "しんせい"
   ],
   [
    "な"
   ],
   [
    "贈",
    "おく"
   ],
   [
    "り"
   ],
   [
    "物",
    "もの"
   ],
   [
    "が"
   ],
   [
    "旅人",
    "たびびと"
   ],
   [
    "を"
   ],
   [
    "守",
    "まも"
   ],
   [
    "りました。"
   ]
  ],
  "Shinsei na okurimono ga tabibito o mamorimashita."
 ],
 "yuki": [
  [
   [
    "凍",
    "こお"
   ],
   [
    "る"
   ],
   [
    "夜",
    "よる"
   ],
   [
    "に"
   ],
   [
    "交",
    "か"
   ],
   [
    "わした"
   ],
   [
    "約束",
    "やくそく"
   ],
   [
    "が"
   ],
   [
    "運命",
    "うんめい"
   ],
   [
    "を"
   ],
   [
    "変",
    "か"
   ],
   [
    "えた。"
   ]
  ],
  "Kōru yoru ni kawashita yakusoku ga unmei o kaeta."
 ],
 "sakura": [
  [
   [
    "季節",
    "きせつ"
   ],
   [
    "が"
   ],
   [
    "巡",
    "めぐ"
   ],
   [
    "るたび、その"
   ],
   [
    "祈",
    "いの"
   ],
   [
    "りが"
   ],
   [
    "花",
    "はな"
   ],
   [
    "に"
   ],
   [
    "宿",
    "やど"
   ],
   [
    "る。"
   ]
  ],
  "Kisetsu ga meguru tabi, sono inori ga hana ni yadoru."
 ],
 "longlife": [
  [
   [
    "永遠",
    "えいえん"
   ],
   [
    "の"
   ],
   [
    "命",
    "いのち"
   ],
   [
    "を"
   ],
   [
    "求",
    "もと"
   ],
   [
    "める"
   ],
   [
    "旅",
    "たび"
   ],
   [
    "は、"
   ],
   [
    "生",
    "い"
   ],
   [
    "きる"
   ],
   [
    "意味",
    "いみ"
   ],
   [
    "を"
   ],
   [
    "問",
    "と"
   ],
   [
    "い"
   ],
   [
    "直",
    "なお"
   ],
   [
    "すことになった。"
   ]
  ],
  "Eien no inochi o motomeru tabi wa, ikiru imi o toinaosu koto ni natta."
 ],
 "otei": [
  [
   [
    "二人",
    "ふたり"
   ],
   [
    "は"
   ],
   [
    "生",
    "せい"
   ],
   [
    "と"
   ],
   [
    "死",
    "し"
   ],
   [
    "の"
   ],
   [
    "境",
    "さかい"
   ],
   [
    "を"
   ],
   [
    "越",
    "こ"
   ],
   [
    "えて"
   ],
   [
    "再",
    "ふたた"
   ],
   [
    "び"
   ],
   [
    "出会",
    "であ"
   ],
   [
    "った。"
   ]
  ],
  "Futari wa sei to shi no sakai o koete futatabi deatta."
 ],
 "hoichi": [
  [
   [
    "文字",
    "もじ"
   ],
   [
    "には"
   ],
   [
    "魂",
    "たましい"
   ],
   [
    "を"
   ],
   [
    "護",
    "まも"
   ],
   [
    "る"
   ],
   [
    "力",
    "ちから"
   ],
   [
    "があると"
   ],
   [
    "信",
    "しん"
   ],
   [
    "じられていた。"
   ]
  ],
  "Moji ni wa tamashii o mamoru chikara ga aru to shinjirarete ita."
 ],
 "mujina": [
  [
   [
    "闇",
    "やみ"
   ],
   [
    "に"
   ],
   [
    "潜",
    "ひそ"
   ],
   [
    "む"
   ],
   [
    "怪異",
    "かいい"
   ],
   [
    "は、"
   ],
   [
    "幻",
    "まぼろし"
   ],
   [
    "なのか"
   ],
   [
    "現実",
    "げんじつ"
   ],
   [
    "なのか。"
   ]
  ],
  "Yami ni hisomu kaii wa, maboroshi na no ka genjitsu na no ka."
 ],
 "aoyagi": [
  [
   [
    "柳",
    "やなぎ"
   ],
   [
    "の"
   ],
   [
    "命",
    "いのち"
   ],
   [
    "が"
   ],
   [
    "絶",
    "た"
   ],
   [
    "えると、"
   ],
   [
    "愛",
    "あい"
   ],
   [
    "する"
   ],
   [
    "者",
    "もの"
   ],
   [
    "との"
   ],
   [
    "別離",
    "べつり"
   ],
   [
    "が"
   ],
   [
    "訪",
    "おとず"
   ],
   [
    "れた。"
   ]
  ],
  "Yanagi no inochi ga taeru to, aisuru mono to no betsuri ga otozureta."
 ],
 "akinosuke": [
  [
   [
    "夢",
    "ゆめ"
   ],
   [
    "の"
   ],
   [
    "宮殿",
    "きゅうでん"
   ],
   [
    "には、"
   ],
   [
    "人知",
    "ひとし"
   ],
   [
    "れぬ"
   ],
   [
    "世界",
    "せかい"
   ],
   [
    "の"
   ],
   [
    "秘密",
    "ひみつ"
   ],
   [
    "が"
   ],
   [
    "隠",
    "かく"
   ],
   [
    "されていた。"
   ]
  ],
  "Yume no kyūden ni wa, hitoshirenu sekai no himitsu ga kakusarete ita."
 ]
};
function loreRomajiVisible(world){return typeof state.loreRomaji==='boolean'?state.loreRomaji:world<2}
function loreReadingHTML(id,world){
 const [parts,roman]=FOLKLORE_READING[id],show=loreRomajiVisible(world);
 const sentence=parts.map(([base,kana])=>kana?'<ruby>'+escapeLore(base)+'<rp>(</rp><rt>'+escapeLore(kana)+'</rt><rp>)</rp></ruby>':escapeLore(base)).join('');
 return '<div class="lore-reading"><p class="lore-sentence" lang="ja">'+sentence+'</p><div class="lore-reading-aids"><button type="button" id="loreRomajiToggle" class="lore-romaji-toggle" aria-pressed="'+show+'" aria-controls="loreRomaji">Rōmaji</button><span id="loreRomaji" class="lore-romaji" lang="ja-Latn"'+(show?'':' hidden')+'>'+escapeLore(roman)+'</span></div><small>'+escapeLore(FOLKLORE_LINES[id][1])+'</small></div>';
}
function wireLoreReading(world){
 const toggle=$('loreRomajiToggle'),roman=$('loreRomaji');
 toggle.onclick=()=>{state.loreRomaji=!loreRomajiVisible(world);toggle.setAttribute('aria-pressed',String(state.loreRomaji));roman.hidden=!state.loreRomaji;save()};
}


// Expansive 3-D folklore regions. Original code; all previous docks, lessons, study IDs and sound assets retained.
let exploreActive=false,exploreObjects=[],exploreObstacles=[],exploreCameraObstacles=[],exploreMarkerEls=[],exploreSaveAt=0,exploreLastPos=null;
const exploreCenters=[[-15,-15],[15,-15],[-15,11],[15,11]];
const exploreLimits={min:-24,max:24};

// Physical torii gateways. Portal IDs are separate from existing story/stone identities.
let dockGatewayPin=null,portalArrival=null,portalBusy=false;
const dockGateway=()=>({id:'dock-gateway',kind:'portal',name:'Explore '+FOLKLORE_WORLDS[wi].name,shortName:'WORLD GATE',x:0,z:4.05,target:wi,region:true,tint:FOLKLORE_WORLDS[wi].accent});
function worldGateways(i=wi){
 const gates=[{id:'dock',kind:'exit',name:'Study dock',shortName:'STUDY DOCK',x:0,z:22,target:i,region:false,tint:'#e5b464'}];
 if(i>0)gates.push({id:'portal-prev',kind:'portal',name:FOLKLORE_WORLDS[i-1].name,shortName:themes[i-1].key,x:-9,z:22,target:i-1,region:true,tint:FOLKLORE_WORLDS[i-1].accent});
 if(i<4)gates.push({id:'portal-next',kind:'portal',name:FOLKLORE_WORLDS[i+1].name,shortName:themes[i+1].key,x:9,z:22,target:i+1,region:true,tint:FOLKLORE_WORLDS[i+1].accent});
 return gates;
}
const isGateway=o=>o?.kind==='portal'||o?.kind==='exit';
function gatewayLabel(o){return o.id==='dock'?'Enter study dock':o.id==='dock-gateway'?'Enter '+FOLKLORE_WORLDS[wi].name:'Enter '+themes[o.target].key+' · '+o.name}
function portalReserved(x,z,r){return worldGateways().some(o=>Math.abs(x-o.x)<2.8+r&&z>12-r)}
function gatewayVisual(o,large=true){
 const {x,z,tint}=o,s=large?1:.88,post=1.78*s,ink='#34283a',verm='#a74535',golden='#f7d493';
 // Two open posts, feet, raised lintels and curved eaves define a genuinely walkable torii.
 for(const a of [-1,1]){
  const xx=x+a*post;
  put('tube',ink,xx,.21*s,z,.62*s,.42*s,.62*s);
  put('tube',verm,xx,1.81*s,z,.41*s,3.26*s,.41*s);
  for(const y of [.48,2.99])put('tube',golden,xx,y*s,z,.51*s,.10*s,.51*s);
  put('box',ink,xx,3.17*s,z,.61*s,.23*s,.56*s);
  lantern(x+a*2.28*s,2.44*s,z,.84*s);
 }
 put('box',verm,x,2.91*s,z,4.65*s,.26*s,.44*s);
 put('box',verm,x,3.53*s,z,5.12*s,.34*s,.58*s);
 put('box',ink,x,3.76*s,z,5.18*s,.23*s,.76*s);
 for(const a of [-1,1])put('box',ink,x+a*2.72*s,3.85*s,z,.75*s,.23*s,.76*s,0,0,a*.21);
 put('box',golden,x,3.46*s,z,5.06*s,.05*s,.62*s,0,0,0,lit);
 // Soft, translucent magic curtain, with open silhouettes through the opening.
 let shimmer=canvasTex(256,256,(g,w,h)=>{
  g.clearRect(0,0,w,h);const aura=g.createRadialGradient(w*.5,h*.6,3,w*.5,h*.6,w*.68);aura.addColorStop(0,'#ffffff6a');aura.addColorStop(.32,tint+'76');aura.addColorStop(.8,tint+'20');aura.addColorStop(1,'#ffffff00');g.fillStyle=aura;g.fillRect(0,0,w,h);
  for(let a=0;a<4;a++){g.strokeStyle=a%2?'#ffffff8f':tint+'9a';g.lineWidth=1.4;g.beginPath();for(let j=0;j<=80;j++){let t=j/80,xx=w*(.5+.39*sin(t*6.28+a*1.57)*(1-.21*sin(t*3.14))),yy=h*t;j?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}
  for(let j=0;j<31;j++){const xx=((j*79+52)%178)+39,yy=((j*137+9)%226)+13;g.fillStyle=j%4?'#fff8dcab':'#ffe8b8';g.fillRect(xx,yy,j%4?2:4,j%4?2:4)}
 });
 const veil=plane(x,1.51*s,z,3.03*s,2.80*s,material({map:shimmer,transparent:true,depthWrite:false,side:T.DoubleSide}));
 animations.push(t=>{veil.material.opacity=.78+.16*sin(t*1.7+o.x*.16)});
 let plaque=canvasTex(384,154,(g,w,h)=>{
  g.fillStyle='#292337';g.fillRect(0,0,w,h);g.lineWidth=6;g.strokeStyle=golden;g.strokeRect(5,5,w-10,h-10);g.fillStyle='#fff7d7';g.font='bold 47px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(o.shortName,w/2,49,w-25);
  g.fillStyle='#ffe8b2';g.font='bold 24px sans-serif';g.fillText(o.id==='dock'?themes[wi].key+' · Return to lessons':o.id==='dock-gateway'?FOLKLORE_WORLDS[wi].name:o.name,w/2,113,w-22);
 });
 for(const a of [-1,1])plane(x,3.21*s,z+a*.31*s,2.62*s,1.02*s,material({map:plaque}),0,a===1?0:Math.PI);
 // Ground inlay does not obstruct travel; posts alone are collisions in the expedition.
 const inlay=canvasTex(256,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#322b4155';g.beginPath();g.ellipse(w/2,h/2,w*.48,h*.43,0,0,TAU);g.fill();g.strokeStyle='#fff5caac';g.lineWidth=5;g.stroke();for(let a=0;a<8;a++){const t=a*TAU/8;g.fillStyle='#ffe9b0';g.fillRect(w/2+cos(t)*84-2,h/2+sin(t)*35-2,4,4)}});
 plane(x,.025,z,3.28*s,1.48*s,material({map:inlay,transparent:true,depthWrite:false}),-Math.PI/2);
 if(large){for(const a of [-1,1])addExploreObstacle(x+a*post,z,.32);exploreCameraObstacles.push({x,z,r:2.65,threshold:2.65})}
}
// Keep the physical dock gate in its own group so a near camera cannot obscure
// the fox and lessons. The actual gate remains walkable; only its geometry is cut away.
let dockGatewayModel=null;
function buildDockGatewayVisual(){
 const root=world;dockGatewayModel=new T.Group();root.add(dockGatewayModel);world=dockGatewayModel;
 try{gatewayVisual(dockGateway(),false);batch()}finally{world=root}
}
function dockGatewayOccludes(cx,cz,px,pz){
 const o=dockGateway(),planeZ=o.z,dc=cz-planeZ,dp=pz-planeZ;
 if(dc*dp>=0)return false;
 const ratio=(planeZ-cz)/(pz-cz),x=cx+(px-cx)*ratio;
 return Math.abs(x-o.x)<3.35;
}
function updateDockGatewayVisibility(){
 if(!dockGatewayModel||exploreActive)return;
 const visible=!dockGatewayOccludes(cam.position.x,cam.position.z,player.x,player.z);
 if(visible!==dockGatewayModel.visible){dockGatewayModel.visible=visible;renderer.shadowMap.needsUpdate=true}
}
function approachGateway(o){
 if(unavailable){if(exploreActive)openExploreObject(o.id);else travelGateway(o);return}
 if(hypot(player.x-o.x,player.z-o.z)<2.2){travelGateway(o);return}
 // Turn the camera toward the landmark as the fox approaches.
 yaw=Math.atan2(player.x-o.x,player.z-o.z);home=false;routeTo(o.x,o.z,o.id);fx('go');
}
function ensureDockGatewayPin(){
 if(dockGatewayPin)return dockGatewayPin;
 let b=document.createElement('button');b.className='pin portal-pin';b.textContent='⛩ World gateway';b.setAttribute('aria-label','Walk to the world gateway');b.hidden=true;b.onclick=()=>approachGateway(dockGateway());$('pins').append(b);dockGatewayPin=b;return b;
}
function updateDockGatewayPin(){
 const b=ensureDockGatewayPin(),o=dockGateway();
 if(exploreActive||unavailable||dockGatewayModel?.visible===false){b.hidden=true;return}
 const q=V(o.x,2.65,o.z).project(cam),ww=innerWidth,hh=innerHeight,x=ww*(q.x+1)/2,y=hh*(1-q.y)/2;
 b.hidden=q.z<-1||q.z>1||x<82||x>ww-82||y<hh*.25||y>hh*.70;
 if(!b.hidden){b.style.left=x+'px';b.style.top=y+'px'}
}
function portalCrossed(beforeX,beforeZ,afterX,afterZ){
 if(portalBusy||afterZ<=beforeZ||player.y>.65)return false;
 const gates=exploreActive?worldGateways():[dockGateway()];
 for(const o of gates){
  if(beforeZ>=o.z||afterZ<o.z)continue;
  const x=beforeX+(afterX-beforeX)*((o.z-beforeZ)/(afterZ-beforeZ));
  if(Math.abs(x-o.x)<1.15)return travelGateway(o);
 }
 return false;
}
function travelGateway(o){
 if(!isGateway(o)||portalBusy)return false;
 portalBusy=true;
 const old=wi,wasExplore=exploreActive;
 if(wasExplore)rememberExplore();
 if(panel.open)closePanel();nav=null;near=-1;resetTouch();$('act').hidden=true;
 wi=state.wi=o.target;exploreActive=!!o.region;state.folklore.active=exploreActive;
 // Arrive several steps inside the destination. Never spawn in a portal trigger.
 const arrivalX=wasExplore&&o.region?(o.target>old?-9:9):0;
 portalArrival=exploreActive?{x:arrivalX,z:13}:{x:0,z:.4};
 if(exploreActive)state.folklore.positions[wi]={...portalArrival};
 save();fx('travel');$('fade').style.opacity='1';
 try{
  if(!unavailable)buildWorld();
  else {setSky();portalArrival=null;if(exploreActive)loreJournal()}
  hud();toast(exploreActive?themes[wi].key+' · '+FOLKLORE_WORLDS[wi].name:themes[wi].key+' · Study dock');
 }catch(e){console.error(e);portalArrival=null;gfxFallback(e)}
 finally{$('fade').style.opacity='0';portalBusy=false}
 return true;
}
function activateNearby(k){
 if(k===-1||k==null)return false;
 if(exploreActive)return openExploreObject(k);
 if(k==='dock-gateway')return travelGateway(dockGateway());
 if(typeof k==='number'&&k>=0)startLesson(k);
 return false;
}

const exploreEscape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function loreSlots(i=wi){
 const m=FOLKLORE_WORLDS[i];let objects=worldGateways(i);
 m.characters.forEach((row,j)=>{
  const [x,z]=exploreCenters[j],npc={id:row[0],kind:'story',name:row[1],x,z,row,index:j};
  objects.push(npc);
  const offsets=j%2===0?[[-5,5],[5,-1],[7,5]]:[[5,5],[-5,-1],[-7,5]];
  [...row[6]].forEach((kanji,k)=>objects.push({kind:'kanji',id:row[0]+'-'+k,name:kanji,kanji,x:x+offsets[k][0],z:z+offsets[k][1],story:row[0]}));
 });
 return objects
}
const emptyFolklore=()=>({active:false,heard:{},found:{},completed:{},positions:{}});
const loreKey=(i,id)=>i+':'+id;
function validExploreSave(v){
 if(!v||typeof v!=='object'||Array.isArray(v)||typeof v.active!=='boolean')return false;
 for(let prop of ['heard','found','completed','positions'])if(!v[prop]||typeof v[prop]!=='object'||Array.isArray(v[prop]))return false;
 const ids={heard:new Set(),found:new Set(),completed:new Set()};
 for(let i=0;i<5;i++)for(let o of loreSlots(i)){if(o.kind==='story'){ids.heard.add(loreKey(i,o.id));ids.completed.add(loreKey(i,o.id))}else if(o.kind==='kanji')ids.found.add(loreKey(i,o.id))}
 for(let k of Object.keys(ids))for(let [id,b] of Object.entries(v[k]))if(!ids[k].has(id)||typeof b!=='boolean')return false;
 for(let [k,p] of Object.entries(v.positions))if(!/^[0-4]$/.test(k)||!p||!Number.isFinite(p.x)||!Number.isFinite(p.z)||Math.abs(p.x)>24||Math.abs(p.z)>24)return false;
 return true
}
function initExploreState(){if(!validExploreSave(state.folklore))state.folklore=emptyFolklore();exploreActive=state.folklore.active}
function exploreCounts(i=wi){const o=loreSlots(i);return {found:o.filter(x=>x.kind==='kanji'&&state.folklore.found[loreKey(i,x.id)]).length,heard:o.filter(x=>x.kind==='story'&&state.folklore.heard[loreKey(i,x.id)]).length,done:o.filter(x=>x.kind==='story'&&state.folklore.completed[loreKey(i,x.id)]).length}}
function rememberExplore(){
 if(!exploreActive||!player||!Number.isFinite(player.x)||!Number.isFinite(player.z))return;
 state.folklore.positions[wi]={x:Math.round(player.x*10)/10,z:Math.round(player.z*10)/10};save();
}
function switchExploration(active){
 if(exploreActive)rememberExplore();exploreActive=!!active;state.folklore.active=exploreActive;save();
 if(panel.open)closePanel();nav=null;near=-1;resetTouch();$('act').hidden=true;
 if(!unavailable){$('fade').style.opacity='1';try{buildWorld();hud()}catch(e){console.error(e);gfxFallback(e)}finally{$('fade').style.opacity='0'}}else{hud();if(exploreActive)loreJournal()}
}
function exploreRefreshControls(){
 const counts=exploreCounts();const launch=$('explore-launch'),journal=$('explore-log'),info=$('explore-indicator');
 if(!launch)return;
 launch.innerHTML=exploreActive?'⛩ Walk to dock gate':'⛩ Walk to world gate';
 launch.setAttribute('aria-label',exploreActive?'Walk to the study dock gateway':'Walk to the gateway to '+FOLKLORE_WORLDS[wi].name);if(dockGatewayPin&&exploreActive)dockGatewayPin.hidden=true;
 journal.hidden=!exploreActive;info.hidden=!exploreActive;
 info.textContent=counts.heard+'/4 stories · '+counts.found+'/12 kanji · '+counts.done+'/4 quests';
 if(exploreActive){$('place').textContent=FOLKLORE_WORLDS[wi].name;$('locjp').innerHTML='<span class="level">'+themes[wi].key+'</span><span lang="ja">'+FOLKLORE_WORLDS[wi].jp+'</span>'}
 for(let pin of pins)pin.hidden=exploreActive;
 if(!exploreActive){for(let el of exploreMarkerEls)el.hidden=true;exploreMarkerEls.forEach(el=>el.remove());exploreMarkerEls=[]}
}
function installExploreControls(){
 $('explore-launch').onclick=()=>approachGateway(exploreActive?worldGateways()[0]:dockGateway());
 $('explore-log').onclick=loreJournal;
 $('explore-indicator').onclick=loreJournal;
}
function exploreWalkable(x,z){return x>=-24&&x<=24&&z>=-24&&z<=24&&exploreObstacles.every(o=>hypot(x-o.x,z-o.z)>o.r+.34)}
function addExploreObstacle(x,z,r,cameraRadius=0,threshold=0){exploreObstacles.push({x,z,r});if(cameraRadius)exploreCameraObstacles.push({x,z,r:cameraRadius,threshold})}
function explorationCameraCut(r,p){let cut=.11;for(let i=.91;i>.13;i-=.045){let x=p.x+sin(yaw)*r*i,z=p.z+cos(yaw)*r*i,y=1.18+(cam.position.y-1.18)*i;if(exploreCameraObstacles.some(o=>y>=o.threshold&&hypot(x-o.x,z-o.z)<o.r+.32))cut=max(cut,r*(1.01-i)+.65)}return min(cut,r*.81)}
function resolveExplorePoint(p,x,z){
 x=clamp(x,-24,24);z=clamp(z,-24,24);
 if(exploreWalkable(x,z))return {x,z};
 if(exploreWalkable(x,p.z))return {x,z:p.z};
 if(exploreWalkable(p.x,z))return {x:p.x,z};
 return {x:p.x,z:p.z}
}
function clearExploreSegment(x,z,u,v){
 const steps=max(1,Math.ceil(hypot(u-x,v-z)*3));
 for(let i=0;i<=steps;i++){let t=i/steps;if(!exploreWalkable(x+(u-x)*t,z+(v-z)*t))return false}
 return true
}
function nearestExploreCell(x,z){let best=null,d=Infinity;for(let i=-24;i<=24;i++)for(let j=-24;j<=24;j++){if(!exploreWalkable(i,j))continue;let dist=hypot(i-x,j-z);if(dist<d){d=dist;best=[i,j]}}return best}
// A* over a one-unit grid, with checked diagonal links. A walkable region is not a waypoint-only corridor.
function exploreRoute(x,z,k){
 x=clamp(x,-23.9,23.9);z=clamp(z,-23.9,23.9);
 if(!exploreWalkable(x,z)){let q=nearestExploreCell(x,z);if(!q)return false;[x,z]=q}
 if(clearExploreSegment(player.x,player.z,x,z)){nav={x,z,k};return true}
 const s=nearestExploreCell(player.x,player.z),goal=nearestExploreCell(x,z);if(!s||!goal)return false;
 const key=(a,b)=>a+','+b,sk=key(...s),gk=key(...goal),heur=(a,b)=>hypot(goal[0]-a,goal[1]-b),open=[{a:s[0],b:s[1],f:heur(...s)}],cost=new Map([[sk,0]]),prev=new Map(),closed=new Set();
 let found=false;
 while(open.length){open.sort((p,q)=>q.f-p.f);const p=open.pop(),pk=key(p.a,p.b);if(closed.has(pk))continue;closed.add(pk);if(pk===gk){found=true;break}
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){if(!dx&&!dz)continue;let a=p.a+dx,b=p.b+dz,id=key(a,b);if(closed.has(id)||!clearExploreSegment(p.a,p.b,a,b))continue;let g=cost.get(pk)+hypot(dx,dz);if(g<(cost.get(id)??Infinity)){cost.set(id,g);prev.set(id,pk);open.push({a,b,f:g+heur(a,b)})}}
 }
 if(!found){toast('Try approaching from another direction.');return false}
 let route=[];for(let id=gk;id!==sk;id=prev.get(id)){if(!id)return false;route.unshift(id.split(',').map(Number))}
 if(!clearExploreSegment(player.x,player.z,...s))return false;
 route.unshift(s);route.push([x,z]);let compact=[],px=player.x,pz=player.z;
 while(route.length){let i=route.length-1;while(i>0&&!clearExploreSegment(px,pz,...route[i]))i--;const dest=route[i];compact.push(dest);[px,pz]=dest;route=route.slice(i+1)}
 nav=compact.reverse().reduce((next,[x,z])=>({x,z,...(next?{next}:{k})}),null);return true
}
function exploreTerrain(){
 const groundMap=canvasTex(2048,2048,(g,w,h)=>{
  g.fillStyle=FOLKLORE_WORLDS[wi].ground;g.fillRect(0,0,w,h);
  g.translate(w/2,h/2);g.scale(w/58,h/58);
  for(let i=0;i<12000;i++){g.fillStyle=pick(['#ffffff24','#182c2012','#fff5c219','#5a3d1712']);g.beginPath();g.ellipse(R(-29,29),R(-29,29),R(.06,.65),R(.04,.48),R(0,TAU),0,TAU);g.fill()}
  const lines=[[[0,25],[0,7],[-15,11]],[ [0,7],[15,11] ],[[0,7],[-8,-3],[-15,-15]],[[0,7],[8,-3],[15,-15]],[[-15,-15],[0,-18],[15,-15]],[[-15,11],[-17,-4],[-15,-15]],[[15,11],[17,-4],[15,-15]]];for(const o of worldGateways().filter(o=>o.kind==='portal'))lines.push([[0,17],[o.x,13],[o.x,25]]);
  for(let [width,color] of [[3.6,'#775d4e38'],[3.18,theme.path]]){g.lineWidth=width;g.strokeStyle=color;g.lineCap='round';g.lineJoin='round';for(let line of lines){g.beginPath();g.moveTo(...line[0]);line.slice(1).forEach(p=>g.lineTo(...p));g.stroke()}}
  for(let [x,z] of exploreCenters){g.fillStyle=wi===3?'#c5d7e7':theme.path;g.beginPath();g.arc(x,z,3.2,0,TAU);g.fill();g.lineWidth=.09;g.strokeStyle='#fff5db8f';g.stroke()}
 });
 groundMap.anisotropy=4;plane(0,-.022,0,58,58,material({map:groundMap},true),-Math.PI/2);plane(0,-.065,0,120,120,material({color:theme.grass},true),-Math.PI/2);
}
function explorePond(x,z,r){
 const mat=material({color:wi===3?'#a8dbea':wi===4?'#455f9e':'#4faea7'},true);
 const geo=new T.CircleGeometry(r,48);newGeo.push(geo);let mesh=new T.Mesh(geo,mat);mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.001,z);world.add(mesh);
 for(let j=0;j<65;j++){let a=R(0,TAU),rr=R(0,r*.87);put('orb',wi===3?'#f5fcff':'#c3faf4',x+cos(a)*rr,.025,z+sin(a)*rr,R(.13,.6),.012,R(.025,.12),0,R(0,TAU),0,lit,false)}
 for(let j=0;j<24;j++){let a=j*TAU/24;put('rock','#84968b',x+cos(a)*(r+.1),.19,z+sin(a)*(r+.1),.62,.38,.57,R(0,.3),a)}
 addExploreObstacle(x,z,r+.15)
}
// Original anime cut-outs in a flexible, camera-facing 3-D mesh. The feet remain grounded;
// the rig independently animates torso/head, garment edges, wings/ears/tails and greetings.
let exploreActors=[];
const npcHeight={momotaro:2.30,hanasaka:2.44,sparrow:1.32,hare:1.72,kaguya:2.53,urashima:2.44,mirror:2.28,fisher:2.62,hidesato:2.71,kintaro:2.25,badger:1.93,yamato:2.56,yuki:2.63,sakura:2.50,longlife:2.51,otei:2.34,hoichi:2.43,mujina:2.65,aoyagi:2.60,akinosuke:2.56};
const npcKinds={momotaro:'youth',hanasaka:'elder',sparrow:'bird',hare:'hare',kaguya:'silk',urashima:'youth',mirror:'silk',fisher:'elder',hidesato:'warrior',kintaro:'youth',badger:'tanuki',yamato:'warrior',yuki:'silk',sakura:'elder',longlife:'elder',otei:'silk',hoichi:'musician',mujina:'silk',aoyagi:'silk',akinosuke:'warrior'};
function npcImageURL(id,embedded=true){
 const bundled=typeof KITSUNE_NPC_ART!=='undefined'&&KITSUNE_NPC_ART[id];
 if(embedded&&bundled)return bundled;
 const root=typeof face==='string'&&face.includes('/assets/')?'./assets/':'./';
 return root+'npc-'+id+'.png';
}
function loadNPCImage(id,ok,failed){
 // Don't use THREE.TextureLoader: its default anonymous CORS request fails for a
 // file:// WKWebView even with read access to the containing directory.
 // The native JS asset contains the exact PNG data, so decoding stays offline.
 const first=npcImageURL(id),fallback=npcImageURL(id,false);
 function decode(url,again){
  const image=new Image();
  image.onload=()=>{const width=image.naturalWidth,height=image.naturalHeight;
   if(width>0&&height>0)ok(image,width,height);
   else if(again)decode(fallback,false);else failed();
  };
  image.onerror=()=>{if(again)decode(fallback,false);else failed()};
  image.src=url;
 }
 decode(first,first!==fallback);
}
function loadVolumetricNPC(o,h,kind) {
 const id=o.row[0], d=window.KITSUNE_MESHES?.[id]; if(!d)return false;
 const floats=(raw,ArrayType)=>{let s=atob(raw),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new ArrayType(a.buffer)};
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(floats(d.positions,Float32Array),3));
 g.setAttribute('normal',new T.BufferAttribute(floats(d.normals,Int16Array),3,true));
 g.setAttribute('color',new T.BufferAttribute(floats(d.colors,Uint8Array),3,true));
 g.setIndex(new T.BufferAttribute(floats(d.triangles,Uint16Array),1));g.computeBoundingBox();
 g.setAttribute('frontUV',new T.BufferAttribute(floats(d.frontUV,Float32Array),2));
 g.setAttribute('frontWeight',new T.BufferAttribute(floats(d.frontWeight,Uint8Array),1,true));
 const profile=({momotaro:{mode:'raised',hip:.44,neck:.74},yamato:{mode:'offered',hip:.44,neck:.77},sparrow:{mode:'wing',hip:.22,neck:.56},hare:{mode:'ear',hip:.24,neck:.47},badger:{mode:'tail',hip:.32,neck:.60}})[id]||{mode:'bow',hip:.40,neck:.78};
 const pos=g.attributes.position,indices=new Uint16Array(pos.count*4),weights=new Float32Array(pos.count*4);
 const smooth=(x,a,b)=>{let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
 for(let i=0;i<pos.count;i++){
  let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
  let top=smooth(y,profile.neck-.07,profile.neck+.08),torso=smooth(y,profile.hip-.10,profile.hip+.14);
  let arm=0,fore=0;
  if(profile.mode==='raised'){arm=smooth(-x,.065,.155)*smooth(y,.39,.48)*(1-smooth(y,.70,.755));fore=smooth(y,.50,.63)*smooth(z,.005,.115)}
  if(profile.mode==='offered'){arm=smooth(-x,.09,.21)*smooth(y,.44,.52)*(1-smooth(y,.65,.75));fore=smooth(-x,.18,.27)}
  if(profile.mode==='wing'){arm=smooth(-x,.045,.15)*smooth(y,.16,.28)*(1-smooth(y,.50,.59));fore=smooth(-x,.17,.26)}
  if(profile.mode==='tail'){arm=smooth(-x,.10,.28)*smooth(y,.12,.23)*(1-smooth(y,.59,.68));fore=smooth(-x,.24,.36)}
  if(profile.mode==='ear'){arm=smooth(y,.70,.81);fore=smooth(x,-.035,.035)}
  let influences=[[0,(1-torso)*(1-arm)],[1,torso*(1-top)*(1-arm)],[2,torso*top*(1-arm)],[3,arm*(1-fore)],[4,arm*fore]];
  influences.sort((a,b)=>b[1]-a[1]);influences=influences.slice(0,4);
  let sum=influences.reduce((a,b)=>a+b[1],0);
  for(let j=0;j<4;j++){indices[i*4+j]=influences[j][0];weights[i*4+j]=influences[j][1]/sum}
 }
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
 let mat=new T.MeshLambertMaterial({vertexColors:true});
 const frontal=new T.Texture();newTex.push(frontal);
 const im=new Image();im.onload=()=>{if(!newMats.includes(mat))return;frontal.image=im;frontal.colorSpace=T.SRGBColorSpace;frontal.needsUpdate=true};im.src=d.frontTexture;
 mat.onBeforeCompile=shader=>{
 shader.uniforms.uFront={value:frontal};
 shader.vertexShader='attribute vec2 frontUV; attribute float frontWeight; varying vec2 vFrontUV; varying float vFrontWeight;\n'+shader.vertexShader;
 shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFrontUV=frontUV;vFrontWeight=frontWeight;');
 shader.fragmentShader='uniform sampler2D uFront; varying vec2 vFrontUV; varying float vFrontWeight;\n'+shader.fragmentShader;
 shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec4 sampleFront=texture2D(uFront,vFrontUV);float amount=smoothstep(0.15,0.82,vFrontWeight)*sampleFront.a;diffuseColor.rgb=mix(diffuseColor.rgb,sampleFront.rgb,amount);');
 };
 const mesh=new T.SkinnedMesh(g,mat),rootBone=new T.Bone(),torsoBone=new T.Bone(),headBone=new T.Bone(),shoulderBone=new T.Bone(),elbowBone=new T.Bone();
 rootBone.name='grounded-body';rootBone.position.y=0;
 torsoBone.name='torso';torsoBone.position.y=profile.hip;rootBone.add(torsoBone);
 headBone.name='head';headBone.position.y=profile.neck-profile.hip;torsoBone.add(headBone);
 shoulderBone.name='gesture-base';elbowBone.name='gesture-tip';
 if(profile.mode==='raised'){shoulderBone.name='raised-right-shoulder';elbowBone.name='raised-right-elbow';shoulderBone.position.set(-.09,.15,.045);elbowBone.position.set(-.09,-.065,.065);torsoBone.add(shoulderBone);shoulderBone.add(elbowBone)}
 else if(profile.mode==='offered'){shoulderBone.name='offered-arm-shoulder';elbowBone.name='offered-arm-elbow';shoulderBone.position.set(-.09,.15,0);elbowBone.position.set(-.12,0,.025);torsoBone.add(shoulderBone);shoulderBone.add(elbowBone)}
 else if(profile.mode==='wing'){shoulderBone.name='wing-base';elbowBone.name='wing-tip';shoulderBone.position.set(-.10,.22,0);elbowBone.position.set(-.12,-.06,0);torsoBone.add(shoulderBone);shoulderBone.add(elbowBone)}
 else if(profile.mode==='tail'){shoulderBone.name='tail-base';elbowBone.name='tail-tip';shoulderBone.position.set(-.12,.07,-.025);elbowBone.position.set(-.17,.02,-.03);torsoBone.add(shoulderBone);shoulderBone.add(elbowBone)}
 else if(profile.mode==='ear'){shoulderBone.name='left-ear';elbowBone.name='right-ear';shoulderBone.position.set(-.075,.24,0);elbowBone.position.set(.075,.24,0);headBone.add(shoulderBone);headBone.add(elbowBone)}
 else{torsoBone.add(shoulderBone);shoulderBone.add(elbowBone)}
 mesh.add(rootBone);mesh.bind(new T.Skeleton([rootBone,torsoBone,headBone,shoulderBone,elbowBone]));
 mesh.name='NPC '+id+' (volumetric reconstruction)';mesh.position.set(o.x,.045,o.z);mesh.scale.setScalar(h);
 mesh.rotation.y=0;mesh.frustumCulled=false;mesh.castShadow=true;
 newGeo.push(g);newMats.push(mat);world.add(mesh);
 exploreActors.push({id,mesh,geometry:g,material:mat,kind,x:o.x,z:o.z,phase:o.index*1.81+o.x*.16,ready:true,greeted:false,greetAt:-100,volumetric:true,rootBone,torsoBone,headBone,shoulderBone,elbowBone,profile});
 put('tube','#baa575',o.x,.02,o.z,1.36,.075,1.36);lamp(o.x-1.45,o.z-.85,.64);
 return true;
}
function animateVolumetricNPC(actor,t,motion){
 const dist=hypot(player.x-actor.x,player.z-actor.z);
 if(dist<3.6&&!actor.greeted){actor.greeted=true;actor.greetAt=t}else if(dist>5.0)actor.greeted=false;
 const age=t-actor.greetAt,hello=motion&&age>=0&&age<1.45?Math.sin(Math.PI*age/1.45):0;
 actor.torsoBone.rotation.z=motion?Math.sin(t*1.8+actor.phase)*.018:0;
 actor.torsoBone.rotation.x=hello*.075;
 actor.headBone.rotation.x=hello*.12+(motion?Math.sin(t*1.3+actor.phase)*.016:0);
 actor.headBone.rotation.y=motion&&dist<4.5?Math.max(-.32,Math.min(.32, Math.atan2(player.x-actor.x,player.z-actor.z))):0;
 const mode=actor.profile.mode,idle=motion?Math.sin(t*1.6+actor.phase):0;
 actor.shoulderBone.rotation.set(0,0,0);actor.elbowBone.rotation.set(0,0,0);
 if(mode==='raised'){actor.shoulderBone.rotation.z=-.105*hello;actor.elbowBone.rotation.x=.16*hello;actor.elbowBone.rotation.z=-.075*hello}
 if(mode==='offered'){actor.shoulderBone.rotation.z=-.08*hello;actor.elbowBone.rotation.x=.11*hello}
 if(mode==='wing'){actor.shoulderBone.rotation.y=.07*hello+.015*idle;actor.elbowBone.rotation.z=.11*hello}
 if(mode==='tail'){actor.shoulderBone.rotation.y=.08*idle+.08*hello;actor.elbowBone.rotation.z=.045*idle}
 if(mode==='ear'){actor.shoulderBone.rotation.z=.035*idle+.10*hello;actor.elbowBone.rotation.x=.045*idle+.08*hello}

}


function npcMotion(actor,t,motion){
 if(actor.volumetric){animateVolumetricNPC(actor,t,motion);return;}
 const {mesh,geometry,rest,kind,phase}=actor;
 mesh.rotation.y=Math.atan2(cam.position.x-actor.x,cam.position.z-actor.z);
 if(!actor.ready)return;
 const d=hypot(player.x-actor.x,player.z-actor.z);
 if(d<3.6&&!actor.greeted){actor.greeted=true;actor.greetAt=t}
 else if(d>5.0)actor.greeted=false;
 const age=t-actor.greetAt;
 const welcome=actor.greeted&&age>=0&&age<1.65?sin(Math.PI*age/1.65):0;
 const wave=t*(kind==='silk'?1.8:kind==='elder'?1.6:2.6)+phase;
 const lively=['youth','bird','hare','tanuki'].includes(kind);
 const loose=kind==='silk'||kind==='elder';
 const breathe=motion?sin(wave)*.027:0;
 const greeting=motion?welcome:0;
 const lean=motion?(sin(wave*.57)*.025+greeting*(kind==='elder'?.045:.028)):0;
 const arm=motion?(sin(wave*1.37)*.022+greeting*.078):0;
 const cloth=motion?sin(wave*1.53)*.045*(loose?1.5:.68):0;
 const attr=geometry.attributes.position,arr=attr.array;
 // The local UV-based weights move the upper head and outer sleeve/ear/wing
 // independently of the torso. Keep the bottom 7% pinned to the ground.
 for(let j=0;j<arr.length;j+=3){
  const u=rest[j],v=rest[j+1],y=max(0,(v-.055)/.945),edge=min(1,abs(u)*2);
  const upper=max(0,(v-.56)/.44),mid=max(0,1-abs(v-.49)/.30)*edge*edge;
  const hem=max(0,1-abs(v-.25)/.24)*edge*edge;
  let dx=lean*y*y+cloth*hem+sin(wave*.89)*upper*upper*(motion?(loose?.027:.017):0);
  let dy=breathe*y+Math.sign(u)*arm*mid+greeting*(lively?.105:.032)*y*y;
  if(kind==='bird'){dx+=motion?sin(wave*1.8)*mid*.07:0;dy+=motion?cos(wave*1.8)*mid*.055:0}
  if(kind==='hare'){dx+=motion?sin(wave*1.4)*Math.sign(u)*upper*upper*.045:0;dy+=motion?cos(wave*.92)*upper*.037:0}
  if(kind==='tanuki'){dx+=motion?sin(wave*1.6)*hem*.067:0;dy+=motion?cos(wave*1.6)*hem*.028:0}
  arr[j]=u+dx*y;arr[j+1]=v+dy*y;arr[j+2]=rest[j+2]+(motion?.034*sin(wave*.8)*mid*y:0);
 }
 attr.needsUpdate=true;
 // Young and animal characters bounce a little with a greeting; elders bow.
 mesh.position.y=.045+(motion&&lively?greeting*.095:0);
}
function updateExploreActors(t,motion){
 if(exploreActive)for(const actor of exploreActors)npcMotion(actor,t,motion);
}
function exploreNPC(o){
 const [id,name]=o.row,{x,z}=o;
 const h=npcHeight[id]||2.4,kind=npcKinds[id]||'youth';
 if(loadVolumetricNPC(o,h,kind))return;
 const material=new T.MeshBasicMaterial({transparent:true,depthWrite:true,alphaTest:.075,side:T.DoubleSide});
 newMats.push(material);
 const geometry=new T.PlaneGeometry(1,1,16,22);geometry.translate(0,.5,0);
 const rest=geometry.attributes.position.array.slice();newGeo.push(geometry);
 const mesh=new T.Mesh(geometry,material);mesh.position.set(x,.045,z);mesh.visible=false;mesh.frustumCulled=false;mesh.name='NPC '+id;world.add(mesh);
 const actor={id,mesh,geometry,material,rest,kind,x,z,phase:o.index*1.81+x*.16,ready:false,greeted:false,greetAt:-100,failed:false};
 exploreActors.push(actor);
 const current=()=>newMats.includes(material)&&exploreActors.includes(actor);
 loadNPCImage(id,(image,width,height)=>{
  if(!current())return; // A rapid gateway transition may dispose this scene.
  const texture=new T.Texture(image);texture.colorSpace=T.SRGBColorSpace;
  texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;newTex.push(texture);
  material.map=texture;material.needsUpdate=true;
  mesh.scale.set(h*width/height,h,1);actor.ready=true;mesh.visible=true;
 },()=>{if(current()){actor.failed=true;console.error('NPC illustration unavailable: '+id)}});
 // Low base and lantern remain; the artwork itself is the interactive character.
 put('tube','#baa575',x,.02,z,1.36,.075,1.36);lamp(x-1.45,z-.85,.64);
}

function exploreKanji(o){
 const {x,z}=o,done=state.folklore.found[loreKey(wi,o.id)];
 put('tube','#8b7567',x,.11,z,.92,.22,.92);put('rock',done?'#b0a995':'#f8c66f',x,.55,z,.8,1,.6,0,.1);
 let tx=canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=done?'#fff8dc':'#fff2a6';g.beginPath();g.arc(64,64,58,0,TAU);g.fill();g.strokeStyle='#a96c27';g.lineWidth=5;g.stroke();g.textAlign='center';g.textBaseline='middle';g.font='bold 68px "Hiragino Mincho ProN",serif';g.fillStyle='#432c22';g.fillText(o.kanji,64,68)});
 let sm=new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false});newMats.push(sm);let sp=new T.Sprite(sm);sp.position.set(x,1.19,z);sp.scale.set(.75,.75,1);world.add(sp);
}
function exploreLandmark(i,x,z){
 // Each character is adjacent to a distinct decorated landmark, with a clear approach.
 let accent=FOLKLORE_WORLDS[wi].accent;const bx=x,z0=z-5.4;
 building(bx,z0,wi===4?5:4.7,wi===4?2:1,accent,i%2);addExploreObstacle(bx,z0,3.5,4.0);
 if(i===1||wi===4){gate(x,z+3.7,.53);addExploreObstacle(x-1.28,z+3.7,.31);addExploreObstacle(x+1.28,z+3.7,.31)}
 for(let a of [-1,1]){lamp(x+a*2.7,z-2.4,.85);addExploreObstacle(x+a*2.7,z-2.4,.32)}
 board(x,2.02,z-3.1,FOLKLORE_WORLDS[wi].characters[i][2].slice(0,2),accent,'#fff3d7',.85);
 if(wi===0&&i===0){for(let a of [-1,1])for(let n=0;n<5;n++){let xx=x+a*(3.2+n*.68);put('ball','#f1a18a',xx,.4,z-2.7,.34);}}
 if(wi===1){for(let a of [-1,1])for(let n=0;n<4;n++)bamboo(x+a*(4.2+n*.47),z-3.2+n*.7,4+n*.55)}
 if(wi===2){for(let a of [-1,1])umbrella(x+a*3,z-1.8,.62)}
 if(wi===3){for(let a of [-1,1])snowPal(x+a*3.1,z+.7,'#d8eaff')}
 if(wi===4){for(let a of [-1,1])for(let n=0;n<3;n++)lantern(x+a*(1.6+n*.5),2.6,z-3.0,.65)}
}
function exploreLandscape(){
 network=null;animations=[];exploreActors=[];exploreObstacles=[];exploreCameraObstacles=[];exploreObjects=loreSlots();leaves=foliageMat();exploreTerrain();
 // Center landmark anchors the map and offers routes around its sides.
 if(wi===4){keep(0,-4.5,1.23,3);addExploreObstacle(0,-4.5,5.3,5.9);for(let a of [-1,1]){gate(a*7,-5,.57);addExploreObstacle(a*7-1.38,-5,.3);addExploreObstacle(a*7+1.38,-5,.3)}}
 else{explorePond(0,-4.5,wi===1?4.9:wi===3?4.15:3.6);if(wi===1){for(let a of [-1,1]){for(let n=0;n<13;n++){put('box','#c99864',a*6,0.02,-8+n*.58,2.1,.105,.56);}}}}
 for(let [i,[x,z]] of exploreCenters.entries())exploreLandmark(i,x,z);
 worldGateways().forEach(o=>gatewayVisual(o,true));
 for(let [i,o] of exploreObjects.entries()){if(o.kind==='story')exploreNPC(o);else if(o.kind==='kanji')exploreKanji(o)}
 // The trees and rocks sit outside the traversal paths and interaction clearings.
 function clear(x,z,r){return !portalReserved(x,z,r)&&exploreObjects.every(o=>hypot(x-o.x,z-o.z)>r+2.4)&&exploreCenters.every(([a,b])=>hypot(x-a,z-b+4)<6?false:true)&&exploreObstacles.every(o=>hypot(x-o.x,z-o.z)>r+o.r+.8)&&hypot(x,z-19)>3&&Math.abs(x)>2.2}
 for(let j=0,placed=0;j<600&&placed<43;j++){
   let x=R(-23,23),z=R(-23,23),r=R(.43,.75);if(!clear(x,z,r+1.05))continue;
   if(wi===1){for(let k=0;k<3;k++)bamboo(x+R(-.5,.5),z+R(-.55,.55),R(4.5,8.2))}
   else if(wi===3)pine(x,z,R(3.8,7.8));else tree(x,z,R(3.8,6.3));
   addExploreObstacle(x,z,r,wi===1?1.45:2.7,wi===1?0:2.0);placed++
 }
 for(let j=0;j<43;j++){let x=R(-23,23),z=R(-23,23);if(!clear(x,z,.55))continue;put('rock',pick(['#7d8c83','#a3a18e','#9693a9']),x,.19,z,.75,.61,.63,R(0,.6),R(0,TAU));addExploreObstacle(x,z,.43)}
 // Perimeter hills indicate the edges rather than an invisible dock fence.
 for(let a of [-1,1])for(let j=0;j<14;j++){
  let u=-27+j*4.15;for(let [x,z] of [[u,a*28],[a*28,u]]){put('rock',wi===3?'#c8d9ec':wi===4?'#526487':'#9b9d78',x,.78,z,R(3.3,5.8),R(2,4.8),R(3.7,6));if(j%2===0)pine(x,z,R(3.6,6.6))}
 }
 for(let j=0;j<1100;j++){let x=R(-24,24),z=R(-24,24);if(!clear(x,z,.08))continue;put('blade',theme.shrub,x,.09,z,.13,R(.07,.24),.1,R(-.2,.2),R(0,TAU),0,surface,false)}
 batch();fox();tokens=[];
 let m=material({color:wi===3?'#fff':theme.leaf[2],side:T.DoubleSide});
 petals=new T.InstancedMesh(shape.rock,m,218);world.add(petals);petals.frustumCulled=false;
 particles=Array.from({length:218},()=>[R(-24,24),R(0,9),R(-24,24),R(.04,.137),R(.47,1.18)]);
}
function restoreExplorePosition(){
 const p=portalArrival||state.folklore.positions[wi]||{x:0,z:13};
 const pos=exploreWalkable(p.x,p.z)?p:({x:0,z:13});
 player.x=pos.x;player.z=pos.z;exploreLastPos={...pos};exploreSaveAt=time;if(portalArrival){state.folklore.positions[wi]={...pos};portalArrival=null;save()}
}
function exploreObjectLabel(o){return o.kind==='story'?(state.folklore.heard[loreKey(wi,o.id)]?o.name:'💬 '+o.name):o.kind==='kanji'?(state.folklore.found[loreKey(wi,o.id)]?'✓ '+o.kanji:'漢 '+o.kanji):'⛩ '+gatewayLabel(o)}
function openExploreObject(id){if(typeof id!=='string')return;const o=exploreObjects.find(x=>x.id===id)||loreSlots().find(x=>x.id===id);if(!o)return;nav=null;
 if(isGateway(o))return travelGateway(o);
 if(o.kind==='story')return loreStory(o);
 if(o.kind==='kanji')return loreStone(o);
}
function updateExploreUI(){
 if(!exploreActive)return;
 if(exploreMarkerEls.length!==exploreObjects.length){exploreMarkerEls.forEach(e=>e.remove());exploreMarkerEls=exploreObjects.map(o=>{let b=document.createElement('button');b.className='pin explore-pin'+(isGateway(o)?' portal-pin':o.kind==='story'?' npc-pin':'');b.hidden=true;b.onclick=()=>{if(isGateway(o))return approachGateway(o);if(hypot(player.x-o.x,player.z-o.z)<=2.2)openExploreObject(o.id);else exploreRoute(o.x,o.z,o.id)};$('pins').append(b);return b})}
 const ww=innerWidth,hh=innerHeight,nearby=exploreObjects.map((o,i)=>({o,i,d:hypot(player.x-o.x,player.z-o.z)})).sort((a,b)=>a.d-b.d);
 const chosen=nearby[0];near=chosen?.d<2.25?chosen.o.id:-1;
 $('act').hidden=near===-1;
 if(near!==-1)$('act').textContent=chosen.o.kind==='story'?'Talk to '+chosen.o.name:chosen.o.kind==='kanji'?'Discover '+chosen.o.kanji:gatewayLabel(chosen.o);
 for(let b of exploreMarkerEls)b.hidden=true;
 let shown=0,previous=[];const priority=nearby.filter(item=>item.d<=11).sort((a,b)=>{const score=v=>v.d+(v.o.kind==='kanji'&&state.folklore.found[loreKey(wi,v.o.id)]?4:0);return score(a)-score(b)});
 for(let {o,i,d} of priority){if(shown>=3)break;const q=V(o.x,o.kind==='story'?(npcHeight[o.id]||2.4)+.45:isGateway(o)?3.25:1.85,o.z).project(cam);
  let x=ww*(q.x+1)/2,y=hh*(1-q.y)/2;
  if(q.z<-1||q.z>1||x<68||x>ww-68||y<hh*.25||y>hh*.73||previous.some(p=>hypot(x-p[0],y-p[1])<85))continue;
  const b=exploreMarkerEls[i];b.hidden=false;b.textContent=exploreObjectLabel(o);b.style.left=x+'px';b.style.top=y+'px';previous.push([x,y]);shown++
 }
 if(time-exploreSaveAt>3){exploreSaveAt=time;if(!exploreLastPos||hypot(player.x-exploreLastPos.x,player.z-exploreLastPos.z)>.9){rememberExplore();exploreLastPos={x:player.x,z:player.z}}}
}
function escapeLore(s){return exploreEscape(s)}
function loreStory(o){
 if(!o||o.kind!=='story')return;const row=o.row,id=loreKey(wi,o.id),first=!state.folklore.heard[id];state.folklore.heard[id]=true;
 const targets=loreSlots().filter(x=>x.kind==='kanji'&&x.story===o.id),found=targets.filter(x=>state.folklore.found[loreKey(wi,x.id)]).length;
 const completed=!!state.folklore.completed[id];if(first)save();
 openPanel('lore','<div class="eyebrow">Folklore · '+themes[wi].key+' · '+escapeLore(row[3])+'</div><div class="lore-speaker"><img class="lore-portrait" alt="" src="'+npcImageURL(row[0])+'"><div><h1>'+escapeLore(row[1])+'</h1><p class="lore-japanese" lang="ja">'+escapeLore(row[2])+'</p></div></div><div class="lore-story"><p>'+escapeLore(row[7])+'</p></div>'+loreReadingHTML(row[0],wi)+'<h3>Kanji quest · '+found+'/3</h3><p>'+escapeLore(row[8])+'</p><div class="lore-stones">'+targets.map(t=>'<span class="'+(state.folklore.found[loreKey(wi,t.id)]?'found':'')+'">'+escapeLore(t.kanji)+'</span>').join('')+'</div><p class="attribution">Original retelling of '+escapeLore(row[10])+' · '+escapeLore(FOLKLORE_SOURCES[row[9]].name)+'</p><div class="actions">'+button('loreBack','Continue exploring','secondary','Footprints')+(completed?'<span class="lore-complete">✓ Quest complete</span>':found===3?button('loreReward','Complete quest +30 XP','primary','Trophy'):button('loreMap','Trail journal','primary','Map'))+'</div>');
 wireLoreReading(wi);
 $('loreBack').onclick=closePanel;
 if($('loreMap'))$('loreMap').onclick=loreJournal;
 if($('loreReward'))$('loreReward').onclick=()=>{if(!state.folklore.completed[id]&&targets.every(t=>state.folklore.found[loreKey(wi,t.id)])){state.folklore.completed[id]=true;state.xp+=30;save();hud();fx('good');toast('+30 XP · Folklore quest complete')}loreStory(o)}
 hud();
}
function loreStone(o){
 const key0=loreKey(wi,o.id),c=deck[wi][0].find(c=>c.word===o.kanji);
 if(!c){toast('This kanji will be added in a future update.');return}
 if(!state.folklore.found[key0]){state.folklore.found[key0]=true;state.xp+=8;save();hud();fx('coin');toast('New kanji discovered · +8 XP')}
 detail(c,()=>{closePanel();hud()});
}
function loreJournal(){
 const m=FOLKLORE_WORLDS[wi],objects=loreSlots(),counts=exploreCounts(),labels=objects.filter(o=>o.kind==='story');
 const map='<svg viewBox="0 0 264 260" role="img" aria-label="Map of exploration region"><rect width="264" height="260" rx="17" fill="'+m.ground+'"/><path d="M132 242V165L50 184V50H214V184L132 165 M50 50L132 165L214 50" stroke="'+themes[wi].path+'" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+objects.filter(o=>o.kind==='portal').map(o=>'<path d="M132 203L'+(132+o.x*4.5)+' 185V225" stroke="'+themes[wi].path+'" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('')+'<circle cx="132" cy="109" r="24" fill="'+(wi===4?'#504975':'#7dbeca')+'" stroke="#eef1e9" stroke-width="2"/>'+objects.filter(o=>o.kind==='story').map(o=>{let u=132+o.x*4.5,v=126+o.z*4.5,hit=state.folklore.heard[loreKey(wi,o.id)];return '<circle cx="'+u+'" cy="'+v+'" r="12" fill="'+(hit?m.accent:'#fff8e6')+'" stroke="#614e49" stroke-width="1.5"/><text x="'+u+'" y="'+(v+4)+'" font-size="11" text-anchor="middle" font-weight="bold" fill="'+(hit?'white':'#514234')+'">'+(o.index+1)+'</text>'}).join('')+
 objects.filter(isGateway).map(o=>{let u=132+o.x*4.5,v=126+o.z*4.5;return '<rect x="'+(u-13)+'" y="'+(v-9)+'" width="26" height="16" rx="3" fill="#50314b" stroke="#fff3c7"/><text x="'+u+'" y="'+(v+3)+'" font-size="9" text-anchor="middle" font-weight="bold" fill="white">'+(o.kind==='exit'?'DOCK':themes[o.target].key)+'</text>'}).join('')+
 (exploreActive?'<circle cx="'+(132+clamp(player.x,-24,24)*4.5)+'" cy="'+(126+clamp(player.z,-24,24)*4.5)+'" r="6" fill="#fb543b" stroke="white" stroke-width="2"/>':'')+'</svg>';
 openPanel('lore-journal','<div class="eyebrow">'+themes[wi].key+' · Expeditions</div><h1>'+escapeLore(m.name)+'</h1><p>'+escapeLore(m.description)+'</p><div class="lore-map">'+map+'</div>'+stats([[counts.heard+'/4','Stories'],[counts.found+'/12','Kanji'],[counts.done+'/4','Quests']])+'<h3>Gateways</h3><p>Walk through a marked torii or use these directions.</p><div class="stack portal-list">'+objects.filter(isGateway).map(o=>'<button class="secondary lore-entry" data-gateway="'+o.id+'"><span>⛩ '+escapeLore(o.kind==='exit'?'Study dock':themes[o.target].key+' · '+o.name)+'</span><small>Walk to gate</small></button>').join('')+'</div><h3>Stories</h3><div class="stack">'+labels.map((o,i)=>{let id=loreKey(wi,o.id),heard=state.folklore.heard[id],done=state.folklore.completed[id],found=objects.filter(t=>t.kind==='kanji'&&t.story===o.id&&state.folklore.found[loreKey(wi,t.id)]).length;return '<button class="lore-entry secondary" data-lore="'+o.id+'" '+(!heard&&!unavailable?'disabled':'')+'><span>'+Number(i+1)+'. '+escapeLore(heard||unavailable?o.name:o.row[3])+'</span><small>'+(done?'✓ Complete':heard?found+'/3 stones':unavailable?'Read story':'Undiscovered')+'</small></button>'}).join('')+'</div><div class="actions">'+button('loreClose','Back to world','primary','Footprints')+'</div><p class="attribution">Folklore sources: '+escapeLore(FOLKLORE_SOURCES.ozaki.name)+' · '+escapeLore(FOLKLORE_SOURCES.hearn.name)+'. Retellings are original; traditional stories vary by region.</p>');
 content.querySelectorAll('[data-gateway]').forEach(b=>b.onclick=()=>{const o=objects.find(o=>o.id===b.dataset.gateway);closePanel();approachGateway(o)});
 content.querySelectorAll('[data-lore]').forEach(b=>b.onclick=()=>loreStory(labels.find(o=>o.id===b.dataset.lore)));
 $('loreClose').onclick=closePanel;
}


function resetTouch(){nav=null;keys={};stick.x=stick.y=0;drag=null;$('joystick').firstElementChild.style.transform=''}
const cats=['Kanji','Vocabulary','Grammar'], colors=['#eb5163','#13b499','#8d74ef'];
const datestr=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const later=n=>{let d=new Date();d.setDate(d.getDate()+n);return datestr(d)};
const key='kitsuneTrail.v1';
let state={wi:0,xp:0,days:{},cards:{},stars:{},today:datestr(),goal:10,muted:false,music:true,effects:true,voice:true,rate:.85};
const nativeSave=window.webkit?.messageHandlers?.progress;
let persistent=true;
try{state=Object.assign(state,JSON.parse((nativeSave?window.initialSave:localStorage.getItem(key))||'{}'))}catch{persistent=false}
// Keep old IDs, and store review history in a compact format on both platforms.
for(let [id,val] of Object.entries(state.cards)){
 if(Array.isArray(val)){
  let [stage,hits,tries,date,miss]=val;state.cards[id]={stage,hits,tries,due:date,miss:!!miss}
 }
}
const snapshot=()=>JSON.stringify(state,(k,v)=>v&&typeof v==='object'&&v.stage!==undefined?[v.stage,v.hits,v.tries,v.due,v.miss?1:0]:v);
initExploreState();
let wi=state.wi,modal='',reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches,unavailable=false,toastId,lesson=null;
function save(){try{if(nativeSave)nativeSave.postMessage(snapshot());else localStorage.setItem(key,snapshot())}catch{persistent=false;toast('Unable to save progress. Check available storage.')}}
function checkDate(){if(state.today!==datestr()){state.today=datestr();state.stars={};state.goalWon=false;tokens.forEach(o=>{o.g.visible=o.shadow.visible=true});save();hud()}}
function streak(){let n=0,d=state.days[datestr()]?0:-1;while(state.days[later(d--)])n++;return n}
function count(){return state.days[datestr()]||0}
function hud(){
 let t=themes[wi];$('place').textContent=t.name;$('locjp').innerHTML='<span class="level">'+t.key+'</span><span lang="ja">'+t.jp+'</span>';
 $('count').textContent=count()+' / '+state.goal;$('bar').style.width=min(100,100*count()/state.goal)+'%';
 $('xp').textContent=state.xp.toLocaleString()+' XP';let n=streak();$('streak').textContent=n+' '+(n===1?'day':'days');$('sound').innerHTML=ico(state.muted?'VolumeX':'Volume2');$('sound').setAttribute('aria-label',$('sound').title=state.muted?'Enable audio':'Mute audio');exploreRefreshControls();
}
function badge(k){return '<span class="badge c'+k+'">'+['漢',ico('BookOpen'),ico('ScrollText')][k]+'</span>'}
function floatXP(n){let g=$('gain');g.innerText='+'+n+' XP';g.animate([{opacity:0,translate:'0 10px'},{opacity:1,offset:.2},{opacity:1,translate:'0 -27px',offset:.68},{opacity:0,translate:'0 -55px'}],1100)}
function toast(s){(modal?panel:document.body).appendChild($('toast'));clearTimeout(toastId);$('toast').hidden=false;$('toast').innerText=s;toastId=setTimeout(()=>$('toast').hidden=true,3200)}
function gfxFallback(e){unavailable=true;setSky();$('sky').style.height='100%';$('view').hidden=true;document.querySelectorAll('#help,#jump,#joystick').forEach(e=>e.hidden=true);pins.forEach((b,i)=>{b.style.left=[22,50,78][i]+'%';b.style.top=[54,39,54][i]+'%'});toast('3D needs WebGL. You can still select a practice spot.')}
let pins=stations.map(({x,z},k)=>{
 let b=document.createElement('button');b.className='pin c'+k;b.innerHTML=badge(k)+cats[k];b.setAttribute('aria-label',cats[k]);b.onclick=()=>{const {x,z}=stations[k];if(unavailable||hypot(x-player.x,z-player.z)<2)return startLesson(k);routeTo(x,z,k);fx('go')};$('pins').append(b);return b
});
let measures=[];
function updatePins(){
 let closest=-1,dist=1.93,ww=innerWidth,hh=innerHeight;
 const spots=stations.map(({x,z},i)=>{
  let d=hypot(player.x-x,player.z-z);if(d<dist){dist=d;closest=i}
  const anchor=V(x,wi?(z< -11?2.7:1.65):i===1?2.45:1.64,z).project(cam);
  let half=pins[i].offsetWidth/2+10;
  let u=ww*(.5+.5*anchor.x),v=hh*(.5-.5*anchor.y)+sin(time*1.77+i)*3;
  if(anchor.z>1||anchor.z<-1)u=anchor.x<0?ww:0;
  if(d<2.7)v=Math.min(v,hh*.443);
  let side=u<half||u>ww-half||v>hh-120||v<105;
  if(side)v=clamp(v,hh*.37,hh*.62);
  return {u:clamp(u,half,ww-half),v:clamp(v,95,hh-80),side,half,i,d};
 });
 let occupied=[];
 for(let spot of [spots[1],spots[0],spots[2]]){
  let {u,v,half,i,side}=spot,b=pins[i];
  for(let j=0;j<4&&occupied.some(o=>Math.abs(u-o.u)<half+o.half-9&&Math.abs(v-o.v)<(ww<610?46:63));j++)v+=ww<610?49:65;
  if(v>hh-88)v=hh*.315;
  occupied.push({u,v,half});b.style.left=u+'px';b.style.top=v+'px';b.classList.toggle('side',side);
 }
 const gate=dockGateway(),gd=hypot(player.x-gate.x,player.z-gate.z);if(gd<2.25&&gd<dist)closest=gate.id;updateDockGatewayPin();
 if(near!==closest){near=closest;$('act').hidden=near===-1;if(near!==-1)$('act').innerHTML='<kbd>F</kbd> '+(near===gate.id?gatewayLabel(gate):'Practice '+cats[near])}
 $('recenter').hidden=abs(between(yaw,0))<.08&&abs(pitch-.176)<.03&&zoom===1;
}
const panel=$('panel'),content=$('content');
function openPanel(name,html){
 modal=name;nav=null;keys={};stick.x=stick.y=0;drag=null;$('joystick').firstElementChild.style.transform='';
 content.innerHTML=html;if(!panel.open)panel.showModal();content.scrollTop=0;
}
function closePanel(){if(lesson)lesson=null;panel.close();$('toast').hidden=true;modal='';hud();hush();document.activeElement.blur()}
$('close').onclick=closePanel;
panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()});
panel.addEventListener('click',e=>{if(e.target===panel){let b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePanel()}});
function worlds(){
 let rows=themes.map((t,i)=>'<button class="world" aria-current="'+(wi===i)+'" data-world="'+i+'"><div class="panorama sky'+i+'" style="background-size:'+(i?'100% 400%':'cover')+';background-position:50% '+[55,0,33.333,66.667,100][i]+'%"></div><span class="level">'+t.key+'</span><span><strong>'+t.name+'</strong><small>'+t.level+' · '+nf(countWhere(deck[i].flat(),seen))+' / '+nf(deck[i].flat().length)+'</small></span>'+ico(i===wi?'Check':'ChevronRight')+'</button>').join('');
 openPanel('worlds','<div class="eyebrow">Kitsune Trail</div><h1>Choose a world</h1><p>'+nf(allCards.length)+' practice items across five worlds.</p><div class="stack">'+rows+'</div>');
 content.querySelectorAll('.world').forEach(el=>el.onclick=()=>{
  if(exploreActive)rememberExplore();wi=state.wi=Number(el.dataset.world);save();closePanel();fx('travel');$('fade').style.opacity='1';setTimeout(()=>{if(!unavailable)buildWorld();else setSky();$('act').hidden=true;$('fade').style.opacity='0'},230)
 })
}
$('map').onclick=$('location').onclick=worlds;
function jump(){if(!player.jump&&player.y===0){player.jump=5.8;fx('jump')}}
$('act').onclick=()=>activateNearby(near);$('jump').onclick=jump;
$('recenter').onclick=()=>home=true;
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 let k=e.key.toLowerCase();if(modal){if(!e.repeat&&lesson)quizKey(k,e);return}
 if(e.code==='Space' && !document.activeElement.matches('button:focus-visible')){e.preventDefault();if(!e.repeat)jump();return}
 keys[k]=true;if(e.repeat)return;
 if(k==='f')activateNearby(near)
 if(k==='m')worlds();if(k==='j')journal();if(k==='r')daily();if(k==='c')home=true;
 if(k==='escape'){nav=null;home=true}
});
document.addEventListener('click',e=>{if(!modal&&e.detail>0)document.activeElement.blur()});
window.addEventListener('keyup',e=>{delete keys[e.key.toLowerCase()]});
window.addEventListener('blur',()=>{keys={};drag=null;stick.x=stick.y=0});
window.addEventListener('resize',resize);
const can=$('view');
can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:yaw,b:pitch};home=false};
can.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;yaw=drag.a-(e.clientX-drag.x)*.006;pitch=clamp(drag.b+(e.clientY-drag.y)*.002,.07,.47)};
can.onpointerup=e=>{
 if(drag&&hypot(drag.x-e.clientX,drag.y-e.clientY)<6){
  let ray=new T.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);
  let pos=ray.ray.intersectPlane(new T.Plane(V(0,1,0),0),V());
  if(pos)routeTo(pos.x,pos.z)
 }
 drag=null
};
can.onpointercancel=()=>drag=null;
can.onwheel=e=>{zoom=clamp(zoom+.0009*e.deltaY,.71,1.23);home=false};
let joy=$('joystick');
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);joystick(e)};
function joystick(e){let r=joy.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,len=max(26,hypot(x,y));stick={x:x/len,y:y/len};joy.firstElementChild.style.transform='translate('+stick.x*24+'px,'+stick.y*24+'px)'}
joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))joystick(e)};
joy.onlostpointercapture=()=>{stick={x:0,y:0};joy.firstElementChild.style.transform=''};
// Sound starts with a gesture. No remote audio dependencies.
let ac,master,musicBus,beat=0,voiceInstance;
const audioInit=()=>{
 if(state.muted)return;
 try{
  if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.48;master.connect(ac.destination);musicBus=ac.createGain();musicBus.connect(master);musicBus.gain.value=state.music?1:0}
  if(ac.state==='suspended')ac.resume().catch(()=>{})
 }catch{}
};
['pointerdown','keydown'].forEach(n=>document.addEventListener(n,audioInit,{capture:true}));
function tone(hz,length,vol=.13,at=0,kind='sine',bg=false,end){
 if(!ac||state.muted||document.hidden)return;
 let o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+at;
 o.type=kind;o.frequency.setValueAtTime(hz,s);if(end)o.frequency.exponentialRampToValueAtTime(end,s+length*.7);
 g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(vol,s+(bg?.028:.011));g.gain.exponentialRampToValueAtTime(.0001,s+length);
 o.connect(g);g.connect(bg?musicBus:master);o.start(s);o.stop(s+length+.015)
}
function fx(which){
 if(!state.effects||!ac||state.muted)return;
 if(which==='step')return tone(164+Math.random()*60,.075,.048,0,'triangle',false,67);
 if(which==='jump')return tone(295,.32,.11,0,'sine',false,791);
 let a=({coin:[880,1318],go:[523,659],good:[659,880,1109],miss:[349,293],travel:[440,554,659,880,1109],complete:[523,659,784,1046,1318,1568],tap:[658]})[which];
 a.forEach((f,i)=>{tone(f,.49,.135,i*.085);tone(f*2.012,.23,.017,i*.085)})
}
setInterval(()=>{
 if(!ac||document.hidden||!state.music||state.muted||ac.state!=='running')return;
 let seq=[[0,2,4,7,9],[0,3,5,7,10],[0,2,5,7,9],[0,2,3,7,9],[0,1,5,7,8]][wi];
 let line=[5,7,8,-1,7,5,4,-1,3,4,5,7,6,-1,4,-1,2,3,5,-1,8,7,5,4,3,-1,4,5,2,-1,0,-1];
 let f=n=>[196,174.61,220,164.81,185][wi]*2**(Math.floor(n/5)+seq[n%5]/12);
 if(beat%4===0){let note=f([0,3,2,4,0,3,4,0][beat/4])*.5;tone(note,3.9,.088,0,'sine',true);tone(note*1.5,3,.046,.04,'sine',true)}
 let n=line[beat];if(n>=0&&(!modal||beat%4===0)){tone(f(n),1.84,.066,0,'triangle',true);tone(f(n)*2,1.02,.021,.006,'sine',true)}
 beat=(beat+1)%line.length
},520);
function hush(){if('speechSynthesis' in window)speechSynthesis.cancel();if(window.webkit?.messageHandlers?.speech)window.webkit.messageHandlers.speech.postMessage({text:''})}
function say(text,force=false){
 if(!force&&(!state.voice||state.muted))return;
 if(state.muted){toast('Turn sound on to hear Japanese.');return}
 hush();
 if(window.webkit?.messageHandlers?.speech){window.webkit.messageHandlers.speech.postMessage({text,rate:state.rate});return}
 if(!('speechSynthesis' in window)){toast('Japanese pronunciation needs speech support on this device.');return}
 const u=voiceInstance=new SpeechSynthesisUtterance(text);
 u.lang='ja-JP';u.rate=state.rate;u.volume=.92;
 let voices=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('ja'));
 let voice=voices.find(v=>v.localService&&v.name.includes('Kyoko'))||voices.find(v=>v.localService)||voices[0];if(voice)u.voice=voice;
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error)&&e.target===voiceInstance)toast('Check that a Japanese voice is available on your device.')};
 speechSynthesis.speak(u)
}
if('speechSynthesis' in window)speechSynthesis.getVoices();
function audioUpdate(){if(state.muted)hush();else audioInit();if(master)master.gain.value=state.muted?0:.48;if(musicBus)musicBus.gain.value=state.music?1:0;save();hud()}
$('sound').onclick=()=>{state.muted=!state.muted;audioUpdate();fx('tap')};
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();ac?.suspend().catch(()=>{})}else if(ac&&!state.muted)ac.resume().catch(()=>{})});
const shuffle=a=>{let copy=[...a];for(let i=copy.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy};
const seen=c=>state.cards[c.id],due=c=>!!seen(c)&&seen(c).due<=state.today,missed=c=>seen(c)?.miss===true;
const countWhere=(arr,fn)=>arr.reduce((n,c)=>n+(fn(c)?1:0),0);
function prioritized(source,limit=10){
 const buckets=[[],[],[],[]];
 for(const c of source)buckets[missed(c)?0:due(c)?1:seen(c)?3:2].push(c);
 let selected=[];
 for(const [i,bucket] of buckets.entries()){
  if(!bucket.length)continue;
  let pool=shuffle(bucket);
  if(i!==2) pool.sort((a,b)=>seen(a).due.localeCompare(seen(b).due));
  else{
   const core=[],extra=[],rest=[],families=new Set(),slots=new Set();
   for(let c of pool){
    if(c.k===2){
     if(families.has(c.family)||(c.slot&&slots.has(c.slot))){rest.push(c);continue}
     families.add(c.family);if(c.slot)slots.add(c.slot)
    }
    (c.k===1&&c.band===2||c.k===2&&c.slot?extra:core).push(c)
   }
   pool=[];let j=0,h=0;
   while(j<core.length||h<extra.length){
    if(j<core.length)pool.push(core[j++]);
    if(j<core.length&&core[j]?.k===1)pool.push(core[j++]);
    if(h<extra.length)pool.push(extra[h++]);
    if(pool.length>=limit)break
   }
   pool.push(...rest.slice(0,limit))
  }
  selected.push(...pool.slice(0,limit-selected.length));if(selected.length>=limit)break
 }
 return selected
}
const practiceSource=(w,k)=>k===1&&state.coreOnly?deck[w][1].filter(c=>c.band===0):deck[w][k];
function dailyCards(){
 let n=min(10,max(1,state.goal-count()>0?state.goal-count():10)),queue=prioritized(allCards.filter(due),n);
 let local=[0,1,2].map(k=>prioritized(practiceSource(wi,k).filter(c=>!due(c)),n)),mixed=[];
 for(let i=0;i<n;i++)for(let row of local)if(row[i])mixed.push(row[i]);
 return queue.concat(mixed.filter(c=>!seen(c)),mixed.filter(seen)).slice(0,n)
}
const dataRow=(cat,label,n,total,desc)=>'<button class="entry c'+cat+'" data-cat="'+cat+'">'+badge(cat)+'<span class="grow"><span class="row apart">'+label+' <small>'+nf(n)+' / '+nf(total)+'</small></span><span class="track"><i style="width:'+n/total*100+'%"></i></span><small>'+desc+'</small></span>'+ico('ChevronRight')+'</button>';
const stats=items=>'<div class="statgrid">'+items.map(([n,label])=>'<div class="stat"><b>'+n+'</b><small>'+label+'</small></div>').join('')+'</div>';
const listen=(name,i='')=>'<button class="listen" data-voice="'+i+'" aria-label="'+name+'" title="'+name+'">'+ico('Volume2')+'</button>';
const button=(id,label,type='primary',icon='')=>'<button class="'+type+'" id="'+id+'">'+(icon?ico(icon):'')+label+'</button>';
function daily(){
 checkDate();let queue=dailyCards(),remaining=allCards.filter(due).length;
 let week=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()-6+i);let n=state.days[datestr(d)];return '<span><b class="'+(n?'done ':'')+(i===6?'today':'')+'">'+(n?'✓':d.getDate())+'</b>'+d.toLocaleString('en-US',{weekday:'short'})+'</span>'}).join('');
 openPanel('daily','<div class="eyebrow">Last seven days</div><h1>Daily review</h1><div class="steps">'+week+'</div>'+stats([[count()+'/'+state.goal,'Today'],[streak(),'Day streak'],[remaining,'Due now']])+'<p>'+(count()>=state.goal?'Daily goal reached! Keep practicing if you like. ':'')+(remaining?'Review due items from all five worlds first. ':'You’re all caught up. ')+ 'Extra cards come from '+themes[wi].name+' ('+themes[wi].key+').</p><div class="actions">'+button('start','Start '+queue.length+(queue.length===1?' question':' questions'),'primary','Play')+'</div>');
 $('start').onclick=()=>runLesson(queue,'Daily review','daily')
}
$('daily').onclick=$('goal').onclick=daily;
function journal(){
 checkDate();let items=deck[wi].flat(),tried=countWhere(items,seen),wrong=allCards.filter(missed);
 const counts=deck[wi].map(a=>countWhere(a,seen)),desc=['Individual characters · on and kun readings',nf(countWhere(deck[wi][1],c=>c.band===0))+' core words + extra practice',grammarBook[wi].length+' grammar points · sentence drills'];
 openPanel('journal','<div class="eyebrow">'+themes[wi].key+' · '+themes[wi].name+'</div><h1>Study journal</h1><p>'+nf(tried)+' of '+nf(items.length)+' practiced in this world</p>'+stats([[nf(state.xp),'Total XP'],[streak(),'Day streak'],[nf(countWhere(allCards,due)),'Due now']])+'<div class="stack">'+deck[wi].map((set,i)=>dataRow(i,cats[i],counts[i],set.length,desc[i])).join('')+'</div><div class="actions">'+(wrong.length?button('missed','Retry misses ('+nf(wrong.length)+')','secondary','Repeat2'):'')+button('reviewNow','Daily review','primary','CalendarCheck')+'</div><p class="journalNote">'+(persistent?'Progress saves on this device. ':'Storage unavailable. Progress will last for this session. ')+'Misses return first. Successful reviews are spaced 1, 3, 7, 14 and 30 days apart.</p><button class="textLink" id="sources">Study lists &amp; credits '+ico('ChevronRight')+'</button>');
 content.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>browse(+b.dataset.cat));
 if(wrong.length)$('missed').onclick=()=>runLesson(prioritized(wrong,10),'Retry misses','missed');
 $('reviewNow').onclick=daily;$('sources').onclick=credits
}
function credits(){
 openPanel('credits','<div class="eyebrow">Kitsune Trail · Library</div><h1>Study lists &amp; credits</h1><div class="stack"><p>JLPT levels are estimates. The exam organizers do not publish exhaustive lists for the current test. Each character appears at its assigned level. Choose “Through this level” to include easier levels.</p><p>All '+nf(allCards.length)+' study items are available offline. The 2,383 kanji, 7,811 core vocabulary entries and 526 grammar points follow OpenJLPT 0.3.0 and Jonathan Waller’s community lists. Extra vocabulary broadens each level with dictionary entries grouped by frequency and spelling difficulty. It can extend beyond the exam level.</p><p>Grammar includes pattern examples, original gap-fill questions and variations made by combining sentence frames with context phrases. Multiple exercises can focus on the same grammar point.</p><p>Lesson data adapted and expanded from OpenJLPT contributors (github.com/evanclan/OpenJLPT), Jonathan Waller (tanos.co.uk/jlpt, CC BY), JMdict and KANJIDIC2 (© Electronic Dictionary Research and Development Group, edrdg.org/edrdg/licence.html). Supplemental dictionary data from scriptin/jmdict-simplified. Japanese word frequency from Robyn Speer’s wordfreq (github.com/rspeer/wordfreq), including Wikipedia, OPUS OpenSubtitles, Google Books, Leeds Internet Corpus and ParaCrawl. Vocabulary examples shown here were matched verbatim in both Japanese and English to the <a href="https://www.edrdg.org/pub/Nihongo/">October 2008 public-domain Tanaka Corpus</a>. Unverified pairs and imported reading annotations were omitted. Original exercises and pattern guidance remain.</p><p>Adapted study data is licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. <a href="./lesson-data.json.gz" download>Download the adapted dataset</a> · <a href="./data-notice.txt">Attribution and changes</a>.</p>'+button('back','Journal','secondary','ArrowLeft')+'</div>');
 $('back').onclick=journal
}
$('journal').onclick=$('points').onclick=journal;
const labelStatus=c=>!seen(c)?'New':due(c)?missed(c)?'Retry':'Due':new Date(seen(c).due+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
const levelOf=c=>themes[c.w].key;
const kanjiNotes=c=>'<div class="reading"><small>On</small><strong lang="ja">'+(c.on.join(' · ')||'—')+'</strong><small>Kun</small><strong lang="ja">'+(c.kun.join(' · ')||'—')+'</strong></div>';
const gtag=c=>c.point?c.point.pattern:'〜'+c.choices[0];
const wordBand=c=>['Core','Original','Extra'][c.band];
const opt=(v,l,cur)=>'<option value="'+v+'" '+(cur===v?'selected':'')+'>'+l+'</option>';
const ruby=s=>s.replace(/\{([^}|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
function browse(k,filter={}){
 const f={q:'',kind:k===2?'patterns':'all',status:'any',page:0,...filter};
 let title=cats[k],n=deck[wi][k].length;
 const choices=k===2?[['patterns','Grammar points'],['all','All exercises'],['sentence','Sentence gaps'],['example','In context']]:k===0?[['all','This level'],['cumulative','Through this level']]:[['all','All words'],['core','Core list'],['extra','Extra practice'],['original','Original words']];
 openPanel('browse','<div class="eyebrow">'+themes[wi].key+' · '+themes[wi].name+'</div><h1>'+title+'</h1><div class="row filters c'+k+'"><select id="kind" aria-label="Study list">'+choices.map(([a,b])=>opt(a,b,f.kind)).join('')+'</select><select id="statusFilter" aria-label="Review status">'+[['any','All progress'],['unseen','New'],['started','Practiced'],['ready','Due'],['wrong','Missed']].map(([a,b])=>opt(a,b,f.status)).join('')+'</select></div><input type="search" id="query" placeholder="'+['Paste a word or search by reading or meaning','Search Japanese, kana or English','Search patterns, Japanese or English'][k]+'" aria-label="Search '+title+'" autocomplete="off"><div class="row apart searchStat"><span id="matches"></span><span id="pager"></span></div><div id="list" class="catalog c'+k+'"></div><div class="actions">'+button('back','Journal','secondary','ArrowLeft')+button('study','Practice five','primary','Play')+'</div>');
 const list=$('list');$('query').value=f.q;
 function render(){
  let text=fold(f.q.trim()),isGuide=f.kind==='patterns',source=f.kind==='cumulative'?deck.slice(0,wi+1).flatMap(d=>d[0]):deck[wi][k];
  const compound=k===0&&/[一-龯]/u.test(text)&&Array.from(text).length>1;
  let found=source.filter(c=>(!text||(compound?text.includes(fold(c.word)):c.index.includes(text)))&&({all:true,patterns:!!c.point,cumulative:true,extra:c.band===2,core:c.band===0,original:c.band===1,sentence:!c.point,example:!!c.point})[f.kind]&&({any:true,unseen:!seen(c),started:!!seen(c),ready:due(c),wrong:missed(c)})[f.status]);
  if(compound)found.sort((a,b)=>text.indexOf(fold(a.word))-text.indexOf(fold(b.word)));
  let rows=isGuide?Array.from(new Map(found.map(c=>[c.p,c])).values()):found;
  let per=k===0?72:30,pages=Math.ceil(rows.length/per);f.page=clamp(f.page,0,Math.max(0,pages-1));
  let slice=rows.slice(f.page*per,(f.page+1)*per);
  $('matches').textContent=nf(rows.length)+' '+(isGuide?'point':k===0?'kanji':k===1?'word':'exercise')+(k===0||rows.length===1?'':'s');
  $('pager').innerHTML=pages<2?'':'<button id="prevPage" aria-label="Previous page" '+(!f.page?'disabled':'')+'>'+ico('ChevronLeft')+'</button>'+(f.page+1)+' / '+pages+'<button id="nextPage" aria-label="Next page" '+(f.page+1===pages?'disabled':'')+'>'+ico('ChevronRight')+'</button>';
  if(pages>1){$('prevPage').onclick=()=>{f.page--;render()};$('nextPage').onclick=()=>{f.page++;render()}}
  list.classList.toggle('glyphGrid',k===0&&slice.length>0);
  list.innerHTML=slice.length?slice.map((c,i)=>{
   if(k===0)return '<button class="glyph '+(due(c)?'due':seen(c)?'known':'')+'" title="'+levelOf(c)+' · '+c.en+'" lang="ja" data-row="'+i+'">'+c.word+'</button>';
   let line=isGuide?c.point.pattern:k===2?c.kana:c.word;
   let hint=isGuide?c.point.meaning:k===1?(c.word!==c.kana?c.kana+' · ':'')+c.en:c.en;
   return '<div class="bookRow"><button class="bookCell" data-row="'+i+'"><span lang="ja">'+line+'</span><small>'+hint+'</small><em>'+(k===1?wordBand(c)+' · ':isGuide?c.point.examples.length+' examples':gtag(c)+' · ')+(isGuide?'':labelStatus(c))+'</em></button>'+(!isGuide?listen('Play '+c.word,i):ico('ChevronRight'))+'</div>'
  }).join(''):'<p class="note">No matches. Try another search or change a filter.</p>';
  list.scrollTop=f.scroll||0;f.scroll=0;
  list.querySelectorAll('[data-row]').forEach(b=>b.onclick=()=>{f.scroll=list.scrollTop;detail(slice[+b.dataset.row],()=>browse(k,f))});
  list.querySelectorAll('.listen').forEach(b=>b.onclick=()=>say(slice[+b.dataset.voice].kana,true));
  $('study').disabled=!found.length;$('study').textContent='Practice '+(found.length?min(5,found.length):'');
  $('study').onclick=()=>runLesson(prioritized(found,5),title,{k,found,back:()=>browse(k,f)})
 }
 for(let [name,prop] of [['kind','kind'],['statusFilter','status'],['query','q']])$(name).oninput=e=>{f[prop]=e.target.value;f.page=f.scroll=0;render()};
 $('back').onclick=journal;render()
}
function detail(c,back){
 const k=c.k,g=c.point,terms=k===1?c.examples.map(([ja,en,f,id])=>[ruby(f||ja),en,ja,id]):k===0?c.examples.map(([word,kana,en])=>[word+'　'+kana,en,kana]):g?g.examples.map(([ja,en,f])=>[ruby(f||ja),en,ja]):[];
 let group=g?deck[c.w][2].filter(i=>i.p===c.p):c.slot?deck[c.w][2].filter(i=>i.family===c.family):[c];
 let title=g?g.pattern:k===2?gtag(c):c.word;
 let description=k===0?kanjiNotes(c)+'<p>'+c.strokes+' strokes'+(c.radical?' · Radical '+c.radical:'')+'</p>':g?'<div class="note"><b>Formation</b><p>'+g.formation+'</p></div><p>'+g.note+'</p>':k===1?'<p lang="ja" class="phonetic">'+c.kana+'</p><p>'+c.pos+' · '+wordBand(c)+'</p>':'<div class="note"><strong lang="ja">'+c.kana+'</strong><p>'+c.why+'</p></div>';
 openPanel('detail','<div class="eyebrow">'+levelOf(c)+' · '+cats[k]+' · '+labelStatus(c)+'</div><div class="itemTitle row"><h1 class="'+(k===0?'bigKanji':'')+'" lang="ja">'+title+'</h1>'+listen('Hear Japanese')+'</div><h2 class="gloss">'+(g?g.meaning:c.en)+'</h2><div class="stack">'+description+(terms.length?'<h3>'+(k===0?'Example words':'In context')+'</h3>':'')+terms.map(([word,en,ja,id],i)=>'<div class="row sample"><span><span lang="ja">'+word+'</span><small>'+en+'</small>'+(id?'<small class="attribution">Tanaka Corpus (2008) · '+id+'</small>':'')+'</span>'+listen('Play example '+(i+1),i)+'</div>').join('')+'</div><div class="actions">'+button('return','Back','secondary','ArrowLeft')+button('single',group.length>1?'Practice pattern':'Practice this','primary','Play')+'</div>');
 content.querySelectorAll('.listen').forEach(el=>el.onclick=()=>say(el.dataset.voice===''?(c.kana):terms[+el.dataset.voice][2],true));
 $('return').onclick=back;$('single').onclick=()=>runLesson([c,...prioritized(group.filter(x=>x!==c),4)],cats[k],{k,found:group,back})
}
function startLesson(k){runLesson(prioritized(practiceSource(wi,k),5),cats[k],k)}
function runLesson(list,label,mode){
 if(!list.length)return;
 hush();lesson={list,label,mode,idx:0,correct:0,earned:0,errors:[],answered:false};fx('go');question()
}
function makePrompt(c){
 let word=c.word,answer,choices,instruction,hint='',hasAudio=false;
 const reverse=seen(c)?.hits%2===1;
 if(c.point){
  const g=c.point;
  word=reverse?c.en:c.word;
  const field=reverse?'label':'meaning';answer=g[field];
  const pool=grammarBook[c.w].filter(p=>p!==g&&p.label!==g.label&&p.meaning!==g.meaning);
  choices=options(answer,shuffle(pool).map(p=>p[field]));
  hint=reverse?g.meaning:g.label;
  instruction=reverse?'Which pattern expresses this meaning?':'What does the pattern mean here?';hasAudio=!reverse;
 }else if(c.k===2){
  [answer]=c.choices;choices=shuffle(c.choices);instruction='Complete the sentence';hint=c.en;
  word=word.replace('_','<b> ＿＿ </b>')
 }else{
  const reading=c.k===1&&c.kana!==c.word&&seen(c)?.hits%3===2;
  const prop=reading?'kana':reverse?'word':'en';
  word=reading?c.word:reverse?c.en:c.word;answer=c[prop];
  let all=deck[c.w][c.k],candidates=[],others=[],used=new Set(),exclude=c.en.toLowerCase().split(/; |, /);
  let start=Math.floor(Math.random()*all.length);
  for(let i=0;i<all.length&&candidates.length<8;i++){
   let o=all[(start+i)%all.length];if(o===c||o.word===c.word||o.kana===c.kana||o[prop]===answer||used.has(o[prop]))continue;
   if(o.en.toLowerCase().split(/; |, /).some(m=>exclude.includes(m)))continue;
   used.add(o[prop]);let near=c.k===0?abs(o.strokes-c.strokes)<=3:reading?abs(o.kana.length-c.kana.length)<2:o.pos===c.pos;
   (near?candidates:others).push(o[prop])
  }
  choices=options(answer,shuffle(candidates).concat(shuffle(others)));
  hasAudio=!reading&&c.k===1&&!reverse;
  instruction=reading?'Choose the reading':reverse?(c.k===0?'Choose the kanji':'Choose the Japanese word'):'Choose the meaning';
  if(c.k===1)hint=(!reading&&!reverse&&c.w<2&&c.word!==c.kana?c.kana+' · ':'')+(reading?c.en:c.pos)+(c.band===2?' · Extra practice':'');
 }
 return {word,answer,choices,instruction,hint,hasAudio}
}
function options(answer,pool){return shuffle([answer,...Array.from(new Set(pool)).filter(item=>item!==answer).slice(0,3)])}
function question(){
 hush();let l=lesson,c=l.list[l.idx],{word,answer,choices,instruction,hint,hasAudio}=makePrompt(c);
 l.answer=answer;l.answered=false;l.choices=choices;
 openPanel('lesson','<div class="question c'+c.k+'"><div class="row quizhead">'+badge(c.k)+themes[c.w].key+' · '+cats[c.k]+'<small>'+(l.idx+1)+' / '+l.list.length+'</small></div><div class="track"><i style="width:'+((l.idx+1)/l.list.length*100)+'%"></i></div><div class="eyebrow">'+instruction+'</div><div class="prompt'+(c.k===2||word.length>=10?' sentence':'')+'"><span lang="'+(word===c.en?'en':'ja')+'">'+word+'</span>'+(hasAudio?listen('Hear pronunciation'):'')+'</div>'+(hint?'<p class="cue">'+hint+'</p>':'')+'<div class="answers">'+choices.map((a,i)=>'<button class="choice" data-choice="'+i+'"><kbd>'+(i+1)+'</kbd><span>'+a+'</span></button>').join('')+'</div><div id="response" aria-live="polite"></div></div>');
 content.querySelectorAll('.choice').forEach(el=>el.onclick=()=>grade(+el.dataset.choice));
 if(hasAudio){content.querySelector('.listen').onclick=()=>say(c.kana,true);say(c.kana)}
}
function record(c,ok){
 checkDate();let r=seen(c)||{stage:0,hits:0,tries:0};let reward=0;
 if(ok){
  reward=r.miss?8:10;r.hits++;
  if(!seen(c)||due(c)){r.stage=min(5,r.stage+1);r.due=later([0,1,3,7,14,30][r.stage])}
 }else{r.stage=0;r.due=datestr()}
 r.tries++;r.miss=!ok;state.cards[c.id]=r;state.days[datestr()]=count()+1;state.xp+=reward;
 let bonus=count()===state.goal&&!state.goalWon;if(bonus){state.xp+=25;state.goalWon=true}
 save();hud();return {reward,bonus}
}
function grade(i){
 let l=lesson;if(!l||l.answered)return;
 l.answered=true;let c=l.list[l.idx],ok=l.choices[i]===l.answer;
 if(ok)l.correct++;else l.errors.push(c);
 const {reward,bonus}=record(c,ok);l.earned+=reward+(bonus?25:0);
 content.querySelectorAll('.choice').forEach((b,j)=>{
  b.disabled=true;
  if(l.choices[j]===l.answer){b.classList.add('good');b.querySelector('kbd').textContent='✓'}
  else if(i===j){b.classList.add('bad');b.querySelector('kbd').textContent='×'}
 });
 fx(ok?'good':'miss');say(c.speak||c.kana);
 let show=c.k===2?c.kana:c.k===0?c.word:c.word+(c.word!==c.kana?'  ·  '+c.kana:'');
 $('response').innerHTML='<div class="feedback '+(ok?'':'miss')+'"><h3>'+(ok?'Correct!  +'+reward+' XP':'Try this one again soon')+(bonus?' · Daily goal +25 XP':'')+'</h3><div class="row apart"><span class="responseword" lang="ja">'+show+'</span>'+listen('Replay Japanese')+'</div><p>'+(c.point?'<b>'+c.point.pattern+'</b> · '+c.point.meaning+'<br>'+c.en+'<br>'+c.point.formation:c.why||c.en)+'</p>'+(c.k===0?kanjiNotes(c)+(c.examples[0]?'<p>'+c.examples[0].join(' · ')+'</p>':''):'')+'</div><div class="actions">'+button('next',l.idx+1===l.list.length?'See results':'Next question')+'</div>';
 if(c.k===1&&c.examples.length){
  let [ja,en,f,id]=c.examples[0],el=document.createElement('div');
  el.className='row sample';el.innerHTML='<span><span lang="ja">'+ruby(f||ja)+'</span><small>'+en+'</small><small class="attribution">Tanaka Corpus (2008) · '+id+'</small></span>'+listen('Play example');
  el.querySelector('button').onclick=()=>say(ja,true);$('response').querySelector('.feedback').append(el)
 }
 $('response').querySelector('.listen').onclick=()=>say(c.speak||c.kana,true);$('next').onclick=advance;
 if(content.scrollHeight>content.clientHeight)content.scrollTop=content.scrollHeight-content.clientHeight;
}
function advance(){
 if(!lesson?.answered)return;
 if(++lesson.idx<lesson.list.length){question();return}
 let l=lesson;lesson=null;hush();fx('complete');
 openPanel('summary','<div class="center"><img class="mascot" src="'+face+'" alt=""><div class="eyebrow">'+l.label+'</div><h1>'+(l.correct===l.list.length?'Perfect round!':'Round complete!')+'</h1>'+stats([[l.correct+'/'+l.list.length,'Correct'],['+'+l.earned,'XP earned'],[count()+'/'+state.goal,'Daily goal']])+'<p>'+(l.errors.length?'Missed items are ready to retry.':'Your review schedule is up to date for these cards.')+'</p><div class="actions">'+button('exit',l.mode?.back?'Back to list':'Explore','secondary','Footprints')+button('more',l.errors.length?'Retry '+l.errors.length:'Keep practicing','primary','Repeat2')+'</div></div>');
 $('exit').onclick=l.mode?.back||closePanel;$('more').onclick=()=>l.errors.length?runLesson(l.errors,'Retry misses',l.mode):l.mode?.found?runLesson(prioritized(l.mode.found,5),l.label,l.mode):typeof l.mode==='number'?startLesson(l.mode):daily()
}
function quizKey(k,e){
 if(['1','2','3','4'].includes(k)&&!lesson.answered){e.preventDefault();grade(Number(k)-1)}
 if(lesson.answered&&k==='enter'&&!document.activeElement.classList.contains('listen')){e.preventDefault();advance()}
}
function settings(){
 const toggle=(id,label,icon)=>'<div class="pref"><label for="set-'+id+'">'+ico(icon)+label+'</label><input type="checkbox" id="set-'+id+'" '+(state[id]?'checked':'')+'></div>';
 const selector=(id,label,icon,options)=>'<div class="pref"><label for="set-'+id+'">'+ico(icon)+label+'</label><select id="set-'+id+'">'+options.map(([n,text])=>'<option value="'+n+'" '+(state[id]===n?'selected':'')+'>'+text+'</option>').join('')+'</select></div>';
 openPanel('settings','<div class="eyebrow">Kitsune Trail</div><h1>Settings</h1><div class="stack">'+selector('goal','Daily goal','Target',[5,10,15,20,30].map(n=>[n,n+' answers']))+toggle('coreOnly','Core vocabulary only','BookOpen')+toggle('music','Music','Music2')+toggle('effects','Sound effects','Star')+toggle('voice','Auto-play Japanese','Volume2')+selector('rate','Reading speed','Timer',[[.65,'Slower'],[.85,'Normal'],[1.05,'Faster']])+button('voiceTest','Hear a sample','secondary','Volume2')+'<p class="note">Use WASD or arrows to move, Shift to run, and Space to jump. Drag to look around and press C to center. Select a marker or press F nearby to practice. Use 1–4 to answer and Enter to continue.</p><p class="note">Stars give 5 XP each and return daily. Answering a question counts toward your goal and streak. Core mode limits new vocabulary at stations and in Daily review. Previously scheduled reviews remain due. Find full lists and credits in the Journal.</p></div>');
 for(let id of ['music','effects','voice','goal','rate','coreOnly']){
  let el=$('set-'+id);el.onchange=()=>{state[id]=el.type==='checkbox'?el.checked:+el.value;if(!state.voice)hush();if(state[id]===true&&id!=='coreOnly')state.muted=false;audioUpdate();fx('tap')}
 }
 $('voiceTest').onclick=()=>{state.muted=false;audioUpdate();say('こんにちは。いっしょに日本語を勉強しましょう。',true)}
}
$('settings').onclick=settings;
function boot(){installExploreControls();checkDate();hud();initGfx();if(!unavailable)requestAnimationFrame(tick);if(!persistent)toast('Storage unavailable. Progress will last for this session.')}
window.addEventListener('pagehide',rememberExplore);
boot();



})().catch(error=>console.error('Kitsune could not start',error));

