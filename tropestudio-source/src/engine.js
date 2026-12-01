import { Text } from 'havarotjs';
import {specialPassageContext} from './special-passages.js';

export const ACCENTS = {
  '\u0591':'ETNACHTA','\u0592':'SEGOL','\u0593':'SHALSHELET','\u0594':'ZAKEF_KATON',
  '\u0595':'ZAKEF_GADOL','\u0596':'TIPCHA','\u0597':'REVIA','\u0598':'ZARKA',
  '\u0599':'PASHTA','\u059A':'YETIV','\u059B':'TEVIR','\u059C':'GERESH',
  '\u059D':'GERESH','\u059E':'GERSHAYIM','\u059F':'KARNEI_FARAH','\u05A0':'TELISHA_GEDOLA',
  '\u05A1':'PAZER','\u05A3':'MUNACH','\u05A4':'MAPACH','\u05A5':'MERCHA',
  '\u05A6':'MERCHA_CHEFULAH','\u05A7':'DARGA','\u05A8':'KADMA','\u05A9':'TELISHA_KETANA',
  '\u05AA':'YERACH_BEN-YOMO','\u05AB':'OLEH','\u05AC':'ILUY','\u05AD':'DECHI',
  '\u05AE':'ZARKA','\u05AF':'MASORA_CIRCLE','\u05BD':'SILLUQ'
};
export const SYMBOLS = Object.fromEntries(Object.entries(ACCENTS).map(([k,v])=>[v,k]));
SYMBOLS.DOUBLE_PASHTA='\u0599'; SYMBOLS.AZLA='\u059C'; SYMBOLS.MUNACH_LEGARMEH='\u05A3';
export const PHRASE_ENDS = new Set(['ETNACHTA','SILLUQ','ZAKEF_KATON','ZAKEF_GADOL','REVIA','TEVIR','SEGOL','GERESH','AZLA','GERSHAYIM','PAZER','TELISHA_GEDOLA','SHALSHELET','KARNEI_FARAH']);
export const SERVANTS = new Set(['MUNACH','MAPACH','MERCHA','MERCHA_CHEFULAH','DARGA','KADMA','TELISHA_KETANA','YERACH_BEN-YOMO']);
export const VOICES = {
  Bass:{voice:2,shift:-24},Baritone:{voice:0,shift:-19},Tenor:{voice:4,shift:-12},
  Alto:{voice:1,shift:-7},Soprano:{voice:8,shift:0},Child:{voice:5,shift:0}
};
export const pretty = s => (s || '').replaceAll('_',' ').replaceAll('-',' ').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
export const plain = s => s.replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g,'');
export const withoutTrope = s => s.replace(/[\u0591-\u05AF\u05BD]/g,'');
export function tropeOf(text, last=false) {
  if(last || text.includes('׃')) return 'SILLUQ';
  if(text.includes('֙')) return text.split('֙').length>2?'DOUBLE_PASHTA':'PASHTA';
  if(text.includes('֣') && text.includes('׀')) return 'MUNACH_LEGARMEH';
  const marks=[...text].filter(c=>ACCENTS[c] && c!=='ֽ');
  return marks.length ? ACCENTS[marks.at(-1)] : null;
}
const LETTERS={א:'Aleph',ב:'Vet',ג:'Gimel',ד:'Dalet',ה:'He',ו:'Vav',ז:'Zayin',ח:'Chet',ט:'Tet',י:'Yud',כ:'Chaf',ך:'Chaf',ל:'Lamed',מ:'Mem',ם:'Mem',נ:'Nun',ן:'Nun',ס:'Samech',ע:'Ayin',פ:'Feh',ף:'Feh',צ:'Tsade',ץ:'Tsade',ק:'Qof',ר:'Resh',ש:'Shin',ת:'Sav'};
const VOWELS={'ְ':'ShvaNa','ֱ':'ChatafSegol','ֲ':'ChatafPatach','ֳ':'ChatafQamatz','ִ':'Chirik','ֵ':'Tsere','ֶ':'Segol','ַ':'Patach','ָ':'QamatzGadol','ֹ':'Holam','ֺ':'Holam','ֻ':'Qubutz','ׇ':'QamatzQatan'};
// Regional DECtalk extensions in the 2005 Hebrew engine have no equivalents in
// the US-English WASM voice. Preserve the original values in data; these are
// explicit sound approximations, never silently presented as the original engine.
const PHONE_MAP={gr_u:'uw',gr_i:'iy',gr_e:'eh',gr_a:'aa',gr_o:'ow',gr_eu:'oy',gr_az:'ey',gr_au:'aw',gr_oe:'ey',sp_o:'ow',sp_e:'eh',uk_ey:'ey',uk_ow:'ow',uk_hx:'hx',cz:'kh',q:'_',ll:'l',rr:'r',gr_j:'yx',sp_rr:'r',gr_rr:'r',gr_h:'hx',gr_l:'l',sp_l:'l'};
export function nativePhones(raw) {
  return (raw || '').replace(/<[^>]*>/g,'').split(/[~\s]+/).filter(Boolean).flatMap(p=>{
    const x=PHONE_MAP[p] || p.replace(/^(gr_|sp_|uk_)/,'');
    return x==='j'?['yx'] : x==='h'?['hx'] : [x];
  });
}
function letterKeys(s) {
  const clusters=s.match(/[\u05D0-\u05EA][\u0591-\u05C7]*/g)||[];
  return clusters.map(cl=>{
    let k=LETTERS[cl[0]]; const d=cl.includes('ּ');
    if(cl[0]==='ש' && cl.includes('ׂ'))k='Sin';
    if(d) k=({Vet:'Bet',Chaf:'Kaf',Feh:'Peh',Sav:'Tav',He:'MapikHe'})[k] || k+'D';
    return k;
  }).filter(Boolean);
}
const analysisCache=new Map();
export function analyzeWord(input, profile, settings={}) {
  const cacheKey=input+'|'+settings.divineName;
  let data=analysisCache.get(cacheKey);
  if(!data){
    let text=input;
    // Liturgical reading of the tetragrammaton, preserving its attached trope.
    text=text.replace(/י[\u0591-\u05C7]*ה[\u0591-\u05C7]*ו[\u0591-\u05C7]*ה[\u0591-\u05C7]*/g,match=>{
      const marks=(match.match(/[\u0591-\u05AF\u05BD]/g)||[]).join('');
      if(settings.divineName==='Hashem') return 'הַשֵּׁ'+marks+'ם';
      return match.includes('ִ')?'אֱלֹהִ'+marks+'ים':'אֲדֹנָ'+marks+'י';
    });
    try {
      // A meteg can mark secondary stress in a closed syllable (הִֽתְהַלֶּךְ).
      // It must not alone turn the following shva nach into a sung vowel.
      // Keep the normal initial, consecutive, dagesh, and long-vowel rules.
      const t=new Text(text,{strict:false,allowNoNiqqud:true,qametsQatan:true,shevaAfterMeteg:false});
      data={normalized:t.text,syllables:t.syllables.map(s=>{
        const [onset,nucleus,coda]=s.structure();
        const vowel=nucleus.includes('וּ')?'Shuruk':([...nucleus].map(c=>VOWELS[c]).find(Boolean)||'Silence');
        // Quiescent aleph and final he are not articulated in the coda.
        const codaKeys=letterKeys(coda).filter(k=>!['Aleph','He'].includes(k));
        return {text:s.text,accent:s.isAccented,onset:letterKeys(onset),vowel,coda:codaKeys};
      }).filter(s=>s.vowel!=='Silence'||s.onset.length||s.coda.length)};
    } catch {
      data={normalized:text,syllables:[],error:'Syllable analysis unavailable'};
    }
    if(analysisCache.size>12000)analysisCache.clear();analysisCache.set(cacheKey,data);
  }
  const lookup=k=>profile[k]||{transliteration:'',dectalk:''};
  const syllables=data.syllables.map(s=>{
    const tr=k=>lookup(k).transliteration.replaceAll('"','ə');
    return {...s,transliteration:[...s.onset.map(tr),tr(s.vowel),...s.coda.map(tr)].join(''),
      onsetPhones:s.onset.flatMap(k=>nativePhones(lookup(k).dectalk)),
      vowelPhones:nativePhones(lookup(s.vowel).dectalk),
      codaPhones:s.coda.flatMap(k=>nativePhones(lookup(k).dectalk))};
  });
  let stress=syllables.findLastIndex(s=>s.accent);if(stress<0)stress=Math.max(0,syllables.length-1);
  return {...data,syllables,stress,transliteration:syllables.map(s=>s.transliteration).join('·')};
}

