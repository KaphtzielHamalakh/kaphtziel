import {assetUrl} from './paths.js';
import React,{useState,useMemo,useEffect} from 'react';
import {Play,Square,ChevronLeft,ChevronRight,Shuffle,Eye,EyeOff,ArrowUpRight,CheckCircle2} from 'lucide-react';
import {legacyWords,decodeLegacyWord,LEGACY_LESSON_ALIASES} from './legacy.js';
import {wordsForVerses,pretty,chooseContext,melodyFor,notePlan} from './engine.js';
import {displayName,formatType} from './data.js';
import {Select,Staff} from './Reader.jsx';
const courseIndex={Torah:0,Haftarah:1,Esther:2,Eichah:3,'Ruth-Koheles-ShirHashirim':4};
export function LegacyCourse({data,course,settings,system,player,notify,openReading,done,setDone}){
 const [index,setIndex]=useState(0),[example,setExample]=useState(0),[hidden,setHidden]=useState(false),[active,setActive]=useState(-1);
 const catalogue=data.training[courseIndex[course]||0],lesson=catalogue.lessons[index]||catalogue.lessons[0];
 const sys=system.type===lesson.type?system:data.systems.find(s=>s.type===lesson.type)||system;
 const naming=data.names[settings.names==='system'?sys.encoding:settings.names]||data.names[sys.encoding]||[];
 const runs=data['legacy-lessons'][LEGACY_LESSON_ALIASES[lesson.l1?.toLowerCase()]||lesson.l1?.toLowerCase()]||[];
 const raw=data['legacy-exercises'][lesson.r1?.toLowerCase()]||'';
 const groups=useMemo(()=>lesson.forcebook||lesson.wrapped?.toUpperCase()==='TRUE'?[raw]:raw.split(/\s+P\s*\?|\n+/).filter(x=>x.trim()),[raw,lesson]);
 const ref=lesson.forcebook?`${lesson.forcebook}${lesson.forcechapter}:${lesson.forceverse}`:'TUT1:1';
 const verse=useMemo(()=>({ref,chapter:+lesson.forcechapter||1,verse:+lesson.forceverse||1,exercise:true,words:legacyWords(groups[example]||'',naming,sys),translation:''}),[groups,example,naming,sys,ref]);
 const words=useMemo(()=>wordsForVerses([verse],data.pronunciation[settings.pronunciation],settings),[verse,settings.pronunciation,settings.divineName]);
 const progressKey=`original:${course}:${index}`;

 useEffect(()=>{setExample(0);setHidden(false);setActive(-1);player.stop();},[index]);
 function resolve(text,depth=0){
  if(depth>3)return text;
  return text.split(/(%[^%]+%)/g).map((p,i)=>{
   if(!p.startsWith('%')||!p.endsWith('%'))return p;
   const key=p.slice(1,-1);
   if(key.startsWith('HEB_CHARS_')){const n=naming.find(n=>n.id===key.slice(10));return <span key={i} className="legacy-hebrew-name" lang="he" dir="rtl">{n?decodeLegacyWord(n.hebrew_translit).text:pretty(key.slice(10))}</span>;}
   if(key.startsWith('NOTE_'))return <span key={i}>{resolve(sys.lesson_notes[key.slice(5)]||'',depth+1)}</span>;
   return pretty(displayName(key==='SOF_PASUK'?'SILLUQ':key,sys,data.names,settings.names));
  });
 }
 function listen(start=0,end=words.length-1){player.play(words,start,end,sys,{...settings,repeat:false},{onWord:setActive,onState:s=>{if(s==='idle')setActive(-1);},onError:notify});}
 return <div className="legacy-course"><div className="legacy-navigation surface"><div className="eyebrow">ORIGINAL 2005 COURSE · {catalogue.lessons.length} STEPS</div><Select label="Original lesson" value={index} onChange={v=>setIndex(+v)}>{catalogue.lessons.map((l,i)=><option key={i} value={i}>{i+1}. {l.name}</option>)}</Select><div className="button-row"><button className="button outline" disabled={!index} onClick={()=>setIndex(i=>i-1)}><ChevronLeft size={16}/> Previous</button><button className="button primary" disabled={index===catalogue.lessons.length-1} onClick={()=>setIndex(i=>i+1)}>Next lesson <ChevronRight size={16}/></button><button className="button outline" onClick={()=>setDone(ds=>ds.includes(progressKey)?ds.filter(x=>x!==progressKey):[...ds,progressKey])}><CheckCircle2 size={16}/>{done.includes(progressKey)?'Completed':'Mark complete'}</button></div></div><div className={`legacy-layout ${raw?'':'lesson-only'}`}><article className="surface legacy-lesson"><div className="eyebrow">KINNOR TROPETRAINER · RECOVERED LESSON</div>{runs.length?runs.map((r,i)=>r.break?<br key={i}/>:r.image?<img key={i} src={assetUrl(r.image)} alt="Illustration from the original lesson" className="legacy-illustration"/>:<span key={i} style={{fontFamily:r.font==='TGBTrope'?'LegacyTrope':undefined,fontWeight:r.bold?700:400,fontStyle:r.italic?'italic':'normal',fontSize:r.font==='TGBTrope'?Math.max(21,r.size/1.8):r.size>=30?23:15}}>{resolve(r.text)}</span>):<p>This step uses the exercise chart.</p>}</article>{raw&&<section className="surface legacy-practice"><div className="eyebrow">{formatType(sys.type)} · {sys.name}</div><h2>{lesson.name}</h2><div className="button-row"><button className="button primary" disabled={!words.length} onClick={()=>listen()}><Play size={16}/> Listen to example</button><button className="icon-button" aria-label="Stop example" onClick={()=>player.stop()}><Square size={17}/></button><button className="icon-button" aria-label={hidden?'Reveal names':'Hide names'} onClick={()=>setHidden(h=>!h)}>{hidden?<Eye size={17}/>:<EyeOff size={17}/>}</button></div><div className="legacy-example" dir="rtl" lang="he">{words.map((w,i)=><button key={i} className={active===i?'active':''} onClick={()=>listen(i,i)} title={pretty(w.trope)}>{hidden?w.text.replace(/[א-ת]/g,'□').replace(/[\u05B0-\u05BC\u05BF\u05C1\u05C2\u05C7]/g,''):w.text}</button>)}</div>{active>=0&&words[active]&&<Staff notes={notePlan(words[active],melodyFor(words,active,sys,settings).notes,sys,settings).flatMap(p=>p.notes)} compact/>}{groups.length>1&&<><label className="field"><span>Example · {example+1} of {groups.length}</span><input aria-label="Original example number" type="number" min="1" max={groups.length} value={example+1} onChange={e=>{player.stop();setExample(Math.max(0,Math.min(groups.length-1,+e.target.value-1)));}}/></label><div className="button-row"><button className="button outline" onClick={()=>{player.stop();setExample(i=>(i+1)%groups.length);}}>Next example <ChevronRight size={16}/></button><button className="icon-button" aria-label="Random original example" onClick={()=>{player.stop();setExample(Math.floor(Math.random()*groups.length));}}><Shuffle size={16}/></button></div></>}<button className="text-button" onClick={()=>openReading({title:lesson.name,subtitle:'Original 2005 lesson example',type:sys.type,ranges:[{label:'Tutorial',ref}],inlineVerses:[verse]})}>Practice in study room <ArrowUpRight size={15}/></button></section>}</div></div>;
}
