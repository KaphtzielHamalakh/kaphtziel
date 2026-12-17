'use strict';
const $=id=>document.getElementById(id), key='kaphtziel.milon.v1.';
const get=(k,f)=>{try{return JSON.parse(localStorage.getItem(key+k))??f}catch{return f}};
const set=(k,v)=>{try{localStorage.setItem(key+k,JSON.stringify(v))}catch{}};
let saved=new Set(get('saved',[])), grown=new Set(get('grown',[])), customs=get('custom',[]), entries=[], idx=[], current='dict', queue=[], original=[], missed=[], position=0, retrying=false, unlocked=false, ready=false;
const el=(tag,t,cl)=>{const x=document.createElement(tag);if(t!==undefined)x.textContent=t;if(cl)x.className=cl;return x};
const button=(t,fn,cl)=>{const b=el('button',t,cl);b.type='button';b.addEventListener('click',fn);return b};
const link=(t,url)=>{const a=el('a',t);a.href=url;return a};
const text=(t)=>document.createTextNode(t);
const norm=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[ʾʿʻ’‘ʼ׳]/g,"'").replace(/[״“”]/g,'"').replace(/[־–—]/g,'-');
const hk=s=>norm(s).replace(/[-׀"']/g,' ').trim().replace(/\s+/g,' ');
const ek=s=>norm(s).replace(/[^a-z0-9']/g,' ').trim().replace(/\s+/g,' ');
const rk=s=>norm(s).replace(/kh|ch/g,'h').replace(/ts|tz/g,'z').replace(/[^a-z0-9]/g,'');
const Hebrew=/[א-ת]/, points=/[\u05b0-\u05bc\u05c1\u05c2]/;
const parts={adj:'adjective',adv:'adverb',name:'proper noun',intj:'interjection',pron:'pronoun',prep:'preposition',conj:'conjunction',num:'numeral',det:'determiner',character:'letter'};
const title=e=>e[1][0]||e[0];
const terms=s=>s.replace(/\([^()]*\)/g,'').split(/[,;·/]/).map(ek).filter(Boolean).flatMap(w=>w.startsWith('to ')?[w,w.slice(3)]:[w]);
const pool=[['סֵפֶר','book'],['מַיִם','water'],['בַּיִת','house'],['אוֹר','light'],['שָׁלוֹם','peace'],['גֶּשֶׁם','rain'],['תַּפּוּחַ','apple'],['עֵץ','tree'],['שֶׁמֶשׁ','sun'],['חַלּוֹן','window'],['נַעַל','shoe'],['דֶּלֶת','door'],['צִפּוֹר','bird'],['לִכְתֹּב','to write'],['לָרוּץ','to run']].map(([he,en],i)=>({he,en,id:'starter-'+i,keys:terms(en)}));
const shuffle=inList=>{const a=inList.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const quest=i=>{const e=entries[i];if(!e)return;const gs=e[5].map(s=>s[0].split(' (')[0].trim()).filter(Boolean);const en=gs.find(g=>g.length<=96)||gs[0];if(en)return {he:title(e),en,id:'lex-'+i,keys:gs.flatMap(terms)}};
function view(v){current=v;for(const id of ['dict','saved','garden'])$(id).hidden=id!==v;
document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===v)));
if(v==='saved')renderSaved();if(v==='garden')renderCustom();}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));
function cards(ids,parent){const frag=document.createDocumentFragment();for(const hit of ids){const [i,form]=Array.isArray(hit)?hit:[hit,''];const e=entries[i];if(!e)continue;
const d=el('details',undefined,'entry'), sum=el('summary'), word=el('strong',title(e));word.lang='he';word.dir='rtl';sum.append(word,text(' · '+(parts[e[3]]||e[3])+' · '+(form?'Matched '+form+' · ':'')+(e[5][0]?.[0]||'').split(' (')[0].slice(0,100)));d.append(sum);
d.addEventListener('toggle',()=>{if(!d.open||d.childElementCount>1)return;
if(e[2].length)d.append(el('p',e[2].slice(0,5).join(' · '),'muted'));
if(e[4].length)d.append(el('p',e[4].join(' · '),'muted'));
if(e[7].length&&e[5].some(s=>!s[2].length)&&!e[5].some(s=>s[1].includes('misspelling')))d.append(el('p','IPA: '+e[7].join(' · '),'muted'));
const list=el('ol');for(const s of e[5]) {const li=el('li',s[0]);if(s[1].length)li.append(el('small',' · '+s[1].join(', '),'muted'));for (const example of s[3]){const p=el('blockquote',example);p.dir='auto';li.append(p)}list.append(li)}d.append(list);
if(e[6].length){const forms=el('details'), list=el('ul',undefined,'forms');forms.append(el('summary','Word forms ('+e[6].length+')'));for(const f of e[6]){const li=el('li'), w=el('span',f[0]);w.dir='rtl';w.lang='he';li.append(w,text(' · '+f[1]));list.append(li)}forms.append(list);d.append(forms);}
const tools=el('div',undefined,'controls');
const save=button(saved.has(i)?'Remove from saved':'Save word',()=>{if(saved.has(i))saved.delete(i);else saved.add(i);set('saved',[...saved]);if(current==='saved')renderSaved();else save.textContent=saved.has(i)?'Remove from saved':'Save word'});tools.append(save);
const q=quest(i);if(q)tools.append(button('Plant in Word Garden',()=>begin([q])));
const source='https://en.wiktionary.org/wiki/'+encodeURIComponent(e[0]);if(window.isSecureContext&&navigator.clipboard)tools.append(button('Copy entry',async()=>{try{await navigator.clipboard.writeText([title(e),...e[5].slice(0,3).map(s=>s[0]),'Wiktionary contributors via Kaikki · CC BY-SA 4.0',source+'#Hebrew','https://creativecommons.org/licenses/by-sa/4.0/'].join('\n'));copy.textContent='Copied'}catch{copy.textContent='Copy unavailable'}}));const copy=tools.lastElementChild;
d.append(tools);const credit=el('p',undefined,'muted');credit.append(link('Wiktionary entry',source+'#Hebrew'),text(' · '),link('Contributor history','https://en.wiktionary.org/w/index.php?action=history&title='+encodeURIComponent(e[0])));d.append(credit);
});frag.append(d);}parent.replaceChildren(frag)}
function renderSaved(){const p=$('saved-list');if(!saved.size||!ready)p.replaceChildren(el('p',!ready?'The dictionary is still loading.':'No saved words yet. Open a dictionary entry and choose Save word.','muted'));else cards([...saved].reverse(),p)}
function find(){if(!ready)return;const raw=$('query').value.trim(), part=$('part').value, he=Hebrew.test(raw), q=he?hk(raw):ek(raw), roman=rk(raw), pointed=raw.normalize('NFC'), matches=[];
if(!q){$('status').textContent=entries.spellings.toLocaleString()+' Hebrew spellings. Try כלב, book, or shalom.';$('results').replaceChildren();return;}
const padded=' '+q+' ', tokens=q.split(' ').map(x=>' '+x+' ');
for(let i=0;i<entries.length;i++){const e=entries[i],a=idx[i];if(part && part!==e[3])continue;let rank=-1,form='';
if(he){if(a.h.includes(q))rank=points.test(raw)&&[e[0],...e[1]].some(x=>x.normalize('NFC')===pointed)?150:108;else {const fs=a.f.get(q)||[];if(fs.length){form=fs.find(v=>v.normalize('NFC')===pointed)||fs.find(v=>points.test(v))||fs[0];rank=points.test(raw)&&form.normalize('NFC')===pointed?140:99;}else if(q.length>1&&a.h.some(w=>w.startsWith(q)))rank=55;}}
else {if(roman&&a.r.includes(roman))rank=120;a.s.forEach(([list,full],j)=>{const p=Math.min(j,7);if(list.includes(q))rank=Math.max(rank,130-p);else if(q.length>1&&full.includes(padded))rank=Math.max(rank,83-p);else if(q.length>=3&&list.some(x=>x.startsWith(q)))rank=Math.max(rank,64-p);else if(tokens.length>1&&tokens.every(t=>full.includes(t)))rank=Math.max(rank,53-p);});if(rank<0&&roman.length>=3&&a.r.some(w=>w.startsWith(roman)))rank=42;}
if(rank>=0)matches.push([i,form,rank+a.w]);}
matches.sort((x,y)=>y[2]-x[2]||entries[x[0]][0].localeCompare(entries[y[0]][0],'he')||x[0]-y[0]);const limit=60;
$('status').textContent=matches.length?matches.length.toLocaleString()+' matches'+(matches.length>limit?' · showing the first '+limit:'')+'.':'No matches. Try a shorter search or another word type.';
cards(matches.slice(0,limit),$('results'));}
let timer;$('query').oninput=()=>{clearTimeout(timer);timer=setTimeout(find,100)};$('part').onchange=find;
$('open-keys').onclick=()=>{const k=$('keys');k.hidden=!k.hidden;$('open-keys').setAttribute('aria-expanded',String(!k.hidden))};
for(const c of [...'אבגדהוזחטיכךלמםנןסעפףצץקרשת','׳','״','⌫'])$('keys').append(button(c,()=>{const i=$('query'),a=i.selectionStart??i.value.length,b=i.selectionEnd??a;const before=c==='⌫'&&a===b?Math.max(0,a-1):a;const append=c==='⌫'?'':c;i.value=i.value.slice(0,before)+append+i.value.slice(b);i.focus();try{i.setSelectionRange(before+append.length,before+append.length)}catch{};find()}));
function renderCustom(){$('planted').textContent=grown.size+(grown.size===1?' translation match planted in this browser.':' translation matches planted in this browser.');$('custom-list').replaceChildren(...customs.map(q=>button('Practice '+q.he,()=>begin([q]))))}
function begin(words){view('garden');const chosen=shuffle(words).slice(0,5);$('play').hidden=false;if(!chosen.length){$('round').textContent='';$('prompt').textContent='Save a dictionary word first, or try the starter words.';$('plots').replaceChildren();$('feedback').textContent='';$('next').hidden=true;return;}
const mode=$('direction').value, list=mode==='both'&&chosen.length===1?[...chosen,...chosen]:chosen;original=list.map((w,i)=>({w,toEn:mode==='both'?i%2===0:mode==='en'}));queue=[...original];missed=[];retrying=false;position=0;renderRound(true);}
function renderRound(focus){$('next').hidden=true;$('plots').replaceChildren();$('feedback').textContent='';const card=queue[position];if(!card){$('round').textContent='ROUND COMPLETE';$('prompt').textContent='Your garden is growing.';$('prompt').lang='en';if(missed.length){$('plots').append(button('Retry missed words',()=>{queue=[...missed];missed=[];position=0;retrying=true;renderRound(true)},'primary'))}$('plots').append(button('Play again',()=>{queue=[...original];missed=[];position=0;retrying=false;renderRound(true)}));if(focus)$('plots').firstChild.focus();return;}
const {w,toEn}=card, answer=q=>toEn?q.en:q.he;
$('round').textContent=(retrying?'RETRY · ':'')+(toEn?'HEBREW → ENGLISH':'ENGLISH → HEBREW')+' · '+(position+1)+' OF '+queue.length;
$('prompt').textContent=toEn?w.he:w.en;$('prompt').lang=toEn?'he':'en';
const choices=[w], used=new Set([toEn?ek(w.en):hk(w.he)]), syn=new Set([...w.keys,ek(w.en)]);
for(const q of shuffle([...original.map(x=>x.w),...customs,...pool])){if(q.id===w.id||hk(q.he)===hk(w.he)||q.keys.some(k=>syn.has(k))||syn.has(ek(q.en)))continue;const k=toEn?ek(q.en):hk(q.he);if(!k||used.has(k))continue;used.add(k);choices.push(q);if(choices.length===4)break;}
unlocked=true;for(const q of shuffle(choices)){const b=button(answer(q),()=>{if(!unlocked)return;unlocked=false;const correct=q.id===w.id;if(correct){grown.add(w.id+':'+(toEn?'en':'he'));set('grown',[...grown]);renderCustom();}else{missed.push(card);b.classList.add('incorrect');}for(const p of $('plots').children){p.disabled=true;if(p.dataset.correct==='true')p.classList.add('correct');}
$('feedback').textContent=correct?'Correct! Your word sprouted.':'The match is '+answer(w)+'. You can try this word again.';$('next').textContent=position+1===queue.length?'Finish round':'Next word';$('next').hidden=false;$('next').focus();},'plot');b.dir='auto';b.lang=toEn?'en':'he';b.dataset.correct=String(q.id===w.id);$('plots').append(b);}
if(focus)$('plots').firstChild.focus();}
$('next').onclick=()=>{position++;renderRound(true)};$('starter').onclick=()=>begin(pool.slice(0,5));$('from-saved').onclick=()=>begin([...saved].map(quest).filter(Boolean));
$('custom').onsubmit=e=>{e.preventDefault();const he=$('he').value.trim(),en=$('en').value.trim();if(!he||!en)return;let word=customs.find(w=>w.he===he&&w.en===en);if(!word){word={he,en,id:'custom-'+(globalThis.crypto?.randomUUID?.()||Date.now()),keys:terms(en)};customs.push(word);set('custom',customs)}e.currentTarget.reset();begin([word])};
(async()=>{try{const r=await fetch('lexicon.json.gz');if(!r.ok)throw Error(r.status);const bytes=new Uint8Array(await r.arrayBuffer());const decoded=bytes[0]===31&&bytes[1]===139?new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')):bytes;entries=await new Response(decoded).json();entries.spellings=new Set(entries.map(e=>e[0])).size;
idx=entries.map(e=>{const h=[...new Set([e[0],...e[1]].map(hk))], f=new Map();for(const [v] of e[6]){const k=hk(v);if(k&&!h.includes(k)){const a=f.get(k)||[];if(!a.includes(v))a.push(v);f.set(k,a)}}return{h,f,r:e[2].map(rk),s:e[5].filter(s=>!s[2].length).map(s=>[terms(s[0]),' '+ek(s[0])+' ']),w:(e[5].some(s=>!s[1].some(t=>/biblical|rare|archaic|obsolete|historical|misspelling/i.test(t)))?5:0)-(e[5].every(s=>s[2].length)?3:0)-(e[3]==='name'?2:0)-Math.min(4,h[0].length/30)}});
for(const p of [...new Set(entries.map(e=>e[3]))].sort((a,b)=>(parts[a]||a).localeCompare(parts[b]||b))){const o=el('option',parts[p]||p);o.value=p;$('part').append(o)}ready=true;find();if(current==='saved')renderSaved();if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});}catch(e){console.error(e);$('status').textContent='Could not load the dictionary. Try refreshing, or open Word Garden for starter words.';}})();
