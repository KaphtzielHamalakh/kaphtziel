import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {analyzeWord, vowelCues, wordsForVerses, melodyFor, notePlan, chantMarkup} from '../src/engine.js';
import {fitFricative} from '../src/fricative.js';

const read=name=>JSON.parse(readFileSync(new URL(`../public/data/${name}.json`,import.meta.url)));
const profiles=read('pronunciation'), systems=read('systems');
const verse=read('books/GEN').verses.find(v=>v.ref==='GEN6:9');
const exact=verse.words.at(-1).text;
const profile=profiles['U.S. Sephardi'];

test('Genesis 6:9 keeps hit-halech closed despite its meteg, in every pronunciation profile',()=>{
  for(const p of Object.values(profiles)){
    const a=analyzeWord(exact,p);
    assert.equal(a.syllables.length,5);
    assert.equal(a.syllables[0].vowel,'Chirik');
    assert.deepEqual(a.syllables[0].coda,['Sav']);
    assert.ok(a.syllables.every(s=>s.vowel!=='ShvaNa'));
    assert.equal(vowelCues({text:exact,analysis:a})[1].shva,'silent');
  }
});

test('vocal and silent shva remain distinct in initial, medial, and consecutive positions',()=>{
  for(const [text,expected] of [
    ['בְּרֵאשִׁית',['ShvaNa','Tsere','Chirik']],
    ['יִשְׂרָאֵל',['Chirik','QamatzGadol','Tsere']],
    ['מַלְכָּה',['Patach','QamatzGadol']],
    ['יִשְׁמְרוּ',['Chirik','ShvaNa','Shuruk']],
    ['שָׁמְרוּ',['QamatzGadol','ShvaNa','Shuruk']],
  ]) assert.deepEqual(analyzeWord(text,profile).syllables.map(s=>s.vowel),expected,text);
  const text='יִשְׁמְרוּ',analysis=analyzeWord(text,profile),cues=vowelCues({text,analysis});
  assert.equal(cues[1].shva,'silent');
  assert.equal(cues[2].shva,'vocal');
});

test('Noach, ruach, and koach keep furtive patach before an audible final chet',()=>{
  for(const text of ['נֹ֔חַ','רוּחַ','כֹּחַ']) for(const p of Object.values(profiles)){
    const last=analyzeWord(text,p).syllables.at(-1);
    assert.equal(last.vowel,'Patach');
    assert.deepEqual(last.onset,[]);
    assert.deepEqual(last.coda,['Chet']);
    assert.deepEqual(last.codaPhones,['kh']);
  }
});

test('the real verse score includes soft-kaf and final-chet friction without an extra shva vowel',()=>{
  const settings={voice:'Tenor',speed:7,pitch:0,special:true,elision:true};
  const words=wordsForVerses([verse],profile,settings),system=systems.find(s=>s.id==='12');
  const index=words.length-1,melody=melodyFor(words,index,system,settings);
  const plan=notePlan(words[index],melody.notes,system,settings),markup=chantMarkup(plan,settings);
  assert.equal(plan.length,5);
  assert.equal(markup.segments.filter(s=>s.fricative==='kh').length,2);
  assert.equal(markup.segments.at(-1).fricative,'kh');
  assert.ok(markup.segments.filter(s=>s.fricative).every(s=>s.milliseconds>=15));
  assert.ok(!markup.segments.filter(s=>s.text).some(s=>s.text.includes('kh<')));
});

test('recorded kh remains audible, below vowel level, and free of clipped edges',()=>{
  const wav=readFileSync(new URL('../public/voice/kh.wav',import.meta.url));
  assert.equal(wav.toString('ascii',0,4),'RIFF');
  const sr=wav.readUInt32LE(24),source=Float32Array.from({length:(wav.length-44)/2},(_,i)=>wav.readInt16LE(44+2*i)/32768);
  for(const milliseconds of [85,100,170]){
    const samples=fitFricative(source,sr,milliseconds,.022);
    assert.equal(samples.length,Math.round(sr*milliseconds/1000));
    const rms=Math.sqrt(samples.reduce((n,s)=>n+s*s,0)/samples.length);
    assert.ok(rms>.02 && rms<.024,`RMS ${rms}`);
    assert.ok(samples[0]===0 && samples.at(-1)===0);
    assert.ok(samples.every(s=>Number.isFinite(s)&&Math.abs(s)<=.251));
  }
});

test('soft kaf, final kaf, and chet share kh; kaf with dagesh remains k',()=>{
  for(const p of Object.values(profiles)){
    assert.deepEqual(analyzeWord('כַ',p).syllables[0].onsetPhones,['kh']);
    assert.deepEqual(analyzeWord('לֵךְ',p).syllables.at(-1).codaPhones,['kh']);
    assert.deepEqual(analyzeWord('חָי',p).syllables[0].onsetPhones,['kh']);
    assert.deepEqual(analyzeWord('כַּ',p).syllables[0].onsetPhones,['k']);
    assert.deepEqual(analyzeWord('הַ',p).syllables[0].onsetPhones,['hx']);
  }
});
