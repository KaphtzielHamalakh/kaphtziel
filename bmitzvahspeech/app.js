'use strict';
const $=id=>document.getElementById(id);
const E=(tag,props={},txt='')=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else if(k==='hidden')e.hidden=v;else e.setAttribute(k,v)}if(txt)e.textContent=txt;return e};
const TYPES={question:['?','Question'],surprise:['!','Surprise'],unfair:['×','Seems unfair'],repeat:['↻','Repetition'],missing:['…','Something missing']};
const GROUPS=[
['1 · Who am I?',[['identity','What makes me, me?','Think about your experiences, communities, strengths, or how you see things. What might you notice that another reader would miss?'],['care','What do I care about in the world?','Name a real issue you wish people would pay more attention to. When have you seen it up close?'],['contribution','What can I contribute?','What is one thing you, with your particular strengths or perspective, could do?']]],
['2 · From marks to my Big Question',[['connection','What pattern or tension do I notice?','Compare two of your marks. Do they point to the same puzzle, or pull you in different directions?'],['candidate','Another question I could ask','Try a second open question. Start with why, how, or what changes when.'],['question','My Big Question','Choose the question that points to a specific detail in the Torah and leaves room for more than one answer.'],['why','Why this question stays with me','Explain how it grows out of your marked verse and why you want to explore it.']]],
['3 · What happens in my portion',[['story','What happens in my section','Explain just enough for someone who hasn’t read these verses. Try three or four sentences.']]],
['4 · Two commentaries',[['src1','First source in my own words','Which detail does this commentator notice? How might their reading answer your Big Question?'],['src2','Second source in my own words','Read a different commentator. What do they notice or explain differently?'],['compare','Put the two readings side by side','Where do they agree or disagree? What does one help you see that the other misses?']]],
['5 · What I think',[['view','My reading','Which reading helps you, and where would you go further? Point to a word or detail in the verse.']]],
['6 · Torah as medicine',[['medicine','What issue might this Torah be medicine for?','Return to an issue you care about. What insight, question, or practice from your reading might help?'],['now','A specific moment or example','Where have you seen this issue play out? Describe a moment someone listening could picture.'],['action','One thing I could do','What small step could you take? Think back to what you can uniquely contribute.']]],
['7 · Conclusion & Blessing',[['answer','My answer in a sentence or two','What do you want the room to take away?'],['blessing','My blessing or wish','Name a small, specific hope for yourself or the people listening.']]],
['8 · Hook & Theme',[['hook','My opening','Start inside a story, a question, or an unexpected moment.'],['theme','Where I’m going','Tell the listener what you’ll explore in one sentence.']]],
['9 · Thank-Yous',[['thanks','Who I want to thank, and why','One detail about each person is enough. Keep this separate from your speech.']]]
];
const ORDER=['hook','theme','story','question','why','src1','src2','compare','view','medicine','now','action','answer','blessing'];
const KEY='dvar-workbench-v1';
const COMBOS=[['Vayakhel','Pekudei'],['Tazria','Metzora'],['Acharei Mot','Kedoshim'],['Behar','Bechukotai'],['Chukat','Balak'],['Matot','Masei'],['Nitzavim','Vayelech']];
let state={active:'',language:'en',work:{}}, roster=[], curr=null, chapter=0, view='read', draftNote=null, sel=null, req=0, renderTexts={};
const books=new Map;
try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&x.work&&typeof x.work==='object')state=x}catch{}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));$('save-status').textContent='Saved on this device'}catch{$('save-status').textContent='Saving unavailable. Download your work.'}};
const current=()=>state.work[curr.name];
const verseKey=v=>chapter+':'+v;
const readerURL=(title,ref)=>'https://www.sefaria.org/'+encodeURIComponent(title.replaceAll(' ','_')).replaceAll("'",'%27')+'.'+String(ref).replaceAll(':','.').replace(/[–—]/g,'-');
const source=(p,loc)=>readerURL(p.book,loc);
const commentary=(p,loc)=>source(p,loc)+'?lang=bi&with=Commentary';
const external=(href,label,props={})=>E('a',{href,referrerpolicy:'no-referrer',...props},label);
const TITLE_ALIASES={'Bereishit Rabbah':'Bereshit Rabbah','Avot':'Pirkei Avot'};
const TORAH_BOOKS='Genesis|Exodus|Leviticus|Numbers|Deuteronomy';
function tipRefs(citations,book){
 const refs=[];
 for(const clause of citations.split(';')){
  const piece=clause.trim();
  const compare=piece.match(/^compare\s+(?:(Genesis|Exodus|Leviticus|Numbers|Deuteronomy)\s+)?(\d+:\d+(?:[–-]\d+(?::\d+)?)?)(?:\s+(?:with|and)\s+(?:(Genesis|Exodus|Leviticus|Numbers|Deuteronomy)\s+)?(\d+:\d+(?:[–-]\d+(?::\d+)?)?))?$/i);
  if(compare){
   const [,firstBook,first,secondBook,second]=compare, b=firstBook||book;
   refs.push({label:b+' '+first,href:readerURL(b,first)});
   if(second)refs.push({label:(secondBook||b)+' '+second,href:readerURL(secondBook||b,second)});
   continue;
  }
  if(piece==="compare God's question to Adam in 3:9"){
   refs.push({label:'Genesis 3:9 (God’s question to Adam)',href:readerURL('Genesis','3:9')});
   continue;
  }
  const m=piece.match(/^(.+?)\s+(\d+[ab]?(?::\d+[ab]?)?(?:[–-]\d+[ab]?(?::\d+)?)?)$/);
  if(!m){refs.push({label:piece});continue}
  let [,title,ref]=m;
  title=TITLE_ALIASES[title]||title;
  if(title.startsWith('Baal HaTurim on '))title=title.replace('Baal HaTurim',"Kitzur Ba'al HaTurim");
  const range=title.match(new RegExp('^Rashi on ('+TORAH_BOOKS+')$'))&&ref.match(/^(\d+):(\d+)[–-](\d+)$/);
  if(range){
   for(let verse=Number(range[2]);verse<=Number(range[3]);verse++){
    const ref=range[1]+':'+verse;
    refs.push({label:title+' '+ref,href:readerURL(title,ref)});
   }
  }else refs.push({label:piece,href:readerURL(title,ref)});
 }
 return refs;
}
const refs=p=>p.book+' '+p.sc+':'+p.sv+'–'+(p.ec===p.sc?'':p.ec+':')+p.ev;
const niceKey=k=>curr.book+' '+k;
const announce=t=>{$('flash').textContent=t};
function option(select,val,label){select.append(E('option',{value:val},label))}
async function getJSON(u){const r=await fetch(u);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
async function loadBook(name){
 if(books.has(name))return books.get(name);
 const promise=getJSON('texts/'+name+'.json').catch(err=>{books.delete(name);throw err});
 books.set(name,promise);return promise
}
function selectPortion(name){
 const p=roster.find(x=>x.name===name);curr=p||null;state.active=curr?.name||'';$('workspace').hidden=!curr;$('portion').value=state.active;
 if(!curr){req++;$('portion-ref').textContent='Pick a portion to open your workbook.';persist();return}
 state.work[p.name]??={fields:{},notes:[],speech:'',thanks:'',chapter:p.sc};
 chapter=current().chapter;if(!(chapter>=p.sc&&chapter<=p.ec))chapter=p.sc;
 $('portion-ref').textContent=refs(p);$('guide-title').textContent=p.name+' at a glance';$('summary').textContent=p.summary;
 $('chapter').replaceChildren();for(let n=p.sc;n<=p.ec;n++)option($('chapter'),String(n),'Chapter '+n);
 $('chapter').value=chapter;$('language').value=state.language;$('speech').value=current().speech||'';$('thanks-draft').value=current().thanks||'';
 buildFields();renderNotes();renderTips();count();showView(view);renderVerses();persist()
}
function showView(tab){view=tab;for(const b of document.querySelectorAll('[data-tab]')){const on=b.dataset.tab===tab;b.setAttribute('aria-pressed',String(on));$(b.dataset.tab+'-view').hidden=!on}if(tab==='draft')count()}
function setChapter(n){if(!curr||n<curr.sc||n>curr.ec)return;chapter=n;current().chapter=n;$('chapter').value=n;persist();return renderVerses()}
function blockText(p,lang){let notes=current().notes.filter(n=>n.key===p.dataset.ref&&(n.lang==='verse'||n.lang===lang)&&n.kind in TYPES);let t=renderTexts[p.dataset.ref]?.[lang]||'';const selected=notes.filter(n=>n.lang===lang).sort((a,b)=>a.start-b.start);
 if(selected.length){let pos=0;for(const n of selected){if(n.start<pos||n.end>t.length)continue;p.append(t.slice(pos,n.start));let m=E('mark',{class:n.kind,title:TYPES[n.kind][1]},t.slice(n.start,n.end));p.append(m);pos=n.end}p.append(t.slice(pos))}
 else if(notes.length){p.append(E('mark',{class:notes[0].kind,title:TYPES[notes[0].kind][1]},t))}
 else p.textContent=t;
}
async function renderVerses(){
 if(!curr)return;
 const stamp=++req,p=curr,ch=chapter;
 const box=$('verses');box.replaceChildren(E('p',{class:'small'},'Loading the Torah text…'));
 sel=null;$('select-actions').hidden=true;
 $('reading-title').textContent=p.book+' '+ch;$('source-link').href=source(p,ch);$('prev-ch').disabled=ch===p.sc;$('next-ch').disabled=ch===p.ec;
 try{
  const b=await loadBook(p.book);if(stamp!==req)return;
  const a=b.en[ch-1],h=b.he[ch-1];if(!Array.isArray(a)||!Array.isArray(h))throw new Error('Chapter unavailable');
  const first=ch===p.sc?p.sv:1,last=ch===p.ec?p.ev:h.length;
  const f=document.createDocumentFragment();renderTexts={};
  for(let i=first;i<=last;i++){
    const k=verseKey(i);const en=a[i-1]||'',he=h[i-1]||'';renderTexts[k]={en,he};const row=E('article',{class:'verse',id:'verse-'+ch+'-'+i});
    let top=E('div',{class:'verse-head'});top.append(external(source(p,k),ch+':'+i));
    let btn=E('button',{type:'button','aria-label':'Mark verse '+ch+':'+i},'Mark');btn.onclick=()=>openNote({key:k,lang:'verse',quote:(state.language==='he'?he:en)||he});
    const actions=E('div',{class:'verse-actions'});
    const find=E('button',{type:'button','aria-label':'Find commentary on '+p.book+' '+k},'Find commentary');find.onclick=()=>{pickVerse(k);showView('work');$('find-sources').focus();loadCommentaries()};
    actions.append(find,btn);
    top.append(actions);row.append(top);
    const all=current().notes.filter(n=>n.key===k);if(all.length){let colors=E('div',{class:'legend','aria-label':'Marks on this verse'});for(const kind of new Set(all.map(n=>n.kind)))if(kind in TYPES)colors.append(tag(kind));row.append(colors)}
    const lang=state.language;
    for(const l of (lang==='both'?['en','he']:[lang])){let el=E('p',{'data-ref':k,'data-language':l,'lang':l==='he'?'he':'en','dir':l==='he'?'rtl':'ltr',class:'words '+l});blockText(el,l);row.append(el)}
    f.append(row)
  }
  box.replaceChildren(f)
 }catch(e){if(stamp!==req)return;const b=E('button',{type:'button'},'Retry');b.onclick=renderVerses;box.replaceChildren(E('p',{role:'alert'},'The text couldn’t load. Your notes and workbook are still here.'),b)}
}
function pickRange(){
 const s=window.getSelection();if(!s||s.rangeCount!==1||s.isCollapsed){return null}
 const r=s.getRangeAt(0),owner=n=>(n.nodeType===1?n:n.parentElement)?.closest?.('.verse p.words'),a=owner(r.startContainer),b=owner(r.endContainer);
 if(!a||a!==b)return null;
 const before=document.createRange();before.selectNodeContents(a);before.setEnd(r.startContainer,r.startOffset);
 const raw=r.toString(),quote=raw.trim();if(!quote)return null;
 const start=before.toString().length+(raw.length-raw.trimStart().length);
 return {key:a.dataset.ref,lang:a.dataset.language,quote,start,end:start+quote.length}
}
document.addEventListener('selectionchange',()=>{if($('note-dialog').open||!curr)return;const x=pickRange();if(x){sel=x;$('selected-words').textContent=x.quote;$('select-actions').hidden=false}else if(!sel){$('select-actions').hidden=true}});
$('verses').addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;sel=null;$('select-actions').hidden=true});
$('mark-selection').addEventListener('pointerdown',e=>e.preventDefault());
$('mark-selection').onclick=()=>{if(sel)openNote(sel)};
function tag(kind){const t=TYPES[kind];return E('span',{class:'tag '+kind},t[0]+' '+t[1])}
function openNote(x){
 if(!curr)return;draftNote={...x};$('note-ref').textContent=niceKey(x.key);$('note-quote').textContent=x.quote;$('note-quote').dir=x.lang==='he'?'rtl':'auto';$('note-text').value=x.text||'';
 $('note-form').querySelectorAll('input[name=mark-type]').forEach(i=>i.checked=i.value===(x.kind||'question'));$('remove-note').hidden=!x.id;$('note-dialog').showModal();
}
function updateNotes(){persist();renderNotes();renderVerses();buildFields()}
$('note-form').addEventListener('submit',e=>{e.preventDefault();if(!draftNote)return;const kind=new FormData(e.currentTarget).get('mark-type');if(!Object.hasOwn(TYPES,kind))return;
 let n={...draftNote,kind,text:$('note-text').value.trim(),id:draftNote.id||(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2))};
 const a=current().notes;
 if(n.lang!=='verse'&&a.some(x=>x.id!==n.id&&x.key===n.key&&x.lang===n.lang&&x.start<n.end&&n.start<x.end)){alert('Those words overlap another mark. Edit that mark in the notes, or select a different phrase.');return}
 const i=a.findIndex(x=>x.id===n.id);if(i<0)a.push(n);else a[i]=n;$('note-dialog').close();window.getSelection()?.removeAllRanges();updateNotes();announce('Mark saved.')});
