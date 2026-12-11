'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const js=fs.readFileSync('stream.js','utf8');
const html=fs.readFileSync('index.html','utf8');
const catalog=JSON.parse(fs.readFileSync('data/torahscroll-catalog.json','utf8'));
let active=0, frames=[];
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.hidden=false;this.style={};this.value='';this.attrs={};this.isConnected=true;this.rect={width:360,height:220,left:0,right:360,top:220,bottom:440};}
 append(...x){this.children.push(...x);for(const o of x)if(o&&typeof o==='object')o.parent=this;}
 replaceChildren(...x){for(const o of this.children)o.isConnected=false;this.children=[];this.append(...x);}
 setAttribute(k,v){this.attrs[k]=v} removeAttribute(k){delete this.attrs[k]}
 addEventListener(k,fn){this[k]=fn}
 getBoundingClientRect(){return this.rect}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);this.isConnected=false}
}
const backing=new Map(), dom=new Map();
const rootRect={width:390,height:60,left:0,right:390,top:0,bottom:60};
const dockRect={width:390,height:50,left:0,right:390,top:794,bottom:844};
function node(key){if(!dom.has(key)){const e=new Element(key);dom.set(key,e);if(key==='.top')e.rect=rootRect;if(key==='.dock')e.rect=dockRect;}return dom.get(key);}
const window={visualViewport:{width:390,height:844,addEventListener(){}},addEventListener(){},YT:{Player:class{
 constructor(frame,config){this.frame=frame;this.calls=[];this.muted=false;active++;frames.push(this);queueMicrotask(()=>config.events.onReady({target:this}));}
 mute(){this.muted=true;this.calls.push('mute')}
 unMute(){this.muted=false;this.calls.push('unmute')}
 isMuted(){return this.muted}
 playVideo(){this.calls.push(this.muted?'muted':'audible')}
 destroy(){active--;this.frame.remove()}
}}};
const document={querySelector:node,querySelectorAll(){return[]},createElement:t=>new Element(t),createElementNS:(ns,t)=>new Element(t),head:new Element('head'),hidden:false,addEventListener(){}};
const reduce={matches:false,addEventListener(){}};
const observers=[];
class IO{constructor(cb){this.callback=cb;observers.push(this)}observe(el){this.el=el}}
const context=vm.createContext({URL,URLSearchParams,window,document,location:{href:'https://kaphtziel.com/torahscroll/',origin:'https://kaphtziel.com'},matchMedia:()=>reduce,innerHeight:844,innerWidth:390,localStorage:{getItem:k=>backing.get(k),setItem:(k,v)=>backing.set(k,v)},AbortSignal,console,IntersectionObserver:IO,setTimeout,clearTimeout,queueMicrotask,
requestAnimationFrame(){return 1},fetch(){return Promise.reject(Error('disabled in tests'))}});
const api=vm.runInContext(html.slice(html.indexOf("'use strict';"),html.indexOf('</script>'))+'\n'+js.slice(0,js.indexOf("$('#search').addEventListener"))+
'\n({parshaSlug,indexCatalog,catalogRow,selectCards,weave,inFilter,visiblePlayer,stageVideo,scanVideos,stopPlayer,render,post,loadMore(){per+=8;render()},setCatalog(arg){catalogByParsha=indexCatalog(arg)},setEdition(v){edition=v;cards=selectCards(v);render(true)},setOpt(v){optIn=v;return scanVideos()},getLive(){return liveVideo},getStage(){return Array.from(videoStages).at(-1)},getStages(){return Array.from(videoStages)},setFilter(f){filter=f;render(true)}})',context);
const mk={date:'2026-12-12',title:'Parashat Miketz',leyning:{torah:'Genesis 41:1–44:17'}};
const V=(name,i,era,tradition)=>({id:'fixture-'+name+'-'+i,parsha:name,type:'commentary',title:'Title '+i,sourceRef:'Genesis fixture '+i,sourceUrl:'https://www.sefaria.org/Genesis.41.'+(i+1),excerpt:'A short editorial rendering.',translation:'Fuller original rendering of the test section.',era,tradition,attribution:'Test translator',license:'Synthetic fixture'});
const mediaOnly=catalog.cards.filter(x=>x.type!=='commentary');
const clip=mediaOnly.find(x=>x.type==='video'&&x.parsha==='miketz');
const extended={schemaVersion:1,cards:[...mediaOnly,{...clip,id:'fixture-video-2',videoId:'pDSY3ZtOzLY'},...Array.from({length:30},(_,i)=>V('miketz',i,['Ancient','Medieval','Modern'][i%3],['Rabbinic','Hasidic','Kabbalistic'][i%3])),V('vayigash',30,'Recent','Rabbinic')]};
test('indexes all five weeks, accepts safe media, and drops malformed rows',()=>{
 assert.equal(api.parshaSlug('Parashat Va’eira'),'vaera');
 assert.equal(api.parshaSlug('Sh’mot'),'shemot');
 const groups=api.indexCatalog(catalog);assert(groups.size>=5);assert.equal([...groups.values()].flat().length,catalog.cards.length);
 assert.equal(api.catalogRow({...catalog.cards[0],sourceUrl:'javascript:alert(1)'}),null);
 assert.equal(api.catalogRow({...extended.cards.at(-1),license:''}),null);
 assert.throws(()=>api.indexCatalog({schemaVersion:2,cards:[]}));
});
test('selects only the calendar edition, interleaves readings and distinct traditions',()=>{
 api.setCatalog(extended);
 const miketz=api.selectCards(mk);
 assert.equal(miketz[0][1],'Torah');
 const early=miketz.slice(0,7), traditions=new Set(early.filter(x=>x[1]==='Commentary').map(x=>x[7].tradition));
 assert.equal(traditions.size,3);assert(early.some(x=>x[1]==='Video'));
 const all=miketz.filter(x=>x[1]==='Commentary');
 assert.equal(all.length,30);assert.equal(all.filter(x=>api.inFilter(x,'Hasidic')).length,10);assert(!all.some(x=>x[0]==='fixture-vayigash-30'));
 assert.equal(api.selectCards({title:'Parashat Vayigash'}).filter(x=>x[1]==='Commentary').length,1);
});
test('renders incremental batches, expanded translations and attributed artwork',()=>{
 api.setEdition(mk);const feed=node('#feed');
 assert.equal(feed.children.length,8);assert.equal(node('#more').hidden,false);
 api.loadMore();assert.equal(feed.children.length,16);
 const c=feed.children.find(x=>x.dataset.kind==='Commentary');
 const d=c.children.find(x=>x.tag==='details');assert.equal(d.children[1].textContent,'Fuller original rendering of the test section.');
 const art=api.post(api.selectCards(mk).find(x=>x[1]==='Art'));
 assert.match(art.children.find(x=>x.tag==='figure').children[1].textContent,/Public domain/);
 api.setFilter('Video');assert(feed.children.some(x=>x.dataset.kind==='Video'));
});
test('opt-out creates no player; known visible player starts muted, unloads offscreen',async ()=>{
 api.setFilter('Video');const [other,first]=api.getStages();
 const b={width:390,height:220,left:0,right:390,top:715,bottom:935};first.stage.rect=b;other.stage.rect={...b,top:910,bottom:1130};
 assert.equal(api.visiblePlayer(first.stage),79/220);api.setOpt(true);
 await new Promise(ok=>setImmediate(ok));assert.equal(active,0);
 first.stage.rect={...b,top:300,bottom:520};api.scanVideos();
 await new Promise(ok=>setImmediate(ok));assert.equal(active,1);assert.deepEqual(frames.at(-1).calls,['mute','muted']);assert.match(api.getLive().frame.src,/youtube-nocookie\.com/);
 first.stage.rect=b;other.stage.rect={...b,top:320,bottom:540};api.scanVideos();
 await new Promise(ok=>setImmediate(ok));assert.equal(active,1);assert.equal(api.getLive().info,other);assert.deepEqual(frames.at(-1).calls,['mute','muted']);
 api.setOpt(false);assert.equal(api.getLive(),null);assert.equal(active,0);other.stage.rect={...b,top:910,bottom:1130};first.stage.rect={...b,top:300,bottom:520};
 reduce.matches=true;api.setOpt(true);await new Promise(ok=>setImmediate(ok));assert.equal(active,0);
 first.manualButton.click();await new Promise(ok=>setImmediate(ok));assert.equal(active,1);assert.deepEqual(frames.at(-1).calls,['mute','muted']);
 first.stage.rect=b;api.scanVideos();assert.equal(active,0);api.setOpt(false);reduce.matches=false;
});
