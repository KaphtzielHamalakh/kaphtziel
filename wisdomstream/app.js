'use strict';
const $=id=>document.getElementById(id);

const VIDEO_CACHE='kaphtziel-wisdomstream-wisdom-video-catalog-v2';
const VIDEO_PAGE_SIZE=200, VIDEO_CATALOG_CAP=5000;
function validatedVideos(input){
 if(!Array.isArray(input)||input.length>VIDEO_CATALOG_CAP)return null;
 const seen=new Set(), keep=[];
 for(const r of input){
  if(!r||typeof r.video_id!=='string'||!/^[A-Za-z0-9_-]{11}$/.test(r.video_id))return null;
  const id='video-'+r.video_id.toLowerCase();
  if(seen.has(id)||!['title','teacher','tradition','publisher'].every(k=>typeof r[k]==='string'&&r[k].trim()&&r[k].length<=250))return null;
  seen.add(id);
  keep.push({id,video:r.video_id,author:r.teacher,group:r.tradition,text:r.title,source:r.publisher,channel:r.publisher_url,kind:'Video teaching',url:'https://www.youtube.com/watch?v='+r.video_id});
 }
 return keep;
}
function readVideoCache(){
 try{const raw=localStorage.getItem(VIDEO_CACHE);return raw===null?null:validatedVideos(JSON.parse(raw));}catch{return null;}
}
// Editorial picks remain available beside the remote catalog and its cache.
const EDITORIAL_VIDEO_ITEMS=validatedVideos([
 {"video_id":"XUuAWWfWItY","title":"No Pain, No Gain? Tilopa Says Otherwise","teacher":"Dzongsar Khyentse Rinpoche","tradition":"Tibetan Buddhism","publisher":"Perfect Teacher 上師言教","publisher_url":"https://www.youtube.com/@myperfectteacher"},
 {"video_id":"Wl4n5ygeiWg","title":"No More Fear of Missing Out","teacher":"Dzongsar Khyentse Rinpoche","tradition":"Tibetan Buddhism","publisher":"Perfect Teacher 上師言教","publisher_url":"https://www.youtube.com/@myperfectteacher"},
 {"video_id":"-D4RJZytSI8","title":"Buddhism Isn’t About Escaping Life","teacher":"Dzongsar Khyentse Rinpoche","tradition":"Tibetan Buddhism","publisher":"Perfect Teacher 上師言教","publisher_url":"https://www.youtube.com/@myperfectteacher"},
 {"video_id":"KmZenRHWQbM","title":"One Powerful Thought Before You Say Goodbye","teacher":"Dzongsar Khyentse Rinpoche","tradition":"Tibetan Buddhism","publisher":"Perfect Teacher 上師言教","publisher_url":"https://www.youtube.com/@myperfectteacher"},
 {"video_id":"MH0elbPmVJI","title":"Confidently Help Others","teacher":"Dzongsar Khyentse Rinpoche","tradition":"Tibetan Buddhism","publisher":"Perfect Teacher 上師言教","publisher_url":"https://www.youtube.com/@myperfectteacher"}
]);
function withEditorialVideos(items){
 const existing=new Set(items.map(item=>item.id));
 return items.concat(EDITORIAL_VIDEO_ITEMS.filter(item=>!existing.has(item.id)));
}
let VIDEO_ITEMS=withEditorialVideos(readVideoCache()??validatedVideos(window.WISDOM_VIDEO_SNAPSHOT??[])??[]);
const videoSlots=new Set();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let videoFrame=0,videoActive=null,videoRequested=null,apiPromise=null,videoSerial=0;
function videoSchedule(){if(!videoFrame)videoFrame=requestAnimationFrame(videoScan);}
function youtubeAPI(){
 if(window.YT?.Player)return Promise.resolve(window.YT);
 if(apiPromise)return apiPromise;
 apiPromise=new Promise((resolve,reject)=>{
  let timer=setTimeout(()=>fail(),11000);
  const script=document.createElement('script');
  function fail(){clearTimeout(timer);script.remove();apiPromise=null;reject(new Error('YouTube player unavailable'));}
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(timer);resolve(window.YT);};
  script.src='https://www.youtube.com/iframe_api';script.async=true;script.onerror=fail;
  document.head.append(script);
 });
 return apiPromise;
}
function videoReset(){
 const active=videoActive;if(!active)return;
 videoActive=null;clearTimeout(active.timeout);
 try{active.player?.destroy();}catch{}
 active.slot.querySelector('.video-player-host')?.replaceChildren();
 active.slot.classList.remove('video-active');
 active.slot.querySelector('.video-sound').hidden=true;
}
function videoFail(active){
 if(videoActive!==active)return;
 active.slot.dataset.failed='yes';
 active.slot.querySelector('.video-message').textContent='Inline playback wasn’t available. Try again or open YouTube.';
 videoReset();
}
function playInPlace(slot){
 const stage=slot.querySelector('.video-stage'), host=slot.querySelector('.video-player-host');
 const active={slot,player:null,timeout:null};
 videoActive=active;
 slot.querySelector('.video-message').textContent='';
 active.timeout=setTimeout(()=>videoFail(active),14000);
 youtubeAPI().then(YT=>{
  if(videoActive!==active||!slot.isConnected)return;
  const iframe=document.createElement('iframe');
  const p=new URLSearchParams({autoplay:'0',enablejsapi:'1',playsinline:'1',controls:'1',cc_load_policy:'1',origin:location.origin});
  iframe.src='https://www.youtube.com/embed/'+slot.dataset.video+'?'+p;
  iframe.title='YouTube: '+slot.dataset.videoTitle;
  iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen=true;
  iframe.referrerPolicy='strict-origin-when-cross-origin';
  host.replaceChildren(iframe);
  active.player=new YT.Player(iframe,{events:{
   onReady(event){
    if(videoActive!==active)return;
    clearTimeout(active.timeout);
    const player=event.target;
    player.mute();
    slot.classList.add('video-active');
    slot.querySelector('.video-sound').hidden=false;
    slot.querySelector('.video-sound').textContent='Unmute';
    player.playVideo();
   },
   onError:()=>videoFail(active),
   onAutoplayBlocked:()=>{if(videoActive===active)slot.querySelector('.video-message').textContent='Tap Play on the video to watch.';}
  }});
 }).catch(()=>videoFail(active));
}
function videoScan(){
 videoFrame=0;
 if(document.hidden||tab!=='feed'||$('modal').open){videoRequested=null;videoReset();return;}
 let best=null,ratioBest=0;
 const top=$('home')?.closest('header')?.getBoundingClientRect().bottom||0;
 const bottom=document.querySelector('footer')?.getBoundingClientRect().top??innerHeight;
 for(const slot of videoSlots){
   if(!slot.isConnected){videoSlots.delete(slot);videoObserver?.unobserve(slot);continue;}
   if(slot.dataset.failed==='yes')continue;
   const r=slot.querySelector('.video-stage').getBoundingClientRect();
   if(r.width<200||r.height<200)continue;
   const ratio=Math.max(0,Math.min(r.bottom,bottom,innerHeight)-Math.max(0,r.top,top))/r.height;
   if(ratio>.55&&(!reduced.matches||slot===videoRequested)&&(ratio>ratioBest||slot===videoRequested)){
    best=slot;ratioBest=slot===videoRequested?2:ratio;
   }
 }
 if(!best){videoReset();return;}
 if(videoActive?.slot===best)return;
 if(videoRequested!==best)videoRequested=null;
 videoReset();playInPlace(best);
}
const videoObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(videoSchedule,{threshold:[0,.5,.55,1]}):null;
window.addEventListener('scroll',videoSchedule,{passive:true});
window.addEventListener('resize',videoSchedule);
window.addEventListener('pagehide',videoReset);
document.addEventListener('visibilitychange',videoSchedule);
reduced.addEventListener?.('change',videoSchedule);
function videoCard(c,live){
 const slot=el('div','video-slot');slot.dataset.video=c.video;slot.dataset.videoTitle=c.text;
 const stage=el('div','video-stage');
 const poster=el('img','video-poster');poster.alt='';poster.loading='lazy';poster.decoding='async';
 poster.referrerPolicy='no-referrer';poster.src='https://i.ytimg.com/vi/'+c.video+'/hqdefault.jpg';
 const cover=el('div','video-cover');
 const play=btn('Play here','small secondary',()=>{delete slot.dataset.failed;videoRequested=slot;stage.scrollIntoView({block:'center',behavior:'instant'});videoSchedule();});
 cover.append(play);
 stage.append(poster,cover,el('div','video-player-host'));
 const controls=el('div','video-controls');
 const source=el('a','small secondary','Watch on YouTube');source.href=c.url;source.target='_blank';source.rel='noopener';
 const sound=btn('Unmute','small secondary',()=>{
   if(videoActive?.slot!==slot||!videoActive.player)return;
   const player=videoActive.player;
   if(player.isMuted()){
    $('practiceAudio')?.pause();player.unMute();player.playVideo();sound.textContent='Mute';
   }else{player.mute();sound.textContent='Unmute';}
 });
 sound.classList.add('video-sound');sound.hidden=true;
 const msg=el('span','video-message');msg.setAttribute('role','status');
 controls.append(msg,sound,source);slot.append(stage,controls);
 if(live){
  videoSlots.add(slot);
  videoObserver?.observe(stage);
  videoSchedule();
 }else{play.hidden=true;}
 return slot;
}

