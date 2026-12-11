const fs = require('node:fs');
const assert = require('node:assert/strict');
const {test} = require('node:test');
const vm = require('node:vm');
const code = fs.readFileSync(__dirname + '/sit.js','utf8');
const css = fs.readFileSync(__dirname + '/sit.css','utf8');
const row = ['ts-mi3-degel-three','Commentary','The seventy faces of Torah',
 'What matters when we turn one of Torah’s seventy faces toward the world is the small movement of the heart that brought us to the page.',
 'Degel Machaneh Ephraim, Miketz 3','https://www.sefaria.org/Degel_Machaneh_Ephraim%2C_Miketz.3?lang=he','',
 {teacher:'Rabbi Moshe Chaim Ephraim of Sudilkov',rendering:'paraphrase'}];

function setup(supportsAudio = true) {
 let wall = 0, nextInterval = 0, contexts = 0, oscillations = 0, disposed = 0;
 const intervals = new Map(), emitted=[], listeners={}, wl={};
 class Tag {
  constructor(tag){ this.tag=tag; this.children=[]; this.attrs={}; this.events={}; this.textContent='';this.isConnected=true;this.hidden=false;this.checked=false; }
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(...nodes){ for(const n of this.children)n.isConnected=false;this.children=nodes; }
  setAttribute(k,v){this.attrs[k]=v}
  addEventListener(k,f){(this.events[k]??=[]).push(f)}
  focus(){ d.activeElement=this; }
  fire(k){for(const f of this.events[k]||[])f();}
  showModal(){this.open=true;}
  close(){this.open=false;this.fire('close');}
 }
 const list=(node,filter)=>node.children.flatMap(n=>[...(filter(n)?[n]:[]),...list(n,filter)]);
 const d={
  body:new Tag('body'),hidden:false,activeElement:null,
  createElement:t=>new Tag(t),
  querySelector(sel){ assert.equal(sel,'dialog[open]');return list(this.body,n=>n.tag==='dialog'&&n.open)[0]||null; },
  dispatchEvent(e){emitted.push(e);(listeners[e.type]||[]).forEach(f=>f(e));},
  addEventListener(k,f){(listeners[k]??=[]).push(f)},
  removeEventListener(k,f){listeners[k]=(listeners[k]||[]).filter(g=>g!==f)}
 };
 class AudioContext {
  constructor(){ contexts++; this.currentTime=1; this.destination={}; this.state='suspended';}
  resume(){this.state='running';return Promise.resolve();}
  close(){this.state='closed';disposed++;return Promise.resolve();}
  createOscillator(){oscillations++;return{frequency:{setValueAtTime(){}},start(){},stop(){},connect(){},disconnect(){}};}
  createGain(){return{gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}};}
 }
 const w={performance:{now:()=>wall},AudioContext:supportsAudio?AudioContext:undefined,
  addEventListener(k,f){(wl[k]??=[]).push(f)},removeEventListener(k,f){wl[k]=(wl[k]||[]).filter(g=>g!==f)}};
 const ctx=vm.createContext({window:w,document:d,URL,queueMicrotask,
  CustomEvent:class {constructor(type,options){this.type=type;this.detail=options.detail}},
  setInterval:f=>{const id=++nextInterval;intervals.set(id,f);return id},
  clearInterval:id=>intervals.delete(id)
 });
 vm.runInContext(code,ctx);
 const inside=(fn)=>list(d.querySelector('dialog[open]'),fn)[0];
 const advance=(ms)=>{wall+=ms;[...intervals.values()].forEach(f=>f())};
 const click=(text)=>{const x=inside(n=>n.tag==='button'&&n.textContent===text&&!n.hidden);assert(x,'visible action: '+text);x.fire('click');};
 return {api:w.TorahScrollSit,d, Tag, inside, advance, click,emitted,intervals,wl,
  documentEvents:listeners, audio:()=>[contexts,oscillations,disposed] };
}

