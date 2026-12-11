/* TorahScroll: local discovery over the already-loaded public weekly catalog. */
(function (root, factory) {
 'use strict';
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.TorahScrollDiscovery=api;
})(globalThis,function () {
 'use strict';
 const asText=(value,max=600)=>typeof value==='string'?value.trim().slice(0,max):'';
 const canon=s=>asText(s,1500).normalize('NFKD').replace(/\p{M}/gu,'').replace(/['’‘\u05f3\u05f4]/gu,'').toLowerCase();
 const nativeName={mikeitz:'miketz',shmot:'shemot',vaeira:'vaera',vaychi:'vayechi',vayehi:'vayechi'};
 const slug=s=>{const k=canon(s).replace(/^parashat\s+/,'').replace(/[^a-z0-9]/g,'');return nativeName[k]||k};
 const TEACHING=new Set(['commentary','teaching','reflection','torah','text']);
 const ID=/^[a-z0-9][a-z0-9_.:-]{0,99}$/i;
 const NAME_WORDS='joseph yosef jacob yaakov yakov benjamin binyamin judah yehudah yehuda egypt egyptian egyptians israel israelite israelites moses moshe aaron aharon rashi torah sforno pharaoh avraham abraham pharoah isaac yitzchak reuven reuben rachel levi simon shimon mincha chizkuni david genesis exodus leviticus numbers deuteronomy name named god divine lord people person someone someone’s time world story parsha parashat teaching read reading teaches words verse years brother brothers sister sisters father mother son sons daughter daughters family said relationship human way one ones means many might makes make made face keep look take comes came today tells hear sees about more toward within while because where some whose when after before first third second again their them that from like each which with this than there under each same such part around already every other being himself itself herself shows asks asks even only that also still come said what how rabbis rabbi commentary holy blessed thing things truth good knew know became can will upon into thus upon was were are had they she him his not and the for you your our its of in as at to on or is so do we by up an it he be no if us'.split(/\s+/);
 const stop=new Set(NAME_WORDS);
 const THEMES=[
  ['dreams',/\b(?:dream\w*|nightmare\w*|vision\w*|omen\w*|sleep\w*|sleeping)\b/],
  ['hunger and sustenance',/\b(?:famine\w*|hunger\w*|hungry|grain|sustenance|wheat|storehouse\w*|harvest\w*|starv\w*|sheaves|food aid|abundance)\b/],
  ['recognition and identity',/\b(?:recogniz\w*|recognis\w*|identit\w*|stranger\w*|disclos\w*|headdress|unrecogniz\w*|unrecognis\w*)\b/],
  ['teshuvah and repair',/\b(?:teshuva\w*|repent\w*|forgiv\w*|reconcil\w*|aton\w*|remorse\w*|betray\w*|apolog\w*)\b/],
  ['memory and loss',/\b(?:memor\w*|forget\w*|remember\w*|loss\w*|bereave\w*|griev\w*|grief|mourning)\b/],
  ['prayer and blessing',/\b(?:pray\w*|bless\w*|minyan|amidah|shema|daven\w*|havdalah)\b/],
  ['darkness and light',/\b(?:darkn\w*|lamps?|candles?|menorah|illumina\w*|chanuk\w*|hanuk\w*)\b/],
  ['power and responsibility',/\b(?:leaders?\w*|responsib\w*|rulers?|authorit\w*|judg\w*|govern\w*|politic\w*|tax\w*|power)\b/],
  ['exile and liberation',/\b(?:exil\w*|diaspor\w*|redempt\w*|liberat\w*|enslav\w*|bondage|servitude|bondsperson|captiv\w*|emancipat\w*)\b/],
  ['presence and divine flow',/\b(?:shechinah|shekhinah|shefa|assiyah|atzilut|binah|tiferet|gevurah|chesed|sefirot|divine presence|divine flow)\b/],
  ['listening and speech',/\b(?:listen\w*|speech\w*|translator\w*|interpreter\w*|whisper\w*|testimony|say it|unspeak\w*|address\w*)\b/],
  ['compassion and care',/\b(?:compassion\w*|kindness|caregiving|mercy|empath\w*|charit\w*|love|generos\w*|solidarity)\b/],
  ['return and homecoming',/\b(?:homecoming|return\w* from|reunit\w*|reunion\w*|journey\w* home|coming home|back home|homeward)\b/],
  ['liberation and holy resistance',/\b(?:midwiv\w*|midwif\w*|civil disobedience|oppression|oppress\w*|resist\w*|freedom|burning bush)\b/],
  ['covenant and community',/\b(?:covenant\w*|communit\w*|mutual\w*|neighbor\w*|neighbour\w*|kehillah|obligation\w*|belong\w*)\b/],
  ['the body and the soul',/\b(?:soul\w*|body|embodi\w*|neshamah|nefesh|ruach|breath\w*)\b/],
  ['learning and interpretation',/\b(?:study\w*|studie\w*|interpret\w*|learn\w*|text study|lishmah|reading of|scholar\w*)\b/],
  ['reverence and trust',/\b(?:faith\w*|trust\w*|humil\w*|reveren\w*|patience|hope|emunah|bitachon|yirah)\b/]
 ];
 const books={
  'gen':'genesis','genesis':'genesis','bereishit':'genesis','bereshit':'genesis',
  'exod':'exodus','ex':'exodus','exodus':'exodus','shemot':'exodus',
  'lev':'leviticus','leviticus':'leviticus','vayikra':'leviticus',
  'num':'numbers','numbers':'numbers','bamidbar':'numbers',
  'deut':'deuteronomy','deuteronomy':'deuteronomy','devarim':'deuteronomy',
  'psalm':'psalms','psalms':'psalms','ps':'psalms','job':'job','isaiah':'isaiah',
  'jeremiah':'jeremiah','ezekiel':'ezekiel','proverbs':'proverbs','zechariah':'zechariah','joshua':'joshua',
  '1kings':'1kings','2kings':'2kings','1samuel':'1samuel','2samuel':'2samuel'
 };
 const nameRegex='(?:'+Object.keys(books).sort((a,b)=>b.length-a.length).map(x=>x.replace(/^([12])/,'$1\\s*')).join('|')+')';
 const refRegex=new RegExp('(?:^|[^a-z0-9])('+nameRegex+')(?:\\.?\\s+|\\.)(\\d{1,3})[.:](\\d{1,3})(?:\\s*[-–—]\\s*(?:(\\d{1,3})[.:])?(\\d{1,3}))?','gi');
 function parseReferences(ref){
  const found=[];
  for(const m of asText(ref,700).matchAll(refRegex)){
   const name=books[m[1].replace(/\s/g,'').toLowerCase()],c=Number(m[2]),v=Number(m[3]),ec=Number(m[4]||c),ev=Number(m[5]||v);
   if(!name||c<1||v<1||ec<c||ev<1||(ec===c&&ev<v))continue;
   found.push({name,chapter:c,endChapter:ec,from:1000*c+v,to:1000*ec+ev,exact:c===ec&&v===ev});
  }
  return found;
 }
 function cite(name) {
  return canon(name).replace(/^[\s.]+|[\s.]+$/g,'').replace(/^(?:rabbi|rabbis|dr\.?|prof\.?)\s+/,'').replace(/\s+/g,' ');
 }
 function validURL(value){
  try{const u=new URL(asText(value,1600));return u.protocol==='https:'&&!u.username&&!u.password&&!['chatgpt.com','drive.google.com','docs.google.com'].includes(u.hostname)}
  catch{return false}
 }
 function sourceKey(url){
  try{const u=new URL(url);return (u.hostname.replace(/^www\./,'')+decodeURIComponent(u.pathname).replace(/[/]+$/,'')).toLowerCase()}
  catch{return ''}
 }
 function weekNames(value){
  return new Set([...(typeof value==='string'?[value]:value instanceof Set||Array.isArray(value)?value:[])].map(slug).filter(Boolean));
 }
 function normalized(row){
  const boxed=Array.isArray(row), meta=boxed?(row[7]||{}):(row||{});
  const id=asText(boxed?row[0]:meta.id,101),kind=canon(boxed?row[1]:meta.type),title=asText(boxed?row[2]:meta.title,240);
  const body=asText(boxed?row[3]:meta.excerpt,1000),ref=asText(boxed?row[4]:meta.sourceRef,320),url=asText(boxed?row[5]:meta.sourceUrl,1600);
  if(!ID.test(id)||!title||!ref||!validURL(url)||meta.library||meta.revisit)return null;
  const author=cite(asText(meta.teacher||meta.attribution||ref,200).split(' · ')[0].replace(/\s+on\s+(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy)\b.*$/i,'').replace(/\s+\d[\d:\-–—a-z]+$/i,'').split(/,\s*(?:Genesis|Exodus|Leviticus|Miketz|Vayigash|Vayechi|Shemot|Vaera| Bo\b)/i)[0]);
  const text=canon(title+' '+body);
  const tokens=new Set((text.match(/\p{L}{4,}/gu)||[]).filter(w=>!stop.has(w)).map(w=>w.replace(/(?:ing|ed|s)$/,'')));
  const context=kind==='commentary'||kind==='teaching'?canon(asText(meta.translation,770)):'';
  const themes=new Set(THEMES.filter(([,re])=>re.test(text)||re.test(context)).map(([k])=>k));
  if(Array.isArray(meta.themes))for(const label of meta.themes.map(canon).filter(Boolean).slice(0,12))themes.add(label);
  const portion=slug(meta.portion||meta.parsha), periods=parseReferences(ref);
  return {row,id,kind,title,body,ref,url,author,tradition:canon(meta.tradition),portion,periods,topics:themes,tokens,
    source:sourceKey(url),sourceText:canon(ref),fingerprint:[canon(title),canon(body),sourceKey(url)].join('|')};
 }
 function eligible(card,week){
  return !!card&&TEACHING.has(card.kind)&&card.body&&!/^(?:aliyah \d+|this week.?s (?:torah )?reading|torah reading schedule)$/i.test(card.title)
   &&!/^open (?:this section|the full reading|the reading schedule)/i.test(card.body)
   &&(!week.size||!card.portion||week.has(card.portion));
 }
 function allEligible(rows,week){
  const items=[],ids=new Set(),prints=new Set();
  for(const row of Array.isArray(rows)?rows:[]){
   const card=normalized(row);
   if(!eligible(card,week)||ids.has(card.id)||prints.has(card.fingerprint))continue;
   ids.add(card.id);prints.add(card.fingerprint);items.push(card);
  }
  return items;
 }
 function overlap(source,candidate){
  let rank=0;
  for(const a of source.periods)for(const b of candidate.periods){
   if(a.name!==b.name)continue;
   if(a.from===b.from&&a.to===b.to&&a.exact&&b.exact)rank=Math.max(rank,115);
   else if(a.from<=b.to&&b.from<=a.to){
    const broad=Math.max(a.to-a.from,b.to-b.from)>14;
    rank=Math.max(rank,broad?26:70);
   }else if(a.exact&&b.exact&&a.chapter===b.chapter&&Math.abs(a.from-b.from)<=4)rank=Math.max(rank,28);
  }
  return rank;
 }
 function score(seed,c){
  const rank=overlap(seed,c), sameSource=seed.source===c.source;
  const thematic=[...seed.topics].filter(t=>c.topics.has(t));
  const terms=[...seed.tokens].filter(t=>c.tokens.has(t));
  const lexical=terms.length>=2?Math.min(25,terms.length*6):0;
  const thematicBonus=thematic.length?Math.min(35,17+9*(thematic.length-1)):0;
  if(!rank&&!sameSource&&!thematicBonus&&!lexical)return null;
  const sameVoice=seed.author&&seed.author===c.author;
  const voiceBonus=c.author&&!sameVoice?7:0;
  let reason='Related wording';
  if(rank===115)reason='The same verse';
  else if(rank===70)reason='The same passage';
  else if(sameSource)reason='The same source';
  else if(rank===28)reason='A nearby verse';
  else if(thematic.length)reason='Shared theme: '+thematic[0];
  else if(rank)reason='An overlapping passage';
  return {card:c,points:rank+(sameSource?34:0)+voiceBonus+(sameVoice?-13:0)+lexical+thematicBonus,reason};
 }
 function followThread(anchor,rows,{week,limit=3}={}){
  const selectedWeek=weekNames(week), seed=normalized(anchor);
  if(!seed||(selectedWeek.size&&seed.portion&&!selectedWeek.has(seed.portion)))return [];
  const pool=allEligible(rows,selectedWeek);
  if(selectedWeek.size&&!seed.portion&&!(Array.isArray(rows)&&rows.some(row=>{const current=normalized(row);return current?.id===seed.id&&current?.url===seed.url;})))return [];
  const bound=Number.isFinite(limit)?Math.max(0,Math.min(8,Math.floor(limit))):3;
  const remaining=pool.filter(c=>c.id!==seed.id&&c.fingerprint!==seed.fingerprint&&canon(c.body)!==canon(seed.body)).map(c=>score(seed,c)).filter(Boolean);
  const shown=[],seenAuthor=new Map(),seenTradition=new Map(),seenBodies=new Set();
  const penalty=x=>(seenAuthor.get(x.card.author)||0)*28+(seenTradition.get(x.card.tradition)||0)*8;
  while(remaining.length&&shown.length<bound){
   remaining.sort((a,b)=>(b.points-penalty(b))-(a.points-penalty(a))||a.card.id.localeCompare(b.card.id,'en'));
   const p=remaining.shift(), c=p.card;
   if(seenBodies.has(canon(c.body)))continue;
   shown.push({row:c.row,reason:p.reason});
   seenBodies.add(canon(c.body));
   if(c.author)seenAuthor.set(c.author,(seenAuthor.get(c.author)||0)+1);
   if(c.tradition)seenTradition.set(c.tradition,(seenTradition.get(c.tradition)||0)+1);
  }
  return shown;
 }
 function openGate(rows,{week,recent=[],rng=Math.random,exclude=[],limit=32}={}){
  const pool=allEligible(rows,weekNames(week)), exclusion=new Set(Array.isArray(exclude)?exclude:[]);
  const allowed=pool.filter(x=>!exclusion.has(x.id));
  if(!allowed.length)return {row:null,recent:[]};
  const ids=new Set(allowed.map(x=>x.id)), bound=Number.isFinite(limit)?Math.min(100,Math.max(1,Math.floor(limit))):32;
  const old=[...new Set((Array.isArray(recent)?recent:[]).filter(x=>ids.has(x)))].slice(-bound);
  const previous=new Set(old), fresh=allowed.filter(x=>!previous.has(x.id));
  // On a small shelf wait until the deck is exhausted, then restart without the latest card.
  const options=fresh.length?fresh:(allowed.length>1?allowed.filter(x=>x.id!==old.at(-1)):allowed);
  const n=Number(rng()), index=Number.isFinite(n)?Math.min(options.length-1,Math.max(0,Math.floor(n*options.length))):0;
  const chosen=options[index];
  const kept=fresh.length?old.filter(x=>x!==chosen.id):old.length&&old.at(-1)!==chosen.id?[old.at(-1)]:[];
  return {row:chosen.row,recent:[...kept,chosen.id].slice(-bound)};
 }
 return Object.freeze({followThread,openGate,parseReferences});
});
