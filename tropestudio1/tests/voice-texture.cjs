// Run from any path: node tropestudio1/tests/voice-texture.cjs
const {readFileSync}=require("node:fs");
const {execFileSync}=require("node:child_process");
const path=require("node:path");
const site=path.resolve(__dirname,"..");
const here=(p)=>readFileSync(path.join(site,p),"utf8");
const baseline=(p)=>execFileSync("git",["show","88d6f60f6c833e0d1b0418313309bd03cb85db23:tropestudio1/"+p],{cwd:site,encoding:"utf8"});
function verifyVoiceTexture(core, hebrew, melody, originalSynth, originalPlayer, newSynth, newPlayer) {
  const eq = (x, y, label) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(label); };
  const assert = (ok, label) => { if (!ok) throw new Error(label); };
  const init = (synth, player) => new Function("window", `${core}
const {TT_PHONEMES, TT_SYSTEMS}=window;
${hebrew}
${melody}
${synth}
${player}
return {PLAYER, SYNTH, TT_PHONEMES, TT_SYSTEMS};`)({});
  const classic = init(originalSynth, originalPlayer);
  const changed = init(newSynth, newPlayer);
  function audioMock() {
    const param = () => ({
      value: 0, calls: [],
      setTargetAtTime(...a) { if (a.some((n)=>!Number.isFinite(n))) throw Error("Non-finite parameter"); this.calls.push(["target", ...a]); },
      setValueAtTime(...a) { this.calls.push(["set", ...a]); },
      linearRampToValueAtTime(...a) { this.calls.push(["ramp", ...a]); },
      cancelScheduledValues() {},
    });
    const node = () => ({ gain:param(), Q:param(), frequency:param(), threshold:param(), knee:param(), ratio:param(), attack:param(), release:param(),
      connect(){}, start(){}, stop(){}, setPeriodicWave(w){this.wave=w;} });
    const ctx = {sampleRate: 22050, currentTime: 0, createGain:node, createOscillator:node, createBiquadFilter:node,
      createDynamicsCompressor:node, createBufferSource:node, createPeriodicWave:(re,im)=>({re:[...re],im:[...im]}),
      createBuffer:(_ch,n,sr)=>{const data=new Float32Array(n);return {duration:n/sr, getChannelData:()=>data, copyToChannel:(d)=>data.set(d)};}};
    return {ctx, dest:node()};
  }
  const words = [
    "בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃",
    "וְהָאָ֗רֶץ הָיְתָ֥ה תֹ֙הוּ֙ וָבֹ֔הוּ וְחֹ֖שֶׁךְ עַל־פְּנֵ֣י תְה֑וֹם וְר֣וּחַ אֱלֹהִ֔ים מְרַחֶ֖פֶת עַל־פְּנֵ֥י הַמָּֽיִם׃",
  ];
  const profiles = Object.keys(changed.TT_PHONEMES);
  const runs=[];
  const fingerprints=new Set();
  for(const dialect of profiles) for(const name of ["Ashkenazic - Common Melody","Ashkenazic - Binder"]) for(const octave of [-12,0]){
    const timeline=(lib)=>{const system=lib.TT_SYSTEMS.find(x=>x.name===name&&x.type==="Torah");
      assert(system, "Missing melody: "+name);
      const settings={system,dialect,octave,tempo:100,transpose:0};
      const data=words.map((v,i)=>({book:"GEN",ch:1,v:i+1,words:v.split(" "),flags:{}}));
      lib.PLAYER.analyse(data,settings); return lib.PLAYER.timeline(data,settings);};
    const a = timeline(classic), b = timeline(changed);
    eq(a,b,`Timeline changed: ${dialect}/${name}/${octave}`);
    assert(a.filter(x=>x.seg).length>12,"Missing syllables");
    fingerprints.add(JSON.stringify(a.filter(x=>x.seg).map(x=>[x.seg.onset,x.seg.vowel,x.seg.coda])));
    const render=(lib,texture,tone)=>{const {ctx,dest}=audioMock();const singer=new lib.SYNTH.Singer(ctx,dest);
      if(singer.setTexture)singer.setTexture(tone?"classic":texture);
      const ends=a.filter(x=>x.seg).map(x=>singer.syllable({...x.seg,t0:x.t+1},{amp:.9,tone}));
      return {ends,pitch:singer.osc.frequency.calls,vibrato:singer.vibDepth.gain.calls,vowels:singer.F.map(x=>x.frequency.calls),
        envelope:singer.voice.gain.calls,wave:singer.osc.wave};};
    const orig=render(classic,"classic",false), old=render(changed,"classic",false), warm=render(changed,"warm",false);
    eq(orig,old,"Classic playback changed");
    for(const k of ["ends","pitch","vibrato","vowels"])eq(orig[k],warm[k],"Warm changed "+k);
    assert(JSON.stringify(orig.wave)!==JSON.stringify(warm.wave),"Warm spectrum unchanged");
    assert(JSON.stringify(orig.envelope)!==JSON.stringify(warm.envelope),"Warm envelope unchanged");
    eq(render(classic,"classic",true),render(changed,"warm",true),"Tune changed");
    runs.push([dialect,name,octave]);
  }
  assert(fingerprints.size>=3,"Dialect differences disappeared");
  return {profiles, checks:runs.length, distinctPronunciationsForFixture:fingerprints.size};
}
console.log(verifyVoiceTexture(here("data/core.js"),here("js/hebrew.js"),here("js/melody.js"),baseline("js/synth.js"),baseline("js/player.js"),here("js/synth.js"),here("js/player.js")));
