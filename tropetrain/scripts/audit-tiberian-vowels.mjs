import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {captureAuditInputs,verifyAuditInputs} from './audit-inputs.mjs';
import {PronunciationLibrary} from '../pronunciation.js';
import {phonologyWordProposal} from '../pronunciation-phonology.js';
import {TIBERIAN_CONSONANT_PROFILE as profile} from '../tiberian-consonants.js';
import {TIBERIAN_VOWEL_EVIDENCE as evidence} from '../tiberian-vowels.js';
const root=new URL('../',import.meta.url),read=p=>readFileSync(new URL(p,root)),load=n=>JSON.parse(gunzipSync(read('data/pronunciation/'+n+'.json.gz'))),rules=new Map(evidence.rules.flatMap(r=>r.categoryIds.map(id=>[id,r]))),withheld=new Set(evidence.withheldCategoryIds);
const paths=['scripts/audit-tiberian-vowels.mjs','scripts/audit-inputs.mjs','data/phonology/khan-tiberian-vowels.json','tiberian-vowel-data.js','tiberian-vowels.js','pronunciation-phonology.js','pronunciation-phonology-reader.js','pronunciation-reader.js','historical-pronunciation-categories.js','data/pronunciation/torah-display.json.gz','data/pronunciation/torah-underlay.json.gz','data/pronunciation/torah-segments.json.gz',evidence.sourcePack.file],starting=captureAuditInputs(root,paths),lib=new PronunciationLibrary(load('torah-display'),{underlay:load('torah-underlay'),segments:load('torah-segments')}),results=[];
const priorBindings={sephardic:'849143dd9763042d2b3124fed01b90ca4b69b2cf5bbb76519fb64b38716e1a1b',ashkenazic:'d979e72c4b1f7173bea8d620b41af90afaf64d92cc3b5a96e5fef86da015160e'};
for(const style of ['sephardic','ashkenazic']){
 const m={sourceStyle:style,groups:0,readerWords:0,routes:0,units:0,allCategoryReferences:0,vowelReferences:0,qualityCandidateReferences:0,conditionalShewaReferences:0,unassignedReferences:0,sourceSilentShewaReferences:0,sourceOnlyVowelReferences:0,collectiveVowelReferences:0,epentheticCaseReferences:0,phonemicAlternativeReferences:0,categories:{}},hash=createHash('sha256'),priorHash=createHash('sha256');
 for(const group of lib.groups){
  const word={id:group.readerIds[0],sourceHebrew:group.readerHebrew[0]},study=lib.study(word,style),before=JSON.stringify(study),report=phonologyWordProposal(study,word,style,profile.id),expected=new Map(),seen=new Set();
  for(const row of study.rows)for(const cell of row.styles[style])for(const unit of cell.units)for(const branch of unit.sourceSegments.variants)for(const segment of branch.segments)expected.set(segment.id,{segment,unit,branch});
  assert.equal(report.hebrew,word.sourceHebrew);assert.equal(report.playable,false);assert.equal(report.vowelEvidence.source.id,evidence.source.id);
  for(const key of ['phonemes','notes','audioTimes','phonologicalReview','acousticReview','cantorialReview','singingVoice'])assert.equal(report[key],null);
  m.groups++;m.readerWords+=group.readerIds.length;m.routes+=report.routes.length;
  for(const route of report.routes){
   const events=new Map(route.events.map(e=>[e.id,e]));assert.equal(events.size,route.events.length);
   for(const unit of route.units){
    m.units++;
    for(const fragment of unit.fragments){
     const s=fragment.source,o=expected.get(s.id),event=events.get(fragment.eventId),v=fragment.vowelEvidence;assert(o&&!seen.has(s.id));seen.add(s.id);m.allCategoryReferences++;
     assert.deepEqual(s,o.segment);assert.deepEqual(unit.readerRanges,o.branch.readerRanges);assert.deepEqual(unit.letterClusterBindings,o.branch.letterClusterBindings);assert.deepEqual(unit.sourceHebrew,o.branch.sourceHebrew);assert.deepEqual(unit.sourceLabels,o.branch.sourceLabels);assert.equal(unit.sourceText,o.unit.text);assert.equal(unit.sourceStress,o.unit.sourceStress);assert.equal(route.hebrewColumn,o.branch.hebrewColumn);
     priorHash.update(JSON.stringify([s.id,unit.ownerWordId,unit.readerRanges,unit.letterClusterBindings,fragment.proposal.candidatePhonemes,event.id,event.sourceSegmentIds,event.sourceGemination])+'\n');
     if(!rules.has(s.categoryId)&&!withheld.has(s.categoryId)){assert.equal(v,undefined);continue;}
     assert(v);m.vowelReferences++;m.categories[s.categoryId]=(m.categories[s.categoryId]??0)+1;assert.equal(v.sourceSegmentId,s.id);assert.equal(v.sourceCategoryId,s.categoryId);assert.equal(v.sourceId,evidence.source.id);
     for(const key of ['selectedPhoneme','selectedPhoneticForm','tiberianVocality','quantity','duration','noteIds','audioTimes','review'])assert.equal(v[key],null);
     const r=rules.get(s.categoryId);assert.deepEqual(v.candidateQualities,r?.candidateQualities??null);assert.deepEqual(v.phonemicCases,r?.phonemicCases??[]);assert.deepEqual(v.printedPhoneticForms,r?.printedPhoneticForms??[]);assert(v.phonemicCases.every(c=>!c.selected&&c.audibleVowel));
     if(v.candidateQualities!==null)m.qualityCandidateReferences++;else if(v.status==='conditional-vocality-and-quality')m.conditionalShewaReferences++;else{m.unassignedReferences++;assert(withheld.has(s.categoryId));}
     if(s.categoryId==='SHEVA_NAX'){m.sourceSilentShewaReferences++;assert.equal(v.sourceShewaClassification,'silent');assert.equal(v.candidateQualities,null);assert.deepEqual(fragment.proposal.candidatePhonemes,[]);}
     if(unit.readerRanges===null)m.sourceOnlyVowelReferences++;if(unit.ownerWordId===null)m.collectiveVowelReferences++;
     if(v.phonemicCases.some(c=>c.epentheticVowelWithoutPhoneme)){m.epentheticCaseReferences++;assert(v.phonemicCases.filter(c=>c.epentheticVowelWithoutPhoneme).every(c=>c.symbols.length===0&&c.audibleVowel));}
     if(v.phonemicCases.length>1)m.phonemicAlternativeReferences++;
     hash.update(JSON.stringify([s.id,unit.sourceUnitId,unit.ownerWordId,route.hebrewColumn,unit.readerRanges,unit.letterClusterBindings,unit.sourceStress,v])+'\n');
    }
   }
  }
  assert.equal(seen.size,expected.size);assert.equal(JSON.stringify(study),before);
 }
 assert.equal(m.groups,68504);assert.equal(m.readerWords,79985);assert.equal(m.routes,68719);assert.equal(m.units,194272);assert.equal(m.allCategoryReferences,518726);assert.equal(m.vowelReferences,m.qualityCandidateReferences+m.conditionalShewaReferences+m.unassignedReferences);assert(m.sourceOnlyVowelReferences>0&&m.collectiveVowelReferences>0&&m.sourceSilentShewaReferences>0&&m.epentheticCaseReferences>0&&m.phonemicAlternativeReferences>0);
 const originalConsonantAndEventBindingSha256=priorHash.digest('hex');assert.equal(originalConsonantAndEventBindingSha256,priorBindings[style]);
 m.unseenEvidenceCategories=[...rules.keys(),...withheld].filter(id=>!m.categories[id]);results.push({...m,vowelBindingSha256:hash.digest('hex'),originalConsonantAndEventBindingSha256});console.log(JSON.stringify({tiberianVowels:results.at(-1)}));
}
const report={format:'tropetrain-khan-tiberian-vowel-coverage-v1',revision:1,source:evidence.source,sourcePack:evidence.sourcePack,results,method:'Both source text styles, every Torah source group and all original Hebrew/source branches. Quality candidates and literal phonemic alternatives remain separate from phoneme choices, source silence, Tiberian vocality, length, sound times and accepted pronunciation. Original consonant/source-event binding digests match accepted113 exactly.',invariants:{all79985ReaderWordsRetained:true,allBranchesAnd518726CategoryReferencesPerStyleRetained:true,allOriginalSourceStudiesUnchanged:true,allOriginalConsonantPhonemesAndSourceEventBindingsExact:true,sourceOnlyRangesStayNull:true,collectiveOwnershipUnsplit:true,epentheticAudibleVowelDistinctFromSilence:true,phonemicAlternativesUnselected:true,sourceShewaClassificationNotPromotedToTiberianVocality:true,selectedPhonemes:null,acceptedPhoneticRealization:null,quantity:null,acousticTiming:null,newSingingVoices:0,newMelodySystems:0,qualifiedReview:null},pending:'Tiberian lexical/source-edition comparison, shewa vocality/context, vowel length and phonemic disambiguation, varika/special alef/diphthong/whole-compound comparison, qualified linguistic/cantorial review and reusable aligned singing.',inputs:verifyAuditInputs(root,starting)};
writeFileSync(new URL('docs/KHAN-TIBERIAN-VOWEL-COVERAGE.json',root),JSON.stringify(report,null,2)+'\n');