export function vowelCues(word){
  const original=word.text.match(/[א-ת]/g)||[],normalized=word.analysis.normalized.match(/[א-ת]/g)||[];
  if(original.join('')!==normalized.join(''))return {};
  const cues={};let letter=-1;
  for(const syllable of word.analysis.syllables)for(const char of syllable.text){
    if(/[א-ת]/.test(char))letter++;
    else if(char==='ְ')cues[letter]={...(cues[letter]||{}),shva:syllable.vowel==='ShvaNa'?'vocal':'silent'};
    else if(char==='ָ'||char==='ׇ')cues[letter]={...(cues[letter]||{}),qamatz:char==='ׇ'?'qatan':'gadol'};
  }
  return cues;
}

export function parseRef(ref) {
  const m=ref.trim().match(/^([1-2]?[A-Z]{2,3}|BLESS)(\d+):(\d+)(?:-(?:(\d+):)?(\d+))?$/i);
  if(!m)throw new Error('Use a reference such as GEN1:1-2:3.');
  const [,book,c,v,ec,ev]=m;
  return {book:book.toUpperCase(),chapter:+c,verse:+v,endChapter:ec?+ec:+c,endVerse:ev?+ev:+v};
}
export function selectVerses(book,ref) {
  const r=parseRef(ref);
  const start=book.verses.findIndex(v=>v.chapter===r.chapter&&v.verse===r.verse);
  const end=book.verses.findIndex(v=>v.chapter===r.endChapter&&v.verse===r.endVerse);
  if(r.book!==book.code||start<0||end<start)throw new Error(`Invalid verse range: ${ref}`);
  return book.verses.slice(start,end+1);
}
export function wordsForVerses(verses,profile,settings={}) {
  const result=[];
  for(const v of verses){
    const words=v.words.filter(w=>!w.section); let sourceIndex=1;
    const chunk=words.map((w,i)=>{
      const analysis=analyzeWord(w.text,profile,settings);
      let trope=w.sourceTrope||tropeOf(w.text,!v.exercise&&i===words.length-1);
      if(Number.isInteger(w.sourceStress)&&w.sourceStress>=0){let letters=0;const at=analysis.syllables.findIndex(s=>{letters+=(s.text.match(/[א-ת]/g)||[]).length;return letters>w.sourceStress;});if(at>=0)analysis.stress=at;}
      if(trope==='GERESH'&&analysis.stress===analysis.syllables.length-1)trope='AZLA';
      const out={...w,analysis,trope,ref:v.ref,chapter:v.chapter,verse:v.verse,translation:v.translation,
        verseIndex:i,sourceIndex:w.originalIndex||sourceIndex,id:result.length+i,last:i===words.length-1,group:'SILLUQ'};
      sourceIndex+=w.sourceWords||1;return out;
    });
    let group='SILLUQ';
    for(let i=chunk.length-1;i>=0;i--){if(PHRASE_ENDS.has(chunk[i].trope))group=chunk[i].trope;chunk[i].group=group;}
    result.push(...chunk);
  }
  return result;
}
function truth(value){return String(value).toUpperCase()==='TRUE';}
export function matchCondition(conditions, context) {
  return Object.entries(conditions).every(([key,v])=>{
    if(key==='default')return true;
    const k=key==='tropegroup'?'trope_group':key==='monosyllable'?'monosyllabic':key;
    const got=context[k];
    if(k==='trope_group'){
      if(v==='END_OF_ALIYAH')return !!context.end_of_aliyah;
      if(v==='END_OF_BOOK')return !!context.end_of_book;
      return got===(v==='SOF_PASUK'?'SILLUQ':v);
    }
    if(Array.isArray(got))return v==='FALSE'?!got.includes('TRUE'):got.includes(v);
    return v.toUpperCase()==='TRUE'||v.toUpperCase()==='FALSE' ? Boolean(got)===truth(v) : String(got)===v;
  });
}
export function chooseContext(trope,context) {
  if(!trope)return null;
  // The 2005 selector preserves XML order: first matching non-default wins.
  // Its DEFAULT entry is a fallback, not a competing condition.
  let fallback=null;
  for(const c of trope.contexts){
    if(truth(c.conditions.default)){fallback=c;continue;}
    if(matchCondition(c.conditions,context))return c;
  }
  return fallback;
}
export function contextFor(words,i,system,settings={}) {
  const w=words[i];const same=j=>words[j]?.ref===w.ref?words[j]?.trope:null;
  let verseLast=w;for(let j=i;j<words.length&&words[j].ref===w.ref;j++){verseLast=words[j];if(verseLast.last)break;}
  const cadence=w.group==='SILLUQ';
  const special=settings.special!==false?system.special_passages.filter(p=>p.loc===w.ref&&w.sourceIndex>=+(p.startword||1)&&w.sourceIndex<=+(p.endword||999)):[];
  const c={before:same(i+1),before_before:same(i+2),after:same(i-1),after_after:same(i-2),trope_group:w.group,
    monosyllabic:w.analysis.syllables.length===1,on_one_word:(w.text.match(/[\u0591-\u05AF]/g)||[]).length>1,
    end_of_aliyah:Boolean(cadence&&(verseLast.endAliyah||verseLast===words.at(-1))),end_of_book:Boolean(cadence&&verseLast.endBook),end_of_chapter:Boolean(cadence&&verseLast.endChapter),
    attrib:special.find(p=>p.type==='ATTRIB')?.value};
  if(settings.special!==false)Object.assign(c,specialPassageContext(w,words.slice(Math.max(0,i-w.verseIndex),i).some(x=>x.ref===w.ref&&x.trope==='ETNACHTA')));
  return {...c,...(settings.contextOverride||{}),special};
}
export function melodyFor(words,i,system,settings={}) {
  const w=words[i];
  if(w.alternateSystem&&!settings.ignoreOverride)return {...melodyFor(words,i,w.alternateSystem,{...settings,ignoreOverride:true}),system:w.alternateSystem};
  const context=contextFor(words,i,system,settings);
  const t=system.tropes.find(t=>t.name===w.trope);
  const passage=settings.special!==false?system.tropes.find(t=>t.name===w.ref):null;
  const choice=(passage&&chooseContext(passage,{...context,attrib:String(w.sourceIndex)}))||chooseContext(t,context);
  if(!w.trope){
    // Unaccented maqqef components normally arrive joined; exceptional words
    // inherit the recitation pitch of the next accented word.
    const next=words.slice(i+1).find(x=>x.ref===w.ref&&x.trope);
    const nt=system.tropes.find(t=>t.name===next?.trope);
    const nc=chooseContext(nt,{});const n=nc?.notes.find(n=>n.pitch);
    return {notes:n?[{...n,upbeat:true}]:[],context,choice:null,unaccented:true};
  }
  let notes=choice?.notes||[];
  const next=words[i+1];
  if(settings.elision&&SERVANTS.has(w.trope)&&next?.ref===w.ref&&next.analysis.stress===0){
    const nt=system.tropes.find(t=>t.name===next.trope);
    const nc=chooseContext(nt,contextFor(words,i+1,system,settings));
    const up=nc?.notes.filter(n=>n.upbeat)||[];
    notes=[...notes,...up.map(n=>({...n,upbeat:false,elided:true}))];
  }
  return {notes,context,choice,missing:!choice};
}
export function notePlan(word,notes,system,settings={}) {
  const voice=VOICES[settings.voice]||VOICES.Tenor;
  const shift=(+system.pitchbend||0)+(+settings.pitch||0)+voice.shift;
  const tick=250/(settings.speed||7); // 8 ticks = 2 seconds / speed.
  const ns=notes.filter(n=>n.pitch?.midi&&n.duration).map(n=>({...n,midi:n.pitch.midi+shift,seconds:Math.max(.045,n.duration*tick/1000)}));
  const syl=word.analysis.syllables,stress=word.analysis.stress;
  if(!syl.length||!ns.length)return [];
  let up=ns.filter(n=>n.upbeat),main=ns.filter(n=>!n.upbeat);if(!main.length)main=ns.slice(-1);
  const plan=[],upGroups=[];
  for(const n of up){if(upGroups.length&&upGroups.at(-1).at(-1).continue==='TRUE')upGroups.at(-1).push(n);else upGroups.push([n]);}
  for(let i=0;i<stress;i++){
    // Repeat the opening recitation tone for extra unstressed syllables;
    // when there are fewer syllables, retain the complete upbeat contour.
    const from=upGroups.length<=stress?Math.max(0,i-(stress-upGroups.length)):(i===0?0:upGroups.length-stress+i),to=upGroups.length-stress+i+1;
    const group=upGroups.length?(upGroups.length<=stress?upGroups[from]:upGroups.slice(from,to).flat()):[ns[0]];
    plan.push({syllable:syl[i],notes:(group||[ns[0]]).map(n=>({...n,seconds:Math.max(.08,n.seconds)}))});
  }
  const post=syl.length-stress-1;
  const cut=Math.max(1,main.length-post);
  plan.push({syllable:syl[stress],notes:main.slice(0,cut)});
  for(let j=0;j<post;j++)plan.push({syllable:syl[stress+1+j],notes:[main[cut+j]||main.at(-1)]});
  return plan;
}
export function chantMarkup(plan,settings={}) {
  let result='';
  // Use a common octave displacement for the complete word to fit DECtalk's
  // supported range. The player restores it through audio-rate transposition.
  const midis=plan.flatMap(p=>p.notes.map(n=>n.midi));
  let octave=0;while(midis.length&&Math.max(...midis)-octave>72)octave+=12;
  while(midis.length&&Math.min(...midis)-octave<36)octave-=12;
  const pitch=n=>Math.max(1,Math.min(37,Math.round(n.midi-octave)-35));
  const timeScale=2**(octave/12);
  const emit=(phones,duration,n)=>phones.map(p=>`${p}<${Math.max(15,Math.round((p==='kh'?Math.max(85,duration/Math.max(1,phones.length)):duration/Math.max(1,phones.length))*timeScale))},${pitch(n)}>`).join('');
  for(const p of plan){
    const s=p.syllable,ns=p.notes;if(!ns.length)continue;
    const first=ns[0],last=ns.at(-1);
    result+=emit(s.onsetPhones,Math.min(95,first.seconds*250),first);
    ns.forEach(n=>{result+=emit(s.vowelPhones.length?s.vowelPhones:['ah'],n.seconds*1000,n);});
    result+=emit(s.codaPhones,Math.min(100,last.seconds*250),last);
  }
  // DECtalk's English hx is /h/, not Hebrew /x/, and vanishes in many codas.
  // Preserve kh as its own segment, rendered as a velar fricative by the player.
  const segments=[];let cursor=0;
  for(const match of result.matchAll(/kh<(\d+),(\d+)>/g)){
    if(match.index>cursor)segments.push({text:`[:phoneme on][${result.slice(cursor,match.index)}].\n`});
    segments.push({fricative:'kh',milliseconds:+match[1]});
    cursor=match.index+match[0].length;
  }
  if(segments.length&&cursor<result.length)segments.push({text:`[:phoneme on][${result.slice(cursor)}_<35>].\n`});
  return {text:`[:phoneme on][${result.replaceAll('kh<','hx<')}_<35>].\n`,voice:(VOICES[settings.voice]||VOICES.Tenor).voice,octave,...(segments.length?{segments}:{})};
}
export function playbackBounds(words,index,mode,endIndex) {
  let start=Math.max(0,Math.min(words.length-1,index)),end=words.length-1;
  if(mode==='word')end=start;
  if(mode==='verse') {while(end>start&&words[end].ref!==words[start].ref)end--;}
  if(mode==='phrase') {end=start;while(end<words.length-1&&!PHRASE_ENDS.has(words[end].trope))end++;}
  if(mode==='selection'&&Number.isInteger(endIndex))end=Math.max(start,Math.min(words.length-1,endIndex));
  return [start,end];
}
export function midiFile(plans,tempo=100,pauses=[]) {
  const bytes=[],push=(...a)=>bytes.push(...a),vlq=n=>{const a=[n&127];while(n>>=7)a.unshift((n&127)|128);return a;};
  push(0,255,81,3,...[(60000000/tempo)>>16,((60000000/tempo)>>8)&255,(60000000/tempo)&255]);
  let pause=0;
  for(let i=0;i<plans.length;i++){for(const p of plans[i])for(const n of p.notes){
    push(...vlq(pause),0x90,Math.max(0,Math.min(127,n.midi)),85,...vlq(Math.max(1,Math.round(n.seconds*tempo/60*480))),0x80,Math.max(0,Math.min(127,n.midi)),0);pause=0;
  }pause=Math.round((pauses[i]||0)*tempo/60*480);}
  push(...vlq(pause),255,47,0);const out=new Uint8Array(22+bytes.length);out.set([77,84,104,100,0,0,0,6,0,0,0,1,1,224,77,84,114,107]);new DataView(out.buffer).setUint32(18,bytes.length);out.set(bytes,22);return out;
}