const VIDEO_SPACING=6;
const fingerprintCache=new WeakMap();
function readingFingerprint(c){
 if(!c||c.video||c.art)return c?.id;
 if(fingerprintCache.has(c))return fingerprintCache.get(c);
 const t=(c.text||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 if(!t)return c.id;
 let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);
 const value='t:'+t.length+':'+(h>>>0).toString(36);fingerprintCache.set(c,value);return value;
}
const creatorKey=s=>(s??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function videoCreator(c){
 const channel=creatorKey(c.channel), publisher=creatorKey(c.source), teacher=creatorKey(c.author);
 if([channel,publisher,teacher].some(key=>key.includes('jayasara')||key.includes('jaya sara')))return 'samaneri jayasara';
 return teacher||channel||publisher||c.id;
}
function roundRobin(items,key){
 const shelves=new Map();
 for(const c of shuffled(items)){
  const k=key(c);
  if(!shelves.has(k))shelves.set(k,[]);
  shelves.get(k).push(c);
 }
 const ordered=[];let previous;
 while(shelves.size){
  const keys=shuffled([...shelves.keys()]);
  if(keys.length>1&&keys[0]===previous)[keys[0],keys[1]]=[keys[1],keys[0]];
  for(const k of keys){const q=shelves.get(k);ordered.push(q.pop());previous=k;if(!q.length)shelves.delete(k);}
 }
 return ordered;
}
function interleave(primary,secondary,preferredSpacing){
 if(!primary.length)return secondary;
 if(!secondary.length)return primary;
 // Spread media over the whole cycle rather than gathering unseen clips at its end.
 const out=[];let j=0;
 const spacing=Math.max(1,Math.min(preferredSpacing,Math.ceil(primary.length/secondary.length)));
 for(let i=0;i<primary.length;i++){
  out.push(primary[i]);
  if((i+1)%spacing===0&&j<secondary.length)out.push(secondary[j++]);
 }
 return out.concat(secondary.slice(j));
}
// Explicit reviewed holds and unmistakably unfinished sentence endings are excluded from automatic selection only.
// Source search and saved notebook records retain original IDs and content.
function completeReadingBoundary(c){
 return !c||Boolean(c.art)||Boolean(c.video)||typeof c.text!=='string'||!/[,;:]\s*[-–—]*\s*[”’"')\]]*\s*$/.test(c.text.trim());
}
function eligibleForDiscovery(c){return !!c&&c.discoveryEligible!==false&&completeReadingBoundary(c);}
function eligibleForReflection(c){return eligibleForDiscovery(c)&&c.reflectionEligible!==false;}
function mixForDiscovery(pool,recent,scoped=false){
 const rank=new Map(), textRank=new Map();
 let n=0;
 for(const id of recent){
  if(!rank.has(id))rank.set(id,n);
  const fingerprint=id.startsWith('t:')?id:readingFingerprint(byId.get(id));
  if(fingerprint&&!textRank.has(fingerprint))textRank.set(fingerprint,n);
  n++;
 }
 const ids=new Set(), fingerprints=new Set(), fresh=[], familiar=[];
 // Keep one stable representative of identical reading text, even when it has multiple IDs.
 for(const c of pool){
  if(!eligibleForDiscovery(c))continue;
  const fingerprint=readingFingerprint(c);
  if(ids.has(c.id)||fingerprints.has(fingerprint))continue;
  ids.add(c.id);fingerprints.add(fingerprint);
  const recency=Math.min(rank.get(c.id)??Infinity,textRank.get(fingerprint)??Infinity);
  if(recency===Infinity)fresh.push(c);else familiar.push({card:c,recency});
 }
 const readings=fresh.filter(c=>!c.video&&!c.art), art=fresh.filter(c=>c.art), clips=fresh.filter(c=>c.video);
 const balanced=scoped?roundRobin(readings,c=>creatorKey(c.author)||c.id):roundRobin(readings,c=>c.group);
 const newOrder=interleave(interleave(balanced,shuffled(art),4),roundRobin(clips,videoCreator),VIDEO_SPACING);
 // Every unread card precedes EVERY previously seen card (including video).
 // When the complete catalog has been explored, recycle least-recently seen first;
 // this avoids repeated openings even across launches and refreshes.
 return newOrder.concat(familiar.sort((a,b)=>b.recency-a.recency).map(x=>x.card));
}
async function refreshVideoLibrary(){
 const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),15000);
 try{
  const endpoint="https://hbzfcpuvolezsilokyev.supabase.co/rest/v1/wisdom_video_library?select=video_id,title,teacher,tradition,publisher,publisher_url&enabled=eq.true&order=video_id.asc";
  const raw=[];
  let complete=false;
  for(let offset=0;offset<=VIDEO_CATALOG_CAP;offset+=VIDEO_PAGE_SIZE){
   const response=await fetch(endpoint+"&limit="+VIDEO_PAGE_SIZE+"&offset="+offset,{headers:{apikey:"sb_publishable_jzVbSVZYJrukjwLALkOg9g_UiqNhZVf"},credentials:'omit',cache:'no-store',signal:controller.signal});
   if(!response.ok)return;
   const page=await response.json();
   if(!Array.isArray(page)||page.length>VIDEO_PAGE_SIZE)return;
   raw.push(...page);
   if(page.length<VIDEO_PAGE_SIZE){complete=true;break;}
  }
  if(!complete)return;
  const remote=validatedVideos(raw);
  if(remote===null)return;
  const incoming=withEditorialVideos(remote);
  try{localStorage.setItem(VIDEO_CACHE,JSON.stringify(raw));}catch{}
  if(JSON.stringify(incoming)===JSON.stringify(VIDEO_ITEMS))return true;
  VIDEO_ITEMS=incoming;
  reconcileCatalog();
  return true;
 }catch{return false;}finally{clearTimeout(timeout);}
}


// Public-only supplemental catalog; never send notes, account data, or local reading state.
const publicCardsURL='https://hbzfcpuvolezsilokyev.supabase.co/rest/v1/wisdom_cards';
const publicCardsKey="sb_publishable_jzVbSVZYJrukjwLALkOg9g_UiqNhZVf";
const publicPageSize=500, publicCatalogCap=100000;
let publicCards=[], publicCardIDs=new Set(), publicLoad=null, publicRevision=null;
const savedCardKey='wisdom-saved-public-card-v1';
const publicID=id=>typeof id==='string'&&/^[A-Za-z0-9_.:-]{1,140}$/.test(id)&&!['constructor','prototype','__proto__'].includes(id);
const safeSource=value=>{
 if(value===null||value==='')return true;
 if(typeof value!=='string'||value.length>3000)return false;
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}
};
function checkedPublicCard(row){
 const c=row?.card;
 if(!publicID(row?.card_id)||!c||typeof c!=='object'||Array.isArray(c)||c.id!==row.card_id||c.video||!['reading','art'].includes(row.kind)||Boolean(c.art)!==(row.kind==='art'))return null;
 for(const k of ['group','theme','text','author','source','kind'])if(typeof c[k]!=='string'||!c[k].trim()||c[k].length>(k==='text'?24000:2000))return null;
 for(const k of ['url','rightsURL','imageURL'])if(c[k]!==undefined&&!safeSource(c[k]))return null;
 if(c.inlineSvg!==undefined&&(typeof c.inlineSvg!=='string'||c.inlineSvg.length>32000||!/^\s*<svg\b/i.test(c.inlineSvg)))return null;
 if(c.art&&(typeof c.art!=='string'||!/^[\w./-]{1,128}$/.test(c.art)||c.art.startsWith('/')||c.art.split('/').some(p=>p==='.'||p==='..')))return null;
 for(const k of ['width','height'])if(c[k]!==undefined&&(!Number.isFinite(c[k])||c[k]<1||c[k]>20000))return null;
 for(const k of ['alt','title','credit'])if(c[k]!=null&&(typeof c[k]!=='string'||c[k].length>4000))return null;
 return c;
}
async function fetchPublicCards(signal, transport=fetch){
 const rows=[], seen=new Set();let cursor=null,total=null;
 for(let pages=0;pages<=Math.ceil(publicCatalogCap/publicPageSize);pages++){
  const q=new URLSearchParams({select:'card_id,kind,card',published:'eq.true',order:'card_id.asc',limit:String(publicPageSize)});
  if(cursor!==null)q.set('card_id','gt.'+cursor);
  const r=await transport(publicCardsURL+'?'+q,{headers:{apikey:publicCardsKey,...(cursor===null?{Prefer:'count=exact'}:{})},credentials:'omit',cache:'no-store',redirect:'error',signal});
  if(!r.ok)return null;
  if(cursor===null){
   const m=(r.headers.get('content-range')??'').match(/\/(\d+)$/);
   total=m?Number(m[1]):null;
   if(total===null||total>publicCatalogCap)return null;
  }
  const page=await r.json();
  if(!Array.isArray(page)||page.length>publicPageSize)return null;
  for(const row of page){
   const c=checkedPublicCard(row);if(!c||seen.has(c.id))return null;
   seen.add(c.id);rows.push(c);cursor=c.id;
  }
  if(rows.length>total)return null;
  if(page.length<publicPageSize)return rows.length===total?rows:null;
 }
 return null;
}
function composeCatalog(){
 const merged=new Map(window.STILL_CARDS.map(c=>[c.id,c]));
 for(const c of publicCards)merged.set(c.id,c);
 for(const c of VIDEO_ITEMS)if(!merged.has(c.id))merged.set(c.id,c);
 return [...merged.values()];
}
function restoredPublicSaves(){
 try{
  const raw=JSON.parse(localStorage.getItem(savedCardKey)||'[]');
  if(!Array.isArray(raw)||raw.length>2000)return [];
  return raw.map(checkedPublicCard).filter(Boolean);
 }catch{return [];}
}
function persistPublicSaves(){
 const snapshots=[];
 for(const id of Object.keys(shelf)){
  const c=byId.get(id);
  if(c&&(publicCardIDs.has(id)||!catalog.some(a=>a.id===id))&&!c.video)snapshots.push({card_id:id,kind:c.art?'art':'reading',card:c});
 }
 if(snapshots.length>2000)throw Error('Saved catalog limit');
 localStorage.setItem(savedCardKey,JSON.stringify(snapshots));
}
async function probePublicCards(signal, transport=fetch){
 const q=new URLSearchParams({select:'updated_at',published:'eq.true',order:'updated_at.desc,card_id.desc',limit:'1'});
 const r=await transport(publicCardsURL+'?'+q,{headers:{apikey:publicCardsKey,Prefer:'count=exact'},credentials:'omit',cache:'no-store',redirect:'error',signal});
 if(!r.ok)return null;
 const m=(r.headers.get('content-range')??'').match(/\/(\d+)$/);
 const count=m?Number(m[1]):null, page=await r.json();
 if(count===null||count>publicCatalogCap||!Array.isArray(page)||page.length!==(count?1:0))return null;
 const latest=page[0]?.updated_at??'';
 if(count&&(typeof latest!=='string'||!Number.isFinite(Date.parse(latest))))return null;
 return {count,token:count+':'+latest};
}
function refreshPublicCards(){
 if(publicLoad)return publicLoad;
 const abort=new AbortController(), timer=setTimeout(()=>abort.abort(),90000);
 publicLoad=(async()=>{
  try{
   const before=await probePublicCards(abort.signal);
   if(!before)return false;
   if(before.token===publicRevision)return true;
   const out=await fetchPublicCards(abort.signal);
   if(out===null||out.length!==before.count)return false;
   const after=await probePublicCards(abort.signal);
   if(!after||after.token!==before.token)return false;
   publicRevision=before.token;publicCards=out;publicCardIDs=new Set(out.map(c=>c.id));
   reconcileCatalog();
   return true;
  }catch{return false;}finally{clearTimeout(timer);publicLoad=null;}
 })();
 return publicLoad;
}

