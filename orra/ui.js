const symbols={
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17M15 5v17',
 book:'M12 6C9 3 5 3 2 4V20C6 19 9 19 12 21C15 19 18 19 22 20V4Q17 2 12 6V21',
 people:'M3 21Q3 14 9 14T15 21M6 8a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M15 5a3 3 0 1 1 0 6M16 14Q21 14 21 20',
 volume:'M3 9H7L12 5V19L7 15H3Z M15 8q4 4 0 8 M18 5q7 7 0 14',
 mute:'M3 9H7L12 5V19L7 15H3Z M16 9l6 6m0-6-6 6',
 max:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15', pause:'M8 5V19M16 5V19'
};
const icon=(id,name,act)=>'<button class="icon" title="'+name+'" aria-label="'+name+'" onclick="'+act+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[id]+'"/></svg></button>';
function buttons(){
 $('buttons').innerHTML=started?icon('people','Party',"menu('Party')")+icon('pause','Pause',"menu('Settings')"):icon(prefs.music?'volume':'mute','Toggle music','toggleMusic()')
}
function toggleMusic(){prefs.music=prefs.music?0:35;resumeAudio();if(!prefs.music)music.pause();store(PREF,prefs);buttons()}
function home(){persist();started=false;hidden=false;resetWorld();S=blank();warp(origin);player.a=.26;setMode('home')}
function refresh(){
 if(!started)return;
 let t=towns[S.track]||objective();$('quest').textContent=t.title||t.name;$('detail').textContent=hint(S.track);
 $('partyHUD').textContent=S.party.map(i=>towns[i].npc).join('   •   ');
 $('hearts').innerHTML=Array.from({length:maxHP()},(_,i)=>'<svg viewBox="0 0 26 24" fill="'+(i<player.hp?'#ff514b':'#153a43')+'" stroke="#fff0bd" stroke-width="1.3"><path d="M13 22L3 12C-4 3 8-2 13 5C18-2 30 3 23 12Z"/></svg>').join('');
 $('amount').textContent=S.stock;
 $('call').classList.toggle('locked',!S.party.length);refreshGear()
}
let mapImage=document.createElement('canvas'),radar=$('radar').getContext('2d');
function paintMap(){
 mapImage.width=mapImage.height=640;let ctx=mapImage.getContext('2d'),a=ctx.createImageData(640,640);
 for(let x=-320;x<320;x++)for(let z=-320;z<320;z++){
 let i=grid(x,z),h=heights[i],c=h<0?blend(0x164965,0x42a5a6,sm(-8,0,h)):h<1.5?rgb(0xeaca91):road[i]<1.76?rgb(0xf2d498):blend(0x518b67,0xdad39e,h/52);
 let f=.86+R()*.085+clamp((heights[i-642]-h)*.073,-.32,.21)+(h>0&&h%5<.4?-.06:0);
 let j=((x+320)+(z+320)*640)*4;
 for(let u=0;u<3;u++)a.data[j+u]=c[u]*f*255;a.data[j+3]=255
 }
 ctx.putImageData(a,0,0);
 for(let [x,z,s] of trees){ctx.fillStyle='#164d3e68';ctx.beginPath();ctx.arc(x+320,z+320,s*2,0,T);ctx.fill()}
}
function drawMap(ctx,small){
 if(currentRoom&&small){drawRoomMap(ctx);return}
 const mapPlayer=outsidePosition();
 let W=ctx.canvas.width,F=small?2.4:W/640;
 ctx.save();ctx.clearRect(0,0,W,W);ctx.fillStyle='#144963';ctx.fillRect(0,0,W,W);
 ctx.translate(W/2,W/2);ctx.scale(F,F);if(small)ctx.translate(-player.x,-player.z);
 ctx.drawImage(mapImage,-320,-320);
 function dot(p,c,r,txt){
 ctx.beginPath();ctx.arc(p.x,p.z,r,0,T);ctx.strokeStyle='#0d2d37';ctx.lineWidth=1.9;ctx.fillStyle=c;ctx.fill();ctx.stroke();
 if(txt){ctx.fillStyle='#102f3a';ctx.font='bold 16px Georgia';ctx.textAlign='center';ctx.fillText(txt,p.x,p.z+5)}
 }
 if(small){for(let f of fruit)if(!f.got&&dist(f,player)<70)dot(f,'#ffb246',2.3);
 for(let s of spirits)if(!s.calm&&dist(s,player)<62)dot(s,'#f577ae',2.3)}
 for(let j of [5,6,7])dot(locations[j],S.memos.includes(j)?'#9adadd':'#d9c4ff',small?3.5:10,small?'':'?');
 const cache=nextCache();if(cache)dot(cache,'#ffc976',small?3.5:10,small?'':'✦');
 for(const [i,t] of trials.entries())if(S.gear.includes(t.gear)&&!S.trials.includes(i))dot(t,'#ffb479',small?3.5:10,small?'':'!');
 for(let t of towns)dot(t,done(t.i)?'#73ffc3':'#ffedbd',small?4.5:14,small?'':t.i===6?'✧':''+(t.i+1));
 let q=objective();ctx.save();ctx.translate(q.x,q.z);ctx.rotate(PI/4);ctx.strokeStyle='#fff28b';ctx.lineWidth=small?1.6:3.7;let r=small?7:20;ctx.strokeRect(-r,-r,2*r,2*r);ctx.restore();
 ctx.translate(mapPlayer.x,mapPlayer.z);ctx.rotate(currentRoom?returnYaw:yaw);let n=small?7:14;
 ctx.beginPath();ctx.moveTo(0,-n);ctx.lineTo(n*.72,n);ctx.lineTo(0,n*.62);ctx.lineTo(-n*.72,n);ctx.closePath();ctx.fillStyle='white';ctx.strokeStyle='#152e37';ctx.lineWidth=2;ctx.fill();ctx.stroke();ctx.restore()
}
function panelButton(label,act,primary=false){return '<button class="choice '+(primary?'primary':'')+'" onclick="'+act+'">'+label+'</button>'}
function opts(k,v,render=false){prefs[k]=v;store(PREF,prefs);if(k==='music'){if(!v)music.pause();resumeAudio()}if(k==='detail')resize();if(render)menu(page)}
function switchParty(i){
 let b=S.party.indexOf(i);if(b!==-1)S.party.splice(b,1);else if(S.party.length<2)S.party.push(i);else return;
 followers=[];persist();menu('Party')
}
function goTo(i){let t=fields[i];if(!t||!(i===7||S.seen.includes(i)))return;
 warp({x:t.x,z:t.z+3});yaw=0;pitch=-.29;player.hp=maxHP();S.last=i;back();chord();toast(t.name)}
