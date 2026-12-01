'use strict';
const $=id=>document.getElementById(id);
const E=(tag,props={},txt='')=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else if(k==='hidden')e.hidden=v;else e.setAttribute(k,v)}if(txt)e.textContent=txt;return e};
const TYPES={question:['?','Question'],surprise:['!','Surprise'],unfair:['×','Seems unfair'],repeat:['↻','Repetition'],missing:['…','Something missing']};
const GROUPS=[
['3 · The Big Question',[['question','My Big Question','What do you genuinely want to figure out?'],['why','Why this question stays with me','Show the listener what is strange, hard, or unresolved.']]],
['2 · What Happens',[['story','What happens in my section','Explain just enough for someone who hasn’t read these verses. Try three or four sentences.']]],
['4 · The Commentators',[['src1','First source: reference and explanation','Name the source, then explain what it says in your own words.'],['src2','Second source: reference and explanation','Does another reader see it differently?']]],
['5 · What I Think',[['view','My reading','What convinces you? What still needs an answer?']]],
['6 · Why It Matters Now',[['now','A specific moment or example','Where have you seen this question play out in real life?']]],
['7 · Conclusion & Blessing',[['answer','My answer in a sentence or two','What do you want the room to take away?'],['blessing','My blessing or wish','Name a small, specific hope for yourself or the people listening.']]],
['1 · Hook & Theme',[['hook','My opening','Start inside a story, a question, or an unexpected moment.'],['theme','Where I’m going','Tell the listener what you’ll explore in one sentence.']]],
['8 · Thank-Yous',[['thanks','Who I want to thank, and why','One detail about each person is enough. Keep this separate from your speech.']]]
];
const ORDER=['hook','theme','story','question','why','src1','src2','view','now','answer','blessing'];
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
const commentary=(p,loc)=>source(p,loc)+'?with=Commentary';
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
    actions.append(external(commentary(p,k),'Find commentary',{class:'commentary-link','aria-label':'Find commentary on '+p.book+' '+k+' (opens Sefaria)'}),btn);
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
function updateNotes(){persist();renderNotes();renderVerses()}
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
   if(n.kind==='question'){const use=E('button',{type:'button'},'Use as Big Question');use.onclick=()=>{if(!n.text){announce('Add your question in the note first.');openNote(n);$('note-text').focus();return}if(current().fields.question?.trim()&&!confirm('Replace the Big Question you already wrote?'))return;current().fields.question=n.text;persist();buildFields();showView('work');$('field-question').focus()};c.append(use)}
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
function buildFields(){
 const box=$('fields');box.replaceChildren();
 for(const [heading,fields] of GROUPS){const fs=E('fieldset');fs.append(E('legend',{},heading));for(const [id,label,hint] of fields){
   const i='field-'+id, h='hint-'+id;fs.append(E('label',{for:i},label),E('p',{class:'small',id:h},hint));
   const t=E('textarea',{id:i,'aria-describedby':h,rows:'4'});t.value=current().fields[id]||'';t.addEventListener('input',()=>{current().fields[id]=t.value;persist();progress()});fs.append(t)
 }box.append(fs)}progress()
}
function progress(){if(!curr)return;const n=GROUPS.filter(([,f])=>f.some(([id])=>current().fields[id]?.trim())).length;$('progress').textContent='('+n+'/8 started)'}
function count(){const n=$('speech').value.trim().match(/\S+/g)?.length||0;$('word-count').textContent=n+' '+(n===1?'word':'words')+' in the speech. Thank-yous are counted separately.'}
$('speech').oninput=()=>{if(!curr)return;current().speech=$('speech').value;persist();count()};
$('thanks-draft').oninput=()=>{if(!curr)return;current().thanks=$('thanks-draft').value;persist()};
$('assemble').onclick=()=>{const d=current();let t=ORDER.map(k=>d.fields[k]?.trim()).filter(Boolean).join('\n\n');if(!t&&!d.fields.thanks?.trim()){announce('Write a workbook answer first.');showView('work');$('field-question').focus();return}const updateSpeech=!!t&&t!==d.speech, nextThanks=d.fields.thanks?.trim()||'', updateThanks=!!nextThanks&&nextThanks!==d.thanks;if((updateSpeech&&d.speech?.trim()||updateThanks&&d.thanks?.trim())&&!confirm('Replace your existing draft text with the workbook answers? Download your current draft first if you want to keep it.'))return;if(updateSpeech)d.speech=t;if(updateThanks)d.thanks=nextThanks;$('speech').value=d.speech||'';$('thanks-draft').value=d.thanks||'';persist();count();$('speech').focus()};
function download(file,text){const o=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=E('a',{href:o,download:file});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(o),1000)}
const filename=()=>curr.name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const speechText=()=>[curr.name+' · '+refs(curr),current().speech?.trim(),current().thanks?.trim()?'Thank-yous\n'+current().thanks.trim():''].filter(Boolean).join('\n\n');
$('download-draft').onclick=()=>download(filename()+'-dvar-torah.txt',speechText());
$('export').onclick=()=>{const d=current();const pieces=[speechText(),'WORKBOOK ANSWERS'];for(const [h,rows] of GROUPS){const s=rows.filter(([id])=>d.fields[id]?.trim()).map(([id,l])=>l+'\n'+d.fields[id].trim());if(s.length)pieces.push(h+'\n'+s.join('\n\n'))}pieces.push('TEXT MARKS');for(const n of d.notes)pieces.push(niceKey(n.key)+' · '+TYPES[n.kind][1]+'\n“'+n.quote+'”'+(n.text?'\n'+n.text:''));download(filename()+'-workbook-and-marks.txt',pieces.join('\n\n'))};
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

