const fs=require('node:fs'), vm=require('node:vm'), A=require('node:assert/strict');
const ctx=vm.createContext({window:{},atob});
for(const f of ['data/itamar-vowels.js','js/sampled.js','js/synth.js'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8'),ctx);
const S=vm.runInContext('SAMPLEVOICE',ctx), Synth=vm.runInContext('SYNTH',ctx);
A.equal(S.available,true);
const pitch=(x,sr,target)=>{
 let nbest=0,best=-1;
 for(let d=Math.floor(sr/target*.9);d<=Math.ceil(sr/target*1.1);d++){
  let xy=0,xx=0,yy=0;for(let j=0;j+d<x.length;j++){xy+=x[j]*x[j+d];xx+=x[j]**2;yy+=x[j+d]**2}
  if(xy/Math.sqrt(xx*yy)>best){best=xy/Math.sqrt(xx*yy);nbest=d}
 }
 return [sr/nbest,best]
};
const notes=[{f:156,start:2,end:2.19},{f:0,start:2.19,end:2.26},{f:220,start:2.26,end:2.46}];
for(const v of ['a','e','i','o','u']){
 const r=S.render(v,.46,notes,2,.82);
 A.equal(r.out.length,11040);A(r.out.every(Number.isFinite));A(r.out.subarray(4560,6240).every(x=>x===0));
 for(const [seg,p] of [[r.out.subarray(680,3970),156],[r.out.subarray(6800,10300),220]]){
  const [actual,cor]=pitch(seg,r.sr,p);A(Math.abs(actual-p)<2.5,`${v} ${actual} != ${p}`);A(cor>.55); 
 }
}
A.equal(S.render('oy',.46,notes,2,1),null);
const s=Object.create(Synth.Singer.prototype),events=[];
const param=()=>({setTargetAtTime(){}});s.osc={frequency:param()};s.vibDepth={gain:param()};
s.voice={gain:param()};s.fricGain={gain:param()};s.asp={gain:param()};
s._cons=(id,t,d)=>events.push(['c',id,t,d]);s._vowel=(id,t,end)=>events.push(['legacy',id,t,end-t]);
s._sampleVowel=(id,t,d,notes)=>{events.push(['sample',id,t,d]);return id==='a'};
const seg={t0:1,notes:[{f:160,dur:.4},{f:180,dur:.2}],pre:[{onset:['v'],vowel:'e',dur:.16,f:150}],onset:['b'],vowel:'a',coda:[{c:'t'}]};
A(Math.abs(s.syllable(seg,{})-1.76)<1e-9);
A.deepEqual(events.map(e=>e[1]),['v','e','e','b','a','t']);
console.log('5 vowels verified at two reference pitches with rests; original phoneme sequence and syllable timing preserved; diphthong safely falls back.');