$('close-note').onclick=()=>$('note-dialog').close();
$('remove-note').onclick=()=>{if(!draftNote?.id||!confirm('Delete this mark and its note?'))return;current().notes=current().notes.filter(n=>n.id!==draftNote.id);$('note-dialog').close();updateNotes();announce('Mark deleted.')};
function renderNotes(){
 const list=$('notes');const all=current().notes;$('note-count').textContent=all.length;list.replaceChildren();
 if(!all.length){list.append(E('p',{class:'small'},'Your notes will show up here. Try marking one verse.'));return}
 for(const n of [...all].reverse()){
   const c=E('article',{class:'note-card'});c.append(tag(n.kind),' ',E('strong',{},niceKey(n.key)),E('blockquote',{dir:'auto'},n.quote));if(n.text)c.append(E('p',{},n.text));
   const edit=E('button',{type:'button'},'Edit');edit.onclick=()=>openNote(n);
   const jump=E('button',{type:'button'},'Go to verse');jump.onclick=async()=>{showView('read');await setChapter(+n.key.split(':')[0]);document.getElementById('verse-'+n.key.replace(':','-'))?.scrollIntoView({block:'center'})};
   c.append(edit,jump);
   const use=E('button',{type:'button'},'Build a question from this mark');use.onclick=()=>focusMark(n);c.append(use);
   list.append(c);
 }
}
function renderTips(){
 const ul=E('ul');
 for(const t of curr.tips){
  const li=E('li');li.append(E('strong',{},t.title));
  if(t.source){
   const links=E('div',{class:'tip-sources'});
   for(const ref of tipRefs(t.source,curr.book))links.append(ref.href?external(ref.href,ref.label):E('span',{},ref.label));
   li.append(links);
  }
  ul.append(li);
 }
 $('tips').replaceChildren(ul)
}