test('opens from the actual Degel row, exposes source, duration controls and focus; remains silent by default',()=>{
 const t=setup();
 assert.equal(t.api.canOpen(row),true);
 const trigger=new t.Tag('button');t.d.body.append(trigger);trigger.focus();
 assert.equal(t.api.open(row,{trigger}),true);
 assert.equal(t.d.querySelector('dialog[open]').attrs['aria-labelledby'],'torahscroll-sit-heading');
 assert.equal(t.d.activeElement.textContent,'Begin practice');
 assert.equal(t.inside(n=>n.className==='ts-sit__source').href,row[5]);
 assert.equal(t.inside(n=>n.tag==='input'&&n.type==='checkbox').checked,false);
 assert.deepEqual(t.emitted.map(e=>e.detail.open),[true]);
 t.click('Begin practice');assert.equal(t.inside(n=>n.attrs.role==='timer').textContent,'1:00 remaining');
 assert.deepEqual(t.audio(),[0,0,0]);
 t.advance(24000);assert.equal(t.inside(n=>n.className==='ts-sit__instruction').textContent,'Return to that phrase. Notice what it brings up in your body or your life.');
 t.advance(36000);assert.match(t.inside(n=>n.className==='ts-sit__instruction').textContent,/Practice complete/);
 assert.equal(t.intervals.size,0);
 t.click('×');assert.equal(trigger,t.d.activeElement);assert.deepEqual(t.emitted.map(e=>e.detail.open),[true,false]);
});

test('three-minute timer, pause, background pause without automatic resume, then end',()=>{
 const t=setup();
 t.api.open(row);
 t.inside(n=>n.value==='1').checked=false;t.inside(n=>n.value==='3').checked=true;
 t.click('Begin practice');assert.equal(t.inside(n=>n.attrs.role==='timer').textContent,'3:00 remaining');
 t.advance(15000);t.click('Pause');
 t.advance(45000);assert.equal(t.inside(n=>n.attrs.role==='timer').textContent,'2:45 remaining');
 t.click('Resume');t.advance(10000);
 t.d.hidden=true;t.d.dispatchEvent({type:'visibilitychange'});
 assert.equal(t.intervals.size,0);
 assert.equal(t.inside(n=>n.attrs.role==='timer').textContent,'2:35 remaining');
 t.d.hidden=false;t.d.dispatchEvent({type:'visibilitychange'});
 assert(t.inside(n=>n.textContent==='Resume'));
 t.click('Resume');t.click('End practice');
 assert.match(t.inside(n=>n.className==='ts-sit__instruction').textContent,/Practice ended/);assert.equal(t.intervals.size,0);
});

test('opt-in soft bowl only starts after Begin, and close stops audio and removes listeners', async ()=>{
 const t=setup();t.api.open(row);
 t.inside(n=>n.tag==='input'&&n.type==='checkbox').checked=true;
 assert.deepEqual(t.audio(),[0,0,0]);
 t.click('Begin practice');await Promise.resolve();
 assert.deepEqual(t.audio(),[1,3,0]);
 t.click('Pause');assert.equal(t.intervals.size,0);
 t.click('Resume');await Promise.resolve();assert.deepEqual(t.audio(),[1,6,0]);
 t.click('×');assert.deepEqual(t.audio(),[1,6,1]);
 assert.equal(t.wl.pagehide.length,0);assert.equal(t.documentEvents.visibilitychange.length,0);
});

test('supports Practice dock callers, cannot stack dialogs, hands reflection to caller after close', async ()=>{
 const t=setup(), missing=[];
 const trigger=new t.Tag('button');t.d.body.append(trigger);
 assert.equal(t.api.canOpen(['m','Video','title','synopsis']),false);
 assert.equal(t.api.canOpen([...row.slice(0,7),{library:true}]),false);
 assert.equal(t.api.open(row,{trigger,onReflect:v=>missing.push(v)}),true);
 assert.equal(t.api.open(row),false);
 t.click('Begin practice');t.click('End practice');t.click('Write a reflection');
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(missing[0],row);
 assert.equal(t.d.querySelector('dialog[open]'),null);
 assert.deepEqual(t.emitted.map(e=>e.detail.open),[true,false]);
});

test('audio denial leaves a working silent timer; small-phone and motion rules are contained', async ()=>{
 const t=setup(false);t.api.open(row);t.inside(n=>n.tag==='input'&&n.type==='checkbox').checked=true;
 t.click('Begin practice');t.advance(30000);
 assert.equal(t.inside(n=>n.attrs.role==='timer').textContent,'0:30 remaining');
 const status=t.inside(n=>n.attrs.role==='status');
 assert.equal(status.hidden,false);assert.match(status.textContent,/continue in silence/);
 assert.match(css,/max-height: calc\(100dvh/);
 assert.match(css,/min-height: 2\.75rem/);
 assert.match(css,/@media \(max-width:350px\)/);
 assert.match(css,/@media \(prefers-reduced-motion:reduce\)/);
});
