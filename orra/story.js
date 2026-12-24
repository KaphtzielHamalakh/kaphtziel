let speaker=null;
const KEY='orra-tides-save-1',PREF='orra-settings-1';
function upgradeJourney(s){return {...blank(),...s}}
function get(key){
 const k=key===KEY?'journey':'settings';
 try{return JSON.parse(nativeApp?window.orraInitial?.[k]:localStorage.getItem(key))}catch{return null}
}
function store(key,val){
 try{const body=JSON.stringify(val);
 if(nativeApp)postGame('store',key===KEY?'journey':'settings',body);
 else localStorage.setItem(key,body);
 return true}catch{return false}
}
let prefs={voice:true,music:35,sound:43,day:false,detail:0,haptics:true,...get(PREF)};
function blank(){return {x:0,z:155,hp:5,yaw:0,start:'',steps:[0,0,0,0,0,0],lamps:[],memos:[],party:[],seen:[],stock:0,fruit:[],cleared:[],seconds:0,track:0,ending:'',gift:'',last:7,opened:[],day:0,gear:[],gearSlot:0,bombStock:0,trials:[],room:'',rx:0,rz:0,ryaw:0}}
let save=get(KEY),S=blank(),mode='home',page='',started=false,hidden=false,clock=0,toastEnd=0,held={},choices=[],trackIdx=0,nowVoice='',pick=0,dialogSerial=0,action=null,guideUntil=0,styleSave=true;
const done=i=>S.steps[i]===3,count=()=>S.steps.filter(x=>x===3).length,able=i=>S.party.includes(i);
const skills=['Restore two hearts','Block the next hit','Still nearby spirits','Send a second pulse','Double your range','Restore all stamina'];
const music=new Audio(),voice=nativeApp?{paused:true}:new Audio();let AC;
const clip=k=>k==='song0'?'./music/shore-1.m4a':k==='song1'?'./music/shore-2.m4a':'./voice/'+k+'.mp3'+(/^5[a-g]$/.test(k)?'?v=20261224-3':'');
function resumeAudio(){
 if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch{}}
 if(AC?.state==='suspended')AC.resume().catch(()=>{});
 if(nativeApp){postGame('music',prefs.music);return}
 if(prefs.music&&music.paused&&!document.hidden){if(!music.getAttribute('src'))music.src=clip('song'+trackIdx);music.volume=.001;music.play().catch(()=>{})}
}
music.onended=()=>{trackIdx=1-trackIdx;music.src=clip('song'+trackIdx);resumeAudio()};
function silence(){if(nativeApp){if(!voice.paused)postGame('stop');voice.paused=true}else voice.pause();nowVoice=''}
function speak(k){silence();if(!files[k])return;nowVoice=k;if(!prefs.voice)return;if(nativeApp){voice.paused=false;postGame('speak',k);return}voice.src=clip(k);voice.volume=['1','5'].includes(k[0])||k.length>2?1:.8;voice.play().catch(()=>{})}
function sound(freq=520,len=.6,v=.1,wait=0){
 if(!AC||!prefs.sound)return;
 let t=AC.currentTime+wait;
 for(let [factor,amp] of [[1,1],[2.005,.24],[3.86,.071]]){
 let a=AC.createOscillator(),g=AC.createGain();a.type='sine';a.frequency.value=freq*factor;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.001+v*amp*prefs.sound/70,t+.013);g.gain.exponentialRampToValueAtTime(.0001,t+len/factor**.47);a.connect(g).connect(AC.destination);a.start(t);a.stop(t+len+.05)}
}
function chord(){buzz("success");[293.66,440,587.33,740,880].forEach((f,i)=>sound(f,2,.145,i*.12))}
function persist(){if(!started||!S.start)return;Object.assign(S,roomPersistFields(),{hp:player.hp});save=JSON.parse(JSON.stringify(S));styleSave=store(KEY,save);if(!styleSave)toast('Storage unavailable • progress lasts this session',5)}
function notifySave(){persist();if(styleSave)toast('Journey saved')}
function toast(t,life=3){$('toast').textContent=t;toastEnd=time+life}
function setMode(m){
 speaker=null;mode=m;releasePad();held={};drag=null;dialogSerial++;silence();choices=[];action=null;
 $('home').hidden=m!=='home';$('hud').hidden=m!=='play'||hidden;$('buttons').hidden=!['home','play'].includes(m)||(hidden&&m==='play');$('modal').hidden=['home','play'].includes(m);
 $('modal').className=m==='talk'?'speech':'';
 if(m==='home'){$('fresh').hidden=!save;$('begin').innerHTML='<span>'+(save?'Continue':'Begin journey')+'</span>'}
 buttons();document.activeElement?.blur()
}
function back(){setMode(started?'play':'home');if(started){persist();refresh()}}
function resetAsk(){talk('A new journey','This will replace your saved journey on this device once you choose a starting gift.',[['Keep my journey',back],['Start again',()=>begin(true)]])}
function begin(fresh=false){
 resumeAudio();resetWorld();S=save&&!fresh?upgradeJourney(JSON.parse(JSON.stringify(save))):blank();started=true;hidden=false;
 player.hp=S.hp||5;warp(S);yaw=S.yaw||0;pitch=-.29;player.a=yaw;zoom=6.25;
 if(S.start){loadState();restoreBuilding();back();toast('Welcome back to Orra');guideUntil=clock+10;return}
 talk('Jory','pro0',[['Her name is Nemi.',()=>talk('Jory','pro1',[['Take the bell',dilemma]],'Ferryman')]],'Ferryman')
}
function dilemma(){
 let choose=k=>()=>{S.start=k;player.hp=maxHP();loadState();back();guideUntil=clock+24;toast(k+'  ·  Your journey begins',4);chord()};
 talk('A storm at sea','You remember the day you and Nemi lost your boat. At the breakwater, one sailor was hurt. Another had drifted out of reach. Where did you turn first?',
 [['Tend the wounded  ·  Extra heart',choose('Healer')],['Dive in  ·  Longer sprint',choose('Runner')],['Hold the raft steady  ·  Protective ward',choose('Warden')]],'Your first memory')
}
function talk(name,key,opts,role=''){
 setMode('talk');
 if(started&&!currentRoom&&key!=='boat'){
 let who=name==='Jory'?jory:towns.find(t=>t.npc===name);
 if(who&&dist(player,who)<5)speaker=who;
 }
 let has=!!lines[key];choices=opts;pick=0;
 $('modal').innerHTML='<section class="panel dialog"><div class="speaker"><h2>'+name+'</h2><div class="kicker">'+role+'</div>'+(has?icon('volume','Replay voice',"replay()"):'')+'</div><p>'+(lines[key]||key)+'</p><div class="actions">'+opts.map(([label],i)=>'<button class="choice" onclick="selectChoice('+i+')"><span>'+(i+1)+'</span>'+label+'</button>').join('')+'</div></section>';
 if(has)speak(key);else silence();
}
function replay(){if(!nowVoice)return;let active=prefs.voice;prefs.voice=true;speak(nowVoice);prefs.voice=active}
function selectChoice(i){if(choices[i]){let fn=choices[i][1];sound(550,.23,.06);fn()}}
function say(i,k,opts){let t=towns[i];talk(t.npc,i+k,opts,t.role+'  ·  '+t.name)}
const closeOpt=['Leave',back];
function objective(i=S.track){
 if(i>=7)return locations[i-7]||origin;
 if(i===0&&S.steps[0]===1&&S.gift==='work')return locations[0];
 if(i===0&&S.steps[0]===1&&S.gift==='fruit'&&S.stock<3)return fruit.filter(f=>!f.got).reduce((best,f)=>dist(outsidePosition(),f)<dist(outsidePosition(),best)?{...f,name:'Sunfruit'}:best,{x:5000,z:5000,name:'Sunfruit'});
 if(i===1&&S.steps[1]===1)return locations[1];
 if(i===3&&S.steps[3]===1)return locations[[2,3,4].find(j=>!S.lamps.includes(j))]||towns[3];
 return towns[i]
}
function hint(i){
 if(i>=7)return 'Search for a lost memory';
 if(i===6)return count()<6?'Awaken the six bells':S.ending?'Revisit the tide engine':'Find Nemi at the tide engine';
 if(done(i))return towns[i].virt+'  ·  Bell awakened';
 if(S.steps[i]===2)return 'Return to '+towns[i].npc;
 if(S.steps[i]===1)return [S.gift==='work'?'Tend the old orchard':'Bring Pella 3 sunfruits ('+min(3,S.stock)+'/3)','Search the wreck','Stay and listen','Light the ridge lamps ('+S.lamps.length+'/3)','Follow the three tones','Consider the bell'][i];
 return 'Meet '+towns[i].npc+' in '+towns[i].name
}
function nextGoal(){S.track=S.steps.findIndex(s=>s!==3);if(S.track<0)S.track=6}
function setTrack(i){S.track=i;back();toast('Tracking  ·  '+objective().name)}
function tasks(i){
 function finish(){
 if(i===0&&S.gift==='fruit')S.stock-=3;
 S.steps[i]=3;S.last=i;player.hp=maxHP();S.track===i&&nextGoal();persist();chord();
 say(i,'c',[['What do you remember?',()=>say(i,'d',[['Listen to the bell',()=>recruit(i,true)]])]])
 }
 if(S.steps[i]===2){finish();return}
 let go=()=>{back();toast(hint(i))};
 if(i===0){
 const give=()=>{S.gift='fruit';S.steps[i]=1;if(S.stock>=3)finish();else go()};
 say(i,'b',[[S.stock>=3?'Give three sunfruits':'I’ll gather three sunfruits.',give],['Lend my hands at the orchard.',()=>{S.gift='work';S.steps[0]=1;go()}],closeOpt])
 }else if(i===1){
 say(i,'b',[['I’ll check the wreck.',()=>{S.steps[i]=1;go()}],['The watch saw him. Close the case.',()=>say(i,'f',[['I’ll look for evidence.',()=>{S.steps[i]=1;go()}],closeOpt])],closeOpt])
 }else if(i===2){
 say(i,'b',[['Sit with Annet',()=>still(finish)],['I’ll come back.',back]])
 }else if(i===3){
 say(i,'b',[['Carry the flame',()=>{S.steps[i]=1;go()}],closeOpt])
 }else if(i===4){
 say(i,'b',[['Listen',()=>bowls(finish)],closeOpt])
 }else{
 say(i,'b',[['Inside the bronze.',()=>say(i,'f',[['Try again',()=>tasks(i)],closeOpt])],['In the meeting of all those things.',finish],['In the mallet alone.',()=>say(i,'f',[['Try again',()=>tasks(i)],closeOpt])]])
 }
}
function recruit(i,newly=false){
 let end=()=>{back();if(newly)toast(towns[i].virt+'  ·  '+count()+' of 6 bells awake',5)};
 let opts=able(i)?[['Travel together',end]]:S.party.length<2?[['Join my party',()=>{S.party.push(i);end()}]]:S.party.map((v,j)=>['Replace '+towns[v].npc,()=>{S.party[j]=i;end()}]);
 say(i,'g',[...opts,['Meet again later',end]])
}
function speakTo(i){
 if(i===6){tower();return}
 if(done(i)){say(i,'e',[['Travel with me',()=>recruit(i)],['Remember the bell',()=>say(i,'d',[closeOpt])],closeOpt]);return}
 S.track=i;
 if(S.steps[i]===2||S.steps[i]===1){tasks(i);return}
 say(i,'a',[[['Let me help.','What happened next?','I’m listening.','What about the lamps?','What did you hear?','What did she say?'][i],()=>tasks(i)],closeOpt])
}
function still(fn){
 talk('Two blue bowls','Annet runs a thumb around the rim of a chipped bowl. You sit beside her. Over the water, the wind falls quiet.',[['Ask her to hurry',()=>say(2,'b',[['Let the silence settle',()=>still(fn)],closeOpt])],['Come back later',back]],'Patience');
 let id=dialogSerial;$('modal').querySelector('p').insertAdjacentHTML('afterend','<div class="bar" style="width:100%;height:4px;margin-bottom:17px"><i style="animation:still 7s linear"></i></div><style>@keyframes still{from{width:0}to{width:100%}}</style>');
 speaker=towns[2];setTimeout(()=>{if(id===dialogSerial)fn()},7050)
}
function bowls(fn){
 talk('The listening bowls','Watch the light and listen to the three notes.',[],'Stillwater');
 speaker=towns[4];let id=dialogSerial,seq=[1,2,0],notes=[392,523,659],idx=0,ready=false;
 let a=$('modal').querySelector('.actions');
 a.innerHTML=notes.map((_,j)=>'<button class="bowl" disabled>'+['1 · Low','2 · Mid','3 · High'][j]+'</button>').join('')+'<button class="choice" id="again">Replay</button><button class="choice" onclick="back()">Leave</button>';
 let buttons=[...a.querySelectorAll('.bowl')];$('again').onclick=()=>bowls(fn);
 function chime(j){let b=buttons[j];b.classList.add('lit');sound(notes[j],1.17,.21);setTimeout(()=>b.classList.remove('lit'),510)}
 seq.forEach((n,j)=>setTimeout(()=>{if(id===dialogSerial)chime(n)},550+j*940));
 setTimeout(()=>{if(id!==dialogSerial)return;ready=true;buttons.forEach(b=>b.disabled=false);$('modal').querySelector('p').textContent='Now play the same three notes.'},3340);
 choices=buttons.map((b,j)=>{let play=()=>{if(!ready)return;chime(j);if(seq[idx]!==j){idx=0;$('modal').querySelector('p').textContent='Begin again. You can replay the pattern as often as you like.';return}
 if(++idx===3){ready=false;setTimeout(()=>{if(id===dialogSerial)fn()},500)}else $('modal').querySelector('p').textContent='In tune  ·  '+idx+' of 3'};b.onclick=play;return ['',play]})
}
function investigate(j){
 if(j===0||j===1){if(j===0)S.gift='work';S.steps[j]=2;S.track=j;persist();talk(locations[j].name,j?'Salt has stiffened the straps of a torn life belt. There are two sets of wet footprints in the sand. The deeper prints begin exactly where the smaller ones stop, then head back to town.':'You cut salt-stiff twine away from the saplings and open the old sluice. Cool water finds the roots. The orchard hands insist on helping you carry a basket of fruit to Pella.',[['Return to the road',back]]);return}
 if(j<=4){S.lamps.push(j);S.track=3;if(S.lamps.length===3)S.steps[3]=2;chord();toast(hint(3));persist();return}
 if(!S.memos.includes(j)){S.memos.push(j);chord()}if(S.track===j+7)nextGoal();persist();
 talk(j===5?'Nemi':locations[j].name,['boat','Beneath the shells, a list of names in six hands. There are no kings here. Only carpenters, rowers, nurses and children, each taking a turn at the tower.','Six empty sockets point towards the bay. You press your ear against one. A note from the town below trembles in the stone. The old engine could be driven from shore.'][j-5],[['Keep the memory',back]],'Lost memory  ·  '+S.memos.length+' / 3')
}
function tower(){
 if(count()<6){
 talk('Crown of Tides','You feel six indentations in the bronze. '+count()+' are warm. Far below your feet, someone taps a familiar rhythm. Wake every town bell to open the engine.',[['Find the next bell',()=>{nextGoal();back()}],closeOpt]);return}
 let opts=[['Organize rotating crews.',()=>ending(0)],['Open the gates and move uphill.',()=>ending(1)]];
 if(S.memos.length===3)opts.push(['Retune the engine from all six shores.',()=>ending(2)]);
 else opts.push(['Look for the lost design  ·  '+S.memos.length+'/3',()=>setTrack([5,6,7].find(j=>!S.memos.includes(j))+7)]);
 talk('Nemi','reunion',[['I brought the six bells.',()=>talk('Nemi','engine',opts,'Your sister')],closeOpt],'Inside the tower')
}
function ending(n){
 let names=['The changing watch','A town on higher ground','A bell in every home'];
 S.ending=names[n];S.track=6;persist();chord();
 let extra=S.party.length?towns[S.party[0]].npc+' is the first to meet you on the steps. ':'Jory ties up at the steps. ';
 talk(names[n],['Each crew takes a single tide. No one stays long enough to lose a name. The first week, half the town is late for their shift. By the third, there’s a kettle in the tower and a fierce argument about whose tea is best.','It takes a summer to carry six towns up the hills. When the gates finally swing open, salt marsh blooms where the square used to be. Nemi teaches the children to find their old front doors by boat.','Eren fits the old sockets with copper wire. At dusk, a hundred little bells turn the great wheel together. For the first time in a century, the tower is empty.'][n]+' '+extra+'Nemi reaches for your hand. “I’d like a burnt crust,” she says.',[['Walk on in Orra',back],['Return to title',home]],'Journey complete  ·  '+count()+' bells')
}
