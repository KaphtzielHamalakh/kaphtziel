'use strict';
(function(root){
 const chapterRef=/^(Genesis|Exodus|Leviticus|Numbers|Deuteronomy)\s+(\d{1,3}):(\d{1,3})(?:\s*[-–—]\s*(?:(\d{1,3}):)?(\d{1,3}))?$/i;
 const categoryAllow=new Set(['Commentary','Midrash','Essay','Quoting Commentary','Hasidut','Kabbalah']);
 const clean=(x,n=240)=>typeof x==='string'?x.trim().slice(0,n):'';
 const refKey=s=>clean(s,300).normalize('NFKD').replace(/\p{M}/gu,'').replace(/_/g,' ').replace(/\s+/g,' ').replace(/\s*,\s*/g,',').toLowerCase();
 function anchorsForEdition(edition){
  const readings=edition?.leyning||{}, anchors=[], seen=new Set();
  function put(book,c,v){const k=book+' '+c+':'+v;if(!seen.has(k)&&c>0&&v>0){seen.add(k);anchors.push(k);}}
  function range(ref){const m=clean(ref).match(chapterRef);if(!m)return null;return [m[1],+m[2],+m[3],+(m[4]||m[2]),+(m[5]||m[3])];}
  const spans=Array.from({length:7},(_,i)=>range(readings[i+1])).filter(Boolean);
  const full=range(clean(readings.torah).split(';',1)[0]);
  for(const r of spans.length?spans:full?[full]:[]){put(...r.slice(0,3));put(r[0],r[3],r[4]);}
  for(const [b,c,v,lastC,lastV] of [...spans,...(full?[full]:[])]){
   if(lastC-c>12||c>160||lastC>160||v>180||lastV>180)continue;
   if(c===lastC){for(let z=v;z<=lastV;z++)put(b,c,z);}
   else{
    for(let ch=c+1;ch<=lastC;ch++)put(b,ch,1);
    for(let z=2;z<=lastV;z++)put(b,lastC,z);
   }
  }
  return anchors;
 }
 function sefariaURL(ref){
  const match=ref.match(/^(.*?)\s+(\d[0-9ab:–-]*)$/i);
  const format=s=>encodeURIComponent(s.replace(/\s+/g,'_').replace(/[–—]/g,'-'));
  return 'https://www.sefaria.org/'+(match?format(match[1])+'.'+match[2].replace(/:/g,'.').replace(/[–—]/g,'-'):format(ref));
 }
 function idFor(s){
  let h=0x811c9dc5;
  for(const char of s){h=Math.imul(h^char.codePointAt(0),0x01000193);}
  return 'library-'+(h>>>0).toString(36);
 }
 function eraFromDate(x){
  if(!Array.isArray(x)||!Number.isFinite(x[0]))return '';
  const year=x[0];
  return year<600?'Antiquity':year<1500?'Medieval':year<1780?'Early modern':year<1945?'Modern era':'Contemporary';
 }
 function linkRows(data,anchor,known=new Set()){
  if(!Array.isArray(data))return [];
  const groups=new Map(), seen=new Set(), match=refKey(anchor);
  for(const entry of data.slice(0,1500)){
   const ref=clean(entry?.sourceRef||entry?.ref), key=refKey(ref), category=clean(entry?.category,50);
   if(!categoryAllow.has(category)||!key||key===match||seen.has(key)||known.has(key))continue;
   const proof=Array.isArray(entry.anchorRefExpanded)?entry.anchorRefExpanded:[entry.anchorRef];
   if(!proof.some(s=>refKey(s)===match))continue;
   const work=clean(entry.collectiveTitle?.en||entry.index_title,140)||ref.split(/\s+\d/)[0]||'Sefaria';
   const meta={library:true,attribution:work,tradition:category,era:eraFromDate(entry.compDate),license:'Source link; no text reproduced',anchor};
   const reading='Sefaria links this '+(category==='Essay'?'essay':category==='Midrash'?'midrash':'reading')+' to '+anchor+'. Open the source to read it in context.';
   const row=[idFor(key),'Commentary',ref,reading,ref,sefariaURL(ref),'',meta];
   const group=refKey(work);
   if(!groups.has(group))groups.set(group,[]);
   groups.get(group).push(row);seen.add(key);
  }
  const piles=[...groups.values()], rows=[];
  for(let round=0;round<3;round++){
   for(const set of piles)if(set[round])rows.push(set[round]);
  }
  return rows;
 }
 function revisitRows(base,history,round,batch){
  const allowed=base.filter(x=>['Commentary','Teaching','Torah','Art'].includes(x[1]));
  if(!allowed.length)return [];
  const pivot=(round*13+Math.floor(allowed.length/3))%allowed.length;
  const ordered=[...allowed.slice(pivot),...allowed.slice(0,pivot)];
  const recent=new Set(history.slice(-Math.min(18,Math.max(1,allowed.length-batch))).map(x=>x[0]));
  const fresh=ordered.filter(x=>!recent.has(x[0])), old=ordered.filter(x=>recent.has(x[0]));
  return [...fresh,...old].slice(0,batch).map(row=>[row[0],row[1],row[2],row[3],row[4],row[5],row[6]||'',{...(row[7]||{}),revisit:true}]);
 }
 async function getLinkRows(anchor,known,request=fetch){
  const u=new URL('https://www.sefaria.org/api/links/'+encodeURIComponent(anchor));
  u.searchParams.set('with_text','0');
  u.searchParams.set('with_sheet_links','0');
  u.searchParams.set('categories','Commentary,Midrash,Essay,Quoting Commentary,Hasidut,Kabbalah');
  const res=await request(u,{credentials:'omit',signal:AbortSignal.timeout(8500)});
  if(!res.ok)throw Error('Sefaria links unavailable');
  const data=await res.json();
  if(!Array.isArray(data))throw Error('Unexpected Sefaria links');
  return linkRows(data,anchor,known);
 }
 const api={anchorsForEdition,refKey,linkRows,revisitRows,getLinkRows};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TorahScrollContinuation=api;
})(typeof window==='undefined'?this:window);