function menu(p){
 if(mode==='talk')return;setMode('menu');page=p;
 let html='<section class="panel"><button class="icon close" onclick="back()" aria-label="Close">×</button><nav>'+
 (started?['Map','Journal','Party','Guide','Settings']:['Guide','Settings']).map(k=>'<button class="'+(p===k?'on':'')+'" onclick="menu(\''+k+'\')">'+k+'</button>').join('')+'</nav>';
 if(p==='Map'){
 html+='<div class="maparea"><canvas id="atlas" width="720" height="720"></canvas><div id="places"><h2>Orra</h2><span class="kicker">Choose a destination</span>';
 for(let t of towns){
 let i=t.i;
 html+='<div class="actions" style="flex-wrap:nowrap;gap:5px"><button class="row '+(S.track===i?'selected':'')+'" onclick="setTrack('+i+')"><span class="num">'+(i<6?i+1:'✧')+'</span><div><strong>'+t.name+'</strong><small>'+(done(i)?'✓ ': '')+t.virt+'</small></div><div class="tail">'+Math.round(dist(t,outsidePosition()))+' m</div></button>'+(S.seen.includes(i)?panelButton('Travel','goTo('+i+')'):'')+'</div>'
 }
 html+='</div></div><div class="note">Gold stars mark equipment discoveries and orange markers show optional gear trials. Select a town to track it or choose a ? to follow a lost memory. Travel to any place you’ve visited. Gold marks your goal. You can swim across the bay.</div><div class="actions">'+panelButton('Return to Larkrise','goTo(7)')+panelButton('Back to the road','back()',true)+'</div>'
 }else if(p==='Journal'){
 html+='<h2>The six pāramitās</h2><p class="note">The tide engine is erasing your sister’s name. Wake the six bells in any order and meet Nemi at the Crown of Tides. Select a story to follow.</p><div class="grid">';
 for(let t of towns.slice(0,6)){let i=t.i;
 html+='<button class="row '+(S.track===i?'selected':'')+'" onclick="setTrack('+i+')"><div><div class="kicker">'+t.skt+' · '+t.virt+'</div><strong>'+t.title+'</strong><small>'+(done(i)?['Pella saved a crust for Nemi.','A boy is free. The missing keeper has come home.','Ivo and Annet have their mornings back.','The crews can find the tower again.','The far shore has a voice of its own.','The engine can be remade.'][i]:hint(i))+'</small></div><span class="tail">'+(done(i)?'✓':'›')+'</span></button>'
 }
 html+='</div><h2>Equipment discoveries</h2><div class="grid">'+gearNames.map((n,i)=>'<div class="row"><div><strong>'+n+'</strong><small>'+ (S.gear.includes(i)?'Discovered':i===S.gear.length?caches[i].hint:'Continue exploring')+'</small></div><span class="tail">'+(S.gear.includes(i)?'✓':'?')+'</span></div>').join('')+'</div><p class="note">Optional gear trials: '+S.trials.length+' / 2.</p><p class="note">'+S.start+' &nbsp; · &nbsp; '+S.stock+' sunfruits &nbsp; · &nbsp; '+S.cleared.length+' spirits calmed &nbsp; · &nbsp; '+S.memos.length+' / 3 memories'+(S.ending?' &nbsp; · &nbsp; '+S.ending:'')+'</p><div class="actions">'+panelButton('Crown of Tides  ·  '+count()+' / 6','setTrack(6)',true)+[5,6,7].map(i=>panelButton((S.memos.includes(i)?'✓ ':'')+locations[i].name,'setTrack('+(i+7)+')')).join('')+'</div>'
 }else if(p==='Party'){
 html+='<h2>Your companions</h2><p class="note">Wake a keeper’s bell to recruit them. Bring up to two. Tap Rally in the field to call on both abilities together. Select an active companion to let them rest.</p><div class="grid">';
 for(let t of towns.slice(0,6)){
 let i=t.i;html+='<button class="row '+(able(i)?'selected':'')+'" '+(!done(i)||!able(i)&&S.party.length>=2?'disabled':'')+' onclick="switchParty('+i+')"><div><strong>'+t.npc+'</strong><small>'+t.role+' · '+t.name+'</small><span>'+skills[i]+'</span></div><span class="tail">'+(!done(i)?'Locked':able(i)?'✓ Active':'Recruit')+'</span></button>'
 }
 html+='</div><div id="tools">'+panelButton('Resume','back()',true)+'</div>'
 }else if(p==='Guide'){
 html+='<h2>Wayfarer’s guide</h2><p class="note">Follow the gold diamond. You can visit the six towns in any order. Walk over golden sunfruits to collect them.</p><div class="grid">';
 for(let [k,v] of [['Left stick','Walk or swim. Push to the rim to sprint.'],['Drag','Turn the camera on the open landscape.'],['Jump','Hold to glide as you descend.'],['Pulse','Calm nearby spirits.'],['Weapon','Strike or throw your equipped item (K). Discover gear on your travels.'],['Switch','Cycle discovered weapons (X). Face nearby monsters.'],['Dodge','Dash in the direction you’re moving.'],['Rally','Call on both party members.'],['Fruit','Restore two hearts.'],['Talk','Tap the prompt near a person or object.'],['Buildings','Approach an amber doorway and tap Enter (E). Walk around and examine furnishings. Tap Leave at the top anytime, or return to the doorway.'],['Map','Tap the round map to track or travel.'],['Journal','Tap the story title under your hearts.']])html+='<div><kbd>'+k+'</kbd> '+v+'</div>';
 html+='</div><p class="note">Monsters flash red before they rush you. Dodge, strike with the Tide sword, stun with the returning boomerang, or throw a storm bomb. Pulse still calms them within 8 m. Stay clear of the bomb’s inner glow; havens replenish bombs. Releasing a monster restores a heart. At zero hearts you wake at your last haven. Orra saves on this device. Use Export save in Settings to make a backup.</p>'+panelButton('Return','back()',true)
 }else{
 html+='<h2>'+(started?'Journey paused':'Settings')+'</h2><p class="note">The Bells of Orra &nbsp; ✦ &nbsp; '+(started?count()+' / 6 bells &nbsp; · &nbsp; '+Math.floor(S.seconds/60)+' minutes':'An adventure across six shores')+'</p>';
 for(let [k,l] of [['music','Music'],['sound','Bells and effects']])html+='<label class="opt"><input type="range" value="'+prefs[k]+'" min="0" max="100" oninput="opts(\''+k+'\',+this.value)"> '+l+'</label>';
 html+='<div class="actions">'+panelButton('Voices '+(prefs.voice?'on':'off'),"opts('voice',!prefs.voice,true)")+panelButton(prefs.day?'Always daylight':'Day and night',"opts('day',!prefs.day,true)")+panelButton('Graphics · '+(prefs.detail?'High':'Light'),"opts('detail',1-prefs.detail,true)")+panelButton(prefs.haptics?'Haptics on':'Haptics off',"opts('haptics',!prefs.haptics,true)")+'</div>';
 html+='<p class="note">The six practices in this fictional story draw on the Mahāyāna pāramitās. Music created with Suno. Voices generated with ElevenLabs and Kokoro. Subtitles are always on.</p><div id="tools">'+panelButton(started?'Resume':'Back','back()',true)+(started?panelButton('Save journey','back();notifySave()')+panelButton('Save and quit to title','home()'):'')+(save?panelButton('Export save','backup()'):'')+panelButton('Import save','restore()')+'</div>'
 }
 $('modal').innerHTML=html+'</section>';
 if(p==='Map'){
 let atlas=$('atlas');drawMap(atlas.getContext('2d'),false);
 atlas.onclick=e=>{let q=atlas.getBoundingClientRect(),v={x:640*((e.clientX-q.left)/q.width-.5),z:640*((e.clientY-q.top)/q.height-.5)};
 let targets=[...towns,...locations.slice(5)],t=targets.sort((a,b)=>dist(v,a)-dist(v,b))[0];if(dist(v,t)<32)setTrack(t.i??locations.indexOf(t)+7)}
 }
}
function backup(){
 persist();if(!save)return;
 if(nativeApp){postGame('export',JSON.stringify({orra:1,journey:save}));return}
 let url=URL.createObjectURL(new Blob([JSON.stringify({orra:1,journey:save})],{type:'application/json'}));
 let a=document.createElement('a');a.href=url;a.download='Orra - '+count()+' bells.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function checkSave(raw){
 let o=JSON.parse(raw),s=o.journey,b=blank();
 function check(v){if(!v)throw Error('Invalid save')}
 check(o.orra===1&&s&&['Healer','Runner','Warden'].includes(s.start));
 s=upgradeJourney(s);
 for(let n in b){
 if(Array.isArray(b[n])){check(Array.isArray(s[n])&&s[n].every(Number.isInteger))}
 else check(typeof b[n]===typeof s[n]);
 if(typeof b[n]==='number')check(Number.isFinite(s[n]));
 b[n]=s[n]
 }
 check(['','The changing watch','A town on higher ground','A bell in every home'].includes(b.ending));
 check(['','fruit','work'].includes(b.gift));
 check(hypot(b.x,b.z)<306&&b.seconds>=0&&b.seconds<1e10&&b.stock>=0&&b.stock<=fruit.length&&Number.isInteger(b.stock));
 check(b.hp>=1&&b.hp<=6&&Number.isInteger(b.hp)&&b.steps.length===6&&b.steps.every(n=>n>=0&&n<=3)&&[0,1,2,3,4,5,6,12,13,14].includes(b.track));
 check(Number.isInteger(b.last)&&b.last>=0&&b.last<=7);
 for(let [arr,l,h] of [[b.lamps,2,4],[b.party,0,5],[b.memos,5,7],[b.seen,0,6],[b.cleared,0,spirits.length-1],[b.fruit,0,fruit.length-1]])check(new Set(arr).size===arr.length&&arr.every(i=>i>=l&&i<=h));
 check(b.party.length<=2&&b.party.every(i=>b.steps[i]===3));
 if(b.room){const r=buildingById.get(b.room);check(r?.entry&&hypot(r.entry.x-b.x,r.entry.z-b.z)<.16);const def=roomKinds[r.type];check(abs(b.rx)<=def.w*.5-.32&&abs(b.rz)<=def.d*.5-.32&&abs(b.ryaw)<1e8)}
 check(b.gear.length<=3&&b.gear.every((i,j)=>i===j)&&Number.isInteger(b.gearSlot)&&b.gearSlot>=0&&b.gearSlot<max(1,b.gear.length));
 check(Number.isInteger(b.bombStock)&&b.bombStock>=0&&b.bombStock<=5&&(b.gear.includes(2)||b.bombStock===0));
 check(new Set(b.trials).size===b.trials.length&&b.trials.every(i=>i>=0&&i<=1&&b.gear.includes(i+1)));
 return b
}
function restore(){
 if(nativeApp){postGame('import');return}
 let input=document.createElement('input');input.type='file';input.accept='.json,application/json';
 input.onchange=async()=>{const f=input.files[0];if(f)offerSave(f.size<64000?await f.text():'')};input.click()
}
function offerSave(raw){
 try{
 let b=checkSave(raw);
 talk('Restore journey','This save has '+b.steps.filter(i=>i===3).length+' bells awake. Restoring will replace your current journey on this device.',[['Restore',()=>{save=b;begin()}],['Keep current journey',back]])
 }catch{talk('Couldn’t load save','Choose a journey exported from The Bells of Orra.',[['Return',back]])}
}
