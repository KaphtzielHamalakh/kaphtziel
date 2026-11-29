import {TIBERIAN_VOWEL_DATA as data} from './tiberian-vowel-data.js';
import {HISTORICAL_CATEGORY_INVENTORY as inventory} from './historical-pronunciation-categories.js';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
export const TIBERIAN_VOWEL_EVIDENCE=freeze(data);
export const TIBERIAN_VOWEL_SOURCE=data.source;
const catalog=new Map(inventory.catalog.map(c=>[c.id,c])),rules=new Map(data.rules.flatMap(r=>r.categoryIds.map(id=>[id,r])));
export function tiberianVowelEvidence(segment){
 const category=catalog.get(segment?.categoryId);if(!category||category.kind!==segment.kind||category.label!==segment.label)throw Error('Vowel evidence no longer matches its original source category.');
 if(!['vowel','vowel-consonant-pair','diphthong-part'].includes(category.kind)&&category.id!=='SHEVA_NAX')return null;
 const r=rules.get(category.id),vocality=category.id==='SHEVA_NA'?'vocalic':category.id==='SHEVA_NAX'?'silent':null;
 return {schema:'tropetrain-tiberian-vowel-reference-v1',sourceId:data.source.id,sourceCategoryId:category.id,sourceSegmentId:segment.id,
  status:r?r.candidateQualities===null?'conditional-vocality-and-quality':'source-quality-candidates':'unassigned-source-category',
  rule:r?.id??'source-category-needs-separate-comparison',candidateQualities:r?structuredClone(r.candidateQualities):null,
  printedPhoneticForms:r?structuredClone(r.printedPhoneticForms):[],phonemicCases:r?structuredClone(r.phonemicCases):[],conditionalCases:r?.conditionalCases?structuredClone(r.conditionalCases):[],
  printedPages:r?.printedPages.slice()??[],section:r?.section??null,
  sourceShewaClassification:vocality,classificationSource:vocality?'phonetic-mam-source-categories':null,
  reason:r?.reason??'The complete source category requires comparison with Tiberian evidence. No single vowel, whole sequence or silence is substituted.',
  selectedPhoneme:null,selectedPhoneticForm:null,tiberianVocality:null,quantity:null,duration:null,noteIds:null,audioTimes:null,review:null};
}
export function tiberianVowelQualityText(evidence){
 if(!evidence||evidence.schema!=='tropetrain-tiberian-vowel-reference-v1')throw Error('Unknown vowel-evidence reference.');
 return evidence.candidateQualities===null?'?':`[${evidence.candidateQualities.join('~')}]`;
}
export function tiberianVowelEvidenceSummary(routes){
 const refs=routes.flatMap(r=>r.units.filter(u=>u.selected).flatMap(u=>u.fragments.flatMap(f=>f.vowelEvidence?[f.vowelEvidence]:[])));
 return {source:structuredClone(data.source),references:refs.length,qualityCandidateReferences:refs.filter(r=>r.candidateQualities!==null).length,conditionalShewaReferences:refs.filter(r=>r.status==='conditional-vocality-and-quality').length,unassignedReferences:refs.filter(r=>r.status==='unassigned-source-category').length,
  selectedPhonemes:null,acceptedPhoneticRealization:null,quantity:null,duration:null,notes:null,audioTimes:null,singingVoice:null,review:null};
}
