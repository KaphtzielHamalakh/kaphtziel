import React,{useEffect,useState,useMemo,useRef} from 'react';
import {BookOpen,Library,GraduationCap,Music2,CalendarDays,Bookmark,Settings2,Headphones,ArrowUpRight,ChevronRight,SlidersHorizontal,X,Info,CheckCircle2} from 'lucide-react';
import {loadData,loadReading,DEFAULT_SETTINGS,INITIAL_READING,readSaved,normalizeStudyState,formatType,dateInfo,displayName,readingFamilies} from './data.js';
import {Player,download} from './audio.js';
import {pretty} from './engine.js';
import {Reader,VoiceSettings} from './Reader.jsx';
import {ReadingLibrary,CalendarPanel,SavedPanel,AboutPanel} from './Panels.jsx';
import {MelodyArchive,LessonsPanel} from './Practice.jsx';
const nav=[['reader','Study room',BookOpen],['library','Reading library',Library],['lessons','Learn & practice',GraduationCap],['melodies','Melody archive',Music2],['calendar','Reading calendar',CalendarDays],['saved','My study desk',Bookmark]];
const player=new Player();
export default function App(){
  const [data,setData]=useState(null),[error,setError]=useState(''),[tab,setTab]=useState('reader'),[toast,setToast]=useState('');
  const stored=useMemo(()=>readSaved(),[]);
  const [settings,setSettings]=useState({...DEFAULT_SETTINGS,...stored.settings,groupColors:{...DEFAULT_SETTINGS.groupColors,...stored.settings?.groupColors}});
  const [reading,setReading]=useState(stored.reading||INITIAL_READING),[content,setContent]=useState(null),[loading,setLoading]=useState(true);
  const [saved,setSaved]=useState(stored.saved||[]),[done,setDone]=useState(stored.done||[]),[notes,setNotes]=useState(stored.notes||{}),[stats,setStats]=useState(stored.stats||{words:0,sessions:0});
  const [selected,setSelected]=useState(0),[showSettings,setShowSettings]=useState(false);
  const request=useRef(0),timer=useRef();
  const update=(key,value)=>{if(!['volume','speed','pitch','repeat','gap','voice','system'].includes(key))player.stop();player.liveSettings={...settings,[key]:value};if(key==='volume')player.setVolume(value);setSettings(s=>({...s,[key]:value}));};
  const notify=message=>{setToast(message);clearTimeout(timer.current);timer.current=setTimeout(()=>setToast(''),5000);};
  useEffect(()=>{loadData().then(d=>{setData(d);player.systems=d.systems;if(!d.systems.some(x=>x.id===settings.system))setSettings(s=>({...s,system:'12'}));}).catch(e=>setError(e.message));return()=>player.stop();},[]);
  useEffect(()=>{if(!data)return;const n=++request.current;setLoading(true);setError('');player.stop();
    loadReading(reading.ranges,data.pronunciation[settings.pronunciation]||data.pronunciation['U.S. Sephardi'],settings,reading,data.systems).then(c=>{if(request.current===n){setContent(c);setSelected(Math.max(0,Math.min(c.words.length-1,Number(reading.word)||0)));setLoading(false);}}).catch(e=>{if(request.current===n){setError(e.message);setLoading(false);}});
  },[data,reading,settings.pronunciation,settings.divineName,settings.auxSystem,settings.auxMode,settings.translationEdition]);
  useEffect(()=>{try{localStorage.setItem('trope-studio-v1',JSON.stringify({settings,reading,saved,done,notes,stats}));}catch{setError('Your browser could not save study progress. Export a backup from My study desk.');}},[settings,reading,saved,done,notes,stats]);
  useEffect(()=>{player.stop();},[tab]);
  useEffect(()=>{if(!data||tab!=='reader')return;setSettings(s=>{const families=readingFamilies(reading.type),current=data.systems.find(x=>x.id===s.system);if(families.includes(current?.type))return s;const match=data.systems.find(x=>x.id===reading.system&&families.includes(x.type))||data.systems.find(x=>families.includes(x.type));return match?{...s,system:match.id}:s;});},[tab,reading,data]);
  useEffect(()=>{player.liveSettings=settings;},[settings]);
  const openReading=r=>{
    const type=r.type==='Maftir'?'Torah':r.type;
    const preferred=data.systems.find(s=>s.id===r.system&&s.type===type);
    if(preferred)setSettings(s=>({...s,system:preferred.id}));
    const sys=preferred||data.systems.find(s=>s.id===settings.system);
    if(!readingFamilies(type).includes(sys?.type)){const match=data.systems.find(s=>s.type===type);if(match)setSettings(s=>({...s,system:match.id}));}
    setReading({...r,type});setTab('reader');setShowSettings(false);
  };
  const bookmark=()=>{const item={...reading,id:crypto.randomUUID(),created:new Date().toISOString(),word:selected,system:settings.system};setSaved(s=>[item,...s]);notify('Reading saved to your study desk.');};
  const system=data?.systems.find(s=>s.id===settings.system)||data?.systems[0];
  const ctx={data,settings,update,system,player,notify,openReading,reading,content,selected,setSelected,loading,error,setError,saved,setSaved,done,setDone,notes,setNotes,stats,setStats};
  let hebrewToday='';try{hebrewToday=dateInfo(new Date(),settings.israel).hebrew;}catch{}
  if(!data)return <div className="boot"><div className="brandmark">ט</div><h1>TropeStudio</h1><p>{error||'Opening your study room…'}</p>{error&&<button onClick={()=>location.reload()}>Try again</button>}</div>;
  return <div className="app-shell">
    <aside className="sidebar">
      <a href="#" className="brand" onClick={e=>{e.preventDefault();setTab('reader');}}><span className="brandmark">ט</span><span>Trope<span className="brand-light">Studio</span><small>A LIVING TRADITION</small></span></a>
      <a className="studio-link" href="/">Kaphtziel Studios</a><div className="sidebar-caption">YOUR PRACTICE</div>
      <nav aria-label="Main navigation">{nav.map(([key,label,Icon])=><button key={key} className={tab===key?'nav-item active':'nav-item'} onClick={()=>setTab(key)}><Icon size={19}/><span>{label}</span>{tab===key&&<span className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-note"><div className="little-staff"><span>♩</span><span>♪</span><span>♩</span><span>♫</span></div><h3>One phrase at a time.</h3><p>Listen. Find the pattern.<br/>Make the melody your own.</p><button onClick={()=>setTab('lessons')}>Continue learning <ArrowUpRight size={15}/></button></div>
      <div className="sidebar-bottom">Saved in this browser<button aria-label="About TropeStudio" onClick={()=>setTab('about')}><Info size={17}/></button></div>
    </aside>
    <div className="app-main">
      <header className="topbar"><div className="breadcrumb">My practice <ChevronRight size={14}/><strong>{nav.find(n=>n[0]===tab)?.[1]||'About the archive'}</strong></div><div className="topbar-right"><span>{hebrewToday}</span><button className="icon-button" aria-label="Open voice and display settings" onClick={()=>setShowSettings(v=>!v)}><SlidersHorizontal size={19}/></button></div></header>
      {error&&<div className="error-banner" role="alert">{error}<button onClick={()=>setError('')} aria-label="Dismiss error"><X size={16}/></button></div>}
      <main className={tab==='reader'?'reader-main':'page-main'}>
        {tab==='reader'&&<Reader {...ctx} bookmark={bookmark} changeReading={()=>setTab('library')} showSettings={()=>setShowSettings(true)}/>}
        {tab==='library'&&<ReadingLibrary {...ctx}/>}
        {tab==='calendar'&&<CalendarPanel {...ctx}/>}
        {tab==='saved'&&<SavedPanel {...ctx} importState={raw=>{const s=normalizeStudyState(raw);if(s.settings)setSettings({...DEFAULT_SETTINGS,...s.settings,groupColors:{...DEFAULT_SETTINGS.groupColors,...s.settings.groupColors}});if(s.saved)setSaved(s.saved);if(s.done)setDone(s.done);if(s.notes)setNotes(s.notes);if(s.stats)setStats(s.stats);if(s.reading)setReading(s.reading);notify('Study backup restored.');}} exportState={()=>download(JSON.stringify({format:'TropeStudio',version:1,settings,reading,saved,done,notes,stats},null,2),'trope-studio-backup.json','application/json')}/>}
        {tab==='melodies'&&<MelodyArchive {...ctx}/>}
        {tab==='lessons'&&<LessonsPanel {...ctx}/>}
        {tab==='about'&&<AboutPanel {...ctx}/>}
      </main>
    </div>
    {(tab==='reader'||showSettings)&&<aside className={`settings-sidebar ${showSettings?'settings-open':''}`}><div className="settings-heading"><span><Settings2 size={17}/> Make it yours</span><button className="icon-button" aria-label="Close settings" onClick={()=>setShowSettings(false)}><X size={18}/></button></div><VoiceSettings {...ctx} inReader={tab==='reader'}/></aside>}
    {showSettings&&<button className="drawer-scrim" aria-label="Close settings panel" onClick={()=>setShowSettings(false)}/>}
    {toast&&<div className="toast" role="status"><CheckCircle2 size={17}/>{toast}</div>}
  </div>;
}
