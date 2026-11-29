import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {HISTORICAL_CATEGORY_INVENTORY as inventory} from '../historical-pronunciation-categories.js';
const root=new URL('../',import.meta.url),read=p=>readFile(new URL(p,root)),sha=b=>createHash('sha256').update(b).digest('hex');
const path='data/phonology/khan-tiberian-vowels.json',bytes=await read(path),record=JSON.parse(bytes),catalog=new Map(inventory.catalog.map(c=>[c.id,c]));
assert.equal(record.format,'tropetrain-khan-tiberian-vowel-evidence-v1');assert.equal(record.revision,1);assert.equal(record.source.license,'CC-BY-4.0');
assert.equal(record.source.originalPdfSha256,'bcab644037f62795041c3c6e6e37f1c1eb28f29d147b6d2c4409fd6bc3c0da24');assert.deepEqual(record.scopeBookIds,['gen','exo','lev','num','deu']);
for(const key of ['selectedPhonemes','acceptedPhoneticRealization','quantity','duration','notes','audioTimes','singingVoice','review'])assert.equal(record[key],null);
const applicable=c=>['vowel','vowel-consonant-pair','diphthong-part'].includes(c.kind)||c.id==='SHEVA_NAX',bound=new Set();
for(const rule of record.rules){
 assert.equal(rule.review,null);assert.equal(rule.quantity,null);assert.equal(rule.selectedPhoneme,null);assert.equal(rule.selectedPhoneticForm,null);assert.equal(rule.tiberianVocality,null);
 assert(rule.printedPages.every(p=>record.source.printedPages.includes(p)));assert(rule.candidateQualities===null||rule.candidateQualities.length>0);
 assert(rule.phonemicCases.every(c=>c.selected===false&&c.audibleVowel===true&&Array.isArray(c.symbols)));
 for(const id of rule.categoryIds){assert(applicable(catalog.get(id)),id);assert(!bound.has(id),id);bound.add(id);}
}
assert.equal(record.rules.length,11);assert.equal(bound.size,16);assert.equal(record.withheldCategoryIds.length,9);
const all=new Set([...bound,...record.withheldCategoryIds]);assert.equal(all.size,25);assert.deepEqual([...all].sort(),inventory.catalog.filter(applicable).map(c=>c.id).sort());
const pack=await read(record.sourcePack.file);assert.equal(pack.length,record.sourcePack.bytes);assert.equal(sha(pack),record.sourcePack.sha256);
const report={...record,categorySource:{sourceCommit:inventory.sourceCommit,inputSha256:inventory.inputSha256,license:inventory.license},counts:{ruleGroups:11,boundSourceCategories:16,withheldSourceCategories:9,acceptedRealizations:0,newSingingVoices:0},inputs:[{path,sha256:sha(bytes)},{path:record.sourcePack.file,sha256:sha(pack)},{path:'historical-pronunciation-categories.js',sha256:sha(await read('historical-pronunciation-categories.js'))}]};
await writeFile(new URL('docs/KHAN-TIBERIAN-VOWELS.json',root),JSON.stringify(report,null,2)+'\n');await writeFile(new URL('tiberian-vowel-data.js',root),'// Khan2020 CC BY4.0; original source bindings, review pending.\nexport const TIBERIAN_VOWEL_DATA='+JSON.stringify(report)+';\n');
console.log(JSON.stringify({tiberianVowelEvidence:report.counts,quantity:null,selectedPhonemes:null,singingVoice:null}));
