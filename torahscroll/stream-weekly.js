'use strict';
const $=s=>document.querySelector(s);
const get=(k,v)=>{try{return JSON.parse(localStorage.getItem('torahscroll:'+k))??v}catch{return v}};
const put=(k,v)=>{try{localStorage.setItem('torahscroll:'+k,JSON.stringify(v))}catch{}};
const safeURL=(x,base)=>{try{const u=new URL(x,base);if(u.protocol==='https:'||(base&&u.origin===location.origin&&u.protocol==='http:'))return u}catch{}return null};
const clean=(x,n=240)=>typeof x==='string'?x.trim().slice(0,n):'';
const PARSHA_ALIASES={mikeitz:'miketz',shmot:'shemot',vaera:'vaera',vaeira:'vaera',vaychi:'vayechi',vayehi:'vayechi'};
function parshaSlug(x){const k=clean(x).replace(/^parashat\s+/i,'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'');return PARSHA_ALIASES[k]||k}
function parshaNames(e){const names=e.title.replace(/^Parashat\s+/i,'').split(/\s+[-–—]\s+|[-–—]/);return new Set([parshaSlug(e.title),...names.map(parshaSlug)])}
const KINDS={commentary:'Commentary',text:'Torah',video:'Video',image:'Art',audio:'Audio',reflection:'Teaching'};
const YT_ID=/^[A-Za-z0-9_-]{11}$/;
const srcHosts=new Set(['www.sefaria.org','sefaria.org']); // only commentary origin IDs are used to deduplicate familiar entries
let catalogByParsha=new Map(),catalogReady=false;
const continuator=window.TorahScrollContinuation;
const newContinuation=key=>({key,anchors:[],index:0,working:false,buffer:[],extra:[],intro:[],replays:[],retryAfter:0,round:0});
let movement=newContinuation('');
function catalogRow(c){
 if(!c||typeof c!=='object'||!Object.hasOwn(KINDS,c.type))return null;
 const id=clean(c.id,100), name=parshaSlug(c.parsha), title=clean(c.title,180), source=clean(c.sourceRef,240), url=safeURL(c.sourceUrl), type=KINDS[c.type];
 if(!/^[a-zA-Z0-9][a-zA-Z0-9_.:-]*$/.test(id)||!name||!title||!source||!url)return null;
 const body=clean(c.excerpt,900), translation=clean(c.translation,16000), tradition=clean(c.tradition,90), era=clean(c.era,80), attribution=clean(c.attribution,260), license=clean(c.license,260);
 if(c.type==='commentary'&&(!body||!tradition||!attribution||!license))return null;
 if((id.startsWith('ts-linked-')&&c.editorialStatus!=='reviewed')||/^Linked to .+Read the source on Sefaria\.?$/is.test(body)||/citation and link only/i.test(license)||(/no edition text reproduced/i.test(license)&&c.editorialStatus!=='reviewed'))return null;
 const teacher=clean(c.teacher,140), seasonal=clean(c.seasonal,80), translationKind=clean(c.translationKind,55);
 const requested=clean(c.rendering,60).toLowerCase();
 const rendering=['translation','paraphrase','reflection'].includes(requested)?requested:/paraphrase|summary/i.test(license)?'paraphrase':c.type==='commentary'?'rendering':'';
 const translationUrl=typeof c.translationUrl==='string'?safeURL(c.translationUrl)?.href:'';
 const media={translation,translationUrl,tradition,era,attribution,license,portion:name,portionDisplay:clean(c.parsha,65).replace(/(^|[ -])([a-z])/g,(m,sep,ch)=>sep+ch.toUpperCase()),teacher,rendering,seasonal,translationKind};
 if(c.type==='video'&&YT_ID.test(c.videoId||'')){media.videoId=c.videoId;media.language=c.language==='he'?'Hebrew':'';} 
 if(c.type==='image'){
  const img=safeURL(c.imageUrl,location.href);
  if(!img||!attribution||!license||!(img.origin===location.origin||img.hostname==='upload.wikimedia.org'||img.hostname==='thumb.wikimedia.org'||img.hostname==='images.metmuseum.org'||img.hostname==='iiif.micr.io'||(img.hostname==='collectionapi.metmuseum.org'&&img.pathname.startsWith('/api/collection/v1/iiif/'))))return null;
  media.imageUrl=img.href;media.imageAlt=clean(c.imageAlt,320)||title;
 }
 return {parsha:name,row:[id,type,title,body,source,url.href,clean(c.hebrew,16000),media]};
}
function indexCatalog(payload){
 if(!payload||payload.schemaVersion!==1||!Array.isArray(payload.cards)||payload.cards.length>20000)throw Error('Unexpected TorahScroll catalog');
 const groups=new Map(), seen=new Set();
 for(const entry of payload.cards){const item=catalogRow(entry);if(!item||seen.has(item.row[0]))continue;seen.add(item.row[0]);if(!groups.has(item.parsha))groups.set(item.parsha,[]);groups.get(item.parsha).push(item.row);}
 return groups;
}
async function loadCatalog(){
 try{
  const res=await fetch(new URL('./data/torahscroll-catalog.json',location.href),{cache:'no-cache',signal:AbortSignal.timeout(10000)});
  if(!res.ok)throw Error('Catalog response');
  catalogByParsha=indexCatalog(await res.json());
  if(edition)cards=selectCards(edition);
  if(edition||$('#search').value.trim())render(true);
 }catch(e){console.info('TorahScroll: using bundled weekly cards.')}
 finally{catalogReady=true;openSharedCard();requestAnimationFrame(autofillIfNear);}
}
let calendar=get('locale','off')==='on'?'on':'off', saved=get('saved',{}), filter='All', per=8, edition=null, cards=[], serial=0;
if(!saved||typeof saved!=='object'||Array.isArray(saved))saved={};
let notes=get('notes-v1',{});
if(!notes||typeof notes!=='object'||Array.isArray(notes))notes={};
// Selected Hebcal calendar API fields, 2026-12-12 through 2028-01-15; CC BY 4.0.
// Source and credit: https://www.hebcal.com/home/195/jewish-calendar-rest-api
const fallback={
 off:[
  {"date":"2026-12-12","title":"Parashat Miketz","hebrew":"פרשת מקץ","link":"https://hebcal.com/s/5787/10?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 41:1-41:14","2":"Genesis 41:15-41:38","3":"Genesis 41:39-41:52","4":"Genesis 41:53-42:18","5":"Genesis 42:19-43:15","6":"Genesis 43:16-43:29","7":"Genesis 43:30-44:17","torah":"Genesis 41:1-44:17; Numbers 7:54-8:4"}},
  {"date":"2026-12-19","title":"Parashat Vayigash","hebrew":"פרשת ויגש","link":"https://hebcal.com/s/5787/11?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 44:18-44:30","2":"Genesis 44:31-45:7","3":"Genesis 45:8-45:18","4":"Genesis 45:19-45:27","5":"Genesis 45:28-46:27","6":"Genesis 46:28-47:10","7":"Genesis 47:11-47:27","torah":"Genesis 44:18-47:27"}},
  {"date":"2026-12-26","title":"Parashat Vayechi","hebrew":"פרשת ויחי","link":"https://hebcal.com/s/5787/12?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 47:28-48:9","2":"Genesis 48:10-48:16","3":"Genesis 48:17-48:22","4":"Genesis 49:1-49:18","5":"Genesis 49:19-49:26","6":"Genesis 49:27-50:20","7":"Genesis 50:21-50:26","torah":"Genesis 47:28-50:26"}},
  {"date":"2027-01-02","title":"Parashat Shemot","hebrew":"פרשת שמות","link":"https://hebcal.com/s/5787/13?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 1:1-1:17","2":"Exodus 1:18-2:10","3":"Exodus 2:11-2:25","4":"Exodus 3:1-3:15","5":"Exodus 3:16-4:17","6":"Exodus 4:18-4:31","7":"Exodus 5:1-6:1","torah":"Exodus 1:1-6:1"}},
  {"date":"2027-01-09","title":"Parashat Vaera","hebrew":"פרשת וארא","link":"https://hebcal.com/s/5787/14?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 6:2-6:13","2":"Exodus 6:14-6:28","3":"Exodus 6:29-7:7","4":"Exodus 7:8-8:6","5":"Exodus 8:7-8:18","6":"Exodus 8:19-9:16","7":"Exodus 9:17-9:35","torah":"Exodus 6:2-9:35; Numbers 28:9-15"}},
  {"date":"2027-01-16","title":"Parashat Bo","hebrew":"פרשת בא","link":"https://hebcal.com/s/5787/15?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 10:1-10:11","2":"Exodus 10:12-10:23","3":"Exodus 10:24-11:3","4":"Exodus 11:4-12:20","5":"Exodus 12:21-12:28","6":"Exodus 12:29-12:51","7":"Exodus 13:1-13:16","torah":"Exodus 10:1-13:16"}},
  {"date":"2027-01-23","title":"Parashat Beshalach","hebrew":"פרשת בשלח","link":"https://hebcal.com/s/5787/16?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 13:17-14:8","2":"Exodus 14:9-14:14","3":"Exodus 14:15-14:25","4":"Exodus 14:26-15:26","5":"Exodus 15:27-16:10","6":"Exodus 16:11-16:36","7":"Exodus 17:1-17:16","torah":"Exodus 13:17-17:16"}},
  {"date":"2027-01-30","title":"Parashat Yitro","hebrew":"פרשת יתרו","link":"https://hebcal.com/s/5787/17?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 18:1-18:12","2":"Exodus 18:13-18:23","3":"Exodus 18:24-18:27","4":"Exodus 19:1-19:6","5":"Exodus 19:7-19:19","6":"Exodus 19:20-20:14","7":"Exodus 20:15-20:23","torah":"Exodus 18:1-20:23"}},
  {"date":"2027-02-06","title":"Parashat Mishpatim","hebrew":"פרשת משפטים","link":"https://hebcal.com/s/5787/18?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 21:1-21:19","2":"Exodus 21:20-22:3","3":"Exodus 22:4-22:26","4":"Exodus 22:27-23:5","5":"Exodus 23:6-23:19","6":"Exodus 23:20-23:25","7":"Exodus 23:26-24:18","torah":"Exodus 21:1-24:18"}},
  {"date":"2027-02-13","title":"Parashat Terumah","hebrew":"פרשת תרומה","link":"https://hebcal.com/s/5787/19?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 25:1-25:16","2":"Exodus 25:17-25:40","3":"Exodus 26:1-26:14","4":"Exodus 26:15-26:30","5":"Exodus 26:31-26:37","6":"Exodus 27:1-27:8","7":"Exodus 27:9-27:19","torah":"Exodus 25:1-27:19"}},
  {"date":"2027-02-20","title":"Parashat Tetzaveh","hebrew":"פרשת תצוה","link":"https://hebcal.com/s/5787/20?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 27:20-28:12","2":"Exodus 28:13-28:30","3":"Exodus 28:31-28:43","4":"Exodus 29:1-29:18","5":"Exodus 29:19-29:37","6":"Exodus 29:38-29:46","7":"Exodus 30:1-30:10","torah":"Exodus 27:20-30:10"}},
  {"date":"2027-02-27","title":"Parashat Ki Tisa","hebrew":"פרשת כי תשא","link":"https://hebcal.com/s/5787/21?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 30:11-31:17","2":"Exodus 31:18-33:11","3":"Exodus 33:12-33:16","4":"Exodus 33:17-33:23","5":"Exodus 34:1-34:9","6":"Exodus 34:10-34:26","7":"Exodus 34:27-34:35","torah":"Exodus 30:11-34:35"}},
  {"date":"2027-03-06","title":"Parashat Vayakhel","hebrew":"פרשת ויקהל","link":"https://hebcal.com/s/5787/22?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 35:1-35:20","2":"Exodus 35:21-35:29","3":"Exodus 35:30-36:7","4":"Exodus 36:8-36:19","5":"Exodus 36:20-37:16","6":"Exodus 37:17-37:29","7":"Exodus 38:1-38:20","torah":"Exodus 35:1-38:20, 30:11-16"}},
  {"date":"2027-03-13","title":"Parashat Pekudei","hebrew":"פרשת פקודי","link":"https://hebcal.com/s/5787/23?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 38:21-39:1","2":"Exodus 39:2-39:21","3":"Exodus 39:22-39:32","4":"Exodus 39:33-39:43","5":"Exodus 40:1-40:16","6":"Exodus 40:17-40:27","7":"Exodus 40:28-40:38","torah":"Exodus 38:21-40:38"}},
  {"date":"2027-03-20","title":"Parashat Vayikra","hebrew":"פרשת ויקרא","link":"https://hebcal.com/s/5787/24?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 1:1-1:13","2":"Leviticus 1:14-2:6","3":"Leviticus 2:7-2:16","4":"Leviticus 3:1-3:17","5":"Leviticus 4:1-4:26","6":"Leviticus 4:27-5:10","7":"Leviticus 5:11-5:26","torah":"Leviticus 1:1-5:26; Deuteronomy 25:17-19"}},
  {"date":"2027-03-27","title":"Parashat Tzav","hebrew":"פרשת צו","link":"https://hebcal.com/s/5787/25?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 6:1-6:11","2":"Leviticus 6:12-7:10","3":"Leviticus 7:11-7:38","4":"Leviticus 8:1-8:13","5":"Leviticus 8:14-8:21","6":"Leviticus 8:22-8:29","7":"Leviticus 8:30-8:36","torah":"Leviticus 6:1-8:36; Numbers 19:1-22"}},
  {"date":"2027-04-03","title":"Parashat Shmini","hebrew":"פרשת שמיני","link":"https://hebcal.com/s/5787/26?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 9:1-9:16","2":"Leviticus 9:17-9:23","3":"Leviticus 9:24-10:11","4":"Leviticus 10:12-10:15","5":"Leviticus 10:16-10:20","6":"Leviticus 11:1-11:32","7":"Leviticus 11:33-11:47","torah":"Leviticus 9:1-11:47; Exodus 12:1-20"}},
  {"date":"2027-04-10","title":"Parashat Tazria","hebrew":"פרשת תזריע","link":"https://hebcal.com/s/5787/27?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 12:1-13:5","2":"Leviticus 13:6-13:17","3":"Leviticus 13:18-13:23","4":"Leviticus 13:24-13:28","5":"Leviticus 13:29-13:39","6":"Leviticus 13:40-13:54","7":"Leviticus 13:55-13:59","torah":"Leviticus 12:1-13:59"}},
  {"date":"2027-04-17","title":"Parashat Metzora","hebrew":"פרשת מצרע","link":"https://hebcal.com/s/5787/28?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 14:1-14:12","2":"Leviticus 14:13-14:20","3":"Leviticus 14:21-14:32","4":"Leviticus 14:33-14:53","5":"Leviticus 14:54-15:15","6":"Leviticus 15:16-15:28","7":"Leviticus 15:29-15:33","torah":"Leviticus 14:1-15:33"}},
  {"date":"2027-05-01","title":"Parashat Achrei Mot","hebrew":"פרשת אחרי מות","link":"https://hebcal.com/s/5787/29?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 16:1-16:17","2":"Leviticus 16:18-16:24","3":"Leviticus 16:25-16:34","4":"Leviticus 17:1-17:7","5":"Leviticus 17:8-18:5","6":"Leviticus 18:6-18:21","7":"Leviticus 18:22-18:30","torah":"Leviticus 16:1-18:30"}},
  {"date":"2027-05-08","title":"Parashat Kedoshim","hebrew":"פרשת קדשים","link":"https://hebcal.com/s/5787/30?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 19:1-19:14","2":"Leviticus 19:15-19:22","3":"Leviticus 19:23-19:32","4":"Leviticus 19:33-19:37","5":"Leviticus 20:1-20:7","6":"Leviticus 20:8-20:22","7":"Leviticus 20:23-20:27","torah":"Leviticus 19:1-20:27; Numbers 28:9-15"}},
  {"date":"2027-05-15","title":"Parashat Emor","hebrew":"פרשת אמור","link":"https://hebcal.com/s/5787/31?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 21:1-21:15","2":"Leviticus 21:16-22:16","3":"Leviticus 22:17-22:33","4":"Leviticus 23:1-23:22","5":"Leviticus 23:23-23:32","6":"Leviticus 23:33-23:44","7":"Leviticus 24:1-24:23","torah":"Leviticus 21:1-24:23"}},
  {"date":"2027-05-22","title":"Parashat Behar","hebrew":"פרשת בהר","link":"https://hebcal.com/s/5787/32?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 25:1-25:13","2":"Leviticus 25:14-25:18","3":"Leviticus 25:19-25:24","4":"Leviticus 25:25-25:28","5":"Leviticus 25:29-25:38","6":"Leviticus 25:39-25:46","7":"Leviticus 25:47-26:2","torah":"Leviticus 25:1-26:2"}},
  {"date":"2027-05-29","title":"Parashat Bechukotai","hebrew":"פרשת בחקתי","link":"https://hebcal.com/s/5787/33?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 26:3-26:5","2":"Leviticus 26:6-26:9","3":"Leviticus 26:10-26:46","4":"Leviticus 27:1-27:15","5":"Leviticus 27:16-27:21","6":"Leviticus 27:22-27:28","7":"Leviticus 27:29-27:34","torah":"Leviticus 26:3-27:34"}},
  {"date":"2027-06-05","title":"Parashat Bamidbar","hebrew":"פרשת במדבר","link":"https://hebcal.com/s/5787/34?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 1:1-1:19","2":"Numbers 1:20-1:54","3":"Numbers 2:1-2:34","4":"Numbers 3:1-3:13","5":"Numbers 3:14-3:39","6":"Numbers 3:40-3:51","7":"Numbers 4:1-4:20","torah":"Numbers 1:1-4:20"}},
  {"date":"2027-06-19","title":"Parashat Nasso","hebrew":"פרשת נשא","link":"https://hebcal.com/s/5787/35?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 4:21-4:37","2":"Numbers 4:38-4:49","3":"Numbers 5:1-5:10","4":"Numbers 5:11-6:27","5":"Numbers 7:1-7:41","6":"Numbers 7:42-7:71","7":"Numbers 7:72-7:89","torah":"Numbers 4:21-7:89"}},
  {"date":"2027-06-26","title":"Parashat Beha’alotcha","hebrew":"פרשת בהעלתך","link":"https://hebcal.com/s/5787/36?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 8:1-8:14","2":"Numbers 8:15-8:26","3":"Numbers 9:1-9:14","4":"Numbers 9:15-10:10","5":"Numbers 10:11-10:34","6":"Numbers 10:35-11:29","7":"Numbers 11:30-12:16","torah":"Numbers 8:1-12:16"}},
  {"date":"2027-07-03","title":"Parashat Sh’lach","hebrew":"פרשת שלח־לך","link":"https://hebcal.com/s/5787/37?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 13:1-13:20","2":"Numbers 13:21-14:7","3":"Numbers 14:8-14:25","4":"Numbers 14:26-15:7","5":"Numbers 15:8-15:16","6":"Numbers 15:17-15:26","7":"Numbers 15:27-15:41","torah":"Numbers 13:1-15:41"}},
  {"date":"2027-07-10","title":"Parashat Korach","hebrew":"פרשת קורח","link":"https://hebcal.com/s/5787/38?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 16:1-16:13","2":"Numbers 16:14-16:19","3":"Numbers 16:20-17:8","4":"Numbers 17:9-17:15","5":"Numbers 17:16-17:24","6":"Numbers 17:25-18:20","7":"Numbers 18:21-18:32","torah":"Numbers 16:1-18:32"}},
  {"date":"2027-07-17","title":"Parashat Chukat-Balak","hebrew":"פרשת חוקת־בלק","link":"https://hebcal.com/s/5787/39d?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 19:1-20:6","2":"Numbers 20:7-20:21","3":"Numbers 20:22-21:20","4":"Numbers 21:21-22:12","5":"Numbers 22:13-22:38","6":"Numbers 22:39-23:26","7":"Numbers 23:27-25:9","torah":"Numbers 19:1-25:9"}},
  {"date":"2027-07-24","title":"Parashat Pinchas","hebrew":"פרשת פינחס","link":"https://hebcal.com/s/5787/41?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 25:10-26:4","2":"Numbers 26:5-26:51","3":"Numbers 26:52-27:5","4":"Numbers 27:6-27:23","5":"Numbers 28:1-28:15","6":"Numbers 28:16-29:11","7":"Numbers 29:12-30:1","torah":"Numbers 25:10-30:1"}},
  {"date":"2027-07-31","title":"Parashat Matot-Masei","hebrew":"פרשת מטות־מסעי","link":"https://hebcal.com/s/5787/42d?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 30:2-31:12","2":"Numbers 31:13-31:54","3":"Numbers 32:1-32:19","4":"Numbers 32:20-33:49","5":"Numbers 33:50-34:15","6":"Numbers 34:16-35:8","7":"Numbers 35:9-36:13","torah":"Numbers 30:2-36:13"}},
  {"date":"2027-08-07","title":"Parashat Devarim","hebrew":"פרשת דברים","link":"https://hebcal.com/s/5787/44?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 1:1-1:10","2":"Deuteronomy 1:11-1:21","3":"Deuteronomy 1:22-1:38","4":"Deuteronomy 1:39-2:1","5":"Deuteronomy 2:2-2:30","6":"Deuteronomy 2:31-3:14","7":"Deuteronomy 3:15-3:22","torah":"Deuteronomy 1:1-3:22"}},
  {"date":"2027-08-14","title":"Parashat Vaetchanan","hebrew":"פרשת ואתחנן","link":"https://hebcal.com/s/5787/45?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 3:23-4:4","2":"Deuteronomy 4:5-4:40","3":"Deuteronomy 4:41-4:49","4":"Deuteronomy 5:1-5:18","5":"Deuteronomy 5:19-6:3","6":"Deuteronomy 6:4-6:25","7":"Deuteronomy 7:1-7:11","torah":"Deuteronomy 3:23-7:11"}},
  {"date":"2027-08-21","title":"Parashat Eikev","hebrew":"פרשת עקב","link":"https://hebcal.com/s/5787/46?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 7:12-8:10","2":"Deuteronomy 8:11-9:3","3":"Deuteronomy 9:4-9:29","4":"Deuteronomy 10:1-10:11","5":"Deuteronomy 10:12-11:9","6":"Deuteronomy 11:10-11:21","7":"Deuteronomy 11:22-11:25","torah":"Deuteronomy 7:12-11:25"}},
  {"date":"2027-08-28","title":"Parashat Re’eh","hebrew":"פרשת ראה","link":"https://hebcal.com/s/5787/47?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 11:26-12:10","2":"Deuteronomy 12:11-12:28","3":"Deuteronomy 12:29-13:19","4":"Deuteronomy 14:1-14:21","5":"Deuteronomy 14:22-14:29","6":"Deuteronomy 15:1-15:18","7":"Deuteronomy 15:19-16:17","torah":"Deuteronomy 11:26-16:17"}},
  {"date":"2027-09-04","title":"Parashat Shoftim","hebrew":"פרשת שופטים","link":"https://hebcal.com/s/5787/48?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 16:18-17:13","2":"Deuteronomy 17:14-17:20","3":"Deuteronomy 18:1-18:5","4":"Deuteronomy 18:6-18:13","5":"Deuteronomy 18:14-19:13","6":"Deuteronomy 19:14-20:9","7":"Deuteronomy 20:10-21:9","torah":"Deuteronomy 16:18-21:9"}},
  {"date":"2027-09-11","title":"Parashat Ki Teitzei","hebrew":"פרשת כי־תצא","link":"https://hebcal.com/s/5787/49?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 21:10-21:21","2":"Deuteronomy 21:22-22:7","3":"Deuteronomy 22:8-23:7","4":"Deuteronomy 23:8-23:24","5":"Deuteronomy 23:25-24:4","6":"Deuteronomy 24:5-24:13","7":"Deuteronomy 24:14-25:19","torah":"Deuteronomy 21:10-25:19"}},
  {"date":"2027-09-18","title":"Parashat Ki Tavo","hebrew":"פרשת כי־תבוא","link":"https://hebcal.com/s/5787/50?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 26:1-26:11","2":"Deuteronomy 26:12-26:15","3":"Deuteronomy 26:16-26:19","4":"Deuteronomy 27:1-27:10","5":"Deuteronomy 27:11-28:6","6":"Deuteronomy 28:7-28:69","7":"Deuteronomy 29:1-29:8","torah":"Deuteronomy 26:1-29:8"}},
  {"date":"2027-09-25","title":"Parashat Nitzavim-Vayeilech","hebrew":"פרשת נצבים־וילך","link":"https://hebcal.com/s/5787/51d?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 29:9-29:28","2":"Deuteronomy 30:1-30:6","3":"Deuteronomy 30:7-30:14","4":"Deuteronomy 30:15-31:6","5":"Deuteronomy 31:7-31:13","6":"Deuteronomy 31:14-31:19","7":"Deuteronomy 31:20-31:30","torah":"Deuteronomy 29:9-31:30"}},
  {"date":"2027-10-09","title":"Parashat Ha’azinu","hebrew":"פרשת האזינו","link":"https://hebcal.com/s/5788/53?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 32:1-32:6","2":"Deuteronomy 32:7-32:12","3":"Deuteronomy 32:13-32:18","4":"Deuteronomy 32:19-32:28","5":"Deuteronomy 32:29-32:39","6":"Deuteronomy 32:40-32:43","7":"Deuteronomy 32:44-32:52","torah":"Deuteronomy 32:1-52"}},
  {"date":"2027-10-30","title":"Parashat Bereshit","hebrew":"פרשת בראשית","link":"https://hebcal.com/s/5788/1?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 1:1-2:3","2":"Genesis 2:4-2:19","3":"Genesis 2:20-3:21","4":"Genesis 3:22-4:18","5":"Genesis 4:19-4:22","6":"Genesis 4:23-5:24","7":"Genesis 5:25-6:8","torah":"Genesis 1:1-6:8"}},
  {"date":"2027-11-06","title":"Parashat Noach","hebrew":"פרשת נח","link":"https://hebcal.com/s/5788/2?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 6:9-6:22","2":"Genesis 7:1-7:16","3":"Genesis 7:17-8:14","4":"Genesis 8:15-9:7","5":"Genesis 9:8-9:17","6":"Genesis 9:18-10:32","7":"Genesis 11:1-11:32","torah":"Genesis 6:9-11:32"}},
  {"date":"2027-11-13","title":"Parashat Lech-Lecha","hebrew":"פרשת לך־לך","link":"https://hebcal.com/s/5788/3?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 12:1-12:13","2":"Genesis 12:14-13:4","3":"Genesis 13:5-13:18","4":"Genesis 14:1-14:20","5":"Genesis 14:21-15:6","6":"Genesis 15:7-17:6","7":"Genesis 17:7-17:27","torah":"Genesis 12:1-17:27"}},
  {"date":"2027-11-20","title":"Parashat Vayera","hebrew":"פרשת וירא","link":"https://hebcal.com/s/5788/4?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 18:1-18:14","2":"Genesis 18:15-18:33","3":"Genesis 19:1-19:20","4":"Genesis 19:21-21:4","5":"Genesis 21:5-21:21","6":"Genesis 21:22-21:34","7":"Genesis 22:1-22:24","torah":"Genesis 18:1-22:24"}},
  {"date":"2027-11-27","title":"Parashat Chayei Sara","hebrew":"פרשת חיי שרה","link":"https://hebcal.com/s/5788/5?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 23:1-23:16","2":"Genesis 23:17-24:9","3":"Genesis 24:10-24:26","4":"Genesis 24:27-24:52","5":"Genesis 24:53-24:67","6":"Genesis 25:1-25:11","7":"Genesis 25:12-25:18","torah":"Genesis 23:1-25:18"}},
  {"date":"2027-12-04","title":"Parashat Toldot","hebrew":"פרשת תולדות","link":"https://hebcal.com/s/5788/6?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 25:19-26:5","2":"Genesis 26:6-26:12","3":"Genesis 26:13-26:22","4":"Genesis 26:23-26:29","5":"Genesis 26:30-27:27","6":"Genesis 27:28-28:4","7":"Genesis 28:5-28:9","torah":"Genesis 25:19-28:9"}},
  {"date":"2027-12-11","title":"Parashat Vayetzei","hebrew":"פרשת ויצא","link":"https://hebcal.com/s/5788/7?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 28:10-28:22","2":"Genesis 29:1-29:17","3":"Genesis 29:18-30:13","4":"Genesis 30:14-30:27","5":"Genesis 30:28-31:16","6":"Genesis 31:17-31:42","7":"Genesis 31:43-32:3","torah":"Genesis 28:10-32:3"}},
  {"date":"2027-12-18","title":"Parashat Vayishlach","hebrew":"פרשת וישלח","link":"https://hebcal.com/s/5788/8?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 32:4-32:13","2":"Genesis 32:14-32:30","3":"Genesis 32:31-33:5","4":"Genesis 33:6-33:20","5":"Genesis 34:1-35:11","6":"Genesis 35:12-36:19","7":"Genesis 36:20-36:43","torah":"Genesis 32:4-36:43"}},
  {"date":"2027-12-25","title":"Parashat Vayeshev","hebrew":"פרשת וישב","link":"https://hebcal.com/s/5788/9?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 37:1-37:11","2":"Genesis 37:12-37:22","3":"Genesis 37:23-37:36","4":"Genesis 38:1-38:30","5":"Genesis 39:1-39:6","6":"Genesis 39:7-39:23","7":"Genesis 40:1-40:23","torah":"Genesis 37:1-40:23; Numbers 7:1-17"}},
  {"date":"2028-01-01","title":"Parashat Miketz","hebrew":"פרשת מקץ","link":"https://hebcal.com/s/5788/10?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 41:1-41:14","2":"Genesis 41:15-41:38","3":"Genesis 41:39-41:52","4":"Genesis 41:53-42:18","5":"Genesis 42:19-43:15","6":"Genesis 43:16-43:29","7":"Genesis 43:30-44:17","torah":"Genesis 41:1-44:17; Numbers 7:54-8:4"}},
  {"date":"2028-01-08","title":"Parashat Vayigash","hebrew":"פרשת ויגש","link":"https://hebcal.com/s/5788/11?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 44:18-44:30","2":"Genesis 44:31-45:7","3":"Genesis 45:8-45:18","4":"Genesis 45:19-45:27","5":"Genesis 45:28-46:27","6":"Genesis 46:28-47:10","7":"Genesis 47:11-47:27","torah":"Genesis 44:18-47:27"}},
  {"date":"2028-01-15","title":"Parashat Vayechi","hebrew":"פרשת ויחי","link":"https://hebcal.com/s/5788/12?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 47:28-48:9","2":"Genesis 48:10-48:16","3":"Genesis 48:17-48:22","4":"Genesis 49:1-49:18","5":"Genesis 49:19-49:26","6":"Genesis 49:27-50:20","7":"Genesis 50:21-50:26","torah":"Genesis 47:28-50:26"}}
 ],
 on:[
  {"date":"2026-12-12","title":"Parashat Miketz","hebrew":"פרשת מקץ","link":"https://hebcal.com/s/5787i/10?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 41:1-41:14","2":"Genesis 41:15-41:38","3":"Genesis 41:39-41:52","4":"Genesis 41:53-42:18","5":"Genesis 42:19-43:15","6":"Genesis 43:16-43:29","7":"Genesis 43:30-44:17","torah":"Genesis 41:1-44:17; Numbers 7:54-8:4"}},
  {"date":"2026-12-19","title":"Parashat Vayigash","hebrew":"פרשת ויגש","link":"https://hebcal.com/s/5787i/11?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 44:18-44:30","2":"Genesis 44:31-45:7","3":"Genesis 45:8-45:18","4":"Genesis 45:19-45:27","5":"Genesis 45:28-46:27","6":"Genesis 46:28-47:10","7":"Genesis 47:11-47:27","torah":"Genesis 44:18-47:27"}},
  {"date":"2026-12-26","title":"Parashat Vayechi","hebrew":"פרשת ויחי","link":"https://hebcal.com/s/5787i/12?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 47:28-48:9","2":"Genesis 48:10-48:16","3":"Genesis 48:17-48:22","4":"Genesis 49:1-49:18","5":"Genesis 49:19-49:26","6":"Genesis 49:27-50:20","7":"Genesis 50:21-50:26","torah":"Genesis 47:28-50:26"}},
  {"date":"2027-01-02","title":"Parashat Shemot","hebrew":"פרשת שמות","link":"https://hebcal.com/s/5787i/13?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 1:1-1:17","2":"Exodus 1:18-2:10","3":"Exodus 2:11-2:25","4":"Exodus 3:1-3:15","5":"Exodus 3:16-4:17","6":"Exodus 4:18-4:31","7":"Exodus 5:1-6:1","torah":"Exodus 1:1-6:1"}},
  {"date":"2027-01-09","title":"Parashat Vaera","hebrew":"פרשת וארא","link":"https://hebcal.com/s/5787i/14?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 6:2-6:13","2":"Exodus 6:14-6:28","3":"Exodus 6:29-7:7","4":"Exodus 7:8-8:6","5":"Exodus 8:7-8:18","6":"Exodus 8:19-9:16","7":"Exodus 9:17-9:35","torah":"Exodus 6:2-9:35; Numbers 28:9-15"}},
  {"date":"2027-01-16","title":"Parashat Bo","hebrew":"פרשת בא","link":"https://hebcal.com/s/5787i/15?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 10:1-10:11","2":"Exodus 10:12-10:23","3":"Exodus 10:24-11:3","4":"Exodus 11:4-12:20","5":"Exodus 12:21-12:28","6":"Exodus 12:29-12:51","7":"Exodus 13:1-13:16","torah":"Exodus 10:1-13:16"}},
  {"date":"2027-01-23","title":"Parashat Beshalach","hebrew":"פרשת בשלח","link":"https://hebcal.com/s/5787i/16?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 13:17-14:8","2":"Exodus 14:9-14:14","3":"Exodus 14:15-14:25","4":"Exodus 14:26-15:26","5":"Exodus 15:27-16:10","6":"Exodus 16:11-16:36","7":"Exodus 17:1-17:16","torah":"Exodus 13:17-17:16"}},
  {"date":"2027-01-30","title":"Parashat Yitro","hebrew":"פרשת יתרו","link":"https://hebcal.com/s/5787i/17?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 18:1-18:12","2":"Exodus 18:13-18:23","3":"Exodus 18:24-18:27","4":"Exodus 19:1-19:6","5":"Exodus 19:7-19:19","6":"Exodus 19:20-20:14","7":"Exodus 20:15-20:23","torah":"Exodus 18:1-20:23"}},
  {"date":"2027-02-06","title":"Parashat Mishpatim","hebrew":"פרשת משפטים","link":"https://hebcal.com/s/5787i/18?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 21:1-21:19","2":"Exodus 21:20-22:3","3":"Exodus 22:4-22:26","4":"Exodus 22:27-23:5","5":"Exodus 23:6-23:19","6":"Exodus 23:20-23:25","7":"Exodus 23:26-24:18","torah":"Exodus 21:1-24:18"}},
  {"date":"2027-02-13","title":"Parashat Terumah","hebrew":"פרשת תרומה","link":"https://hebcal.com/s/5787i/19?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 25:1-25:16","2":"Exodus 25:17-25:40","3":"Exodus 26:1-26:14","4":"Exodus 26:15-26:30","5":"Exodus 26:31-26:37","6":"Exodus 27:1-27:8","7":"Exodus 27:9-27:19","torah":"Exodus 25:1-27:19"}},
  {"date":"2027-02-20","title":"Parashat Tetzaveh","hebrew":"פרשת תצוה","link":"https://hebcal.com/s/5787i/20?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 27:20-28:12","2":"Exodus 28:13-28:30","3":"Exodus 28:31-28:43","4":"Exodus 29:1-29:18","5":"Exodus 29:19-29:37","6":"Exodus 29:38-29:46","7":"Exodus 30:1-30:10","torah":"Exodus 27:20-30:10"}},
  {"date":"2027-02-27","title":"Parashat Ki Tisa","hebrew":"פרשת כי תשא","link":"https://hebcal.com/s/5787i/21?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 30:11-31:17","2":"Exodus 31:18-33:11","3":"Exodus 33:12-33:16","4":"Exodus 33:17-33:23","5":"Exodus 34:1-34:9","6":"Exodus 34:10-34:26","7":"Exodus 34:27-34:35","torah":"Exodus 30:11-34:35"}},
  {"date":"2027-03-06","title":"Parashat Vayakhel","hebrew":"פרשת ויקהל","link":"https://hebcal.com/s/5787i/22?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 35:1-35:20","2":"Exodus 35:21-35:29","3":"Exodus 35:30-36:7","4":"Exodus 36:8-36:19","5":"Exodus 36:20-37:16","6":"Exodus 37:17-37:29","7":"Exodus 38:1-38:20","torah":"Exodus 35:1-38:20, 30:11-16"}},
  {"date":"2027-03-13","title":"Parashat Pekudei","hebrew":"פרשת פקודי","link":"https://hebcal.com/s/5787i/23?us=js&um=api","category":"parashat","leyning":{"1":"Exodus 38:21-39:1","2":"Exodus 39:2-39:21","3":"Exodus 39:22-39:32","4":"Exodus 39:33-39:43","5":"Exodus 40:1-40:16","6":"Exodus 40:17-40:27","7":"Exodus 40:28-40:38","torah":"Exodus 38:21-40:38"}},
  {"date":"2027-03-20","title":"Parashat Vayikra","hebrew":"פרשת ויקרא","link":"https://hebcal.com/s/5787i/24?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 1:1-1:13","2":"Leviticus 1:14-2:6","3":"Leviticus 2:7-2:16","4":"Leviticus 3:1-3:17","5":"Leviticus 4:1-4:26","6":"Leviticus 4:27-5:10","7":"Leviticus 5:11-5:26","torah":"Leviticus 1:1-5:26; Deuteronomy 25:17-19"}},
  {"date":"2027-03-27","title":"Parashat Tzav","hebrew":"פרשת צו","link":"https://hebcal.com/s/5787i/25?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 6:1-6:11","2":"Leviticus 6:12-7:10","3":"Leviticus 7:11-7:38","4":"Leviticus 8:1-8:13","5":"Leviticus 8:14-8:21","6":"Leviticus 8:22-8:29","7":"Leviticus 8:30-8:36","torah":"Leviticus 6:1-8:36; Numbers 19:1-22"}},
  {"date":"2027-04-03","title":"Parashat Shmini","hebrew":"פרשת שמיני","link":"https://hebcal.com/s/5787i/26?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 9:1-9:16","2":"Leviticus 9:17-9:23","3":"Leviticus 9:24-10:11","4":"Leviticus 10:12-10:15","5":"Leviticus 10:16-10:20","6":"Leviticus 11:1-11:32","7":"Leviticus 11:33-11:47","torah":"Leviticus 9:1-11:47; Exodus 12:1-20"}},
  {"date":"2027-04-10","title":"Parashat Tazria","hebrew":"פרשת תזריע","link":"https://hebcal.com/s/5787i/27?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 12:1-13:5","2":"Leviticus 13:6-13:17","3":"Leviticus 13:18-13:23","4":"Leviticus 13:24-13:28","5":"Leviticus 13:29-13:39","6":"Leviticus 13:40-13:54","7":"Leviticus 13:55-13:59","torah":"Leviticus 12:1-13:59"}},
  {"date":"2027-04-17","title":"Parashat Metzora","hebrew":"פרשת מצרע","link":"https://hebcal.com/s/5787i/28?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 14:1-14:12","2":"Leviticus 14:13-14:20","3":"Leviticus 14:21-14:32","4":"Leviticus 14:33-14:53","5":"Leviticus 14:54-15:15","6":"Leviticus 15:16-15:28","7":"Leviticus 15:29-15:33","torah":"Leviticus 14:1-15:33"}},
  {"date":"2027-05-01","title":"Parashat Achrei Mot","hebrew":"פרשת אחרי מות","link":"https://hebcal.com/s/5787i/29?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 16:1-16:17","2":"Leviticus 16:18-16:24","3":"Leviticus 16:25-16:34","4":"Leviticus 17:1-17:7","5":"Leviticus 17:8-18:5","6":"Leviticus 18:6-18:21","7":"Leviticus 18:22-18:30","torah":"Leviticus 16:1-18:30"}},
  {"date":"2027-05-08","title":"Parashat Kedoshim","hebrew":"פרשת קדשים","link":"https://hebcal.com/s/5787i/30?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 19:1-19:14","2":"Leviticus 19:15-19:22","3":"Leviticus 19:23-19:32","4":"Leviticus 19:33-19:37","5":"Leviticus 20:1-20:7","6":"Leviticus 20:8-20:22","7":"Leviticus 20:23-20:27","torah":"Leviticus 19:1-20:27; Numbers 28:9-15"}},
  {"date":"2027-05-15","title":"Parashat Emor","hebrew":"פרשת אמור","link":"https://hebcal.com/s/5787i/31?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 21:1-21:15","2":"Leviticus 21:16-22:16","3":"Leviticus 22:17-22:33","4":"Leviticus 23:1-23:22","5":"Leviticus 23:23-23:32","6":"Leviticus 23:33-23:44","7":"Leviticus 24:1-24:23","torah":"Leviticus 21:1-24:23"}},
  {"date":"2027-05-22","title":"Parashat Behar","hebrew":"פרשת בהר","link":"https://hebcal.com/s/5787i/32?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 25:1-25:13","2":"Leviticus 25:14-25:18","3":"Leviticus 25:19-25:24","4":"Leviticus 25:25-25:28","5":"Leviticus 25:29-25:38","6":"Leviticus 25:39-25:46","7":"Leviticus 25:47-26:2","torah":"Leviticus 25:1-26:2"}},
  {"date":"2027-05-29","title":"Parashat Bechukotai","hebrew":"פרשת בחקתי","link":"https://hebcal.com/s/5787i/33?us=js&um=api","category":"parashat","leyning":{"1":"Leviticus 26:3-26:5","2":"Leviticus 26:6-26:9","3":"Leviticus 26:10-26:46","4":"Leviticus 27:1-27:15","5":"Leviticus 27:16-27:21","6":"Leviticus 27:22-27:28","7":"Leviticus 27:29-27:34","torah":"Leviticus 26:3-27:34"}},
  {"date":"2027-06-05","title":"Parashat Bamidbar","hebrew":"פרשת במדבר","link":"https://hebcal.com/s/5787i/34?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 1:1-1:19","2":"Numbers 1:20-1:54","3":"Numbers 2:1-2:34","4":"Numbers 3:1-3:13","5":"Numbers 3:14-3:39","6":"Numbers 3:40-3:51","7":"Numbers 4:1-4:20","torah":"Numbers 1:1-4:20"}},
  {"date":"2027-06-12","title":"Parashat Nasso","hebrew":"פרשת נשא","link":"https://hebcal.com/s/5787i/35?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 4:21-4:37","2":"Numbers 4:38-4:49","3":"Numbers 5:1-5:10","4":"Numbers 5:11-6:27","5":"Numbers 7:1-7:41","6":"Numbers 7:42-7:71","7":"Numbers 7:72-7:89","torah":"Numbers 4:21-7:89"}},
  {"date":"2027-06-19","title":"Parashat Beha’alotcha","hebrew":"פרשת בהעלתך","link":"https://hebcal.com/s/5787i/36?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 8:1-8:14","2":"Numbers 8:15-8:26","3":"Numbers 9:1-9:14","4":"Numbers 9:15-10:10","5":"Numbers 10:11-10:34","6":"Numbers 10:35-11:29","7":"Numbers 11:30-12:16","torah":"Numbers 8:1-12:16"}},
  {"date":"2027-06-26","title":"Parashat Sh’lach","hebrew":"פרשת שלח־לך","link":"https://hebcal.com/s/5787i/37?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 13:1-13:20","2":"Numbers 13:21-14:7","3":"Numbers 14:8-14:25","4":"Numbers 14:26-15:7","5":"Numbers 15:8-15:16","6":"Numbers 15:17-15:26","7":"Numbers 15:27-15:41","torah":"Numbers 13:1-15:41"}},
  {"date":"2027-07-03","title":"Parashat Korach","hebrew":"פרשת קורח","link":"https://hebcal.com/s/5787i/38?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 16:1-16:13","2":"Numbers 16:14-16:19","3":"Numbers 16:20-17:8","4":"Numbers 17:9-17:15","5":"Numbers 17:16-17:24","6":"Numbers 17:25-18:20","7":"Numbers 18:21-18:32","torah":"Numbers 16:1-18:32"}},
  {"date":"2027-07-10","title":"Parashat Chukat","hebrew":"פרשת חוקת","link":"https://hebcal.com/s/5787i/39?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 19:1-19:17","2":"Numbers 19:18-20:6","3":"Numbers 20:7-20:13","4":"Numbers 20:14-20:21","5":"Numbers 20:22-21:9","6":"Numbers 21:10-21:20","7":"Numbers 21:21-22:1","torah":"Numbers 19:1-22:1"}},
  {"date":"2027-07-17","title":"Parashat Balak","hebrew":"פרשת בלק","link":"https://hebcal.com/s/5787i/40?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 22:2-22:12","2":"Numbers 22:13-22:20","3":"Numbers 22:21-22:38","4":"Numbers 22:39-23:12","5":"Numbers 23:13-23:26","6":"Numbers 23:27-24:13","7":"Numbers 24:14-25:9","torah":"Numbers 22:2-25:9"}},
  {"date":"2027-07-24","title":"Parashat Pinchas","hebrew":"פרשת פינחס","link":"https://hebcal.com/s/5787i/41?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 25:10-26:4","2":"Numbers 26:5-26:51","3":"Numbers 26:52-27:5","4":"Numbers 27:6-27:23","5":"Numbers 28:1-28:15","6":"Numbers 28:16-29:11","7":"Numbers 29:12-30:1","torah":"Numbers 25:10-30:1"}},
  {"date":"2027-07-31","title":"Parashat Matot-Masei","hebrew":"פרשת מטות־מסעי","link":"https://hebcal.com/s/5787i/42d?us=js&um=api","category":"parashat","leyning":{"1":"Numbers 30:2-31:12","2":"Numbers 31:13-31:54","3":"Numbers 32:1-32:19","4":"Numbers 32:20-33:49","5":"Numbers 33:50-34:15","6":"Numbers 34:16-35:8","7":"Numbers 35:9-36:13","torah":"Numbers 30:2-36:13"}},
  {"date":"2027-08-07","title":"Parashat Devarim","hebrew":"פרשת דברים","link":"https://hebcal.com/s/5787i/44?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 1:1-1:10","2":"Deuteronomy 1:11-1:21","3":"Deuteronomy 1:22-1:38","4":"Deuteronomy 1:39-2:1","5":"Deuteronomy 2:2-2:30","6":"Deuteronomy 2:31-3:14","7":"Deuteronomy 3:15-3:22","torah":"Deuteronomy 1:1-3:22"}},
  {"date":"2027-08-14","title":"Parashat Vaetchanan","hebrew":"פרשת ואתחנן","link":"https://hebcal.com/s/5787i/45?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 3:23-4:4","2":"Deuteronomy 4:5-4:40","3":"Deuteronomy 4:41-4:49","4":"Deuteronomy 5:1-5:18","5":"Deuteronomy 5:19-6:3","6":"Deuteronomy 6:4-6:25","7":"Deuteronomy 7:1-7:11","torah":"Deuteronomy 3:23-7:11"}},
  {"date":"2027-08-21","title":"Parashat Eikev","hebrew":"פרשת עקב","link":"https://hebcal.com/s/5787i/46?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 7:12-8:10","2":"Deuteronomy 8:11-9:3","3":"Deuteronomy 9:4-9:29","4":"Deuteronomy 10:1-10:11","5":"Deuteronomy 10:12-11:9","6":"Deuteronomy 11:10-11:21","7":"Deuteronomy 11:22-11:25","torah":"Deuteronomy 7:12-11:25"}},
  {"date":"2027-08-28","title":"Parashat Re’eh","hebrew":"פרשת ראה","link":"https://hebcal.com/s/5787i/47?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 11:26-12:10","2":"Deuteronomy 12:11-12:28","3":"Deuteronomy 12:29-13:19","4":"Deuteronomy 14:1-14:21","5":"Deuteronomy 14:22-14:29","6":"Deuteronomy 15:1-15:18","7":"Deuteronomy 15:19-16:17","torah":"Deuteronomy 11:26-16:17"}},
  {"date":"2027-09-04","title":"Parashat Shoftim","hebrew":"פרשת שופטים","link":"https://hebcal.com/s/5787i/48?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 16:18-17:13","2":"Deuteronomy 17:14-17:20","3":"Deuteronomy 18:1-18:5","4":"Deuteronomy 18:6-18:13","5":"Deuteronomy 18:14-19:13","6":"Deuteronomy 19:14-20:9","7":"Deuteronomy 20:10-21:9","torah":"Deuteronomy 16:18-21:9"}},
  {"date":"2027-09-11","title":"Parashat Ki Teitzei","hebrew":"פרשת כי־תצא","link":"https://hebcal.com/s/5787i/49?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 21:10-21:21","2":"Deuteronomy 21:22-22:7","3":"Deuteronomy 22:8-23:7","4":"Deuteronomy 23:8-23:24","5":"Deuteronomy 23:25-24:4","6":"Deuteronomy 24:5-24:13","7":"Deuteronomy 24:14-25:19","torah":"Deuteronomy 21:10-25:19"}},
  {"date":"2027-09-18","title":"Parashat Ki Tavo","hebrew":"פרשת כי־תבוא","link":"https://hebcal.com/s/5787i/50?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 26:1-26:11","2":"Deuteronomy 26:12-26:15","3":"Deuteronomy 26:16-26:19","4":"Deuteronomy 27:1-27:10","5":"Deuteronomy 27:11-28:6","6":"Deuteronomy 28:7-28:69","7":"Deuteronomy 29:1-29:8","torah":"Deuteronomy 26:1-29:8"}},
  {"date":"2027-09-25","title":"Parashat Nitzavim-Vayeilech","hebrew":"פרשת נצבים־וילך","link":"https://hebcal.com/s/5787i/51d?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 29:9-29:28","2":"Deuteronomy 30:1-30:6","3":"Deuteronomy 30:7-30:14","4":"Deuteronomy 30:15-31:6","5":"Deuteronomy 31:7-31:13","6":"Deuteronomy 31:14-31:19","7":"Deuteronomy 31:20-31:30","torah":"Deuteronomy 29:9-31:30"}},
  {"date":"2027-10-09","title":"Parashat Ha’azinu","hebrew":"פרשת האזינו","link":"https://hebcal.com/s/5788i/53?us=js&um=api","category":"parashat","leyning":{"1":"Deuteronomy 32:1-32:6","2":"Deuteronomy 32:7-32:12","3":"Deuteronomy 32:13-32:18","4":"Deuteronomy 32:19-32:28","5":"Deuteronomy 32:29-32:39","6":"Deuteronomy 32:40-32:43","7":"Deuteronomy 32:44-32:52","torah":"Deuteronomy 32:1-52"}},
  {"date":"2027-10-30","title":"Parashat Bereshit","hebrew":"פרשת בראשית","link":"https://hebcal.com/s/5788i/1?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 1:1-2:3","2":"Genesis 2:4-2:19","3":"Genesis 2:20-3:21","4":"Genesis 3:22-4:18","5":"Genesis 4:19-4:22","6":"Genesis 4:23-5:24","7":"Genesis 5:25-6:8","torah":"Genesis 1:1-6:8"}},
  {"date":"2027-11-06","title":"Parashat Noach","hebrew":"פרשת נח","link":"https://hebcal.com/s/5788i/2?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 6:9-6:22","2":"Genesis 7:1-7:16","3":"Genesis 7:17-8:14","4":"Genesis 8:15-9:7","5":"Genesis 9:8-9:17","6":"Genesis 9:18-10:32","7":"Genesis 11:1-11:32","torah":"Genesis 6:9-11:32"}},
  {"date":"2027-11-13","title":"Parashat Lech-Lecha","hebrew":"פרשת לך־לך","link":"https://hebcal.com/s/5788i/3?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 12:1-12:13","2":"Genesis 12:14-13:4","3":"Genesis 13:5-13:18","4":"Genesis 14:1-14:20","5":"Genesis 14:21-15:6","6":"Genesis 15:7-17:6","7":"Genesis 17:7-17:27","torah":"Genesis 12:1-17:27"}},
  {"date":"2027-11-20","title":"Parashat Vayera","hebrew":"פרשת וירא","link":"https://hebcal.com/s/5788i/4?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 18:1-18:14","2":"Genesis 18:15-18:33","3":"Genesis 19:1-19:20","4":"Genesis 19:21-21:4","5":"Genesis 21:5-21:21","6":"Genesis 21:22-21:34","7":"Genesis 22:1-22:24","torah":"Genesis 18:1-22:24"}},
  {"date":"2027-11-27","title":"Parashat Chayei Sara","hebrew":"פרשת חיי שרה","link":"https://hebcal.com/s/5788i/5?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 23:1-23:16","2":"Genesis 23:17-24:9","3":"Genesis 24:10-24:26","4":"Genesis 24:27-24:52","5":"Genesis 24:53-24:67","6":"Genesis 25:1-25:11","7":"Genesis 25:12-25:18","torah":"Genesis 23:1-25:18"}},
  {"date":"2027-12-04","title":"Parashat Toldot","hebrew":"פרשת תולדות","link":"https://hebcal.com/s/5788i/6?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 25:19-26:5","2":"Genesis 26:6-26:12","3":"Genesis 26:13-26:22","4":"Genesis 26:23-26:29","5":"Genesis 26:30-27:27","6":"Genesis 27:28-28:4","7":"Genesis 28:5-28:9","torah":"Genesis 25:19-28:9"}},
  {"date":"2027-12-11","title":"Parashat Vayetzei","hebrew":"פרשת ויצא","link":"https://hebcal.com/s/5788i/7?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 28:10-28:22","2":"Genesis 29:1-29:17","3":"Genesis 29:18-30:13","4":"Genesis 30:14-30:27","5":"Genesis 30:28-31:16","6":"Genesis 31:17-31:42","7":"Genesis 31:43-32:3","torah":"Genesis 28:10-32:3"}},
  {"date":"2027-12-18","title":"Parashat Vayishlach","hebrew":"פרשת וישלח","link":"https://hebcal.com/s/5788i/8?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 32:4-32:13","2":"Genesis 32:14-32:30","3":"Genesis 32:31-33:5","4":"Genesis 33:6-33:20","5":"Genesis 34:1-35:11","6":"Genesis 35:12-36:19","7":"Genesis 36:20-36:43","torah":"Genesis 32:4-36:43"}},
  {"date":"2027-12-25","title":"Parashat Vayeshev","hebrew":"פרשת וישב","link":"https://hebcal.com/s/5788i/9?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 37:1-37:11","2":"Genesis 37:12-37:22","3":"Genesis 37:23-37:36","4":"Genesis 38:1-38:30","5":"Genesis 39:1-39:6","6":"Genesis 39:7-39:23","7":"Genesis 40:1-40:23","torah":"Genesis 37:1-40:23; Numbers 7:1-17"}},
  {"date":"2028-01-01","title":"Parashat Miketz","hebrew":"פרשת מקץ","link":"https://hebcal.com/s/5788i/10?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 41:1-41:14","2":"Genesis 41:15-41:38","3":"Genesis 41:39-41:52","4":"Genesis 41:53-42:18","5":"Genesis 42:19-43:15","6":"Genesis 43:16-43:29","7":"Genesis 43:30-44:17","torah":"Genesis 41:1-44:17; Numbers 7:54-8:4"}},
  {"date":"2028-01-08","title":"Parashat Vayigash","hebrew":"פרשת ויגש","link":"https://hebcal.com/s/5788i/11?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 44:18-44:30","2":"Genesis 44:31-45:7","3":"Genesis 45:8-45:18","4":"Genesis 45:19-45:27","5":"Genesis 45:28-46:27","6":"Genesis 46:28-47:10","7":"Genesis 47:11-47:27","torah":"Genesis 44:18-47:27"}},
  {"date":"2028-01-15","title":"Parashat Vayechi","hebrew":"פרשת ויחי","link":"https://hebcal.com/s/5788i/12?us=js&um=api","category":"parashat","leyning":{"1":"Genesis 47:28-48:9","2":"Genesis 48:10-48:16","3":"Genesis 48:17-48:22","4":"Genesis 49:1-49:18","5":"Genesis 49:19-49:26","6":"Genesis 49:27-50:20","7":"Genesis 50:21-50:26","torah":"Genesis 47:28-50:26"}}
 ]
};
function plainDate(now=new Date(),zone=calendar==='on'?'Asia/Jerusalem':'America/New_York'){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(({type,value})=>[type,value]));return p.year+'-'+p.month+'-'+p.day}
function rangeEnd(s){const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+24);return d.toISOString().slice(0,10)}
function pick(items,from){return Array.isArray(items)?items.filter(x=>x&&typeof x.date==='string'&&x.date>=from&&typeof x.title==='string'&&(x.category==='parashat'||x.title.startsWith('Parashat '))).sort((a,b)=>a.date.localeCompare(b.date))[0]||null:null}
function sourceLink(r){return 'https://www.sefaria.org/'+encodeURIComponent(String(r).replace(/ /g,'_').replace(/–/g,'-'))}
function canonicalOrigin(row){
 try{const url=new URL(row[5]);if(srcHosts.has(url.hostname))return url.pathname.replace(/_/g,' ').replace(/%20/g,' ').toLowerCase()}catch{}
 return '';
}
function uniqueRows(main,carry){
 const result=[], used=new Set(), sources=new Set(), videoIds=new Set();
 for(const row of [...main,...carry]) {
  const id=row[0], meta=row[7]||{}, src=canonicalOrigin(row), videoId=meta.videoId;
  // Keep a Torah verse and distinct commentaries on it; only suppress identical titles on the same public anchor.
  const key=src?row[2].toLowerCase()+'|'+src:'';
  if(used.has(id)||(key&&sources.has(key))||(videoId&&videoIds.has(videoId)))continue;
  if(key)sources.add(key);
  if(videoId)videoIds.add(videoId);
  used.add(id);result.push(row);
 }
 return result;
}
function weave(main){
 const distinct=new Map(), media=[], torah=[], reflections=[];
 for(const row of main){
  if(row[1]==='Commentary'){
   const era=row[7]?.era, tradition=row[7]?.tradition||'Rabbinic', key=tradition+'|'+(era||'');
   if(!distinct.has(key))distinct.set(key,[]);distinct.get(key).push(row);
  }else if(row[1]==='Torah')torah.push(row);
  else if(row[1]==='Video'||row[1]==='Art'||row[1]==='Audio')media.push(row);
  else reflections.push(row);
 }
 if(!distinct.size&&media.length===0)return main;
 // One turn per source shelf, repeatedly. Historically different readings on the same portion stay in conversation.
 const shelves=[...distinct.values()];
 const result=[];
 if(torah.length)result.push(torah.shift());
 // Reorder only video slots. Keep each teacher's original recording order and give unheard voices priority.
 const videos=media.filter(row=>row[1]==='Video'), teachers=new Map();
 const videoTeacher=row=>{
  const label=row[7]?.teacher||row[7]?.attribution||row[4]||row[0];
  return label.split(/\s*[·|]\s*/)[0].normalize('NFKD').replace(/\p{M}/gu,'').trim().toLowerCase().replace(/^(?:rabbi|rav|reb|r\.)\s+/,'')||row[0];
 };
 let videoTurn=0;
 for(let i=0;i<media.length;i++){
  if(media[i][1]!=='Video')continue;
  let best=0,bestSeen=teachers.get(videoTeacher(videos[0]))??-1;
  for(let j=1;j<videos.length&&bestSeen!==-1;j++){
   const seen=teachers.get(videoTeacher(videos[j]))??-1;
   if(seen<bestSeen){best=j;bestSeen=seen;}
  }
  const chosen=videos.splice(best,1)[0];media[i]=chosen;
  teachers.set(videoTeacher(chosen),videoTurn++);
 }
 let turn=0, quota=0, medium=0;
 while(shelves.some(q=>q.length)||torah.length||reflections.length||media.length){
  const q=shelves.length?shelves[turn++%shelves.length]:null;
  const added=Boolean(q?.length);
  if(added){result.push(q.shift());quota++;}
  const noCommentary=!shelves.some(q=>q.length);
  if(((q&&added&&quota%8===4)||noCommentary)&&reflections.length)result.push(reflections.shift());
  if(((q&&added&&quota%5===3)||noCommentary)&&media.length){
   // Draw the expected media type when available so two images or videos rarely appear back to back.
   const seek=['Video','Art','Audio'][medium++%3], i=media.findIndex(x=>x[1]===seek);
   result.push(media.splice(i<0?0:i,1)[0]);
  }
  if(((q&&added&&quota%7===5)||noCommentary)&&torah.length)result.push(torah.shift());
 }
 return result;
}
function selectCards(e){
 if(!e)return [];
 const name=e.title.replace(/^Parashat /,'');
 const options=parshaNames(e), curated=[...options].flatMap(n=>catalogByParsha.get(n)||[]);
 const old=Object.entries(seed).filter(([n])=>options.has(parshaSlug(n))).flatMap(([,rows])=>rows);
 const a=weave(uniqueRows(curated,old));
 const ls=e.leyning||{};let foundAliyah=false;
 for(let i=1;i<=7;i++)if(typeof ls[i]==='string'&&ls[i]){const r=ls[i];a.push([name+'-aliyah-'+i,'Torah','Aliyah '+i,'Open this section of the weekly reading in Hebrew or English on Sefaria.',r,sourceLink(r)]);foundAliyah=true}
 if(!foundAliyah&&ls.torah)a.push([name+'-reading','Torah','This week’s Torah reading','Open the full reading on Sefaria.',ls.torah,sourceLink(ls.torah)]);
 else if(!a.length&&e.link)a.push([name+'-calendar','Torah','This week’s reading','Open the reading schedule and source links on Hebcal.','Hebcal',e.link]);
 return a;
}
function el(tag,value,cls){const n=document.createElement(tag);if(value!=null)n.textContent=value;if(cls)n.className=cls;return n}
function anchor(label,url){const a=el('a',label);const u=safeURL(url);if(u)a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';return a}
const paths={All:'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',Torah:'M12 6v15M12 6C8 3 4 4 3 5v14c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 1Z',Teaching:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M7 9h10M7 13h7',Commentary:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M7 9h10M7 13h7',Video:'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M10 8l6 4-6 4Z',Audio:'M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v6H4zM17 13h3v6h-3z',Art:'M3 4h18v16H3zM3 17l6-6 4 4 2-2 6 6M15 8h.01',Saved:'M6 3h12v18l-6-4-6 4z',External:'M13 5h6v6m0-6-8 8m7 1v5H5V6h5',Thread:'M7 4a2 2 0 1 0 0 .01m10 0a2 2 0 1 0 0 .01M7 6v7a4 4 0 0 0 4 4h3m3-11v8m-3 3a3 3 0 1 0 6 0 3 3 0 1 0-6 0',Practice:'M12 2v4m0 12v4M2 12h4m12 0h4M7 7l2 2m6 6 2 2m0-10-2 2m-6 6-2 2',Share:'m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13',Reflect:'m4 16 12-12 4 4L8 20H4zM14 6l4 4',Hasidic:'M12 3v18m-6-12 6-3 6 3M6 13l6-3 6 3',Kabbalistic:'M12 2l4 7 6 3-6 3-4 7-4-7-6-3 6-3z',Rabbinic:'M3 5h18v13H3zM7 9h10m-10 4h7'};
function icon(key){const ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg'), path=document.createElementNS(ns,'path');svg.setAttribute('class','icon');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');path.setAttribute('d',paths[key]||paths.Teaching);svg.append(path);return svg}
function setView(name,scroll=false){filter=name;$('#search').value='';render(true);if(scroll)window.scrollTo({top:0,behavior:'auto'})}
function matchCards(entries,query){const words=query.normalize('NFKD').replace(/\p{M}/gu,'').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);return entries.filter(c=>{const d=c[7]||{}, hay=[c[1],c[2],c[3],c[4],c[6],d.translation,d.era,d.tradition,d.attribution,d.teacher,d.seasonal,filter==='Saved'?notes[c[0]]:''].join(' ').normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase();return words.every(w=>hay.includes(w))})}
function inFilter(row,name){
 if(name==='All'||name==='Saved')return true;
 if(name==='Teaching')return row[1]==='Teaching'||row[1]==='Commentary';
 if(['Hasidic','Kabbalistic','Rabbinic'].includes(name)) {
  const t=String(row[7]?.tradition||'').toLowerCase();
  if(name==='Hasidic')return /hasid|chassid/.test(t);
  if(name==='Kabbalistic')return /kabbal|mystic|zohar/.test(t);
  return row[1]==='Commentary'&&!/hasid|chassid|kabbal|mystic|zohar/.test(t);
 }
 return row[1]===name;
}
function syncSave(b,id){b.replaceChildren(icon('Saved'),el('span',Object.hasOwn(saved,id)?'Saved':'Save'));b.setAttribute('aria-pressed',String(Object.hasOwn(saved,id)))}
const settingsToggle=$('#inline-video');
let optIn=get('inline-video-opt-in-v2',false)===true, videoFocus=null, liveVideo=null, videoFrame=0, ytPromise=null;
// Keep canonical video attempts for this page session, even when cards are refreshed/rebuilt. Manual replay remains available.
const videoStartedIDs=new Set();
const reduce=matchMedia('(prefers-reduced-motion: reduce)'), videoStages=new Set();
settingsToggle.checked=optIn;
function refreshVideoSettings(){
 for(const info of videoStages)info.manualButton.hidden=info.blocked;
 if(!optIn){videoFocus=null;stopPlayer();}
 queueVideos();
}
settingsToggle.addEventListener('change',()=>{optIn=settingsToggle.checked;put('inline-video-opt-in-v2',optIn);refreshVideoSettings();});
function stageVideo(title,id){
 const outer=el('div',null,'video-card'), stage=el('div',null,'video-stage'), preview=el('div',null,'video-preview');
 const play=el('button','Play here');play.type='button';
 const text=el('p','YouTube video');
 preview.append(icon('Video'),text,play);stage.append(preview);outer.append(stage);
 const controls=el('div',null,'video-inline-controls'), mute=el('button','Unmute'), retry=el('button','Play muted'), status=el('p',null,'video-status');
 status.setAttribute('role','status');status.hidden=true;
 mute.type=retry.type='button';retry.hidden=true;controls.hidden=true;controls.append(status,retry,mute);outer.append(controls);
 const info={stage,preview,text,controls,mute,retry,status,manualButton:play,title,id,failed:false,blocked:false};
 play.addEventListener('click',()=>{
  if(info.blocked)return;
  info.failed=false;
  videoFocus=info;
  if(visiblePlayer(stage)<=.53)stage.scrollIntoView?.({block:'center',behavior:'instant'});
  scanVideos();
 });
 videoStages.add(info);
 return outer;
}
function youtubeAPI(){
 if(window.YT?.Player)return Promise.resolve(window.YT);
 if(ytPromise)return ytPromise;
 ytPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;
  const old=window.onYouTubeIframeAPIReady;
  const timer=setTimeout(()=>{script.remove();reject(Error('YouTube didn’t load'));},12000);
  window.onYouTubeIframeAPIReady=()=>{try{if(typeof old==='function')old();}finally{clearTimeout(timer);if(window.YT?.Player)resolve(window.YT);else reject(Error('YouTube API unavailable'));}};
  script.onerror=()=>{clearTimeout(timer);script.remove();reject(Error('YouTube didn’t load'));};
  document.head.append(script);
 }).catch(error=>{ytPromise=null;throw error;});
 return ytPromise;
}
function stopPlayer(){
 const p=liveVideo;liveVideo=null;
 if(!p)return;
 clearTimeout(p.timeout);clearTimeout(p.playTimeout);
 try{p.player?.destroy();}catch{}
 p.frame?.remove();p.info.preview.hidden=false;p.info.controls.hidden=true;
}
function failVideo(entry,blocked=false){
 if(liveVideo!==entry)return;
 const {info}=entry;
 info.failed=true;info.blocked=blocked;
 info.text.textContent=blocked?'This video is unavailable here. Watch it on YouTube below.':'The player couldn’t start. Try inline playback again or watch on YouTube.';
 info.manualButton.textContent=blocked?'Play here':'Try playing here';
 info.manualButton.hidden=blocked;
 stopPlayer();
}
const playAllowed=info=>optIn||videoFocus===info;
function nativeVideoFallback(entry){
 if(liveVideo!==entry)return;
 clearTimeout(entry.timeout);
 const {info}=entry;
 info.mute.hidden=true;
 playbackHint(entry,'Tap the play button in the video, or watch it on YouTube below.');
 info.retry.textContent='Reload inline player';
 info.retry.onclick=()=>{
  if(!playAllowed(info)||document.hidden||visiblePlayer(info.stage)<=.5)return;
  void startPlayer(info);
 };
}
function playbackHint(entry,message){
 if(liveVideo!==entry)return;
 const {info}=entry;
 info.controls.hidden=false;info.retry.hidden=false;info.status.hidden=false;info.status.textContent=message;
}
function playMuted(entry,target){
 const {info}=entry;
 if(liveVideo!==entry||!playAllowed(info)||document.hidden||visiblePlayer(info.stage)<=.5)return;
 clearTimeout(entry.playTimeout);
 info.retry.hidden=true;info.status.hidden=true;target.mute();info.mute.textContent='Unmute';
 entry.playTimeout=setTimeout(()=>{
  if(liveVideo!==entry)return;
  try{if(target.getPlayerState()===1&&target.getCurrentTime()>.08)return;}catch{}
  playbackHint(entry,'Video hasn’t started. Try playing here, or open it on YouTube.');
 },5500);
 target.playVideo();
}
function visiblePlayer(stage){
 const b=stage.getBoundingClientRect();
 const effectiveHeight=window.visualViewport?.height||innerHeight, effectiveWidth=window.visualViewport?.width||innerWidth;
 const top=Math.max(0,$('.top')?.getBoundingClientRect().bottom||0,$('#weekly-top')?.getBoundingClientRect().bottom||0), dock=$('.roller-bottom')?.getBoundingClientRect().top??$('.dock')?.getBoundingClientRect().top??effectiveHeight;
 const width=Math.max(0,Math.min(effectiveWidth,b.right)-Math.max(0,b.left));
 const height=Math.max(0,Math.min(effectiveHeight,dock,b.bottom)-Math.max(top,b.top));
 return b.width>=200&&b.height>=200?(width*height)/(b.height*b.width):0;
}
async function startPlayer(info){
 // Count an attempted inline start; don't repeatedly auto-load unavailable or previously watched IDs.
 videoStartedIDs.add(info.id);
 stopPlayer();
 const frame=el('iframe');frame.title=info.title+' (YouTube video)';
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
 const params=new URLSearchParams({enablejsapi:'1',autoplay:'0',playsinline:'1',origin:location.origin,controls:'1'});
 frame.src='https://www.youtube-nocookie.com/embed/'+info.id+'?'+params;
 const session={info,frame,player:null,timeout:null,playTimeout:null};liveVideo=session;info.preview.hidden=true;info.controls.hidden=true;info.status.hidden=true;info.stage.append(frame);
 try{
  const yt=await youtubeAPI();
  if(liveVideo!==session||!playAllowed(info)||visiblePlayer(info.stage)<=.5||document.hidden)return;
  session.timeout=setTimeout(()=>nativeVideoFallback(session),13000);
  session.player=new yt.Player(frame,{events:{
   onReady:({target})=>{
    if(liveVideo!==session||!playAllowed(info)||document.hidden||visiblePlayer(info.stage)<=.5){if(liveVideo===session)stopPlayer();return;}
    clearTimeout(session.timeout);
    info.controls.hidden=false;info.mute.hidden=false;info.retry.textContent='Play muted';
    info.mute.onclick=()=>{if(target.isMuted()){target.unMute();info.mute.textContent='Mute';}else{target.mute();info.mute.textContent='Unmute';}};
    info.retry.onclick=()=>playMuted(session,target);
    playMuted(session,target);
   },
   onAutoplayBlocked:()=>{
    clearTimeout(session.playTimeout);
    playbackHint(session,'Tap Play muted to start this video.');
   },
   onStateChange:e=>{if(liveVideo===session&&e.data===1){info.retry.hidden=true;info.status.hidden=true;}},
   onError:e=>{if(e?.data===153){failVideo(session,false);info.text.textContent='YouTube could not identify the inline player. Try again or watch on YouTube below.';}else failVideo(session,[100,101,150].includes(e?.data));}
  }});
 }catch{nativeVideoFallback(session);}
}
function scanVideos(){
 videoFrame=0;
 if(document.hidden||filter==='Saved'||document.querySelector('dialog[open]')){videoFocus=null;stopPlayer();return;}
 if(videoFocus?.stage.isConnected&&!videoFocus.failed&&visiblePlayer(videoFocus.stage)>.53){
  if(liveVideo?.info!==videoFocus)void startPlayer(videoFocus);
  return;
 }
 videoFocus=null;
 if(!optIn||reduce.matches||$('#search').value.trim()){stopPlayer();return;}
 // Keep the single current auto player while mostly visible; otherwise seek only unseen IDs.
 if(liveVideo?.info.stage.isConnected&&visiblePlayer(liveVideo.info.stage)>.53)return;
 let best=null, score=.53;
 for(const info of videoStages){
  if(!info.stage.isConnected){videoStages.delete(info);continue;}
  if(info.failed||videoStartedIDs.has(info.id))continue;
  const current=visiblePlayer(info.stage);
  if(current>score){score=current;best=info;}
 }
 if(!best){videoFocus=null;stopPlayer();return;}
 if(liveVideo?.info!==best)void startPlayer(best);
}
function queueVideos(){if(!videoFrame)videoFrame=requestAnimationFrame(scanVideos)}
window.addEventListener('scroll',queueVideos,{passive:true});window.addEventListener('resize',queueVideos);
window.visualViewport?.addEventListener('resize',queueVideos);window.visualViewport?.addEventListener('scroll',queueVideos);
window.addEventListener('pagehide',stopPlayer);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlayer();else queueVideos()});
reduce.addEventListener?.('change',queueVideos);
function qualifyContinuation(){
 return Boolean(edition&&filter==='All'&&!$('#search').value.trim());
}
function updateContinuation(e){
 const key=e?.title&&e?.date?e.title+'@'+e.date:'';
 if(movement.key!==key){
  movement=newContinuation(key);
  movement.editorial=e?[...parshaNames(e)].filter(x=>/^[a-z]+$/.test(x)).reverse().map(slug=>({slug,next:1,pages:0})):[];
 }
}
let editorialCloudConfig;
function publicEditorialConfig(){
 return editorialCloudConfig??=(async()=>{
  try{
   const r=await fetch('./data/supabase-catalog.json',{signal:AbortSignal.timeout(1800)});
   if(!r.ok)return null;
   const c=await r.json();
   if(!/^https:\/\/[a-z]{20}\.supabase\.co\/?$/.test(c.url)||!/^sb_publishable_[\w-]+$/.test(c.key))return null;
   return c;
  }catch{return null}
 })();
}
function validEditorialManifest(p){return p?.schemaVersion===1&&Number.isInteger(p.pages)&&p.pages>=1&&p.pages<=2000&&Number.isInteger(p.pageSize)&&p.pageSize>=1&&p.pageSize<=100&&Number.isInteger(p.count)&&Math.ceil(p.count/p.pageSize)===p.pages}
async function editorialJSON(slug,file,cloudRevision,allowCloud=true){
 if(allowCloud&&(file==='index'||cloudRevision)){
  try{
   const c=await publicEditorialConfig();
   if(c){
    const u=new URL('/rest/v1/torahscroll_catalog_pages',c.url);
    u.search=new URLSearchParams({select:'payload',portion:'eq.'+slug,
     edition:'eq.'+(cloudRevision||'current'),page:'eq.'+(file==='index'?0:file),limit:'1'});
    const r=await fetch(u,{headers:{apikey:c.key},cache:'no-cache',signal:AbortSignal.timeout(3000)});
    if(r.ok){
     const p=(await r.json())?.[0]?.payload;
     if(file==='index'&&validEditorialManifest(p)&&/^[a-f0-9]{32}$/.test(p.revision))return p;
     if(file!=='index'&&p?.schemaVersion===1&&Array.isArray(p.cards)&&p.cards.length>0&&p.cards.length<=100&&
       p.cards.every(c=>c?.parsha===slug&&c?.type==='commentary'&&c?.editorialStatus==='reviewed'&&
        /^(https:\/\/(?:www\.)?sefaria\.org\/|https:\/\/he\.wikisource\.org\/)/i.test(c.sourceUrl||'')&&
        clean(c.excerpt,900).split(/\s+/).length>=8)&&p.cards.every(c=>catalogRow(c)))return p;
    }
   }
  }catch{}
 }
 // A cloud generation's page offsets are valid only for that generation.
 if(cloudRevision)throw Error('Cloud editorial page unavailable');
 const u=new URL('./data/editorial/'+encodeURIComponent(slug)+'/'+file+'.json',location.href);
 const res=await fetch(u,{signal:AbortSignal.timeout(8000)});
 if(!res.ok)throw Error('Editorial page unavailable');
 const payload=await res.json();
 if(payload?.schemaVersion!==1)throw Error('Editorial schema');
 return payload;
}
async function extendWeek({fresh=false}={}){
 if(!qualifyContinuation()||movement.working||!catalogReady)return;
 const m=movement;
 m.working=true;
 render();
 try{
  const originalCount=cards.length+m.extra.length;
  while(m.extra.length+cards.length===originalCount&&m.editorial.length){
   const item=m.editorial.shift();
   try{
    if(!item.pages){
     const p=await editorialJSON(item.slug,'index');
     if(!Number.isInteger(p.pages)||p.pages<1||p.pages>2000||
        !Number.isInteger(p.pageSize)||p.pageSize<1||p.pageSize>100||
        !Number.isInteger(p.count)||Math.ceil(p.count/p.pageSize)!==p.pages)continue;
     item.pages=p.pages;item.pageSize=p.pageSize;item.cloudRevision=p.revision;
    }
    let page;
    try{page=await editorialJSON(item.slug,item.next,item.cloudRevision)}
    catch(error){
     if(!item.cloudRevision)throw error;
     const p=await editorialJSON(item.slug,'index',false,false);
     if(!validEditorialManifest(p))throw error;
     item.pages=p.pages;item.pageSize=p.pageSize;item.cloudRevision=undefined;item.next=1;
     page=await editorialJSON(item.slug,item.next);
    }
    if(m!==movement)return;
    if(!Array.isArray(page.cards)||page.cards.length>item.pageSize)continue;
    if(++item.next<=item.pages)m.editorial.push(item);
    const displayed=[...cards,...m.extra];
    const seen=new Set(displayed.map(x=>x[0]));
    const refs=new Set(displayed.map(x=>String(x[4]).normalize('NFKC').toLowerCase().replace(/[^a-z0-9]+/g,'')));
    const urls=new Set(displayed.map(x=>safeURL(x[5])?.href).filter(Boolean));
    for(const c of page.cards){
     if(c?.editorialStatus!=='reviewed'||clean(c.excerpt,900).split(/\s+/).length<8)continue;
     const found=catalogRow(c);
     if(!found||found.parsha!==item.slug)continue;
     const row=found.row,k=String(row[4]).normalize('NFKC').toLowerCase().replace(/[^a-z0-9]+/g,'');
     const url=safeURL(row[5])?.href;
     if(seen.has(row[0])||(k&&refs.has(k))||(url&&urls.has(url)))continue;
     seen.add(row[0]);refs.add(k);if(url)urls.add(url);m.extra.push(row);
    }
   }catch{if(m!==movement)return; /* Keep reviewed cards intact when an index is unavailable. */}
  }
  if(m.extra.length+cards.length>originalCount){
   if(fresh){m.intro=m.extra.slice(0,4);per=BATCH}
   else per=Math.max(per,originalCount+BATCH)
  }
 }finally{
  m.working=false;
  if(m===movement){render(fresh);requestAnimationFrame(autofillIfNear);}
 }
}
const PALETTES=['sand','plum','moss','sky','rose'];
function toneFor(id){
 let hash=2166136261;
 for(const x of String(id))hash=Math.imul(hash^x.codePointAt(0),16777619);
 return PALETTES[(hash>>>0)%PALETTES.length];
}
const POST_ID=/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,99}$/;
const shareDialog=$('#card-dialog'), shareHeading=$('#card-dialog-title'), shareBody=$('#card-dialog-body');
const sharedCatalogRow=id=>{
 if(!POST_ID.test(id||''))return;
 for(const rows of catalogByParsha.values()){const match=rows.find(row=>row[0]===id);if(match)return match;}
 for(const rows of Object.values(seed)){const match=rows.find(row=>row[0]===id);if(match)return match;}
};
function postShareURL(row){
 if(row[7]?.library)return safeURL(row[5])?.href||'https://kaphtziel.com/torahscroll/';
 const known=sharedCatalogRow(row[0]);
 if(!known)return safeURL(row[5])?.href||'https://kaphtziel.com/torahscroll/';
 return 'https://kaphtziel.com/torahscroll/#card='+encodeURIComponent(row[0]);
}
function shareMessage(row,includeNote=false){
 const [,kind,title,body,credit,source]=row, url=postShareURL(row);
 const attribution=credit||kind, note=clean(notes[row[0]],4000);
 return [title,body,attribution,source!==url?safeURL(source)?.href:'',url,includeNote&&note?'My reflection:\n'+note:''].filter(Boolean).join('\n\n');
}
function uiButton(label,act){const b=el('button',label);b.type='button';b.onclick=act;return b;}
function showCardDialog(title,...content){
 stopPlayer();shareHeading.textContent=title;shareBody.replaceChildren(...content);
 if(!shareDialog.open)shareDialog.showModal();
}
function removeSharedHash(){
 if(location.hash.startsWith('#card=')){const u=new URL(location.href);u.hash='';history.replaceState(null,'',u.href);}
}
shareDialog.addEventListener('close',()=>{removeSharedHash();queueVideos();});
async function copyShare(text,status){
 try{await navigator.clipboard.writeText(text);status.textContent='Copied';}
 catch{
  let field=shareBody.querySelector('.copy-field');
  if(!field){field=el('textarea',null,'copy-field');field.readOnly=true;field.setAttribute('aria-label','Text to copy');shareBody.append(field);}
  field.value=text;field.focus();field.select();status.textContent='Select and copy the text below.';
 }
}
function showShare(row){
 const msg=el('p',null,'card-dialog-status'), buttons=el('div',null,'card-dialog-actions');
 msg.setAttribute('role','status');
 const opt=el('input');opt.type='checkbox';
 const reflection=el('label',null,'reflection-choice');reflection.append(opt,document.createTextNode(' Include my reflection'));
 const include=()=>opt.checked&&!!clean(notes[row[0]],4000);
 if(typeof navigator.share==='function')buttons.append(uiButton('Share…',async()=>{
  try{await navigator.share({title:'TorahScroll · '+row[2],text:shareMessage(row,include())});}
  catch(e){if(e.name!=='AbortError')msg.textContent='Use Copy text or Copy link to share.';}
 }));
 buttons.append(uiButton('Copy text',()=>copyShare(shareMessage(row,include()),msg)));
 buttons.append(uiButton(sharedCatalogRow(row[0])?'Copy link':'Copy source link',()=>copyShare(postShareURL(row),msg)));
 showCardDialog('Share this post',el('p',row[2]),...(clean(notes[row[0]],4000)?[reflection]:[]),buttons,msg);
}
function openSharedCard(){
 if(!location.hash.startsWith('#card='))return;
 let id='';try{id=decodeURIComponent(location.hash.slice(6));}catch{}
 const row=sharedCatalogRow(id);
 if(row){showCardDialog('A shared TorahScroll post',post(row,{shared:true}));}
 else if(catalogReady)showCardDialog('Post unavailable',el('p','This shared post couldn’t be loaded. You can still read this week’s feed.'));
}
window.addEventListener('hashchange',openSharedCard);
function reflectOn(row){
 const field=el('textarea'), status=el('p',null,'card-dialog-status'), buttons=el('div',null,'card-dialog-actions');
 field.setAttribute('aria-label','Your reflection');field.maxLength=4000;field.value=clean(notes[row[0]],4000);
 const info=el('p','Your reflection stays on this device unless you choose to share it.');
 buttons.append(uiButton('Save reflection',()=>{
  const text=clean(field.value,4000);
  if(text){notes[row[0]]=text;saved[row[0]]=row;put('saved',saved);}
  else delete notes[row[0]];
  put('notes-v1',notes);shareDialog.close();
  if(filter==='Saved')render(true);
  else for(const b of document.querySelectorAll('#feed [data-save-id]'))if(b.dataset.saveId===row[0])syncSave(b,row[0]);
 }));
 status.setAttribute('role','status');
 showCardDialog('Reflect on this',el('p',row[2]),field,info,buttons,status);field.focus();
}
const pins=get('notebook-pins-v1',[]);
const pinned=new Set(Array.isArray(pins)?pins.filter(id=>POST_ID.test(id)):[]);
function exportNotebook(){
 const items=Object.entries(saved).map(([id])=>({id,note:clean(notes[id],4000),pin:pinned.has(id)})).filter(item=>sharedCatalogRow(item.id));
 const blob=new Blob([JSON.stringify({version:1,app:'TorahScroll',items},null,2)],{type:'application/json'});
 const href=URL.createObjectURL(blob),link=el('a');
 link.href=href;link.download='TorahScroll-notebook.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);
}
function sharedIdFromPaste(input){
 const value=clean(input,5000);
 try{
  const url=new URL(value);
  if(url.protocol!=='https:'||!['kaphtziel.com','52gates.com'].includes(url.hostname)||!/^\/torahscroll\/?$/.test(url.pathname)||!url.hash.startsWith('#card='))return '';
  const id=decodeURIComponent(url.hash.slice(6));return POST_ID.test(id)?id:'';
 }catch{return POST_ID.test(value)?value:'';}
}
function notebookTools(){
 const status=el('p',null,'card-dialog-status');
 status.setAttribute('role','status');
 const input=el('input');input.type='url';input.setAttribute('aria-label','Shared post link');input.placeholder='Paste a TorahScroll link';
 const add=uiButton('Add shared post',()=>{
  const row=sharedCatalogRow(sharedIdFromPaste(input.value));
  if(!row){status.textContent='That TorahScroll post is not in the catalog.';return;}
  saved[row[0]]=row;put('saved',saved);render(true);status.textContent='Post added.';
 });
 const file=el('input');file.type='file';file.accept='.json,application/json';file.hidden=true;
 file.onchange=async()=>{
  const selected=file.files?.[0];if(!selected)return;
  try{
   if(selected.size>5000000)throw Error('Large file');
   const payload=JSON.parse(await selected.text());
   if(!payload||payload.app!=='TorahScroll'||payload.version!==1||!Array.isArray(payload.items)||payload.items.length>5000)throw Error('Invalid backup');
   let added=0, skipped=0;
   for(const item of payload.items){
    if(!item||typeof item.id!=='string'){skipped++;continue;}
    const row=sharedCatalogRow(item.id);if(!row){skipped++;continue;}
    const note=clean(item.note,4000);
    if(!Object.hasOwn(saved,item.id)){saved[item.id]=row;added++;}
    if(note&&!clean(notes[item.id],4000))notes[item.id]=note;
    if(item.pin===true)pinned.add(item.id);
   }
   put('saved',saved);put('notes-v1',notes);put('notebook-pins-v1',[...pinned]);
   render(true);status.textContent=added+' post'+(added===1?'':'s')+' added.'+(skipped?' '+skipped+' unavailable in this catalog.':'')+' Existing reflections were kept.';
  }catch{status.textContent='That file isn’t a readable TorahScroll backup.';}
  finally{file.value='';}
 };
 const line=el('div',null,'card-dialog-actions'), controls=el('div',null,'card-dialog-actions');
 line.append(input,add);controls.append(uiButton('Export backup',exportNotebook),uiButton('Import backup',()=>file.click()));
 showCardDialog('Notebook tools',el('p','Back up reflections and catalog posts, or add a post shared with you. Source-only recommendations aren’t included in backups.'),line,controls,file,status);
}
$('#notebook-tools').onclick=notebookTools;
function post(row,{shared=false,displaysPortion=false}={}){
 const [id,kind,title,body,credit,url,he,meta={}]=row;
 const c=el('article',null,'card');c.dataset.kind=kind;c.dataset.cardId=id;c.dataset.tone=toneFor(id);
 if(meta.revisit)c.dataset.revisit='true';
 if(meta.library)c.dataset.library='true'; 
 const header=el('header',null,'post-head'), avatar=el('div',null,'avatar'), by=el('div',null,'post-author');
 avatar.append(icon(kind));const parts=String(credit).split(' · '), commentary=kind==='Commentary';
 const who=commentary?(meta.teacher||meta.attribution||parts[0]):parts[0];
 const renderingLabel={paraphrase:'Teaching in our words',translation:'TorahScroll translation',reflection:'Reflection',rendering:'TorahScroll rendering'};
 by.append(el('strong',who),el('span',[meta.revisit?'Revisit this week':meta.library?'Sefaria library':kind,displaysPortion?meta.portionDisplay:null,meta.tradition,meta.era,meta.seasonal,meta.language,...parts.slice(1)].filter(Boolean).join(' · ')));
 header.append(avatar,by);c.append(header);
 const copy=el('div',null,(kind==='Torah'&&he)||(kind==='Commentary'&&!meta.library)?'post-copy quote':'post-copy');copy.append(el('h2',title));if(body)copy.append(el('p',body));c.append(copy);
 if(kind==='Video'&&meta.videoId&&filter!=='Saved'&&!shared)c.append(stageVideo(title,meta.videoId));
 if(kind==='Art'&&meta.imageUrl){
  const figure=el('figure',null,'post-art'),img=el('img');img.alt=meta.imageAlt||title;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
  img.addEventListener('error',()=>{img.hidden=true;},{once:true});img.src=meta.imageUrl;
  figure.append(img,el('figcaption',[meta.attribution,meta.license].filter(Boolean).join(' · ')));c.append(figure);
 }else if(commentary){
  const citation=[parts[0]!==who?parts[0]:'',renderingLabel[meta.rendering]].filter(Boolean).join(' · ');
  if(citation)c.append(el('p',citation,'card-credit'));
 }else if(meta.attribution)c.append(el('p',meta.attribution,'card-credit'));
 if(meta.translation&&meta.translation!==body){
  const d=el('details',null,'commentary-details');
  const synopsis=meta.translationKind==='selected-original-rendering'?'Read fuller translation':meta.rendering==='paraphrase'?'Read more':meta.rendering==='rendering'?'Read fuller rendering':'Read fuller translation';
  d.append(el('summary',synopsis),el('p',meta.translation));c.append(d);
 }
 if(meta.translationUrl&&safeURL(meta.translationUrl)){
  const link=anchor('Read translation ↗',meta.translationUrl);
  link.className='card-credit translation-link';c.append(link);
 }
 if(he){const d=el('details',null,'hebrew-details'),h=el('p',he);h.dir='rtl';h.lang='he';d.append(el('summary','Show Hebrew'),h);c.append(d)}
 const label=kind==='Video'?(meta.videoId?'Watch on YouTube':'Watch'):kind==='Audio'?'Listen':kind==='Art'?'View original':'Read source';
 const bar=el('div',null,'post-actions'), link=anchor('',url), btn=el('button',null,'action');
 link.className='action';link.append(icon('External'),el('span',label));link.setAttribute('aria-label',label+': '+credit);
 btn.type='button';btn.dataset.saveId=id;syncSave(btn,id);
 const toggleSave=()=>{
  if(Object.hasOwn(saved,id)){delete saved[id];delete notes[id];pinned.delete(id);put('notes-v1',notes);put('notebook-pins-v1',[...pinned]);}
  else saved[id]=row;
  put('saved',saved);syncSave(btn,id);if(filter==='Saved')render(true);
 };
 btn.onclick=()=>{
  if(Object.hasOwn(saved,id)&&clean(notes[id],4000)){
   const remove=uiButton('Remove post and reflection',()=>{toggleSave();shareDialog.close();});
   showCardDialog('Remove from notebook?',el('p','This also deletes the reflection saved on this device.'),remove);
  }else toggleSave();
 };
 const share=uiButton('',()=>showShare(row)), reflect=uiButton('',()=>reflectOn(row));
 share.className=reflect.className='action';
 share.append(icon('Share'),el('span','Share'));reflect.append(icon('Reflect'),el('span','Reflect'));
 bar.append(link,btn,share,reflect);
 if(window.TorahScrollSit?.canOpen(row)){
  const sit=uiButton('',()=>{
   if(shareDialog.open)shareDialog.close();
   window.TorahScrollSit.open(row,{trigger:sit,onReflect:reflectOn});
  });
  sit.className='action';sit.append(icon('Practice'),el('span','Sit with this'));bar.append(sit);
 }
 if(window.TorahScrollDiscovery&&['Torah','Teaching','Commentary'].includes(kind)&&!meta.library&&!meta.revisit&&body){
  const more=uiButton('',()=>showThread(row));
  more.className='action';more.append(icon('Thread'),el('span','Follow the thread'));bar.append(more);
 }
 if(filter==='Saved'&&!shared){
  const pin=uiButton(pinned.has(id)?'Unpin':'Pin',()=>{if(pinned.has(id))pinned.delete(id);else pinned.add(id);put('notebook-pins-v1',[...pinned]);render(true);});
  pin.className='action';pin.setAttribute('aria-pressed',String(pinned.has(id)));bar.append(pin);
  if(clean(notes[id],4000))c.append(el('p',notes[id],'notebook-note'));
 }
 c.append(bar);return c;
}
const practiceButton=$('#start-practice');
const gateButton=$('#open-gate');
function discoveryPool(row){
 const historical=row?.[7]?.portion||Object.entries(seed).find(([,items])=>items.some(item=>item[0]===row?.[0]))?.[0];
 const active=edition?parshaNames(edition):new Set();
 if(historical&&!active.has(parshaSlug(historical))){
  const name=parshaSlug(historical);
  const extra=Object.entries(seed).filter(([n])=>parshaSlug(n)===name).flatMap(([,items])=>items);
  return {week:new Set([name]),pool:uniqueRows(catalogByParsha.get(name)||[],extra)};
 }
 return {week:active,pool:cards};
}
function showThread(row){
 const d=window.TorahScrollDiscovery;if(!d)return;
 const {week,pool}=discoveryPool(row);
 const related=d.followThread(row,pool,{week,limit:3});
 if(!related.length){showCardDialog('Follow the thread',el('p','No close companion teaching is available for this post yet.'),anchor('Read the original source ↗',row[5]));return;}
 const results=el('div',null,'thread-results');
 for(const {row:nearby,reason} of related){
  const section=el('section');
  section.append(el('p',reason,'notebook-note'),post(nearby,{shared:true}));results.append(section);
 }
 showCardDialog('Follow the thread',el('p','More to read alongside “'+row[2]+'”.'),results);
}
function openGate(){
 const d=window.TorahScrollDiscovery;if(!d||!edition)return;
 const state=get('gate-history-v1',{}), week=parshaNames(edition);
 const {row,recent}=d.openGate(cards,{week,recent:state?.date===edition.date?state.recent:[]});
 if(!row){showCardDialog('Open a Gate',el('p','There aren’t any eligible teachings for this week yet.'));return;}
 put('gate-history-v1',{date:edition.date,recent});
 showCardDialog('Open a Gate',post(row,{shared:true}),uiButton('Another teaching',openGate));
}
gateButton.onclick=openGate;
practiceButton.onclick=()=>{
 const practice=cards.find(row=>window.TorahScrollSit?.canOpen(row));
 if(practice)window.TorahScrollSit.open(practice,{trigger:practiceButton,onReflect:reflectOn});
};
document.addEventListener('torahscroll:sit-change',event=>{if(event.detail?.open)stopPlayer();else queueVideos();});
const BATCH=8;
const returnToReading=get('weekly-progress-v1',null);
const resume=$('#continue-reading');
const readTracker=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 if(filter!=='All'||$('#search').value.trim()||window.scrollY<150||document.querySelector('dialog[open]')||!edition)return;
 const current=entries.filter(e=>e.isIntersecting&&e.intersectionRatio>=.58).at(-1)?.target.dataset.cardId;
 if(current&&cards.some(row=>row[0]===current))put('weekly-progress-v1',{date:edition.date,card:current});
},{threshold:[.58]}):null;
resume.onclick=()=>{
 const i=uniqueWeekRows().findIndex(row=>row[0]===returnToReading?.card);
 if(i<0)return;
 filter='All';$('#search').value='';render(true);
 per=Math.ceil((i+1)/BATCH)*BATCH;render();
 const target=[...$('#feed').children].find(node=>node.dataset.cardId===returnToReading.card);
 if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:'instant'});}
};
function uniqueWeekRows(){
 const intro=movement.intro;
 if(!intro.length)return cards.concat(movement.extra);
 const picked=new Set(intro.map(row=>row[0]));
 const result=[...cards];
 for(const [i,row] of intro.entries())result.splice(Math.min(2*i+1,result.length),0,row);
 return result.concat(movement.extra.filter(row=>!picked.has(row[0])));
}
// Only current public manifests select a revision. Never search historical editions.
let searchRemoteRows=[],searchSnapshotState='idle',searchSnapshotTime=0,searchSnapshotGeneration=0;
async function refreshCatalogSearch(force=false){
 if(!force&&(searchSnapshotState==='loading'||((searchSnapshotState==='ready'&&Date.now()-searchSnapshotTime<300000)||(searchSnapshotState==='partial'&&Date.now()-searchSnapshotTime<20000))))return;
 const generation=++searchSnapshotGeneration;
 searchSnapshotState='loading';if($('#search').value.trim()&&filter!=='Saved')render(true);
 let partial=false,next=[];
 try{
  const config=await publicEditorialConfig();if(!config)throw Error('Editorial service unavailable');
  const url=new URL('/rest/v1/torahscroll_catalog_pages',config.url);
  const fetchRows=async(params)=>{
   url.search=new URLSearchParams(params);
   const res=await fetch(url.href,{headers:{apikey:config.key},signal:AbortSignal.timeout(8000),cache:'no-cache'});
   if(!res.ok)throw Error('Editorial search response');
   const rows=await res.json();if(!Array.isArray(rows))throw Error('Editorial search schema');return rows;
  };
  const manifests=await fetchRows({select:'portion,payload',edition:'eq.current',page:'eq.0',order:'portion.asc',limit:'200'});
  if(manifests.length>=200)throw Error('Editorial search manifest limit');
  const byPortion=new Map();
  for(const {portion,payload} of manifests){
   if(!/^[a-z]+$/.test(portion)||!validEditorialManifest(payload)||!/^[a-f0-9]{32}$/.test(payload.revision)){partial=true;continue;}
   byPortion.set(portion,payload);
  }
  const plan=[...byPortion],batchSize=12;
  let budget=1000;
  const catalogCount=plan.reduce((n,[,p])=>n+p.count,0);
  if(catalogCount>25000)partial=true;
  // Paginate page records in small groups. Match each portion to its own revision.
  for(let start=0;start<plan.length;start+=8){
   if(generation!==searchSnapshotGeneration)return;
   const group=plan.slice(start,start+8),expected=group.reduce((n,[,p])=>n+p.pages,0),state=new Map(group.map(([slug,p])=>[slug,{manifest:p,pages:new Set(),count:0}]));
   const or='('+group.map(([slug,p])=>'and(portion.eq.'+slug+',edition.eq.'+p.revision+',page.gte.1,page.lte.'+p.pages+')').join(',')+')';
   try{
    for(let offset=0;offset<expected;offset+=batchSize){
     if(budget<=0||next.length>=25000){partial=true;break;}
     budget-=batchSize;
     const rows=await fetchRows({select:'portion,page,payload',or,order:'portion.asc,page.asc',limit:String(batchSize),offset:String(offset)});
     if(rows.length!==Math.min(batchSize,expected-offset))partial=true;
     if(!rows.length)break;
     for(const {portion,page,payload} of rows){
      const st=state.get(portion);
      if(!st||!Number.isInteger(page)||page<1||page>st.manifest.pages||st.pages.has(page)||payload?.schemaVersion!==1||!Array.isArray(payload.cards)||payload.cards.length>st.manifest.pageSize){partial=true;continue;}
      st.pages.add(page);st.count+=payload.cards.length;
      for(const c of payload.cards){
       if(c?.parsha!==portion||c?.type!=='commentary'||c?.editorialStatus!=='reviewed'||!/^https:\/\/(?:www\.)?sefaria\.org\/|^https:\/\/he\.wikisource\.org\//i.test(c.sourceUrl||''))continue;
       const converted=catalogRow(c);if(converted&&next.length<25000)next.push(converted.row);
      }
     }
    }
   }catch{partial=true;}
   for(const {manifest,pages,count} of state.values())if(pages.size!==manifest.pages||count!==manifest.count)partial=true;
  }
 }catch{partial=true;}
 if(generation!==searchSnapshotGeneration)return;
 searchRemoteRows=next;searchSnapshotTime=Date.now();searchSnapshotState=partial?'partial':'ready';
 if($('#search').value.trim()&&filter!=='Saved')render(true);
}
function rankCatalogRows(rows,query){
 const fold=s=>String(s??'').normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase();
 const needle=fold(query).trim().replace(/\s+/g,' '),words=needle.split(' ');
 return rows.map((row,i)=>{
  const d=row[7]||{},title=fold(row[2]),source=fold([row[4],d.attribution,d.portion].join(' '));
  const body=fold([row[3],row[6],d.translation,d.tradition,d.era,d.teacher].join(' '));
  if(!words.every(w=>[title,source,body].some(s=>s.includes(w))))return null;
  return {row,i,rank:(title===needle?100:0)+(title.includes(needle)?40:0)+(source.includes(needle)?20:0)+(body.includes(needle)?10:0)+words.reduce((n,w)=>n+(title.includes(w)?4:source.includes(w)?2:1),0)};
 }).filter(Boolean).sort((a,b)=>b.rank-a.rank||a.i-b.i).map(x=>x.row);
}
function wholeCatalogRows(){
 const seen=new Set();
 return [...catalogByParsha.values()].flat().concat(searchRemoteRows,cards).filter(row=>row&&row[0]&&!seen.has(row[0])&&seen.add(row[0]));
}

function render(reset=false){
 if(reset){per=BATCH;stopPlayer();videoStages.clear();videoFocus=null;readTracker?.disconnect();}
 const fs=$('#filters');if(!fs.children.length){
  for(const name of ['All','Torah','Teaching','Rabbinic','Hasidic','Kabbalistic','Video','Audio','Art']){
   const b=el('button',null,'chip'), mark=el('span',null,'chip-mark');b.type='button';b.dataset.filter=name;mark.append(icon(name));b.append(mark,el('span',name));b.onclick=()=>setView(name);fs.append(b);
  }
 }
 for(const b of fs.children)b.setAttribute('aria-pressed',String(b.dataset.filter===filter));
 practiceButton.disabled=!cards.some(row=>window.TorahScrollSit?.canOpen(row));
 gateButton.hidden=filter!=='All'||!!$('#search').value.trim();gateButton.disabled=!cards.length||!window.TorahScrollDiscovery;
 for(const b of document.querySelectorAll('.dock [data-view]')){if(b.dataset.view===(filter==='Saved'?'Saved':'All'))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 $('#video-settings').hidden=filter==='Saved';$('#notebook-toolbar').hidden=filter!=='Saved';
 const box=$('#search');box.placeholder=filter==='Saved'?'Search your notebook':'Search all Torah portions';
 renderPodcast();
 const f=$('#feed'),q=box.value, varied=uniqueWeekRows().concat(qualifyContinuation()?movement.replays:[]);
 const globalSearch=filter!=='Saved'&&!!q.trim();
 const rows=(filter==='Saved'?Object.values(saved).sort((a,b)=>Number(pinned.has(b[0]))-Number(pinned.has(a[0]))):globalSearch?wholeCatalogRows().filter(c=>inFilter(c,filter)):varied.filter(c=>inFilter(c,filter))).filter(c=>Array.isArray(c)&&c.length>=6), list=globalSearch?rankCatalogRows(rows,q):matchCards(rows,q);
 const searchScope=globalSearch?(searchSnapshotState==='loading'||searchSnapshotState==='idle'?' · checking the full catalog…':(searchSnapshotState==='partial'||!catalogByParsha.size)?' · some sources could not load':' · across all portions'):'';
 resume.hidden=filter!=='All'||!!q.trim()||!edition||edition.date!==returnToReading?.date||!cards.some(row=>row[0]===returnToReading.card);
 const mainLabel=filter==='Saved'?'Your notebook':filter==='All'?'This week’s stream':filter;
 $('#section').textContent=q.trim()?list.length+' matching '+(list.length===1?'post':'posts')+searchScope:mainLabel+(qualifyContinuation()&&cards.length?' · '+cards.length+' selected posts':list.length?' · '+list.length+' '+(list.length===1?'post':'posts'):'');
 if(reset||!list.length)f.replaceChildren();
 for(let i=f.children.length;i<Math.min(per,list.length);i++){const node=post(list[i],{displaysPortion:globalSearch});f.append(node);if(filter==='All'&&!q.trim()&&i<cards.length)readTracker?.observe(node);}
 if(!list.length&&$('#portion-podcast').hidden)f.append(el('p',q.trim()?(globalSearch&&searchSnapshotState==='loading'?'Checking all portions…':'No posts match this search.'):filter==='Saved'?'Save a post or write a reflection to find it here later.':edition?'Nothing in this category yet. Try All or Torah.':'The calendar is unavailable. Try again when you’re online.','note'));
 const canContinue=qualifyContinuation()&&(movement.editorial?.length>0||cards.length+movement.extra.length>1);
 $('#more').hidden=list.length<=per&&!canContinue;
 $('#more').disabled=canContinue&&movement.working;
 $('#more').textContent=movement.working&&canContinue?'Finding more sources…':'Show more';
 $('#feed-end').hidden=!(canContinue&&movement.working);
 $('#feed-end').textContent=!$('#feed-end').hidden?'Looking for related readings from this week’s portion.':'';
 queueVideos();
}
function show(e,mode){
 const previous=edition;edition=e;cards=selectCards(e);updateContinuation(e);const h=$('#title');
 h.replaceChildren(document.createTextNode(e?e.title.replace(/^Parashat /,''):'TorahScroll'));
 if(e?.hebrew){const he=el('span',' '+e.hebrew,'hebrew');he.lang='he';he.dir='rtl';h.append(he)}
 const mid=e?new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(e.date+'T12:00:00Z')):'';
 $('#meta').textContent=e?mid+(e.leyning?.torah?' · '+e.leyning.torah:''):'No upcoming reading loaded.';
 $('#status').textContent=mode==='fallback'?'Checking Hebcal for this week’s reading.':mode==='offline'?(e?'Showing the offline calendar.':'Couldn’t reach Hebcal.'):'';
 $('#sticky-portion').textContent=e?e.title.replace(/^Parashat /,''):'TorahScroll';
 const readings=$('#weekly-aliyot-links');
 readings.replaceChildren();
 for(let i=1;i<=7;i++){
  const ref=e?.leyning?.[i];
  if(typeof ref==='string'&&ref)readings.append(anchor('Aliyah '+i+' · '+ref,sourceLink(ref)));
 }
 $('#weekly-aliyot').hidden=!readings.children.length;
 renderPodcast();
 const same=previous?.date===e?.date&&previous?.title===e?.title&&JSON.stringify(previous?.leyning)===JSON.stringify(e?.leyning);
 if(!same||!$('#feed').children.length){render(true);requestAnimationFrame(autofillIfNear);}
}
function offlineEdition(keepCurrent,from,mode,cached){
 const current=keepCurrent?pick([edition],from):null;
 return current||pick([...(Array.isArray(cached)?cached:[]),...fallback[mode]],from);
}
async function load(keepCurrent=false){
 const request=++serial,from=plainDate(),mode=calendar,cached=get('calendar-'+mode,[]);
 const current=keepCurrent?pick([edition],from):null;
 if(!current)show(offlineEdition(keepCurrent,from,mode,cached),'fallback');
 try{
  const p=new URLSearchParams({v:'1',cfg:'json',s:'on',leyning:'on',i:mode,start:from,end:rangeEnd(from)});
  const response=await fetch('https://www.hebcal.com/hebcal?'+p,{signal:AbortSignal.timeout(7000)});
  if(!response.ok)throw Error('Calendar response');const j=await response.json();
  if(request!==serial)return;
  const chosen=pick(j.items||[],plainDate());if(!chosen)throw Error('No weekly portion');
  put('calendar-'+mode,j.items);show(chosen,'live');
 }catch{if(request===serial)show(offlineEdition(keepCurrent,plainDate(),mode,cached),'offline')}
}
$('#search').addEventListener('input',()=>{render(true);if(filter!=='Saved'&&$('#search').value.trim())void refreshCatalogSearch();});for(const b of document.querySelectorAll('.dock button[data-view]'))b.onclick=()=>setView(b.dataset.view,true);
$('#locale').value=calendar;$('#locale').onchange=()=>{calendar=$('#locale').value==='on'?'on':'off';put('locale',calendar);void load()};
function revisitOrder(rows,previous,random=Math.random){
 const shuffled=[...rows];
 for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]}
 if(shuffled.length>1&&shuffled[0][0]===previous)[shuffled[0],shuffled[1]]=[shuffled[1],shuffled[0]];
 if(shuffled.length>2&&shuffled.every((row,i)=>row[0]===rows[i][0]))[shuffled[1],shuffled[2]]=[shuffled[2],shuffled[1]];
 return shuffled;
}
function loadMore(){
 if($('#more').hidden||$('#more').disabled||!catalogReady)return;
 const unique=uniqueWeekRows();
 if(!qualifyContinuation()||$('#feed').children.length<unique.length+movement.replays.length){per+=BATCH;render();requestAnimationFrame(autofillIfNear);}
 else if(movement.editorial?.length)void extendWeek();
 else if(unique.length>1){
  const previous=movement.replays.at(-1)?.[0]||unique.at(-1)?.[0];
  const eligible=unique.filter(row=>row[1]!=='Torah');
  const pool=eligible.length>1?eligible:unique;
  movement.replays.push(...revisitOrder(pool,previous).map(row=>[...row.slice(0,7),{...row[7],revisit:true}]));
  per=unique.length+movement.replays.length-pool.length+BATCH;render();requestAnimationFrame(autofillIfNear);
 }
}
function autofillIfNear(){
 if(!catalogReady||document.hidden||$('#more').hidden)return;
 const edge=$('#feed-sentinel').getBoundingClientRect();
 if(edge.top>=0&&edge.top<=innerHeight+300)loadMore();
}
$('#more').onclick=loadMore;
if('IntersectionObserver'in window){new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))loadMore();},{rootMargin:'0px 0px 300px 0px'}).observe($('#feed-sentinel'))}
var podcastDirectory={};
function renderPodcast(){
 const target=$('#portion-podcast');
 target.hidden=filter!=='Audio'||!edition||!!$('#search').value.trim();
 if(target.hidden)return;
 target.replaceChildren();
 const q=$('#search').value.trim().toLocaleLowerCase();
 const items=[...new Map([...parshaNames(edition)].flatMap(s=>podcastDirectory?.[s]||[]).map(x=>[x.url,x])).values()];
 const list=el('ul');
 for(const item of items){
  const u=safeURL(item?.url), title=clean(item?.title,180);
  if(!u||u.hostname!=='soundcloud.com'||!/^\/rabbi-ben-newman\/[a-z0-9-]+$/.test(u.pathname)||!title||(q&&!('the neshamah project '+title.toLocaleLowerCase()).includes(q)))continue;
  const li=el('li');li.append(anchor(title,u.href));list.append(li);
 }
 if(q&&!list.children.length){target.hidden=true;return}
 target.append(el('h2','The Neshamah Project'));
 if(list.children.length)target.append(list);
 target.append(anchor('Browse the podcast on Apple Podcasts','https://podcasts.apple.com/us/podcast/the-neshamah-project/id979100756'));
}
async function loadPodcast(){
 try{
  const r=await fetch('./data/podcast-episodes.json',{cache:'no-cache',signal:AbortSignal.timeout(7000)});
  if(!r.ok)return;
  const p=await r.json();
  if(p?.schemaVersion!==1||!p.portions)return;
  podcastDirectory=Object.fromEntries(Object.entries(p.portions).filter(([,v])=>Array.isArray(v)).map(([k,v])=>[k,v.filter(x=>x&&typeof x.url==='string').slice(0,100)]));
  renderPodcast();
 }catch{}
}
let refreshBusy=false;
async function refreshWeek(){
 const control=$('#refresh-week'), status=$('#week-refresh-status');
 if(refreshBusy)return;
 refreshBusy=true;control.disabled=true;status.textContent='Refreshing…';
 movement=newContinuation('');
 updateContinuation(edition);editorialCloudConfig=undefined;
 try{
  await Promise.all([load(true),loadCatalog(),loadPodcast()]);
  if(filter!=='Saved'&&$('#search').value.trim())await refreshCatalogSearch(true);
  render(true);
  if(qualifyContinuation())await extendWeek({fresh:true});
  status.textContent='Feed refreshed';
 }finally{refreshBusy=false;control.disabled=false;}
}
$('#refresh-week').onclick=refreshWeek;
let pullStart=null, pullCue='';
function finishPull(event){
 const t=event?.changedTouches[0], start=pullStart;
 pullStart=null;
 if(t&&start?.claimed&&!refreshBusy&&t.clientY-start.y>=64&&Math.abs(t.clientX-start.x)<50){
  pullCue='';
  void refreshWeek();
 }else if(pullCue&&!refreshBusy){
  $('#week-refresh-status').textContent='';
  pullCue='';
 }
}
window.addEventListener('touchstart',event=>{
 pullStart=!refreshBusy&&filter!=='Saved'&&window.scrollY<=2&&event.touches.length===1&&
   event.target instanceof Element&&event.target.closest('main')&&!event.target.closest('button,input,select,a,dialog,summary,.filters')?
  {x:event.touches[0].clientX,y:event.touches[0].clientY,claimed:false}:null;
},{passive:true});
window.addEventListener('touchmove',event=>{
 if(!pullStart)return;
 if(event.touches.length!==1){finishPull();return}
 const t=event.touches[0], y=t.clientY-pullStart.y, x=Math.abs(t.clientX-pullStart.x);
 if(!pullStart.claimed){
  if(y< -8||x>Math.max(18,y)||window.scrollY>2){finishPull();return}
  if(y<10)return;
  pullStart.claimed=true;
 }
 if(event.cancelable)event.preventDefault();
 const cue=y>=64&&x<50?'Release to refresh':'Pull down to refresh';
 if(cue!==pullCue){pullCue=cue;$('#week-refresh-status').textContent=cue}
},{passive:false});
window.addEventListener('touchend',finishPull,{passive:true});
window.addEventListener('touchcancel',()=>finishPull(),{passive:true});
void Promise.all([loadCatalog(),load()]).then(()=>{if(!refreshBusy&&qualifyContinuation())void extendWeek({fresh:true})});void loadPodcast();