function pickVerse(key,markId=''){
 const d=current();d.focusVerse=key;d.focusMark=markId;persist();buildFields();
}
function focusMark(n){pickVerse(n.key,n.id);showView('work');$('mark-choice').focus()}
function markGuide(){
 const d=current(), box=E('div',{class:'study-step'});
 box.append(E('p',{},'1. Pick the mark you keep coming back to. 2. Compare it with another mark. 3. Write two possible questions and choose the one you’d actually want to discuss.'));
 if(!d.notes.length){
  const read=E('button',{type:'button'},'Read and mark a verse');read.onclick=()=>{showView('read');$('reading-title').scrollIntoView({block:'start'})};box.append(read);
  if(d.focusVerse)box.append(E('p',{class:'small'},'Verse you’re exploring: '+niceKey(d.focusVerse)));
  return box;
 }
 const mark=E('select',{id:'mark-choice'});option(mark,'','Choose a saved mark');
 for(const n of d.notes)option(mark,n.id,niceKey(n.key)+' · '+TYPES[n.kind][1]+' · '+(n.text||n.quote).slice(0,78));
 mark.value=d.notes.some(n=>n.id===d.focusMark)?d.focusMark:'';
 mark.onchange=()=>{const n=d.notes.find(x=>x.id===mark.value);if(n)focusMark(n);else{pickVerse(d.focusVerse||'');$('mark-choice')?.focus()}};
 box.append(E('label',{for:'mark-choice'},'The mark I want to explore'),mark);
 const n=d.notes.find(x=>x.id===mark.value);
 if(n){
  box.append(E('blockquote',{dir:'auto'},n.quote));
  if(n.text)box.append(E('p',{class:'small'},n.text));
  const second=E('select',{id:'second-mark'});option(second,'','Choose a second mark (optional)');
  for(const other of d.notes.filter(v=>v.id!==n.id))option(second,other.id,niceKey(other.key)+' · '+(other.text||other.quote).slice(0,86));
  second.value=d.notes.some(v=>v.id!==n.id&&v.id===d.secondMark)?d.secondMark:'';
  const preview=E('blockquote',{dir:'auto',hidden:true});
  const compare=()=>{const other=d.notes.find(v=>v.id===second.value);preview.hidden=!other;preview.textContent=other?other.quote+(other.text?' · '+other.text:''):''};
  second.onchange=()=>{d.secondMark=second.value;persist();compare()};compare();
  box.append(E('label',{for:'second-mark'},'A mark to compare it with'),second,preview);
  if(n.text){
   const use=E('button',{type:'button'},'Use my note as a starting question');
   use.onclick=()=>{if(d.fields.question?.trim()&&d.fields.question!==n.text&&!confirm('Replace the Big Question you already wrote?'))return;const field=$('field-question');field.value=n.text;field.dispatchEvent(new Event('input'));field.focus();field.setSelectionRange(field.value.length,field.value.length)};
   box.append(use);
  }
 }
 box.append(E('p',{class:'small'},'Test your question: Can you point to what sparked it? Could two thoughtful readers answer it differently?'));
 return box;
}
const sourceCache=new Map();
const preferred=['Rashi','Ramban','Ibn Ezra','Sforno','Rashbam','Or HaChaim','Chizkuni','Kli Yakar','Abarbanel'];
function referenceLink(ref){
 const m=ref.match(/^(.+?)\s+(\d+:\d+(?::\d+)?(?:-\d+(?::\d+){0,2})?)$/);
 return m?readerURL(m[1],m[2])+'?lang=bi':null;
}
function sourceGuide(){
 const box=E('div',{class:'study-step'}),d=current(), choose=E('select',{id:'source-verse'});
 option(choose,'','Choose a verse');
 for(const k of [...new Set([...d.notes.map(n=>n.key),d.focusVerse].filter(Boolean))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true})))option(choose,k,niceKey(k));
 choose.value=d.focusVerse||'';
 const find=E('button',{type:'button',id:'find-sources'},'Show commentaries for this verse');find.disabled=!choose.value;find.onclick=loadCommentaries;
 choose.onchange=()=>{pickVerse(choose.value,d.notes.find(n=>n.id===d.focusMark&&n.key===choose.value)?.id||'');$('source-verse').focus()};
 const read=E('button',{type:'button'},'Choose another verse in the reader');read.onclick=()=>{showView('read');$('reading-title').scrollIntoView({block:'start'})};
 const actions=E('div',{class:'study-actions'});actions.append(find,read);
 box.append(E('p',{},'Start with the verse that sparked your question. Read one explanation and then try a different voice on the same verse. Save each citation and explain what you found in your own words.'));
 if(!choose.value)box.append(E('p',{class:'small'},'Choose a marked verse above, or use “Find commentary” beside any verse in the reader.'));
 box.append(E('label',{for:'source-verse'},'Verse to explore'),choose,actions);
 if(choose.value)box.append(external(commentary(curr,choose.value),'Browse all commentaries for '+niceKey(choose.value)+' on Sefaria',{target:'_blank',rel:'noopener noreferrer'}));
 const results=E('div',{id:'source-results'});box.append(results);
 const cached=sourceCache.get(niceKey(choose.value));
 if(cached)drawSources(results,cached);
 return box;
}
async function loadCommentaries(){
 const key=current().focusVerse,p=curr, box=$('source-results'),btn=$('find-sources');if(!key||!box)return;
 const tref=niceKey(key);const cached=sourceCache.get(tref);if(cached){drawSources(box,cached);return}
 btn.disabled=true;box.replaceChildren(E('p',{role:'status'},'Looking up '+tref+' on Sefaria…'));
 try{
  const r=await fetch('https://www.sefaria.org/api/related/'+encodeURIComponent(tref),{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error(r.status);
  const payload=await r.json();if(!Array.isArray(payload.links))throw Error('No related data');
  const seen=new Set(), rows=[];
  for(const hit of payload.links){
   if(hit.category!=='Commentary'||(!hit.anchorRefExpanded?.includes(tref)&&hit.anchorRef!==tref))continue;
   const ref=hit.sourceRef||hit.ref, title=hit.collectiveTitle?.en||hit.index_title, href=typeof ref==='string'&&referenceLink(ref);
   if(!href||!title||seen.has(ref))continue;
   seen.add(ref);rows.push({ref,title,href,en:hit.sourceHasEn===true});
  }
  const rank=t=>preferred.includes(t)?preferred.indexOf(t):preferred.length;
  rows.sort((a,b)=>Number(b.en)-Number(a.en)||rank(a.title)-rank(b.title)||a.title.localeCompare(b.title)||a.ref.localeCompare(b.ref,'en',{numeric:true}));
  sourceCache.set(tref,rows);
  if(curr===p&&current().focusVerse===key&&box.isConnected)drawSources(box,rows);
 }catch{
  if(box.isConnected)box.replaceChildren(E('p',{role:'status'},'Sefaria didn’t load here. Open the verse link above to browse there, then write each reference and explanation below.'));
 }finally{if(btn.isConnected)btn.disabled=false}
}
function drawSources(box,rows){
 if(!rows.length){box.replaceChildren(E('p',{role:'status'},'No commentaries were listed for this verse. Try a nearby verse or use the Sefaria link above.'));return}
 const top=[],more=[],titles=new Set();
 for(const row of rows){if(row.en&&top.length<6&&!titles.has(row.title)){top.push(row);titles.add(row.title)}else more.push(row)}
 const target=E('select',{'aria-label':'Which commentary slot to save to'});option(target,'src1','Save to: First commentary');option(target,'src2','Save to: Second commentary');target.value=current().pins?.src1?'src2':'src1';
 const msg=E('p',{class:'small',role:'status'});box.replaceChildren(E('p',{class:'small'},'Open a reading in a new tab, then come back here to save its citation.'),target,msg);
 const list=items=>{const ul=E('ul',{class:'source-list'});for(const hit of items){
  const li=E('li');const a=external(hit.href,hit.ref,{target:'_blank',rel:'noopener noreferrer'});const save=E('button',{type:'button','aria-label':'Save '+hit.ref},'Save citation');
  save.onclick=()=>{
   const d=current(),slot=target.value,other=slot==='src1'?'src2':'src1';d.pins??={};
   if(d.pins[other]?.title===hit.title){msg.textContent='You already saved '+hit.title+' in the other slot. Try another commentator.';return}
   if(d.pins[slot]?.ref&&d.pins[slot].ref!==hit.ref&&!confirm('Replace this citation? Your written explanation will stay.'))return;
   d.pins[slot]={...hit};persist();renderPins();msg.textContent='Saved '+hit.ref+' as your '+(slot==='src1'?'first':'second')+' commentary.';if(!d.pins[other])target.value=other;
  };
  li.append(a,save);ul.append(li);
 }return ul};
 if(top.length)box.append(list(top));
 if(more.length){const details=E('details',{open:top.length?null:''});if(top.length)details.removeAttribute('open');details.append(E('summary',{},'More commentaries (some may be Hebrew only)'),list(more));box.append(details)}
}
function renderPins(){
 for(const id of ['src1','src2']){
  const box=$('pin-'+id), pin=current().pins?.[id];if(!box)continue;
  box.replaceChildren();
  if(!pin){box.textContent='No citation saved yet. You can also type one with your explanation.';continue}
  const clear=E('button',{type:'button','aria-label':'Remove citation '+pin.ref},'Remove citation');
  clear.onclick=()=>{delete current().pins[id];persist();renderPins()};
  box.append('Saved: ',external(pin.href,pin.ref,{target:'_blank',rel:'noopener noreferrer'}),' ',clear);
 }
}

function buildFields(){
 const box=$('fields');box.replaceChildren();
 for(const [heading,fields] of GROUPS){const fs=E('fieldset');fs.append(E('legend',{},heading));
 if(fields[0][0]==='connection')fs.append(markGuide());
 if(fields[0][0]==='src1')fs.append(sourceGuide());
 for(const [id,label,hint] of fields){
   if(id==='src1'||id==='src2')fs.append(E('p',{class:'small citation',id:'pin-'+id}));
   const i='field-'+id, h='hint-'+id;fs.append(E('label',{for:i},label),E('p',{class:'small',id:h},hint));
   const t=E('textarea',{id:i,'aria-describedby':h,rows:'4'});t.value=current().fields[id]||'';t.addEventListener('input',()=>{current().fields[id]=t.value;persist();progress()});fs.append(t)
 }box.append(fs)}renderPins();progress()
}
function progress(){if(!curr)return;const n=GROUPS.filter(([,f])=>f.some(([id])=>current().fields[id]?.trim())).length;$('progress').textContent='('+n+'/'+GROUPS.length+' started)'}
function count(){const n=$('speech').value.trim().match(/\S+/g)?.length||0;$('word-count').textContent=n+' '+(n===1?'word':'words')+' in the speech. Thank-yous are counted separately.'}
$('speech').oninput=()=>{if(!curr)return;current().speech=$('speech').value;persist();count()};
$('thanks-draft').oninput=()=>{if(!curr)return;current().thanks=$('thanks-draft').value;persist()};
$('assemble').onclick=()=>{const d=current();let t=ORDER.map(k=>{const answer=d.fields[k]?.trim();const ref=d.pins?.[k]?.ref;return answer&&ref?ref+'\n'+answer:answer}).filter(Boolean).join('\n\n');if(!t&&!d.fields.thanks?.trim()){announce('Write a workbook answer first.');showView('work');$('field-question').focus();return}const updateSpeech=!!t&&t!==d.speech, nextThanks=d.fields.thanks?.trim()||'', updateThanks=!!nextThanks&&nextThanks!==d.thanks;if((updateSpeech&&d.speech?.trim()||updateThanks&&d.thanks?.trim())&&!confirm('Replace your existing draft text with the workbook answers? Download your current draft first if you want to keep it.'))return;if(updateSpeech)d.speech=t;if(updateThanks)d.thanks=nextThanks;$('speech').value=d.speech||'';$('thanks-draft').value=d.thanks||'';persist();count();$('speech').focus()};
function download(file,text){const o=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=E('a',{href:o,download:file});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(o),1000)}
const filename=()=>curr.name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const speechText=()=>[curr.name+' · '+refs(curr),current().speech?.trim(),current().thanks?.trim()?'Thank-yous\n'+current().thanks.trim():''].filter(Boolean).join('\n\n');
$('download-draft').onclick=()=>download(filename()+'-dvar-torah.txt',speechText());
$('export').onclick=()=>{const d=current();const pieces=[speechText(),'WORKBOOK ANSWERS'];for(const [h,rows] of GROUPS){const s=rows.filter(([id])=>d.fields[id]?.trim()).map(([id,l])=>l+'\n'+d.fields[id].trim());if(s.length)pieces.push(h+'\n'+s.join('\n\n'))}if(d.focusVerse)pieces.push('VERSE TO EXPLORE\n'+niceKey(d.focusVerse));for(const pin of Object.values(d.pins||{}))pieces.push('COMMENTARY CITATION\n'+pin.ref+'\n'+pin.href);pieces.push('TEXT MARKS');for(const n of d.notes)pieces.push(niceKey(n.key)+' · '+TYPES[n.kind][1]+'\n“'+n.quote+'”'+(n.text?'\n'+n.text:''));download(filename()+'-workbook-and-marks.txt',pieces.join('\n\n'))};
$('print-draft').onclick=()=>{let x=$('print-copy');if(!x){x=E('section',{id:'print-copy'});document.body.append(x)}x.textContent=speechText();document.body.classList.add('print-draft');window.print()};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>showView(b.dataset.tab));
$('portion').onchange=e=>selectPortion(e.target.value);
$('chapter').onchange=e=>setChapter(Number(e.target.value));
$('language').onchange=e=>{state.language=e.target.value;persist();renderVerses()};
$('prev-ch').onclick=()=>setChapter(chapter-1);$('next-ch').onclick=()=>{setChapter(chapter+1);$('reading-title').scrollIntoView({block:'start'})};
const legend=$('legend');legend.className='legend';for(const [key,[s,n]] of Object.entries(TYPES)){legend.append(tag(key));const l=E('label',{class:key});l.append(E('input',{type:'radio',name:'mark-type',value:key}),s+' '+n);$('note-types').append(l)}
(async()=>{try{const p=await getJSON('portions.json');roster=[...p];for(const names of COMBOS){const a=p.find(x=>x.name===names[0]),b=p.find(x=>x.name===names[1]);if(a&&b)roster.push({...a,name:names.join('–'),ec:b.ec,ev:b.ev,summary:a.summary+' '+b.summary,tips:[...a.tips,...b.tips]})}
 for(const name of [...new Set(p.map(x=>x.book)),'Double portions']){const g=E('optgroup',{label:name});for(const q of (name==='Double portions'?roster.slice(p.length):p.filter(x=>x.book===name)))option(g,q.name,q.name);$('portion').append(g)}
 if(roster.some(p=>p.name===state.active))selectPortion(state.active)
}catch(e){$('load-error').hidden=false;$('load-error').textContent='The portion list couldn’t load. Reload the page to try again.'}})();

