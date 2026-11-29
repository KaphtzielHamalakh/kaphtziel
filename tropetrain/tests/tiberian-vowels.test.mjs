import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {HISTORICAL_CATEGORY_INVENTORY as inventory} from '../historical-pronunciation-categories.js';
import {TIBERIAN_VOWEL_EVIDENCE as data,tiberianVowelEvidence as evidence,tiberianVowelQualityText as text} from '../tiberian-vowels.js';
import {PronunciationLibrary} from '../pronunciation.js';
import {phonologyWordProposal as propose} from '../pronunciation-phonology.js';
import {readerPhonologyWord} from '../pronunciation-phonology-reader.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url)),sha=b=>createHash('sha256').update(b).digest('hex'),load=n=>JSON.parse(gunzipSync(read('data/pronunciation/'+n+'.json.gz'))),lib=new PronunciationLibrary(load('torah-display'),{underlay:load('torah-underlay'),segments:load('torah-segments')}),profile='khan-2020-tiberian-consonant-inventory';
const segment=id=>({...inventory.catalog.find(c=>c.id===id),categoryId:id,id:'test-'+id,part:'whole'}),ev=id=>evidence(segment(id));
const word=id=>{const h=lib.byWord.get(id);return{id,sourceHebrew:h.group.readerHebrew[h.index]};};
test('the licensed source pack keeps five complete pages, exact byte identities and all vowel-table footnotes',()=>{
 assert.equal(data.source.license,'CC-BY-4.0');assert.deepEqual(data.sourcePack.originalPdfPages,[5,261,628,629,630]);const b=read(data.sourcePack.file);assert.equal(b.length,data.sourcePack.bytes);assert.equal(sha(b),data.sourcePack.sha256);
 const out=JSON.parse(execFileSync('python3',['-c',`import zipfile,json,hashlib,io;from pypdf import PdfReader
with zipfile.ZipFile(${JSON.stringify(new URL('../'+data.sourcePack.file,import.meta.url).pathname)})as z:
 m=json.loads(z.read('manifest.json'))
 for f in m['files']:
  b=z.read(f['file']);assert len(b)==f['bytes']and hashlib.sha256(b).hexdigest()==f['sha256']
 b=z.read('vowel-sources.pdf');r=PdfReader(io.BytesIO(b));assert len(r.pages)==5
 assert 'Epenthetic vowel' in r.pages[-1].extract_text()
 print(json.dumps({'pages':5,'sha256':hashlib.sha256(b).hexdigest()}))`],{encoding:'utf8'}));assert.equal(out.sha256,data.sourcePack.excerptSha256);
});
test('quality, printed phonetic form and phonemic alternatives remain distinct without a quantity choice',()=>{
 assert.deepEqual(ev('PATAX').candidateQualities,['a','ɑ']);assert.equal(text(ev('PATAX')),'[a~ɑ]');
 for(const [id,q,p]of[['SEGOL_V','ɛ',['ɛ','e']],['TSERE','e',['e','ē']],['XIRIQ_G','i',['i','ī']],['VAV_XOLAM','o',['o','ō']],['SHURUQ','u',['u','ū']]]){
  const e=ev(id);assert.deepEqual(e.candidateQualities,[q]);assert.deepEqual(e.phonemicCases.map(c=>c.symbols[0]),p);assert(e.phonemicCases.every(c=>!c.selected));for(const k of ['selectedPhoneme','selectedPhoneticForm','quantity','duration','noteIds','audioTimes','review'])assert.equal(e[k],null);
 }
});
test('MAM qamats and hiriq labels do not choose Tiberian phoneme identity or length',()=>{
 for(const [a,b]of[['QAMATS_G','QAMATS_Q'],['XIRIQ_G','XIRIQ_Q']]){assert.deepEqual(ev(a).candidateQualities,ev(b).candidateQualities);assert.deepEqual(ev(a).phonemicCases,ev(b).phonemicCases);assert.equal(ev(a).quantity,null);assert.equal(ev(b).quantity,null);}
 assert.deepEqual(ev('QAMATS_Q').phonemicCases.map(c=>c.symbols),[['o'],['ɔ̄']]);
});
test('epenthetic audible vowels without a phoneme never become source silence, and hataf qamats retains its lexical alternative',()=>{
 for(const [id,q]of[['XPATAX','a'],['XSEGOL','ɛ']]){const e=ev(id);assert.deepEqual(e.candidateQualities,[q]);assert.equal(e.phonemicCases.length,1);assert(e.phonemicCases[0].epentheticVowelWithoutPhoneme&&e.phonemicCases[0].audibleVowel);assert.deepEqual(e.phonemicCases[0].symbols,[]);assert.equal(e.selectedPhoneme,null);assert.notEqual(text(e),'∅');}
 assert.deepEqual(ev('XQAMATS').phonemicCases.map(c=>({symbols:c.symbols,epenthetic:c.epentheticVowelWithoutPhoneme})),[{symbols:[],epenthetic:true},{symbols:['o'],epenthetic:false}]);
});
test('source shewa classifications and conditional quality rules do not settle Tiberian vocality',()=>{
 for(const [id,source]of[['SHEVA_NA','vocalic'],['SHEVA_NAX','silent']]){const e=ev(id);assert.equal(e.sourceShewaClassification,source);assert.equal(e.tiberianVocality,null);assert.equal(e.candidateQualities,null);assert.equal(text(e),'?');assert.equal(e.conditionalCases.length,4);assert.deepEqual(e.conditionalCases.at(-1).qualities,['i']);assert.equal(e.phonemicCases[0].audibleVowel,true);}
});
test('special categories and whole compound sequences remain unknown; consonants acquire no vowel or fallback',()=>{
 for(const id of data.withheldCategoryIds){const e=ev(id);assert.equal(e.status,'unassigned-source-category');assert.equal(e.candidateQualities,null);assert.deepEqual(e.phonemicCases,[]);assert.equal(text(e),'?');}
 assert.equal(ev('BET_1DAG_QAL'),null);assert.throws(()=>evidence({...segment('PATAX'),kind:'consonant'}),/source category/);assert.throws(()=>evidence({...segment('PATAX'),categoryId:'unknown'}),/source category/);
});
test('word and reader evidence preserve every original marked range and consonant string in both source styles',()=>{
 for(const style of ['sephardic','ashkenazic']){const w=word('gen-1-1-1'),s=lib.study(w,style),before=JSON.stringify(s),r=propose(s,w,style,profile),reader=readerPhonologyWord(w,s,style,profile);
  assert.equal(r.hebrew,'בְּרֵאשִׁ֖ית');assert.equal(JSON.stringify(s),before);assert.equal(r.vowelEvidence.references,3);assert.equal(r.vowelEvidence.qualityCandidateReferences,2);assert.equal(r.vowelEvidence.conditionalShewaReferences,1);assert.deepEqual(reader.entries[0].parts.map(p=>p.text),['b?','r?∅','ʃ?∅θ']);assert.deepEqual(reader.entries[0].parts.map(p=>p.vowelEvidenceReferences.map(r=>r.text)),[['?'],['[e]'],['[i]']]);
  for(const part of reader.entries[0].parts)for(const range of part.hebrewClusterRanges)assert.equal(w.sourceHebrew.slice(range.start,range.end),range.text);
  for(const route of r.routes)for(const u of route.units)for(const f of u.fragments.filter(f=>f.vowelEvidence))assert.equal(f.proposal.candidatePhonemes,null);
  for(const k of ['phonemes','notes','audioTimes','singingVoice','phonologicalReview','acousticReview','cantorialReview'])assert.equal(r[k],null);
 }
});
test('source-only branches, CGJ, collective ownership, repeated occurrences and non-Torah gaps retain their identities',()=>{
 const w=word('gen-13-3-13'),s=lib.study(w,'sephardic'),before=JSON.stringify(s),r=propose(s,w,'sephardic',profile);assert.equal(r.hebrew,'אֽ͏ָהֳלוֹ֙');assert(r.routes.flatMap(r=>r.units).every(u=>u.readerRanges===null));assert.equal(JSON.stringify(s),before);assert(r.vowelEvidence.references>0);
 for(const id of ['deu-32-6-1','deu-32-6-2']){const w=word(id),r=propose(lib.study(w,'sephardic'),w,'sephardic',profile);assert(r.routes.flatMap(r=>r.units).every(u=>u.ownerWordId===null&&u.occurrenceId===null));}
 const original=word('gen-1-1-1');for(const id of ['first','second']){const r=propose(lib.study(original,'sephardic'),{...original,id,sourceWordId:original.id},'sephardic',profile);assert.equal(r.wordId,id);assert(r.routes.flatMap(r=>r.units).every(u=>u.occurrenceId===id));}
 const outside=propose(null,{id:'dan-11-45-1',sourceHebrew:'וְיִטַּע֙'},'sephardic',profile);assert.deepEqual(outside.routes,[]);assert.equal(outside.vowelEvidence.references,0);assert.equal(outside.playable,false);
 const regional=propose(lib.study(original,'sephardic'),original,'sephardic','katz-1993-northeastern-formal');assert.equal(regional.vowelEvidence,undefined);assert(regional.routes.flatMap(r=>r.units.flatMap(u=>u.fragments)).every(f=>f.vowelEvidence===undefined));
});
