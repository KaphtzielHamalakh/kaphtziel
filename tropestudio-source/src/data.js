import {HDate,HebrewCalendar,Sedra} from '@hebcal/core';
import {parseRef,selectVerses,wordsForVerses} from './engine.js';
import {assetUrl} from './paths.js';
const bookCache=new Map();
export async function json(path){const r=await fetch(assetUrl(path));if(!r.ok)throw new Error(`Could not load ${path}. Check your connection and refresh the page.`);return r.json();}
export async function loadData(){const keys=['systems','pronunciation','names','readings','training','books','manifest','exercises','legacy-lessons','legacy-exercises'];const values=await Promise.all(keys.map(k=>json(`/data/${k}.json`)));return Object.fromEntries(keys.map((k,i)=>[k,values[i]]));}
export async function loadBook(code){if(!bookCache.has(code))bookCache.set(code,json(`/data/books/${code}.json`).catch(e=>{bookCache.delete(code);throw e;}));return bookCache.get(code);}
export async function loadReading(ranges,profile,settings,reading={},systems=[]){
  if(reading.inlineVerses)return {verses:reading.inlineVerses,words:wordsForVerses(reading.inlineVerses,profile,settings)};
  const verses=[];
  for(const range of ranges){const r=parseRef(range.ref);const book=await loadBook(r.book);const section=selectVerses(book,range.ref).map(v=>({...v,book:book.title,translation:settings.translationEdition==='original'?(v.originalTranslation||v.translation):v.translation}));
    section[0]={...section[0],sectionLabel:range.label};
    // Catalog sections explicitly carry a liturgical ending; a study excerpt does not.
    const last=section.at(-1);last.endAliyah=range.endAliyah===true;
    for(const v of section){const idx=book.verses.findIndex(x=>x.ref===v.ref);v.endBook=idx===book.verses.length-1;v.endChapter=v.endBook||book.verses[idx+1].chapter!==v.chapter;}
    verses.push(...section);
  }
  const words=wordsForVerses(verses,profile,settings);let offset=0;
  if(/Simchas Torah/i.test(reading.title||''))for(const word of words)word.creationReading=true;
  for(const v of verses){const n=v.words.filter(w=>!w.section).length;words[offset].sectionLabel=v.sectionLabel;Object.assign(words[offset+n-1],{endAliyah:v.endAliyah,endBook:v.endBook,endChapter:v.endChapter});offset+=n;}
  if(reading.auxType&&settings.auxMode!=='standard'){
    const alternate=systems.find(s=>s.id===settings.auxSystem&&s.type===reading.auxType)||systems.find(s=>s.type===reading.auxType);
    for(const w of words)if(alternate&&(settings.auxMode==='all'||(w.ref!==verses[0].ref&&w.ref!==verses.at(-1).ref)))w.alternateSystem=alternate;
  }
  return {verses,words};
}
const names=['Bereishis','Noach','Lech Lecha','Vayeira','Chayei Sarah','Toldos','Vayeitzei','Vayishlach','Vayeishev','Mikeitz','Vayigash','Vayechi','Shemos',"Va'eira",'Bo','Beshalach','Yisro','Mishpatim','Terumah','Tetzaveh','Ki Sisa','Vayakhel','Pekudei','Vayikra','Tzav','Shemini','Tazria','Metzora','Acharei','Kedoshim','Emor','Behar','Bechukosai','Bamidbar','Nasso',"Beha'aloscha",'Shelach','Korach','Chukas','Balak','Pinchas','Mattos','Masei','Devarim',"Va'Eschanan",'Eikev',"Re'eh",'Shoftim','Ki Seitzei','Ki Savo','Nitzavim','Vayeilech','Haazinu',"V'zos HaBracha"];
export function dateInfo(date,israel=false){
  const d=typeof date==='string'?new Date(date+'T12:00:00'):date;
  const hd=new HDate(d),sedra=new Sedra(hd.getFullYear(),israel).lookup(hd);
  const n=Array.isArray(sedra.num)?sedra.num:[sedra.num];
  return {hebrew:hd.toString(),hebrewDate:hd,portion:sedra.chag?null:n.map(i=>names[i-1]).join('+'),nextDate:sedra.hdate.greg(),holiday:sedra.chag,events:HebrewCalendar.calendar({start:d,end:d,il:israel,sedrot:true})};
}
export function monthDays(year,month,israel){
  const start=new Date(year,month,1,12),end=new Date(year,month+1,0,12);
  const events=HebrewCalendar.calendar({start,end,il:israel,sedrot:true});
  return Array.from({length:end.getDate()},(_,i)=>{const date=new Date(year,month,i+1,12),h=new HDate(date);return {date,hebrew:h.getDate(),month:h.getMonthName(),events:events.filter(e=>e.getDate().abs()===h.abs())};});
}
export const isoDate=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const DEFAULT_SETTINGS={system:'12',auxSystem:'51',auxMode:'middle',pronunciation:'U.S. Sephardi',voice:'Tenor',speed:7,pitch:0,volume:7,sound:'chant',view:'chumash',fontSize:35,translation:true,translationEdition:'original',transliteration:false,colors:true,tropeColors:false,special:true,elision:true,divineName:'Adonai',repeat:false,gap:0,israel:false,names:'system',layout:'verse',vowels:true,tropes:true,grammar:false,groupColors:{ETNACHTA:'#e8f0e5',SILLUQ:'#edf0f8',ZAKEF_KATON:'#fbefdb',REVIA:'#f2e7f2',TEVIR:'#f4e6e3'}};
export const INITIAL_READING={title:'Bereishis',subtitle:'The beginning',type:'Torah',ranges:[{label:'Opening verses',ref:'GEN1:1-1:5'}]};
export const readingFamilies=type=>['Torah','Maftir','HiHoliday'].includes(type)?['Torah','HiHoliday']:[type];
export function readSaved(){try{const s=JSON.parse(localStorage.getItem('trope-studio-v1'));return normalizeStudyState(s);}catch{return {};}}
export const formatType=t=>({HiHoliday:'High Holidays',HaftarahBlessing:'Haftarah blessings',TorahBlessing:'Torah blessings','Ruth-Koheles-ShirHashirim':'Ruth · Kohelet · Shir Hashirim',Eichah:'Lamentations',Tehillim:'Psalms'})[t]||t;
export function displayName(trope,system,allNames,setting){const list=allNames[setting==='system'?system.encoding:setting]||[];return list.find(n=>n.id===(trope==='SILLUQ'?'SOF_PASUK':trope))?.display||trope;}