let catalog=composeCatalog();
const byId=new Map(catalog.map(c=>[c.id,c]));
for(const c of restoredPublicSaves())if(!byId.has(c.id))byId.set(c.id,c);
const STORE='kaphtziel-wisdomstream-stillwater-notebook-v1', batch=6;
const attrs={feed:'<path d="M3 5h18M3 12h18M3 19h18"/>',book:'<path d="M4 5h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM14 8a3 3 0 0 1 3-3h3v13h-3a3 3 0 0 0-3 3"/>',save:'<path d="M6 4h12v17l-6-4-6 4z"/>',share:'<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',spark:'<path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z"/>', pin:'<path d="m13 3 8 8-3 1-3 5-3-1-5 5-1-1 5-5-1-3 5-3z"/>',pen:'<path d="m4 16 12-12 4 4L8 20H4zM14 6l4 4"/>'};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+attrs[k]+'</svg>';
function el(tag,cls,t){const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n;}
// These assets are served by the original Stillwater library. Keep existing cards and credits.
const legacyArtFiles=new Set(["hevajra.jpg","mandala.svg","ripples.svg","artwork/met-37823.jpg","artwork/cma-154073.jpg","artwork/cma-153760.jpg","artwork/met-53205.jpg","artwork/cma-154395.jpg","artwork/cma-147569.jpg","artwork/cma-149682.jpg","artwork/cma-153737.jpg"]);
const museumImageHosts=new Set(['openaccess-cdn.clevelandart.org','images.metmuseum.org','api.digitale-sammlungen.de','ilanot.info']);
function makeArtwork(c,cls,lazy=false){
 const img=el('img',cls);
 img.alt=c.alt||c.source;
 if(lazy)img.loading='lazy';
 img.addEventListener('error',()=>{
   const fallback=el('p','sw-muted artwork-unavailable','Artwork couldn’t load.');
   if(c.url){const source=el('a',null,'View at the source');source.href=c.url;fallback.append(' ',source);}
   fallback.style.padding='.55rem .85rem';
   img.replaceWith(fallback);
 },{once:true});
 if(c.width&&c.height){
   img.width=c.width;img.height=c.height;
   img.style.height='auto';img.style.maxHeight='min(120vw, 36rem)';
   img.style.maxWidth='100%';img.style.objectFit='contain';
 }
 if(c.inlineSvg){
   // Studio art is prebuilt, bundled markup, rendered only as an image.
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(c.inlineSvg);
 }else if(c.imageURL){
   const url=new URL(c.imageURL);
   if(url.protocol==='https:'&&museumImageHosts.has(url.hostname)){
     img.referrerPolicy='no-referrer';img.src=url.href;
   }else{queueMicrotask(()=>img.dispatchEvent(new Event('error')));}
 }else{
   img.src=legacyArtFiles.has(c.art)
     ? new URL(c.art,'https://kaphtziel.com/stillwater/').href
     : new URL(c.art,document.baseURI).href;
 }
 return img;
}
function btn(label,cls,act,k){const n=el('button',cls);n.type='button';if(k)n.innerHTML=icon(k);n.append(document.createTextNode(label));n.addEventListener('click',act);return n;}
let scrollMore, readingObserver, feedFrame=0, cycleOrder=[], cycleIndex=0;
const PROGRESS='kaphtziel-wisdomstream-stillwater-feed-position-v1';
let lastRead='', readingOrder=null;
const DISCOVERY_HISTORY='kaphtziel-wisdomstream-wisdom-discovery-recent-v1', HISTORY_MAX=100000;
let discoveryHistory=[];
try{
 const records=JSON.parse(localStorage.getItem(DISCOVERY_HISTORY)||'[]');
 if(Array.isArray(records))discoveryHistory=[...new Set(records.filter(id=>typeof id==='string'&&id.length<200))].slice(0,HISTORY_MAX);
 
}catch{}
function rememberDiscovery(ids){
 if(!ids.length)return;
 const next=[...new Set([...ids.filter(id=>typeof id==='string').slice().reverse(),...discoveryHistory])].slice(0,HISTORY_MAX);
 if(next.length===discoveryHistory.length&&next.every((id,i)=>id===discoveryHistory[i]))return;
 discoveryHistory=next;
 try{localStorage.setItem(DISCOVERY_HISTORY,JSON.stringify(next));}
 catch{try{localStorage.setItem(DISCOVERY_HISTORY,JSON.stringify(next.slice(0,20000)));}catch{}}
}
function rememberSeen(cards){rememberDiscovery(cards.filter(Boolean).map(c=>c.id));}
try{lastRead=localStorage.getItem(PROGRESS)||'';}catch(e){}
const resumeId=lastRead;
const ORDER='kaphtziel-wisdomstream-stillwater-feed-order-v1', RESUME_ORDER='kaphtziel-wisdomstream-stillwater-resume-order-v2';
function shuffled(items){
 const out=items.slice();
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
function previousOrder(storageKey){
 try{const ids=JSON.parse(localStorage.getItem(storageKey)||'[]');return Array.isArray(ids)?ids.filter(id=>byId.has(id)):[];}catch(e){return [];}
}
function rememberOrder(order,storageKey=ORDER){
 try{localStorage.setItem(storageKey,JSON.stringify(order.map(c=>c.id)));}catch(e){}
}
function freshOrder(exclude=[]){
 return mixForDiscovery(catalog,new Set([...exclude.slice(0,batch),...discoveryHistory]));
}
const previous=previousOrder(ORDER);
const resumeOrder=previousOrder(RESUME_ORDER);
let C=freshOrder(previous);
rememberOrder(C);
function restoreOrder(ids){
 const known=new Set(ids);
 return [...ids.map(id=>byId.get(id)).filter(eligibleForDiscovery),...C.filter(c=>eligibleForDiscovery(c)&&!known.has(c.id))];
}
function showResume(){
 const row=$('feedResume'), next=byId.get(resumeId);
 row.replaceChildren();row.hidden=group!=='All'||!!$('feedSearch').value.trim();$('todayGate').hidden=row.hidden;
 if(row.hidden)return;
 const daily=$('todayGate'), start=btn('Read today’s passage','small primary',()=>{const today=dailyPassage();if(today)showGateCard(today,'Today’s passage');});
 daily.replaceChildren(el('strong',null,'One quiet moment'),el('p',null,'A passage for today, or pick up where you left off.'),start);

 if(eligibleForDiscovery(next))row.append(btn('Continue where you left off','small secondary',()=>{
   if(resumeOrder.length)C=restoreOrder(resumeOrder);
   const i=C.findIndex(c=>c.id===resumeId);
   if(i>=batch)C=[...C.slice(i),...C.slice(0,i)];
   rememberOrder(C);limit=Math.min(C.length,batch);
   renderFeed();
   focusCard(resumeId);
 }));
}
function watchReading(cards){
 if(typeof IntersectionObserver!=='function')return;
 if(!readingObserver)readingObserver=new IntersectionObserver(entries=>{
   if(tab!=='feed'||activeCatalogQuery())return;
   const candidates=entries.filter(e=>e.isIntersecting&&e.intersectionRect.height>=Math.min(e.boundingClientRect.height*.55,innerHeight*.5));
   if(!candidates.length)return;
   rememberDiscovery(candidates.map(e=>e.target.dataset.card).filter(Boolean));
   if(window.scrollY<150||group!=='All')return;
   const id=candidates.at(-1).target.dataset.card;if(byId.get(id)?.video||id===lastRead)return;
   lastRead=id;try{localStorage.setItem(PROGRESS,id);if(readingOrder!==C){rememberOrder(C,RESUME_ORDER);readingOrder=C;}}catch(e){}
 },{threshold:[.1,.25,.5,.62,.85]});
 for(const n of cards)readingObserver.observe(n);
}
let shelf={},storageOK=true,group='All',limit=batch,tab='feed',toastTime;
function validated(x){const out={};if(!x||typeof x!=='object'||Array.isArray(x))return out;for(const id of Object.keys(x)){const v=x[id];if(!byId.has(id)||!v||typeof v!=='object'||Array.isArray(v))continue;out[id]={note:typeof v.note==='string'?v.note.slice(0,4000):'',history: Array.isArray(v.history)?v.history.filter(h=>h&&typeof h.note==='string'&&Number.isFinite(h.at)).slice(0,30).map(h=>({note:h.note.slice(0,4000),at:h.at})):[], reflectedAt:Number.isFinite(v.reflectedAt)?v.reflectedAt:0,pin:v.pin===true,at:typeof v.at==='number'&&Number.isFinite(v.at)?Math.max(0,v.at):0};}return out;}
try{shelf=validated(JSON.parse(localStorage.getItem(STORE)||'{}'));}catch(e){storageOK=false;}
const count=()=>Object.keys(shelf).length;
function persist(){try{persistPublicSaves();localStorage.setItem(STORE,JSON.stringify(shelf));storageOK=true;return true;}catch(e){storageOK=false;return false;}}
function toast(message){clearTimeout(toastTime);$('status').textContent=message;toastTime=setTimeout(()=>$('status').textContent='',3000);}
function change(update,message){update();const ok=persist();syncButtons();if(tab==='notes')renderNotebook();toast(ok?message:'Kept for this session only. Export to keep a copy.');}
function saved(c){return Object.hasOwn(shelf,c.id);}
function keep(c){if(saved(c)){toast('Already in your notebook');return;}change(()=>shelf[c.id]={at:Date.now(),note:'',pin:false},'Saved to notebook');}
function remove(c){if(shelf[c.id]?.note){const part=document.createDocumentFragment();part.append(el('p',null,'This will also remove your note for this passage.'));part.append(btn('Remove passage','small primary',()=>{ $('modal').close();removeNow(c); }));return dialog('Remove from notebook?',part);}removeNow(c);}
function removeNow(c){change(()=>delete shelf[c.id],'Removed from notebook');}
function syncButtons(){for(const b of document.querySelectorAll('[data-save]')){const on=Object.hasOwn(shelf,b.dataset.save);b.classList.toggle('saved',on);b.setAttribute('aria-pressed',String(on));b.querySelector('span').textContent=on?'Saved':'Save';}$('tabNotes').querySelector('span').textContent=count()?'Notebook · '+count():'Notebook';}
function key(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
function matches(c,q,note=''){return key([c.group,c.author,c.source,c.text,c.kind,c.credit,note].join(' ')).includes(key(q));}
// Search the existing published catalog snapshot without sending query or notebook data.
const catalogSearchFields=new WeakMap();
const normalizedWords=value=>key(String(value??'')).replace(/[\u2018\u2019]/gu,"'").replace(/[^\p{L}\p{N}'-]+/gu,' ').trim();
function catalogSearchSpec(value){
 const phrase=normalizedWords(String(value??'').slice(0,160));
 return {phrase,words:[...new Set(phrase.split(/\s+/).filter(Boolean))]};
}
function searchableFields(c){
 let fields=catalogSearchFields.get(c);
 if(!fields){
  fields=[[c.title,24],[c.text,c.video?22:8],[c.author,16],[c.source,13],[c.group,6],[c.credit,3],[c.kind,3]].map(([text,weight])=>[normalizedWords(text),weight]).filter(([text])=>text);
  catalogSearchFields.set(c,fields);
 }
 return fields;
}
function catalogSearchScore(c,{phrase,words}){
 if(!words.length)return 0;
 const fields=searchableFields(c);
 let rank=0;
 for(const word of words){
  let best=0;
  for(const [field,weight] of fields){
   if(field===word)best=Math.max(best,weight*5);
   else if((' '+field+' ').includes(' '+word+' '))best=Math.max(best,weight*3);
   else if(field.includes(word))best=Math.max(best,weight);
  }
  if(!best)return 0;
  rank+=best;
 }
 if(words.length>1){
  for(const [field,weight] of fields)if(field.includes(phrase))rank+=weight*2;
 }
 return rank;
}
function searchCatalog(base,scope,query){
 const spec=catalogSearchSpec(query);
 if(!spec.words.length)return [];
 return base.filter(c=>scope==='All'||scope===c.group).map((card,index)=>({card,index,rank:catalogSearchScore(card,spec)}))
  .filter(result=>result.rank>0).sort((a,b)=>b.rank-a.rank||a.index-b.index).map(result=>result.card);
}
const activeCatalogQuery=()=>$('feedSearch').value.trim();
let searchTimer,searchDirty=false;
const catalogSearchPending=new Set(['reading','video']),catalogSearchFailed=new Set();
function redrawCatalogSearch(){
 if(!activeCatalogQuery()){searchDirty=false;return false;}
 if(tab!=='feed'||document.hidden||$('modal').open){searchDirty=true;return false;}
 searchDirty=false;renderFeed();return true;
}
function finishCatalogSearchSource(source,ok){
 catalogSearchPending.delete(source);
 if(ok===true)catalogSearchFailed.delete(source);else catalogSearchFailed.add(source);
 if(activeCatalogQuery())redrawCatalogSearch();
}
function renderScheduledCatalogSearch(){
 clearTimeout(searchTimer);
 if(!activeCatalogQuery()){limit=batch;renderFeed();return;}
 searchTimer=setTimeout(()=>{limit=batch;redrawCatalogSearch();},145);
}
let lastFilter;
function filtered(){
 const q=activeCatalogQuery(),base=group==='All'&&!q?C:catalog;
 if(lastFilter?.base===base&&lastFilter.group===group&&lastFilter.q===q)return lastFilter.result;
 const result=q?searchCatalog(base,group,q):group==='All'?base:mixForDiscovery(base.filter(c=>c.group===group),new Set(discoveryHistory),true);
 lastFilter={base,group,q,result};return result;
}
function reconcileCatalog(){
 const modalGate=$('modal').open&&$('dialogTitle').textContent==='Today’s passage'?$('dialogBody').querySelector('.random-gate .card'):null;
 const oldDaily=modalGate?byId.get(modalGate.dataset.card):null;
 catalog=composeCatalog();
 for(const c of catalog)byId.set(c.id,c);
 const newDaily=oldDaily?dailyPassage():null;
 if(oldDaily&&!newDaily)$('modal').close();
 else if(newDaily&&['id','text','credit','source','url','author','kind'].some(k=>newDaily[k]!==oldDaily[k]))showGateCard(newDaily,'Today’s passage');
 const root=$('feed'), q=activeCatalogQuery();
 const safeTop=tab==='feed'&&window.scrollY<=24&&!$('modal').open&&!document.activeElement?.closest('.card')&&!document.hidden;
 if(!q)for(const node of [...root.children]){const current=byId.get(node.dataset.card);if(current&&!eligibleForDiscovery(current))node.remove();}
 const prefix=!q&&!safeTop?[...root.children].map(n=>byId.get(n.dataset.card)).filter(eligibleForDiscovery):[];
 const scope=group==='All'?catalog:catalog.filter(c=>c.group===group);
 const shownIds=new Set(prefix.map(c=>c.id)), shownText=new Set(prefix.map(readingFingerprint));
 const tail=mixForDiscovery(scope.filter(c=>!shownIds.has(c.id)&&!shownText.has(readingFingerprint(c))),new Set(discoveryHistory),group!=='All');
 const result=prefix.concat(tail);
 lastFilter=null;cycleOrder=[];cycleIndex=0;
 C=group==='All'&&!q?result:freshOrder();
 if(group!=='All'&&!q)lastFilter={base:catalog,group,q:'',result};
 rememberOrder(C);
 renderFilters();
 if(q)redrawCatalogSearch();
 else if(safeTop){limit=batch;renderFeed();}
 else{
  // Existing displayed DOM nodes remain stable; the next batch uses the same prefix.
  limit=Math.max(prefix.length,Math.min(prefix.length+batch,result.length));
  if(tab==='feed'&&!$('modal').open&&!document.hidden)renderFeed({append:true});
 }
 if(tab==='notes')renderNotebook();
 if(safeTop&&location.hash.startsWith('#card='))openShared();
}
const glyphs={'All':'≋','Mishnah':'מ','Talmud':'ת','Kabbalah':'✡','Mussar':'מ','Early Buddhism':'◉','Mahāyāna':'✺','Tibetan Buddhism':'❖','Zen':'◯','Sufism':'☾','Vedanta':'ॐ','Poetry':'✒','Modern thinkers':'✦','Looking':'⊙'};
function glyph(type){return glyphs[type]||'•';}
function sourceLink(c){
 if(!c.url||!safeSource(c.url))return null;
 const anchor=el('a','source-link');anchor.href=c.url;anchor.target='_blank';anchor.rel='noopener noreferrer';
 anchor.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m10 14 4-4m-7 2-2 2a3.5 3.5 0 0 0 5 5l3-3m-2-8 3-3a3.5 3.5 0 0 1 5 5l-2 2"/></svg>';
 const host=new URL(c.url).hostname.replace(/^www[.]/,'');
 anchor.append(el('span',null,c.video?'Open on YouTube':(c.art||c.kind==='Manuscript source')?'View source':'Read source'),el('small',null,host));
 return anchor;
}
function card(c,mode='feed'){
 const n=el('article','card');n.dataset.theme=c.theme;n.dataset.card=c.id;n.tabIndex=-1;
 const head=el('header','post-header');
 const avatar=el('span','avatar',glyph(c.group));avatar.setAttribute('aria-hidden','true');
 const name=el('div','post-author');name.append(el('strong',null,c.author),el('span',null,c.group+' · '+c.kind));
 head.append(avatar,name);n.append(head);
 if(c.video)n.append(videoCard(c,mode==='feed'));
 if(c.art)n.append(makeArtwork(c,'artwork',true));
 const passage=el(c.kind==='Public-domain verse'||c.kind==='English rendering'||c.kind==='Original rendering'||c.kind==='Historical excerpt'?'blockquote':'p','passage',c.text);
 if(c.art)n.append(passage);else{const tile=el('div','quote-tile');tile.append(passage);n.append(tile);}
 const inner=el('div','card-inner');
 const actions=el('div','actions');const save=btn('','action',()=>saved(c)?remove(c):keep(c),'save');save.append(el('span',null,'Save'));save.dataset.save=c.id;
 const share=btn('Share','action',()=>shareCard(c),'share');
 if(mode==='notes'){const pinned=shelf[c.id]?.pin;const pin=btn(pinned?'Pinned':'Pin','action'+(pinned?' pin':''),()=>change(()=>shelf[c.id].pin=!pinned,pinned?'Unpinned':'Pinned to the top'),'pin');pin.setAttribute('aria-pressed',String(!!pinned));actions.append(btn('Reflection','action',()=>editNote(c),'pen'),pin,share,save);}
 else actions.append(btn('Reflect','action',()=>inlineReflect(c,n),'pen'),share,save);
 if(mode!=='related'&&!c.video&&eligibleForReflection(c))actions.append(btn('Sit with this','action',()=>sitWith(c),'spark'),btn('Follow the thread','action',()=>followThread(c)));
 inner.append(actions);
 const a=el('p','attribution');a.append(el('span','context',c.source));if(c.credit)a.append(el('span','context credit',c.credit));if(c.coherenceStatus==='archival-context-hold')a.append(el('span','context credit','Archived for source study; excluded from automatic passages.'));inner.append(a);
 const source=sourceLink(c);if(source)inner.append(source);
 if(mode==='notes'&&shelf[c.id]?.note)inner.append(el('p','note-preview sw-lines',shelf[c.id].note));
 if(mode==='notes'&&shelf[c.id]?.history?.length){const details=el('details','sw-history');details.append(el('summary',null,'Earlier reflections'));for(const h of shelf[c.id].history){details.append(el('p','sw-date',new Date(h.at).toLocaleDateString()),el('p','sw-lines',h.note));}inner.append(details);}
 n.append(inner);return n;
}
function renderFilters(){const n=$('filters');n.replaceChildren();for(const type of ['All','Looking',...new Set(catalog.map(c=>c.group).filter(g=>g!=='Looking'))]){const b=btn('','chip',()=>{group=type;limit=batch;lastFilter=null;if(group==='All'&&!activeCatalogQuery())C=freshOrder();syncFilters();renderFeed();});b.dataset.group=type;
 const mark=el('span','filter-mark',glyph(type));mark.setAttribute('aria-hidden','true');
 b.append(mark,el('span','filter-name',type==='All'?'For you':type==='Looking'?'Art':type));n.append(b);}syncFilters();}
function syncFilters(){for(const b of $('filters').children)b.setAttribute('aria-pressed',String(group===b.dataset.group));}
function endlessFeed(){return !$('feedSearch').value.trim()&&filtered().length>1;}
function nextCycleBatch(){
 const pool=group==='All'?catalog:catalog.filter(c=>c.group===group);
 if(!pool.length)return;
 if(cycleIndex>=cycleOrder.length){
  const tail=[...$('feed').children].slice(-batch).map(n=>n.dataset.card).filter(Boolean).reverse();
  cycleOrder=mixForDiscovery(pool,new Set([...tail,...discoveryHistory]),group!=='All');
  cycleIndex=0;
 }
 const fresh=cycleOrder.slice(cycleIndex,cycleIndex+batch).map(c=>card(c));
 cycleIndex+=fresh.length;
 $('feed').append(...fresh);watchReading(fresh);syncButtons();
}
function advanceFeed(end){
 if(tab!=='feed'||document.hidden||end!==$('feedEnd')||end.hidden)return;
 const list=filtered();
 if(!list.length)return;
 if(limit<list.length){limit=Math.min(limit+batch,list.length);renderFeed({append:true});}
 else if(endlessFeed()){nextCycleBatch();}
}
function watchFeedEnd(end){
 scrollMore?.disconnect();
 end.hidden=false;
 if(typeof IntersectionObserver==='function'){
  let observer=new IntersectionObserver(entries=>{
   if(observer!==scrollMore||!entries.some(e=>e.isIntersecting))return;
   observer.disconnect();
   advanceFeed(end);
   if(!end.hidden&&observer===scrollMore)observer.observe(end);
  },{rootMargin:'0px 0px 640px 0px'});
  scrollMore=observer;
  observer.observe(end);
 }else if(!feedFrame){
  feedFrame=requestAnimationFrame(()=>{
   feedFrame=0;
   if(!end.hidden&&end.getBoundingClientRect().top<=innerHeight+640)advanceFeed(end);
  });
 }
}
window.addEventListener('scroll',()=>{
 if(activeCatalogQuery()||typeof IntersectionObserver==='function'||feedFrame||$('feedEnd').hidden)return;
 watchFeedEnd($('feedEnd'));
},{passive:true});
function renderFeed({append=false}={}){
 const list=filtered(), root=$('feed'), end=$('feedEnd');scrollMore?.disconnect();scrollMore=null;
 if(!append){videoReset();readingObserver?.disconnect();root.replaceChildren();cycleOrder=[];cycleIndex=0;}
 showResume();
 const existing=root.children.length;
 const ready=list.slice(existing,limit);
 const fresh=ready.map(c=>card(c));root.append(...fresh);watchReading(fresh);
 if(!append&&tab==='feed'&&!activeCatalogQuery())rememberDiscovery(ready.map(c=>c.id));
 const searching=Boolean(activeCatalogQuery());
 const label=group==='All'?'Your feed':group==='Looking'?'Art':group;
 const scope=group==='All'?'':(' in '+label);
 const pending=catalogSearchPending.size?' · checking live catalog':catalogSearchFailed.size?' · available catalog only':'';
 $('feedLabel').textContent=searching?(list.length.toLocaleString()+(list.length===1?' result':' results')+scope+pending):label;$('surprise').disabled=!gateCandidates().length;
 end.replaceChildren();
 end.hidden=true;
 if(!list.length){
  end.hidden=false;
  end.append(el('p',null,searching&&catalogSearchPending.size?'Checking the live catalog…':searching?'No cards match. Try another word or clear the tradition filter.':'No cards in this tradition yet.'));
  return;
 }
 if(searching&&limit<list.length){
  end.hidden=false;
  const more=btn('Load more results','small secondary',()=>{
   const first=root.children.length;advanceFeed(end);
   root.children[first]?.focus({preventScroll:true});
  });
  end.append(more);
 }else if(!searching&&(limit<list.length||endlessFeed()))watchFeedEnd(end);
 syncButtons();
}
function renderNotebook(){
 const root=$('notebook'), q=$('noteSearch').value;root.replaceChildren();
 const today=Object.keys(shelf).filter(id=>shelf[id].note&&Date.now()-(shelf[id].reflectedAt||shelf[id].at)>=30*86400000).sort((a,b)=>(shelf[b].reflectedAt||shelf[b].at)-(shelf[a].reflectedAt||shelf[a].at))[0];
 const revisit=$('revisit');revisit.replaceChildren();revisit.hidden=!today||!!q.trim();if(!revisit.hidden){const c=byId.get(today);revisit.append(el('strong',null,'From your notebook'),el('p',null,'Revisit your reflection on '+c.author+' · '+c.source),btn('Revisit','small secondary',()=>editNote(c,true)));}
 const list=Object.keys(shelf).sort((a,b)=>Number(shelf[b].pin)-Number(shelf[a].pin)||shelf[b].at-shelf[a].at).map(a=>byId.get(a)).filter(c=>matches(c,q,[shelf[c.id].note,...(shelf[c.id].history||[]).map(h=>h.note)].join(' ')));
 $('noteCount').textContent=count()===1?'1 SAVED PASSAGE':count()+' SAVED PASSAGES';
 if(!list.length){const box=el('div','empty');box.append(el('h2',null,q?'No matching passages':'What stays with you goes here'),el('p',null,q?'Try a different word.':'Tap Save on any feed card, then find it here to add a reflection.'));if(!q)box.append(btn('Browse the feed','small primary',()=>switchTab('feed')));root.append(box);}
 else for(const c of list)root.append(card(c,'notes'));
 syncButtons();
}
function switchTab(next){const old=tab;tab=next;$('feedPage').hidden=next!=='feed';$('notesPage').hidden=next!=='notes';$('practicePage').hidden=next!=='practice';for(const [name,id] of [['feed','tabFeed'],['practice','tabPractice'],['notes','tabNotes']]){if(name===next)$(id).setAttribute('aria-current','page');else $(id).removeAttribute('aria-current');}if(next==='notes')renderNotebook();if(next==='feed'&&searchDirty)redrawCatalogSearch();if(old!==next)window.scrollTo(0,0);videoSchedule();}
function focusCard(id){const a=[...$('feed').children].find(n=>n.dataset.card===id);if(a){a.focus({preventScroll:true});a.scrollIntoView({behavior:'auto',block:'start'});}}
const GATE_HISTORY='kaphtziel-wisdomstream-wisdom-random-gate-v1';
let gateSeen=new Set(), lastGate;
try{
 const state=JSON.parse(localStorage.getItem(GATE_HISTORY)||'{}');
 if(Array.isArray(state.seen))gateSeen=new Set(state.seen.filter(id=>typeof id==='string'));
 if(typeof state.last==='string')lastGate=state.last;
}catch{}
let gateSource=null,gatePool=[];
function gateCandidates(){
 if(gateSource===catalog)return gatePool;
 gateSource=catalog;
 const unique=new Set();
 return gatePool=catalog.filter(c=>{
   if(c.art||c.video||typeof c.text!=='string'||!eligibleForReflection(c))return false;
   const key=c.text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
   if(!key||unique.has(key))return false;
   unique.add(key);return true;
 });
}
// The daily practice alternates modern teachers with the older traditions.
// Stable round-robin shelves keep authors diverse without repeating a passage
// before its pool has been exhausted (for a fixed catalog).
function dailyRotation(items,key){
 const shelves=new Map();
 const rank=id=>{let h=2166136261;for(const ch of id)h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0;};
 for(const c of items){const k=key(c);if(!shelves.has(k))shelves.set(k,[]);shelves.get(k).push(c);}
 const keys=[...shelves.keys()].sort();
 for(const q of shelves.values())q.sort((a,b)=>rank(a.id)-rank(b.id)||a.id.localeCompare(b.id));
 const result=[];let remaining=true;
 while(remaining){remaining=false;for(const k of keys){const q=shelves.get(k);if(q.length){result.push(q.shift());remaining=true;}}}
 return result;
}
function isModernReading(c){
 return c.group==='Modern thinkers'||['rabbi menachem mendel schneerson','thich nhat hanh'].includes(creatorKey(c.author));
}
// A short editorial schedule keeps all clients on the same local-day card.
// Afterwards, rotate the bundled approved snapshot; network-only additions
// remain discoverable but cannot reshuffle daily passages. New bundled voices
// can enter after this short freeze. A same-day pin survives reloads/updates.
const DAILY_EPOCH=Math.floor(Date.UTC(2026,11,29)/86400000);
const DAILY_FREEZE=["watts","sw-431c7a892e4c","sw-note-steiner-agency","sw-20261229-modern-hooks-action","ws-gospel-john-4-13-15","sw-99878b88e54b","threshold","sw-20261227-quran-39-53","ws-34998ed5ae627ec42c","remember","ws-48a7c4f927a5e4456c","ws-8852a28f69bccba619","recovery","ws-extragospel-truth-pages-35-36-fullness","bell","sw-20261229-modern-kornfield-tender","ws-01dbb0bf43094624c2","world","sw-20261229-modern-goldstein-tension","heart","lib-0-1-15","sw-20261229-modern-palmer-listening","tide","sw-d63a7fd1c9c7","sw-20261229-modern-pema-wake","sw-note-spiritualism-grief","ws-b922212260a5dca2f5","sw-20261229-modern-heschel-time","lib-4-49-13","lib-2-berakhot-58a"];
const DAILY_PIN_KEY='wisdom-daily-passage-pin-v1';
let dailyPin=null, dailyCatalogSource=null, dailyContext=null;
const dailyDay=now=>Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
const dailyMod=(n,b)=>((n%b)+b)%b;
function dailyEligible(c){
 return !!c&&!c.art&&!c.video&&typeof c.text==='string'&&!!c.text.trim()&&eligibleForReflection(c)&&c.credit!=='JPS 1917 English translation';
}
function dailyShelves(){
 if(dailyCatalogSource===catalog&&dailyContext)return dailyContext;
 dailyCatalogSource=catalog;
 const current=new Map(catalog.filter(dailyEligible).map(c=>[c.id,c]));
 const seen=new Set(), stable=[];
 for(const snapshot of window.STILL_CARDS){
   const c=current.get(snapshot.id);
   if(!dailyEligible(snapshot)||!c)continue;
   const fingerprint=snapshot.text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
   if(!fingerprint||seen.has(fingerprint))continue;
   seen.add(fingerprint);stable.push(snapshot);
 }
 const modern=dailyRotation(stable.filter(isModernReading),c=>creatorKey(c.author)||c.id).map(c=>current.get(c.id)).filter(isModernReading);
 const traditional=dailyRotation(stable.filter(c=>!isModernReading(c)),c=>c.group||c.id).map(c=>current.get(c.id)).filter(c=>!isModernReading(c));
 // Re-safety-check scheduled/pinned IDs directly, not through text-deduped
 // gateCandidate ordering, which another card with matching text could change.
 dailyContext={current,modern,traditional};return dailyContext;
}
function dailyPassage(now=new Date()){
 const day=dailyDay(now),offset=day-DAILY_EPOCH,modernDay=dailyMod(offset,3)===0;
 const actual=day===dailyDay(new Date()),{current,modern,traditional}=dailyShelves();
 const appropriate=c=>dailyEligible(c)&&isModernReading(c)===modernDay;
 if(actual){
   if(dailyPin?.day!==day){
     dailyPin=null;
     try{const p=JSON.parse(localStorage.getItem(DAILY_PIN_KEY)||'null');if(p?.day===day&&typeof p.id==='string')dailyPin=p;}catch{}
   }
   const pinned=dailyPin&&current.get(dailyPin.id);
   if(appropriate(pinned))return pinned;
 }
 const pickList=modernDay?modern:traditional;
 const opposite=modernDay?traditional:modern;
 let choice=offset>=0&&offset<DAILY_FREEZE.length?current.get(DAILY_FREEZE[offset]):null;
 if(!appropriate(choice)){
   const index=modernDay?Math.floor(offset/3):offset-Math.floor(offset/3)-1;
   let ordered=pickList;
   if(offset>=0){
     // Start with the remaining author shelves after the freeze. A revised
     // frozen/held date uses a stable eligible alternative, not a later slot.
     const frozen=new Set(DAILY_FREEZE);
     ordered=pickList.filter(c=>!frozen.has(c.id)).concat(pickList.filter(c=>frozen.has(c.id)));
   }
   const slot=offset>=DAILY_FREEZE.length?index-(modernDay?10:20):index;
   choice=ordered.length?ordered[dailyMod(slot,ordered.length)]:null;
   if(!choice)choice=[...current.values()].filter(appropriate).sort((a,b)=>a.id.localeCompare(b.id))[0]||opposite[0]||null;
 }
 if(actual&&choice){
   dailyPin={day,id:choice.id};
   try{localStorage.setItem(DAILY_PIN_KEY,JSON.stringify(dailyPin));}catch{}
 }
 return choice;
}
function drawGate(){
 const pool=gateCandidates();
 if(!pool.length)return;
 let fresh=pool.filter(c=>!gateSeen.has(c.id));
 if(!fresh.length){gateSeen.clear();fresh=pool.filter(c=>pool.length===1||c.id!==lastGate);}
 const choice=fresh[Math.floor(Math.random()*fresh.length)];
 gateSeen.add(choice.id);lastGate=choice.id;
 try{localStorage.setItem(GATE_HISTORY,JSON.stringify({seen:[...gateSeen],last:lastGate}));}catch{}
 return choice;
}
function openRandomGate(){const c=drawGate();if(c)showGateCard(c,'A passage for this moment',true);}
function showGateCard(c,title,another=false){
 c=byId.get(c.id)||c;
 const part=el('div','random-gate');
 const passage=card(c,'gate');
 const next=btn('Open another gate','small secondary',openRandomGate);
 part.append(passage,el('div','row random-gate-next'));
 if(another)part.lastElementChild.append(next);
 dialog(title,part);
 syncButtons();passage.focus({preventScroll:true});
}
function dialog(title,part){stopSit?.();stopSit=null;$('dialogTitle').textContent=title;$('dialogBody').replaceChildren(part);if(!$('modal').open)$('modal').showModal();}
function reflectionForm(c,finish,asNew=false){
 const f=el('form','sw-reflection'), l=el('label',null,'What did this bring up for you?');
 const t=el('textarea');t.maxLength=4000;t.required=true;t.value=asNew?'':shelf[c.id]?.note||'';t.placeholder='A line, a journal entry, or a poem…';l.append(t);
 const b=el('button','small primary','Save to Notebook');b.type='submit';
 const row=el('div','row');row.append(b,btn('Cancel','small secondary',finish));
 f.append(l,el('p','sw-muted','Private on this device unless you choose to share.'),row);
 f.addEventListener('submit',ev=>{ev.preventDefault();const note=t.value.trim();if(!note){t.setCustomValidity('Write a reflection first.');t.reportValidity();return;}const old=shelf[c.id]||{at:Date.now(),pin:false};let history=old.history||[];if(asNew&&old.note)history=[{note:old.note,at:old.reflectedAt||old.at||Date.now()},...history].slice(0,30);change(()=>shelf[c.id]={...old,history,note,reflectedAt:Date.now()},'Reflection saved to Notebook');finish();});
 t.addEventListener('input',()=>t.setCustomValidity(''));return {f,t};
}
function inlineReflect(c,n){const above=n.querySelector('.sw-reflection');if(above){above.querySelector('textarea').focus();return;}const trigger=document.activeElement;const {f,t}=reflectionForm(c,()=>{f.remove();if(trigger?.isConnected)trigger.focus();});n.querySelector('.card-inner').append(f);t.focus();}
function editNote(c,asNew=false){const part=el('div');if(asNew&&shelf[c.id]?.note)part.append(el('p','note-preview sw-lines',shelf[c.id].note));const {f,t}=reflectionForm(c,()=>$('modal').close(),asNew);part.append(f);dialog(asNew?'Add a new reflection':'Reflection',part);t.focus();}
function shareText(c){return c.text+'\n\n'+c.kind+' · '+c.author+' · '+c.source+(c.credit?'\n'+c.credit:'')+(c.url?'\n'+c.url:'')+'\n\nWisdom Stream card: SW-'+c.id;}
function deepLink(c){return 'https://kaphtziel.com/wisdomstream/#card='+encodeURIComponent(c.id);}
async function copy(text){try{await navigator.clipboard.writeText(text);toast('Copied');}catch(e){const part=el('div');const t=el('textarea');t.readOnly=true;t.value=text;part.append(el('p',null,'Select the text below to copy it.'),t);dialog('Copy passage',part);t.focus();t.select();}}
function shareCard(c){
 const panel=el('div'), row=el('div','row'), url=deepLink(c), note=shelf[c.id]?.note;
 const box=el('input');box.type='checkbox';
 if(note){const label=el('label','sw-check');label.append(box,document.createTextNode('Include my reflection'));panel.append(label);}
 const preview=el('textarea');preview.readOnly=true;preview.setAttribute('aria-label','Message preview');
 const txt=()=>(url?url+'\n\n':'')+shareText(c)+(box.checked&&note?'\n\nMy reflection:\n'+note:'');
 const sms=el('a','small secondary','Text'), mail=el('a','small secondary','Email');
 function update(){const value=txt();preview.value=value;const apple=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);if(value.length<1800){sms.href=(apple?'sms:&body=':'sms:?body=')+encodeURIComponent(value);mail.href='mailto:?subject='+encodeURIComponent('A passage from Wisdom Stream')+'&body='+encodeURIComponent(value);sms.hidden=mail.hidden=false;}else{sms.hidden=mail.hidden=true;}}
 box.onchange=update;update();
 if(typeof navigator.share==='function')row.append(btn('Share…','small primary',async()=>{try{await navigator.share({title:'Wisdom Stream · '+c.author,text:txt()});}catch(err){if(err.name!=='AbortError')toast('Use Copy to share your message.');}}));
 row.append(sms,mail,btn('Copy message','small secondary',()=>copy(txt())));
 if(url)row.append(btn('Copy card link','small secondary',()=>copy(url)));
 panel.append(preview,row,el('p','sw-muted','A card link contains only the card. Reflection text is included only if you select it above. For long messages, use Share or Copy.'));
 dialog(note?'Send a reflection':'Share passage',panel);
}
function parseCode(input){
 let str=input.trim();const m=str.match(/(?:\bSW-|#card=)([a-z][a-z0-9-]*)\b/i);const id=(m?m[1]:str).toLowerCase();return byId.get(id);
}
function promptImport(){
 const f=el('form'), l=el('label',null,'Paste the card code, link, or shared message.'), t=el('input'), msg=el('p'), b=el('button','small primary','Add to notebook');l.htmlFor='shareInput';t.id='shareInput';t.type='text';t.autocapitalize='none';t.placeholder='SW-tarfon';b.type='submit';msg.setAttribute('role','status');f.append(l,t,b,msg);
 f.addEventListener('submit',ev=>{ev.preventDefault();const c=parseCode(t.value);if(!c){msg.textContent='That card code isn’t in this version of Wisdom Stream.';return;} $('modal').close();keep(c);});dialog('Add a shared card',f);t.focus();
}
function openShared(){
 if(!location.hash.startsWith('#card='))return;
 const c=parseCode(location.hash);if(!c)return;
 const part=el('div');
 if(c.art)part.append(makeArtwork(c,'artwork'));
 if(c.video)part.append(videoCard(c,false));
 part.append(el('blockquote','passage',c.text));
 const attribution=el('p','attribution');
 attribution.append(el('span','context',c.kind+' · '+c.author+' · '+c.source));
 if(c.credit)attribution.append(el('span','context credit',c.credit));
 if(c.coherenceStatus==='archival-context-hold')attribution.append(el('span','context credit','Archived for source study; excluded from automatic passages.'));
 part.append(attribution);
 const source=sourceLink(c);if(source)part.append(source);
 const actions=el('div','row');
 actions.append(btn('Save to notebook','small primary',()=>{$('modal').close();keep(c);switchTab('notes');},'save'),btn('Share','small secondary',()=>shareCard(c),'share'),btn('Reflect','small secondary',()=>editNote(c),'pen'));
 if(!c.video&&eligibleForReflection(c))actions.append(btn('Sit with this','small secondary',()=>sitWith(c),'spark'),btn('Follow the thread','small secondary',()=>followThread(c)));
 part.append(actions);
 dialog(c.video?'A shared video':c.art?'Shared artwork':'A shared passage',part);
}
function exportBackup(){

 const blob=new Blob([JSON.stringify({app:'Stillwater',version:1,entries:shelf},null,2)],{type:'application/json'}), url=URL.createObjectURL(blob), a=el('a');
 a.href=url;a.download='Wisdom-Stream-notebook-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Notebook backup created');
}
async function importBackup(){
 const f=$('importFile').files[0];$('importFile').value='';if(!f)return;
 try{if(f.size>1000000)throw 0;const obj=JSON.parse(await f.text());if(obj?.app!=='Stillwater'||obj?.version!==1||!obj.entries||typeof obj.entries!=='object'||Array.isArray(obj.entries))throw 0;const incoming=validated(obj.entries);const fresh=Object.keys(incoming).filter(id=>!Object.hasOwn(shelf,id));if(!fresh.length){toast('No new passages in this backup');return;}change(()=>{for(const id of fresh)shelf[id]=incoming[id];},'Added '+fresh.length+' from backup');}catch(e){toast('Choose a valid notebook backup');}
}
function followThread(origin){
 const part=el('div','sw-thread'), related=window.stillwaterRelated?.(origin,[...byId.values()].filter(eligibleForReflection))||[];
 part.append(el('p','sw-muted','Read the original beside another perspective. What changes when you read them together?'));
 const compare=el('div','sw-compare'), initial=card(origin,'related'), next=el('div','sw-related-next');
 compare.append(initial,next);
 if(related.length){
   const options=el('div','row sw-related-options');options.setAttribute('aria-label','Related passages');
   for(const {card:c,theme} of related){const b=btn(c.group+' · '+c.author,'small secondary',()=>select(c,theme,b));b.setAttribute('aria-pressed','false');options.append(b);}
   function select(c,theme,b){[...options.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));next.replaceChildren(el('p','sw-muted','Shared thread: '+theme),card(c,'related'));syncButtons();}
   part.append(options,compare);select(related[0].card,related[0].theme,options.firstChild);
 }else{part.append(initial,el('p','sw-muted','There isn’t a close companion passage for this card yet.'));}
 dialog('Follow the thread',part);syncButtons();
}
function sitWith(c){
 const data=window.StillwaterPracticeData||{}, practices=data.practices||[], tracks=data.tracks||[];
 const part=el('section','sw-sit'), still=el('div','sw-still'+(c.art?' sw-sit-art':''));
 if(!c.art){const lotus=el('img','sw-lotus');lotus.src='./quiet-lotus.svg?v=1';lotus.alt='';lotus.width=700;lotus.height=280;still.append(lotus);}
 if(c.art)still.append(makeArtwork(c));
 still.append(el('blockquote','passage',c.text),el('p','sw-muted',c.author+' · '+c.source));part.append(still);
 if(!practices.length){part.append(el('p',null,'Try a quiet minute with this passage. Read slowly and notice which words stay with you.'));dialog('Sit with this',part);return;}
 const settings=el('div','sw-setup'), practice=el('select'), track=el('select'), pl=el('label',null,'Practice'), tl=el('label',null,'Background audio');
 pl.append(practice);tl.append(track);
 practices.forEach(p=>{const o=el('option',null,p.title+' · '+p.steps.reduce((a,b)=>a+b.seconds,0)+' sec');o.value=p.id;practice.append(o);});
 const wanted=c.art?'look-slowly':'sit-with-a-line';if(practices.some(p=>p.id===wanted))practice.value=wanted;
 const silent=el('option',null,'Silence');silent.value='';track.append(silent);
 const chakraAudio=window.StillwaterChakraAudio;
 const chakra=el('optgroup'), attune=el('optgroup');chakra.label='Chakra bowls · Wisdom Stream originals';attune.label='From Attune';
 chakraAudio?.tracks.forEach(({id,title})=>{const o=el('option',null,title);o.value='chakra:'+id;chakra.append(o);});
 tracks.filter(t=>t.url).forEach(({title,url})=>{const o=el('option',null,title);o.value=url;attune.append(o);});
 if(chakra.children.length)track.append(chakra);if(attune.children.length)track.append(attune);
 settings.append(pl,tl);const audioCredit=el('p','sw-muted');const desc=el('p','sw-muted');const instruction=el('p','sw-instruction'), stamp=el('p','sw-muted sw-clock'), sound=el('p','sw-muted');instruction.setAttribute('aria-live','polite');sound.setAttribute('role','status');
 const audio=el('audio');audio.loop=true;audio.preload='none';audio.volume=.35;
 const row=el('div','row');let mode='idle', interval, elapsed=0, last=0, active, endAt=0, stepBefore=-1, audioRun=0;
 const pick=()=>practices.find(p=>p.id===practice.value)||practices[0];
 function pauseAudio(){audioRun++;audio.pause();}
 function playAudio(){if(!audio.getAttribute('src'))return;const token=++audioRun;audio.play().catch(()=>{if(token===audioRun&&mode==='running')sound.textContent='Audio couldn’t play. Your practice can continue in silence.';});}
 function cleanup(){clearInterval(interval);pauseAudio();audio.removeAttribute('src');audio.load();}
 function reset(){clearInterval(interval);pauseAudio();audio.removeAttribute('src');mode='idle';stamp.textContent='';instruction.textContent='';sound.textContent='';stepBefore=-1;elapsed=0;practice.disabled=track.disabled=false;desc.textContent=pick().description;controls();}
 function controls(){row.replaceChildren();if(mode==='idle')row.append(btn('Begin practice','small primary',begin));if(mode==='running')row.append(btn('Pause','small secondary',pause),btn('End practice','small secondary',complete));if(mode==='paused')row.append(btn('Resume','small primary',resume),btn('End practice','small secondary',complete));if(mode==='done')row.append(btn('Write a reflection','small primary',()=>editNote(c,saved(c)&&!!shelf[c.id]?.note),'pen'),btn('Sit again','small secondary',reset));}
 function begin(){if(mode!=='idle')return;active=pick();endAt=active.steps.reduce((a,b)=>a+b.seconds,0)*1000;practice.disabled=track.disabled=true;$('practiceAudio')?.pause();if(track.value){const src=track.value.startsWith('chakra:')?chakraAudio?.urlFor(track.value.slice(7)):track.value;if(src)audio.src=src;else sound.textContent='Audio unavailable. Your practice can continue in silence.';}resume();}
 function resume(){mode='running';last=performance.now();controls();playAudio();tick();if(mode==='running')interval=setInterval(tick,250);}
 function pause(){if(mode!=='running')return;tick();if(mode==='done')return;mode='paused';clearInterval(interval);pauseAudio();controls();}
 function complete(){clearInterval(interval);pauseAudio();mode='done';instruction.textContent='Take one more unhurried moment before you move on.';stamp.textContent='Practice ended';controls();}
 function tick(){const now=performance.now();elapsed+=now-last;last=now;if(elapsed>=endAt){complete();return;}let until=0;const i=active.steps.findIndex(s=>(until+=s.seconds*1000)>elapsed);if(i!==stepBefore){instruction.textContent=active.steps[i].text;stepBefore=i;}const left=Math.ceil((endAt-elapsed)/1000);stamp.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' remaining';}
 practice.onchange=()=>{desc.textContent=pick().description;};
 track.onchange=()=>{const choice=tracks.find(t=>t.url===track.value);audioCredit.replaceChildren();if(choice?.source){const a=el('a',null,choice.credit||'Original track');a.href=choice.source;a.target='_blank';a.rel='noopener noreferrer';audioCredit.append(a);}};
 audio.onerror=()=>{if(track.value&&mode==='running')sound.textContent='Audio couldn’t load. Your practice can continue in silence.';};
 part.append(settings,audioCredit,desc,instruction,stamp,sound,audio,row);dialog('Sit with this',part);stopSit=cleanup;reset();
}

function about(){
 const part=el('div');
 part.append(el('p',null,'A continuing feed of sourced passages, sacred art, teacher videos and quiet practices. Follow the source link to explore a teaching in context.'),el('p',null,'Your notebook stays in this browser and doesn’t sync automatically. Export it to make a backup or move it to another device.'),el('p',null,'On iPhone, choose Share → Add to Home Screen in Safari.'));
 const p=el('p');const support=el('a',null,'Privacy and support');support.href='./support.html#privacy';p.append(support);part.append(p);
 if(!storageOK)part.append(el('p','callout','Browser storage is blocked right now. Export anything you want to keep.'));
 dialog('About Wisdom Stream',part);
}
$('tabFeed').innerHTML=icon('feed')+'<span>Feed</span>';$('tabNotes').innerHTML=icon('book')+'<span>Notebook</span>';
$('tabFeed').onclick=()=>{switchTab('feed');videoSchedule();};$('tabNotes').onclick=()=>switchTab('notes');$('home').onclick=()=>{switchTab('feed');window.scrollTo(0,0);};$('info').onclick=about;
$('surprise').innerHTML=icon('spark')+'Open a Gate';$('surprise').onclick=openRandomGate;
$('feedSearch').addEventListener('compositionend',renderScheduledCatalogSearch);
 $('feedSearch').oninput=event=>{if(!event.isComposing)renderScheduledCatalogSearch();};
 $('noteSearch').oninput=renderNotebook;
$('close').onclick=()=>$('modal').close();$('export').onclick=exportBackup;$('importCode').onclick=promptImport;$('importFile').onchange=importBackup;
window.addEventListener('hashchange',openShared);
let stopSit=null;
new MutationObserver(videoSchedule).observe($('modal'),{attributes:true,attributeFilter:['open']});
$('modal').addEventListener('close',()=>{if(!$('modal').open){stopSit?.();stopSit=null;if(searchDirty)redrawCatalogSearch();}});
function freshFeed(explicit=false){
 if(tab!=='feed'||$('modal').open||document.hidden)return false;
 if(!explicit&&(window.scrollY>24||group!=='All'||$('feedSearch').value.trim()||document.activeElement?.closest('.card')))return false;
 if(activeCatalogQuery()){if(explicit){void refreshPublicCards().then(ok=>finishCatalogSearchSource('reading',ok));}return true;}
 const previous=[...$('feed').children].map(node=>node.dataset.card).filter(Boolean);
 rememberDiscovery(previous.slice(0,batch));
 C=freshOrder([...previous,...C.map(c=>c.id)]);rememberOrder(C);lastFilter=null;limit=batch;
 renderFeed();window.scrollTo(0,0);
 if(explicit)toast('Feed refreshed');
 if(explicit){void refreshPublicCards().then(ok=>finishCatalogSearchSource('reading',ok));void refreshVideoLibrary().then(ok=>finishCatalogSearchSource('video',ok));}
 return true;
}
$('freshMix').addEventListener('click',()=>freshFeed(true));
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)hiddenAt=Date.now();
 else if(hiddenAt&&Date.now()-hiddenAt>60000)freshFeed();
});
function installFeedPull(surface,canPull,refresh){
 let start=null;
 const blocked='a,button,input,select,textarea,label,dialog,iframe,video,audio,[contenteditable],[role="button"],.chips';
 function reset(){start=null;}
 function offsets(t){return {dx:Math.abs(t.clientX-start.x),dy:t.clientY-start.y};}
 surface.addEventListener('touchstart',e=>{
  reset();
  if(e.touches.length!==1||!canPull()||e.target.closest?.(blocked))return;
  const t=e.touches[0];
  if(t.clientX<24||t.clientX>window.innerWidth-24)return;
  start={id:t.identifier,x:t.clientX,y:t.clientY,locked:false};
 },{passive:true});
 // Reset even if a second finger lands outside the feed.
 window.addEventListener('touchstart',e=>{if(e.touches.length!==1)reset();},{passive:true});
 surface.addEventListener('touchmove',e=>{
  if(!start)return;
  if(!canPull()||e.touches.length!==1||e.touches[0].identifier!==start.id){reset();return;}
  const {dx,dy}=offsets(e.touches[0]);
  if(dx>42||dy < -8||(!start.locked&&dx>8&&dx>=Math.abs(dy))){reset();return;}
  if(!start.locked&&(dy<10||dy<dx*1.5))return;
  if(!e.cancelable){reset();return;} // Browser already owns this scroll.
  start.locked=true;
  e.preventDefault();
 },{passive:false});
 surface.addEventListener('touchcancel',reset,{passive:true});
 surface.addEventListener('touchend',e=>{
  const t=e.changedTouches[0];
  const pulled=start?.locked&&e.touches.length===0&&t?.identifier===start.id&&canPull();
  const qualified=pulled&&t.clientY-start.y>=82&&Math.abs(t.clientX-start.x)<42;
  reset();
  if(qualified)refresh();
 },{passive:true});
}
installFeedPull($('feedPage'),()=>tab==='feed'&&!$('modal').open&&!document.hidden&&Math.abs(window.scrollY)<5&&((window.visualViewport?.scale??1)<1.05)&&!document.activeElement?.matches('input,select,textarea,[contenteditable]'),()=>freshFeed(true));
rememberDiscovery(C.slice(0,batch).map(c=>c.id));
renderFilters();renderFeed();openShared();void refreshVideoLibrary().then(ok=>finishCatalogSearchSource('video',ok));void refreshPublicCards().then(ok=>finishCatalogSearchSource('reading',ok));
