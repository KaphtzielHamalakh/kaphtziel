import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {legacyWords,exerciseGroups} from '../src/legacy.js';

globalThis.window=globalThis;
for(const name of ['data/core','data/fric','js/hebrew','js/melody','js/synth','js/player'])
 vm.runInThisContext(fs.readFileSync(new URL('../public/'+name+'.js',import.meta.url),'utf8'));
for(const name of fs.readdirSync(new URL('../public/data/text/',import.meta.url)))
 vm.runInThisContext(fs.readFileSync(new URL('../public/data/text/'+name,import.meta.url),'utf8'));
const m=await import('../src/model.js');
const settings={system:TT_SYSTEMS[0],dialect:'U.S. Sephardi',tempo:100,transpose:0,octave:-12,elision:true};
function passage(book,c,v){const verses=[{book,ch:c,v,words:TT_TEXT[book][c-1][v-1],flags:{}}];PLAYER.analyse(verses,settings);verses.forEach(m.phraseGroups);return verses;}

test('all public catalog passages have existing endpoints and verse data',()=>{
 let count=0;
 for(const r of m.READINGS.filter(r=>r.name!=='Test'))for(const o of r.options)for(const s of o.sections){
  m.validSection(s);assert.ok(TT_TEXT[s[1]][s[2]-1][s[3]-1],`${r.name}: start`);assert.ok(TT_TEXT[s[1]][s[4]-1][s[5]-1],`${r.name}: end`);count++;
 }
 assert.ok(count>1000);
 for(const b of TT_BOOKS){const extra=JSON.parse(fs.readFileSync(new URL('../public/data/verses/'+b.code+'.json',import.meta.url)));assert.ok(Object.keys(extra).length);}
 assert.throws(()=>m.validSection(['Invalid','GEN',1,32,1,33]));
 assert.throws(()=>m.validSection(['Backwards','GEN',2,3,1,1]));
});
test('hit-halech noach keeps silent shva, soft kaf and final chet in every accent',()=>{
 for(const dialect of Object.keys(TT_PHONEMES)){
  const verses=passage('GEN',6,9);PLAYER.analyse(verses,{...settings,dialect});
  const U=verses[0].units.at(-1),sylls=U.an.syllables;
  assert.equal(sylls.length,4,dialect);
  assert.deepEqual(sylls[0].coda,[{c:'Sav'}]);
  assert.ok(sylls[2].coda.some(x=>x.c==='Chaf'));
  assert.deepEqual(sylls[3].coda,[{v:'Patach'},{c:'Chet'}]);
  const items=PLAYER.syllableItems(U.an,PLAYER.unitNotes(U,settings.system,67),{...settings,dialect});
  assert.ok(items.some(x=>x.seg?.coda.some(c=>c.c==='x')),dialect+' retains the recorded kh token');
 }
 assert.ok(TT_FRIC.x);
});
test('hard kaf remains distinct from soft kaf and chet',()=>{
 const words=['כָּל','כָל','חָל'];
 const analyses=words.map(w=>HEB.analyzeUnit(HEB.verseUnits([w])[0],false,'U.S. Sephardi'));
 assert.equal(analyses[0].syllables[0].onset[0],'Kaf');
 assert.equal(analyses[1].syllables[0].onset[0],'Chaf');
 assert.equal(analyses[2].syllables[0].onset[0],'Chet');
});
test('tutorial names preserve explicit silent-shva overrides',()=>{
 const names=Object.entries(TT_NAMES[TT_SYSTEMS[0].encoding]).map(([id,v])=>({id,hebrew_translit:v[1]}));
 const decoded=legacyWords('%HEB_VALUE_MERCHA% %HEB_VALUE_TIPCHA%',names);
 const verses=[{book:'TUT',ch:1,v:1,words:decoded.map(w=>w.text),legacyWords:decoded.map(w=>w.legacy),flags:{}}];
 for(const dialect of Object.keys(TT_PHONEMES)){
  m.analyseVerses(verses,{...settings,dialect});
  assert.equal(verses[0].units[0].an.syllables.length,2,dialect);
  assert.ok(verses[0].units[0].an.syllables[0].coda.some(c=>c.c==='Resh'));
  assert.ok(verses[0].units[1].an.syllables[0].coda.some(c=>c.c==='Peh'));
 }
});
test('word, phrase and verse playback stop at the requested boundary',()=>{
 const verses=passage('GEN',6,9);verses.push(...passage('GEN',6,10));
 const timeline=mode=>m.makeTimeline(verses,settings,{vi:0,ui:0},mode,()=>settings.system);
 assert.equal(timeline('word').filter(x=>x.marker).length,1);
 const group=timeline('group').filter(x=>x.marker);assert.equal(group.at(-1).ui,2);assert.equal(m.tropeId(verses[0].units[group.at(-1).ui]),'ZAKEF_KATON');
 assert.ok(timeline('verse').every(x=>x.vi===0));
 assert.ok(timeline('all').some(x=>x.vi===1));
 for(const it of timeline('all')){assert.ok(Number.isFinite(it.t));if(it.seg)for(const note of it.seg.all){assert.ok(Number.isFinite(note.f));assert.ok(note.dur>0);}}
});
test('every melody family produces a finite chant timeline',()=>{
 const sample={Torah:['GEN',6,9],Haftarah:['ISA',1,1],Esther:['EST',1,1],Eichah:['LAM',1,1],'Ruth-Koheles-ShirHashirim':['RUT',1,1],Tehillim:['PSA',1,1],HiHoliday:['GEN',21,1]};
 for(const sys of TT_SYSTEMS){const verses=passage(...(sample[sys.type]||sample.Torah));const items=m.makeTimeline(verses,{...settings,system:sys},{vi:0,ui:0},'all',()=>sys);assert.ok(items.some(x=>x.seg),sys.name);assert.ok(items.every(x=>Number.isFinite(x.t)),sys.name);}
});
test('calendar uses year and Israel/Diaspora when combining portions',()=>{
 const diaspora=m.yearReadings(5787,false),israel=m.yearReadings(5787,true);
 assert.ok(diaspora.has(43));assert.ok(!diaspora.has(43-1));assert.ok(israel.has(42));assert.ok(israel.has(44));
 const shabbat=m.calendarMonth(2026,11,false).find(e=>e.parsha?.[0]==='Vayeshev');assert.equal(m.readingForEvent(shabbat),8);
 const noach=m.READINGS[1];assert.ok(!m.optionsFor(noach,'Torah',false,1).some(o=>['1','2','3'].includes(o.cycle)));
 const cycle2=m.optionsFor(noach,'Torah',true,2);assert.ok(cycle2.some(o=>o.cycle==='2'));assert.ok(!cycle2.some(o=>o.cycle==='1'));
});
test('all recall exercises provide the paired trope names for reveal and singing',()=>{
 const courses=JSON.parse(fs.readFileSync(new URL('../public/data/training.json',import.meta.url))),exercises=JSON.parse(fs.readFileSync(new URL('../public/data/legacy-exercises.json',import.meta.url)));
 const names=Object.entries(TT_NAMES[TT_SYSTEMS[0].encoding]).map(([id,v])=>({id,hebrew_translit:v[1]}));let count=0;
 for(const course of courses)for(const lesson of course.lessons.filter(l=>l.twoline==='TRUE')){
  const groups=exerciseGroups(exercises[lesson.r1.toLowerCase()],lesson);
  for(const raw of groups){const words=legacyWords(raw,names);assert.ok(words.length,lesson.name);assert.ok(words.every(w=>(w.text.match(/[א-ת]/g)||[]).length>1),lesson.name);count++;}
 }
 assert.ok(count>50);
});
test('Mac 4.5 voice, phonetics and recordings are preserved exactly',()=>{
 const hash=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
 for(const name of ['js/hebrew.js','js/melody.js','js/synth.js','js/player.js','data/core.js','data/fric.js'])assert.equal(hash(new URL('../public/'+name,import.meta.url)),hash(new URL('../../tropestudio1/'+name,import.meta.url)),name);
});