export const TORAH_BLESSINGS=[
  {title:'Before the Torah reading',start:1,text:'בָּרְכוּ אֶת יְהוָה הַמְבֹרָךְ בָּרוּךְ יְהוָה הַמְבֹרָךְ לְעוֹלָם וָעֶד בָּרוּךְ אַתָּה יְהוָה אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר בָּחַר בָּנוּ מִכָּל הָעַמִּים וְנָתַן לָנוּ אֶת תּוֹרָתוֹ בָּרוּךְ אַתָּה יְהוָה נוֹתֵן הַתּוֹרָה'},
  {title:'After the Torah reading',start:51,text:'בָּרוּךְ אַתָּה יְהוָה אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר נָתַן לָנוּ תּוֹרַת אֱמֶת וְחַיֵּי עוֹלָם נָטַע בְּתוֹכֵנוּ בָּרוּךְ אַתָּה יְהוָה נוֹתֵן הַתּוֹרָה'}
];
export function normalizeStudyState(value){
 const x=value&&typeof value==='object'?value:{},raw=x.settings&&typeof x.settings==='object'?x.settings:{},settings={...DEFAULT_SETTINGS,groupColors:{...DEFAULT_SETTINGS.groupColors}};
 const limits={speed:[1,10],pitch:[-12,12],volume:[0,10],fontSize:[24,58],gap:[0,3]};
 for(const [k,v] of Object.entries(DEFAULT_SETTINGS)){if(k==='groupColors')continue;if(typeof raw[k]===typeof v){settings[k]=limits[k]?Math.max(limits[k][0],Math.min(limits[k][1],Number.isFinite(raw[k])?raw[k]:v)):raw[k];}}
 for(const [k,v] of Object.entries(raw.groupColors||{}))if(k in settings.groupColors&&/^#[0-9a-f]{6}$/i.test(v))settings.groupColors[k]=v;
 const goodReading=r=>r&&typeof r.title==='string'&&Array.isArray(r.ranges)&&r.ranges.length>0&&r.ranges.every(p=>{try{parseRef(p.ref);return typeof p.label==='string';}catch{return false;}})&&(!r.inlineVerses||Array.isArray(r.inlineVerses)&&r.inlineVerses.every(v=>typeof v.ref==='string'&&Array.isArray(v.words)&&v.words.every(w=>typeof w.text==='string')));
 return {settings,reading:goodReading(x.reading)?x.reading:undefined,saved:Array.isArray(x.saved)?x.saved.filter(goodReading).map((r,i)=>({...r,id:typeof r.id==='string'?r.id:`imported-${i}`})):[],done:Array.isArray(x.done)?x.done.filter(v=>typeof v==='string'):[],notes:Object.fromEntries(Object.entries(x.notes||{}).filter(([k,v])=>typeof v==='string')),stats:{words:Math.max(0,Number(x.stats?.words)||0),sessions:Math.max(0,Number(x.stats?.sessions)||0)}};
}
