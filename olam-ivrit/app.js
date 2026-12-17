
import { Hebrew3DWorld } from './HebrewWorld.js';
import { HEBREW_LETTERS, NIQQUD_VOWELS, HEBREW_VOCABULARY, GRAMMAR_LESSONS } from './hebrewData.js';
const $=id=>document.getElementById(id), panels={letters:HEBREW_LETTERS,vowels:NIQQUD_VOWELS,shuk:HEBREW_VOCABULARY,grammar:GRAMMAR_LESSONS};
const areaNames={letters:'Alef Grove',vowels:'Niqqud Oasis',shuk:'Shuk',grammar:'Grammar Citadel'};
const prefix='kaphtziel-olam-ivrit-study-v1';
let world=null,target=null,zone='letters',active=null,studyType=null,review;
try{review=new Set(JSON.parse(localStorage.getItem(prefix)||'[]'));}catch{review=new Set();}
function node(name,txt){const el=document.createElement(name);if(txt!==undefined)el.textContent=txt;return el;}
function heb(text){const n=node('strong',text);n.lang='he';n.dir='rtl';n.className='he';return n;}
function word(x){return x.char??x.symbol??x.hebrew??x.hebrewTitle??'';}
function label(x){return x.name??x.english??x.title??x.id;}
function renderList(){ const list=$('items');list.replaceChildren();for(const x of panels[zone]){const b=node('button');b.append(heb(word(x)),node('span',label(x)));b.onclick=()=>openCard(x,zone);list.append(b);}}
function selectZone(z,go=true){zone=z;$('area-name').textContent=areaNames[z];for(const b of document.querySelectorAll('[data-area]'))b.setAttribute('aria-pressed',String(b.dataset.area===z));renderList();if(go){world?.teleportToZone(z);}}
for(const b of document.querySelectorAll('[data-area]'))b.onclick=()=>selectZone(b.dataset.area);
function mark(){if(!active)return;review.add(studyType+':'+active.id);try{localStorage.setItem(prefix,JSON.stringify([...review]));}catch{}showCount();$('mark').textContent='Practiced ✓';}
function showCount(){$('progress').textContent=review.size+' practiced';}
function openCard(x,t){if(!x)return; active=x;studyType=t;clearControls();$('card-title').textContent=label(x);const info=$('card-info');info.replaceChildren();
 const display=word(x);if(display)info.append(heb(display));const subtitle=x.transliteration??x.sound??x.hebrewName??'';if(subtitle)info.append(node('p',subtitle));
 const description=x.soundDescription??x.description??x.summary??x.english??'';if(description)info.append(node('p',description));
 if(x.rules?.length){const ul=node('ul');for(const r of x.rules)ul.append(node('li',r));info.append(ul);}
 const samples=x.examples??x.sampleWords??[];
 if(samples.length){info.append(node('h3','Examples'));const ul=node('ul');for(const ex of samples){const li=node('li');li.append(heb(ex.hebrew),node('span',[ex.translit,ex.english].filter(Boolean).join(' · ')));ul.append(li);}info.append(ul);}
 if(x.interactiveChallenge){const ch=x.interactiveChallenge;info.append(node('h3',ch.prompt));const result=node('p');result.setAttribute('aria-live','polite');for(let i=0;i<ch.options.length;i++){const b=node('button',ch.options[i]);b.onclick=()=>{result.textContent=(i===ch.correctIndex?'Correct. ':'Try again. ')+(i===ch.correctIndex?ch.explanation:'');};info.append(b);}info.append(result);}
 $('mark').textContent=review.has(t+':'+x.id)?'Practiced ✓':'Mark practiced';$('listen').hidden=!/^.*[\u0590-\u05FF]/.test(display[0]??'')||!display;
 if(!$('card').open)$('card').showModal();
}
$('mark').onclick=mark;
$('listen').onclick=()=>{const utter=word(active||{});const voice=globalThis.speechSynthesis?.getVoices().find(v=>v.localService&&v.lang.startsWith('he'));
 if(!voice){$('saystatus').textContent='No local Hebrew voice available on this device.';return;}
 $('saystatus').textContent='';speechSynthesis.cancel();const speech=new SpeechSynthesisUtterance(utter);speech.voice=voice;speech.lang='he-IL';speechSynthesis.speak(speech);
};
$('card').addEventListener('close',()=>{$('saystatus').textContent='';globalThis.speechSynthesis?.cancel();clearControls();});
function near(){if(!target)return;const types={letter:'letters',vowel:'vowels',vocab:'shuk',grammar:'grammar'};
 if(target.type==='npc'){selectZone('shuk',false);return;}
 if(types[target.type])openCard(target.dataRef,types[target.type]);}
$('near').onclick=near;
document.addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&!$('card').open&&world){e.preventDefault();near();}});
function clearControls(){if(world){world.keys={};world.joystickInput={x:0,y:0};world.touchDragInput={x:0,y:0};world.targetDestination=null;}}
window.addEventListener('blur',clearControls);document.addEventListener('visibilitychange',()=>{if(document.hidden)clearControls();});
$('start').onclick=()=>{if(world)return;try{
 world=new Hebrew3DWorld($('world'));
 world.onTargetChange=t=>{target=t;$('near').disabled=!t;$('near').textContent=t?'Study '+t.title+' · E / tap':'Approach a learning station';};
 $('world').dataset.status='ready';$('start').hidden=true;$('status').textContent='Walk with WASD or arrows; tap the ground on touch screens. Study nearby stations with E or the button.';
 world.teleportToZone(zone);
 }catch(e){$('world').dataset.status='error';$('status').textContent='The 3D view could not start. The study cards are still available below.';console.warn(e);}
};
for(const b of document.querySelectorAll('[data-x]')){
 const stop=()=>{if(world)world.joystickInput={x:0,y:0};};
 b.addEventListener('pointerdown',e=>{if(world){b.setPointerCapture(e.pointerId);world.joystickInput={x:+b.dataset.x,y:+b.dataset.y};}});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,stop);
}
showCount();selectZone('letters',false);
