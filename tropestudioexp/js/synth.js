// A small formant singing voice built on Web Audio (in the spirit of DECtalk's Klatt synthesizer).
"use strict";

const SYNTH = (() => {
  const VOWELS = {
    a: [700, 1220, 2600], e: [520, 1850, 2500], i: [290, 2250, 2950], o: [460, 850, 2500],
    u: [320, 780, 2300], "@": [500, 1500, 2500],
  };
  const DIPH = { ey: ["e", "i"], oy: ["o", "i"], au: ["a", "u"], ai: ["a", "i"], ei: ["e", "i"], oi: ["o", "i"], ui: ["u", "i"] };

  // consonant specs: dur(s), voice (0..1), F (formants while voiced), noise {f, q, g}, kind
  const CONS = {
    b: { kind: "stop", voiced: true, burst: 900 }, d: { kind: "stop", voiced: true, burst: 3600 },
    g: { kind: "stop", voiced: true, burst: 2100 }, p: { kind: "stop", burst: 900 },
    t: { kind: "stop", burst: 4200 }, k: { kind: "stop", burst: 2300 },
    v: { kind: "fric", dur: 0.07, voice: 0.45, F: [300, 1100, 2400], noise: { f: 4500, q: 0.6, g: 0.08 } },
    z: { kind: "fric", dur: 0.08, voice: 0.4, F: [300, 1600, 2600], noise: { f: 6500, q: 1.2, g: 0.22 } },
    f: { kind: "fric", dur: 0.08, voice: 0, noise: { f: 5000, q: 0.5, g: 0.12 } },
    s: { kind: "fric", dur: 0.085, voice: 0, noise: { f: 6200, q: 3.2, g: 0.2 } },
    sh: { kind: "fric", dur: 0.09, voice: 0, noise: { f: 2900, q: 2.4, g: 0.3 } },
    x: { kind: "gutt", dur: 0.11 },
    ts: { kind: "fric", dur: 0.075, voice: 0, noise: { f: 6200, q: 3.2, g: 0.2 } },
    h: { kind: "asp", dur: 0.06 },
    m: { kind: "son", dur: 0.07, voice: 0.55, F: [260, 1100, 2300], g: [1, 0.08, 0.04] },
    n: { kind: "son", dur: 0.065, voice: 0.55, F: [260, 1700, 2600], g: [1, 0.1, 0.05] },
    l: { kind: "son", dur: 0.06, voice: 0.7, F: [360, 1250, 2800], g: [1, 0.35, 0.15] },
    r: { kind: "son", dur: 0.05, voice: 0.6, F: [480, 1300, 1700], g: [1, 0.4, 0.2] },
    rr: { kind: "trill", dur: 0.08, voice: 0.6, F: [480, 1300, 1700], g: [1, 0.4, 0.2] },
    y: { kind: "son", dur: 0.05, voice: 0.6, F: [290, 2200, 3000], g: [1, 0.4, 0.2] },
    w: { kind: "son", dur: 0.05, voice: 0.6, F: [300, 700, 2300], g: [1, 0.4, 0.2] },
    "?": { kind: "glottal", dur: 0.04 },
  };

  // DECtalk symbol -> our phoneme ids
  const DT = {
    ah: "a", gr_a: "a", eh: "e", gr_e: "e", sp_e: "e", iy: "i", gr_i: "i", sp_o: "o", gr_o: "o",
    gr_u: "u", uk_ey: "ey", gr_az: "ey", gr_eu: "oy", gr_au: "au",
    b: "b", gr_b: "b", sp_b: "b", v: "v", gr_v: "v", g: "g", gr_g: "g", sp_g: "g", d: "d", gr_d: "d",
    hx: "h", gr_h: "h", uk_hx: "h", z: "z", gr_z: "z", cz: "x", t: "t", gr_t: "t", sp_t: "t",
    yx: "y", gr_j: "y", sp_yx: "y", k: "k", gr_k: "k", ll: "l", gr_l: "l", sp_l: "l", gr_m: "m",
    n: "n", sp_n: "n", s: "s", gr_s: "s", sp_s: "s", p: "p", gr_p: "p", sp_p: "p", f: "f", gr_f: "f",
    sp_f: "f", r: "r", gr_r: "r", sp_rr: "rr", gr_rr: "rr", sh: "sh", gr_sh: "sh",
  };
  const isVowelId = (x) => !!VOWELS[x] || !!DIPH[x];

  /** DECtalk string ("~ t ~ s", "~q<3,>", "~gr_a~gr_a~yx") -> list of ids */
  function tokens(dt) {
    const out = [];
    for (let t of (dt || "").split("~")) {
      t = t.trim();
      if (!t) continue;
      if (t.startsWith("q") || t.startsWith("_")) { out.push("?"); continue; }
      const id = DT[t.replace(/\s*<.*$/, "")];
      if (id) out.push(id);
    }
    return out;
  }
  /** Collapse a vowel slot to one vowel id (a diphthong when it ends in a glide). */
  function vowelOf(ids) {
    const vs = ids.filter(isVowelId);
    if (!vs.length) return null;
    let v = vs[0];
    if (ids[ids.length - 1] === "y" && VOWELS[v]) v = v + "i";
    if (!DIPH[v] && !VOWELS[v]) v = vs[0];
    return v;
  }

  // ---- pre-shaped fricative noises (a JS biquad cascade over white noise) ----
  function biquad(x, type, f0, Q, sr) {
    const w = 2 * Math.PI * f0 / sr, c = Math.cos(w), al = Math.sin(w) / (2 * Q);
    let b0, b1, b2;
    if (type === "lp") { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
    else if (type === "hp") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }
    else { b0 = al; b1 = 0; b2 = -al; }                       // band-pass, 0 dB peak
    const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al;
    const y = new Float32Array(x.length);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < x.length; i++) {
      const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
      x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
    }
    return y;
  }
  const mix = (parts) => { const y = new Float32Array(parts[0][0].length); for (const [p, g] of parts) for (let i = 0; i < y.length; i++) y[i] += p[i] * g; return y; };
  function makeFricatives(ctx) {
    const sr = ctx.sampleRate, n = Math.floor(sr * 0.7);
    const white = () => { const w = new Float32Array(n); for (let i = 0; i < n; i++) w[i] = Math.random() * 2 - 1; return w; };
    const norm = (y) => { let s = 0; for (const v of y) s += v * v; const r = Math.sqrt(s / y.length) || 1; for (let i = 0; i < y.length; i++) y[i] /= r; return y; };
    const out = {};
    // ch / kh: back-of-throat friction: resonances near 1 and 1.9 kHz, no high hiss, irregular scrape
    {
      const w = white();
      let y = mix([[biquad(w, "bp", 950, 3.5, sr), 1], [biquad(w, "bp", 1850, 3, sr), 0.6], [biquad(w, "bp", 3000, 2, sr), 0.15]]);
      y = biquad(biquad(y, "lp", 3200, 0.7, sr), "lp", 3200, 0.7, sr);
      let ph = 0;
      for (let i = 0; i < n; i++) {
        const fm = 32 + 8 * Math.sin(i / sr * 7.3);
        ph += 2 * Math.PI * fm / sr;
        const am = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(ph), 1.5) * (0.8 + 0.2 * Math.random());
        y[i] *= am;
      }
      out.x = norm(y);
    }
    { const w = white(); out.sh = norm(biquad(mix([[biquad(w, "bp", 2600, 2.2, sr), 1], [biquad(w, "bp", 3900, 2.2, sr), 0.8], [biquad(w, "bp", 5500, 2, sr), 0.25]]), "lp", 7000, 0.7, sr)); }
    { const w = white(); out.s = norm(mix([[biquad(w, "bp", 6500, 2.5, sr), 1], [biquad(w, "bp", 8500, 2, sr), 0.5]])); }
    { const w = white(); out.f = norm(biquad(biquad(w, "hp", 1500, 0.7, sr), "lp", 7000, 0.7, sr)); }
    const bufs = {};
    for (const [k, y] of Object.entries(out)) { const b = ctx.createBuffer(1, n, sr); b.copyToChannel(y, 0); bufs[k] = b; }
    return bufs;
  }
  // which shaped noise each fricative uses, its level and how much voicing goes with it
  const FRIC = { x: { buf: "x", g: 0.2, rg: 1.15, voice: 0 }, sh: { buf: "sh", g: 0.16, rg: 0.93, voice: 0 },
    s: { buf: "s", g: 0.09, rg: 1.6, voice: 0 }, ts: { buf: "ts", g: 0.09, rg: 1.5, voice: 0 },
    f: { buf: "f", g: 0.045, rg: 1.45, voice: 0 }, z: { buf: "s", g: 0.06, rg: 0.6, voice: 0.4 }, v: { buf: "f", g: 0.025, rg: 0.6, voice: 0.45 } };

  function glottalWave(ctx, warm = false) {
    const N = 48, re = new Float32Array(N), im = new Float32Array(N);
    for (let n = 1; n < N; n++) {
      const strength = Math.pow(n, warm ? -1.68 : -1.25) * (n === 1 ? 0.9 : 1);
      // Taper the harmonic spectrum and round the closure; no detuning or added oscillator.
      const phase = warm ? 0.22 * Math.log2(n) : 0;
      re[n] = strength * Math.sin(phase);
      im[n] = strength * Math.cos(phase);
    }
    return ctx.createPeriodicWave(re, im);
  }

  class Singer {
    constructor(ctx, dest) {
      this.ctx = ctx;
      const c = ctx;
      this.out = c.createGain(); this.out.gain.value = 0.5;
      const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 7500;
      const lim = c.createDynamicsCompressor();
      lim.threshold.value = -10; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.15;
      this.out.connect(lp); lp.connect(lim); lim.connect(dest);

      this.texture = "classic";
      this.waves = { classic: glottalWave(c), warm: glottalWave(c, true) };
      this.osc = c.createOscillator(); this.osc.setPeriodicWave(this.waves.classic); this.osc.frequency.value = 150;
      // vibrato
      this.vib = c.createOscillator(); this.vib.frequency.value = 5.3;
      this.vibDepth = c.createGain(); this.vibDepth.gain.value = 0;
      this.vib.connect(this.vibDepth); this.vibDepth.connect(this.osc.frequency);

      this.voice = c.createGain(); this.voice.gain.value = 0;
      this.osc.connect(this.voice);

      // noise
      const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noise = c.createBufferSource(); this.noise.buffer = buf; this.noise.loop = true;
      this.fric = c.createBiquadFilter(); this.fric.type = "bandpass"; this.fric.frequency.value = 4000; this.fric.Q.value = 1;
      this.fricGain = c.createGain(); this.fricGain.gain.value = 0;
      this.noise.connect(this.fric); this.fric.connect(this.fricGain); this.fricGain.connect(this.out);
      this.asp = c.createGain(); this.asp.gain.value = 0;
      this.noise.connect(this.asp);

      // formant bank
      this.F = []; this.Fg = [];
      const q = [6, 10, 14], g0 = [1, 0.55, 0.3];
      for (let k = 0; k < 3; k++) {
        const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = VOWELS.a[k]; f.Q.value = q[k];
        const g = c.createGain(); g.gain.value = g0[k] * 3.2;
        this.voice.connect(f); this.asp.connect(f); f.connect(g); g.connect(this.out);
        this.F.push(f); this.Fg.push(g);
      }
      this.g0 = g0;
      // direct path for tone mode
      this.tone = c.createGain(); this.tone.gain.value = 0;
      const toneLp = c.createBiquadFilter(); toneLp.type = "lowpass"; toneLp.frequency.value = 1800;
      this.osc.connect(this.tone); this.tone.connect(toneLp); toneLp.connect(this.out);

      this.fbufs = makeFricatives(c);
      this.fbufs.ts = this.fbufs.s;
      // real recorded consonants (macOS Hebrew voice) replace the synthetic noises when present
      this.recorded = {};
      const REC = (typeof window !== "undefined" && window.TT_FRIC) || {};
      for (const [k, r] of Object.entries(REC)) {
        const bin = atob(r.b64), n = bin.length >> 1;
        const buf = c.createBuffer(1, n, r.sr), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) { let v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (v & 0x8000) v -= 0x10000; d[i] = v / 32768; }
        this.fbufs[k] = buf; this.recorded[k] = true;
      }
      this.live = [];
      this.osc.start(); this.vib.start(); this.noise.start();
      this.lastF = VOWELS.a;
    }

    setTexture(texture) {
      const next = texture === "sampled" && typeof SAMPLEVOICE !== "undefined" && SAMPLEVOICE.available ? "sampled" : texture === "warm" ? "warm" : "classic";
      if (next === this.texture) return;
      this.texture = next;
      this.osc.setPeriodicWave(this.waves[next === "sampled" ? "warm" : next]);
      // Broader formants reduce the ringing without changing the vowel targets.
      const q = next !== "classic" ? [4.8, 7.5, 10.5] : [6, 10, 14];
      this.F.forEach((f, i) => { f.Q.value = q[i]; });
    }

    params() {
      return [this.voice.gain, this.fricGain.gain, this.asp.gain, this.tone.gain, this.osc.frequency,
        this.vibDepth.gain, this.fric.frequency, this.fric.Q, ...this.F.map((f) => f.frequency), ...this.Fg.map((g) => g.gain)];
    }

    silence(when) {
      const t = when === undefined ? this.ctx.currentTime : when;
      for (const s of this.live) { try { s.stop(); } catch (e) { /* not started */ } }
      this.live = [];
      for (const p of this.params()) { p.cancelScheduledValues(t); }
      for (const p of [this.voice.gain, this.fricGain.gain, this.asp.gain, this.tone.gain]) {
        p.setTargetAtTime(0, t, 0.02);
      }
    }

    setVolume(v) { this.out.gain.setTargetAtTime(v * 0.5, this.ctx.currentTime, 0.05); }

    _formants(F, t, tc, gains) {
      for (let k = 0; k < 3; k++) {
        this.F[k].frequency.setTargetAtTime(F[k], t, tc);
        this.Fg[k].gain.setTargetAtTime((gains ? gains[k] : 1) * this.g0[k] * 3.2, t, tc);
      }
    }
    _vowel(id, t0, t1, amp) {
      const tc = 0.018;
      if (DIPH[id]) {
        const [a, b] = DIPH[id];
        this._formants(VOWELS[a], t0, tc);
        const mid = t0 + (t1 - t0) * 0.55;
        for (let k = 0; k < 3; k++) {
          this.F[k].frequency.setTargetAtTime(VOWELS[b][k], mid, (t1 - mid) / 2.5);
        }
      } else {
        this._formants(VOWELS[id] || VOWELS.a, t0, tc);
      }
      if (this.texture !== "classic") {
        const length = t1 - t0;
        this.voice.gain.setTargetAtTime(amp * 0.94, t0, 0.016);
        if (length >= 0.14) {
          this.voice.gain.setTargetAtTime(amp * 0.84, t0 + length * 0.70, 0.032);
        }
        this.asp.gain.setTargetAtTime(0.022, t0, 0.012);
      } else {
        this.voice.gain.setTargetAtTime(amp, t0, 0.012);
        this.asp.gain.setTargetAtTime(0, t0, 0.01);
      }
      this.fricGain.gain.setTargetAtTime(0, t0, 0.01);
    }
    _sampleVowel(id, t, dur, notes, amp) {
      if (this.texture !== "sampled") return false;
      const rendered = SAMPLEVOICE.render(id, dur, notes, t, amp);
      if (!rendered) return false;
      const b = this.ctx.createBuffer(1, rendered.out.length, rendered.sr);
      b.getChannelData(0).set(rendered.out);
      const src = this.ctx.createBufferSource();
      src.buffer = b; src.connect(this.out);
      for (const p of [this.voice.gain, this.fricGain.gain, this.asp.gain]) p.setTargetAtTime(0, t, .005);
      src.start(t); src.stop(t + dur);
      this.live.push(src);
      src.onended = () => { const i = this.live.indexOf(src); if (i >= 0) this.live.splice(i, 1); };
      return true;
    }
    _cons(id, t0, dur, nextVowel) {
      const s = CONS[id];
      if (!s) return;
      const clip = this.texture === "sampled" && SAMPLEVOICE.transient(this.ctx, id);
      if (clip && dur >= .018) {
        const src = this.ctx.createBufferSource(), g = this.ctx.createGain();
        src.buffer = clip; src.connect(g); g.connect(this.out);
        const play = Math.min(dur, clip.duration), fade = Math.min(.008, play / 4);
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(1.55, t0 + fade);
        g.gain.setValueAtTime(1.55, t0 + play - fade);
        g.gain.linearRampToValueAtTime(0, t0 + play);
        const offset = id === "ts" ? 0 : (clip.duration - play) / 2;
        for (const p of [this.voice.gain, this.fricGain.gain, this.asp.gain]) p.setTargetAtTime(0, t0, .006);
        src.start(t0, offset, play);
        this.live.push(src);
        src.onended = () => { const i = this.live.indexOf(src); if (i >= 0) this.live.splice(i, 1); };
        return;
      }
      const v = this.voice.gain, n = this.fricGain.gain, a = this.asp.gain;
      const nv = VOWELS[(DIPH[nextVowel] || [nextVowel])[0]] || VOWELS.a;
      if (FRIC[id] && (s.kind === "fric" || s.kind === "gutt")) {
        const F = FRIC[id];
        v.setTargetAtTime(F.voice, t0, 0.012);
        if (F.voice) this._formants(s.F || [300, 1200, 2400], t0, 0.012, [1, 0.3, 0.15]);
        n.setTargetAtTime(0, t0, 0.008); a.setTargetAtTime(0, t0, 0.008);
        const src = this.ctx.createBufferSource(); src.buffer = this.fbufs[F.buf];
        const g = this.ctx.createGain(); g.gain.value = 0;
        src.connect(g); g.connect(this.out);
        const rec = this.recorded[F.buf];
        const level = rec ? F.rg : F.g;
        const len = src.buffer.duration;
        const play = rec ? Math.min(dur, len) : dur;
        const att = rec ? 0.005 : Math.min(0.018, dur / 4);
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(level, t0 + att);
        g.gain.setValueAtTime(level, t0 + play - att);
        g.gain.linearRampToValueAtTime(0, t0 + play);
        src.start(t0, rec ? Math.max(0, (len - play) / 2) : Math.random() * 0.3, play + 0.02);
        this.live.push(src);
        src.onended = () => { const i = this.live.indexOf(src); if (i >= 0) this.live.splice(i, 1); };
        return;
      }
      if (s.kind === "stop") {
        const close = dur * 0.7;
        v.setTargetAtTime(s.voiced ? 0.12 : 0, t0, 0.008);
        if (s.voiced) this._formants([200, 900, 2300], t0, 0.01, [1, 0.1, 0.05]);
        n.setTargetAtTime(0, t0, 0.006);
        this.fric.frequency.setValueAtTime(s.burst, t0 + close);
        this.fric.Q.setValueAtTime(1.2, t0 + close);
        n.setValueAtTime(s.voiced ? 0.35 : 0.6, t0 + close);
        n.setTargetAtTime(0, t0 + close + 0.008, 0.01);
        if (!s.voiced) { a.setValueAtTime(0.25, t0 + close + 0.01); a.setTargetAtTime(0, t0 + dur, 0.01); this._formants(nv, t0 + close, 0.01); }
      } else if (s.kind === "fric") {
        v.setTargetAtTime(s.voice, t0, 0.012);
        if (s.F) this._formants(s.F, t0, 0.012, [1, 0.3, 0.15]);
        this.fric.frequency.setValueAtTime(s.noise.f, t0);
        this.fric.Q.setValueAtTime(s.noise.q, t0);
        n.setTargetAtTime(s.noise.g, t0, 0.012);
        a.setTargetAtTime(0, t0, 0.01);
      } else if (s.kind === "gutt") {
        // uvular/velar fricative: breath shaped by a back-of-the-throat resonance, with a scrape
        v.setTargetAtTime(0.04, t0, 0.01);
        this._formants([620, 1250, 2450], t0, 0.008, [1, 0.9, 0.35]);
        this.fric.frequency.setValueAtTime(1150, t0);
        this.fric.Q.setValueAtTime(1.1, t0);
        n.setTargetAtTime(0.07, t0, 0.01);
        const step = 0.026;
        for (let tt = t0; tt < t0 + dur - step / 2; tt += step) {
          a.setValueAtTime(0.75, tt);
          a.setValueAtTime(0.35, tt + step * 0.55);
        }
        a.setTargetAtTime(0, t0 + dur, 0.01);
        n.setTargetAtTime(0, t0 + dur, 0.01);
      } else if (s.kind === "asp") {
        v.setTargetAtTime(0.05, t0, 0.01);
        this._formants(nv, t0, 0.01);
        a.setTargetAtTime(0.5, t0, 0.01);
        n.setTargetAtTime(0, t0, 0.01);
      } else if (s.kind === "son" || s.kind === "trill") {
        v.setTargetAtTime(s.voice, t0, 0.012);
        this._formants(s.F, t0, 0.012, s.g);
        n.setTargetAtTime(0, t0, 0.01);
        a.setTargetAtTime(0, t0, 0.01);
        if (s.kind === "trill") {
          for (let k = 0; k < 3; k++) {
            const tt = t0 + k * dur / 3;
            v.setValueAtTime(0.15, tt); v.setValueAtTime(s.voice, tt + dur / 7);
          }
        }
      } else if (s.kind === "glottal") {
        v.setTargetAtTime(0, t0, 0.005);
        n.setTargetAtTime(0, t0, 0.005);
        a.setTargetAtTime(0, t0, 0.005);
      }
    }
    _consDur(id) {
      const s = CONS[id];
      if (!s) return 0;
      if (s.kind === "stop") return 0.065;
      const F = FRIC[id];
      if (F && !F.voice && this.recorded && this.recorded[F.buf]) return Math.min(this.fbufs[F.buf].duration, 0.13);
      return s.dur;
    }

    /**
     * Schedule one sung syllable.
     * seg: {t0, notes:[{f (Hz) or 0, dur (s)}], pre:[{onset:[ids], vowel:id}], onset:[ids], vowel:id, coda:[{c}|{v}]}
     */
    syllable(seg, opts) {
      const slow = seg.slow || 1;
      const preT = (seg.pre || []).reduce((s, p) => s + (p.dur || 0), 0);   // lead-ins with their own note
      const total = seg.notes.reduce((s, n) => s + n.dur, 0);
      const t0 = seg.t0, t1 = t0 + preT + total;
      const amp = opts.amp || 0.9;
      if (opts.tone) return this._toneNotes(seg, amp);
      // timing plan
      const steps = [];
      for (const p of seg.pre || []) {
        const cs = p.onset.map((c) => ({ c, d: this._consDur(c), own: !!p.dur }));
        if (p.dur) {                       // sung on its own pickup note: fill that note exactly
          let ct = cs.reduce((s, x) => s + x.d, 0);
          const room = p.dur * 0.55;
          if (ct > room) { cs.forEach((x) => { x.d *= room / ct; }); ct = room; }
          steps.push(...cs, { v: p.vowel || "e", d: p.dur - ct, own: true, f: p.f });
        } else {
          steps.push(...cs);
          if (p.vowel) steps.push({ v: p.vowel, d: 0.075 * slow });
        }
      }
      for (const c of seg.onset) steps.push({ c, d: this._consDur(c) });
      const vowelIdx = steps.length;
      steps.push({ v: seg.vowel || "@", d: 0, main: true });
      for (const x of seg.coda) steps.push(x.c ? { c: x.c, d: this._consDur(x.c) } : { v: x.v, d: 0.09 });
      // ts: a short t closure straight into s
      for (let i = 0; i + 1 < steps.length; i++) if (steps[i].c === "t" && steps[i + 1].c === "s") {
        steps[i] = { c: "?", d: 0.035 };                        // closure
        steps[i + 1] = { c: "ts", d: this._consDur("ts") };     // release + s
      }
      let fixed = steps.reduce((s, x) => s + (x.own ? 0 : x.d), 0);
      const minVowel = total * 0.45;
      let scale = 1;
      if (total - fixed < minVowel) scale = Math.max(0.2, (total - minVowel) / fixed);
      steps.forEach((x) => { if (!x.own) x.d *= scale; });
      fixed *= scale;
      steps[vowelIdx].d = Math.max(0.02, total - fixed);
      // pitch
      let t = t0;
      const fr = this.osc.frequency;
      const sung = seg.all || seg.notes;
      let firstF = (sung.find((n) => n.f) || {}).f || 0;
      if (firstF) fr.setTargetAtTime(firstF, t0 - 0.01, 0.012);
      const mutes = [], scoredNotes = [], sampleWindows = [];
      for (const n of sung) {
        scoredNotes.push({ f: n.f, start: t, end: t + n.dur });
        if (n.f) {
          fr.setTargetAtTime(n.f, t, 0.022);
          this.vibDepth.gain.setTargetAtTime(0, t, 0.01);
          if (n.dur > 0.35) this.vibDepth.gain.setTargetAtTime(n.f * 0.012, t + 0.18, 0.08);
        } else mutes.push([t, t + n.dur]);
        t += n.dur;
      }
      // phonemes
      t = t0;
      const nextV = (i) => { for (let j = i + 1; j < steps.length; j++) if (steps[j].v) return steps[j].v; return seg.vowel || "a"; };
      steps.forEach((x, i) => {
        if (x.c) this._cons(x.c, t, x.d, nextV(i));
        else {
          const gain = x.main ? amp : amp * 0.8;
          if (this._sampleVowel(x.v, t, x.d, scoredNotes, gain)) sampleWindows.push([t,t+x.d]);
          else this._vowel(x.v, t, t + x.d, gain);
        }
        t += x.d;
      });
      const lastStep = steps[steps.length - 1];
      if (lastStep && lastStep.c) { this.fricGain.gain.setTargetAtTime(0, t1, 0.012); this.asp.gain.setTargetAtTime(0, t1, 0.012); }
      for (const [a, b] of mutes) { this.voice.gain.setTargetAtTime(0, a, 0.01); if (!sampleWindows.some(([lo,hi]) => b >= lo && b < hi)) this.voice.gain.setTargetAtTime(amp, b, 0.01); }
      return t1;
    }

    _toneNotes(seg, amp) {
      let t = seg.t0;
      for (const n of seg.all || seg.notes) {
        if (n.f) {
          this.osc.frequency.setTargetAtTime(n.f, t, 0.006);
          this.tone.gain.setTargetAtTime(0.0, t, 0.004);
          this.tone.gain.setTargetAtTime(amp * 0.5, t + 0.012, 0.01);
          this.tone.gain.setTargetAtTime(amp * 0.32, t + 0.08, 0.08);
          this.tone.gain.setTargetAtTime(0, t + n.dur - 0.03, 0.012);
        }
        t += n.dur;
      }
      return t;
    }

    rest(t) {
      for (const p of [this.voice.gain, this.fricGain.gain, this.asp.gain, this.tone.gain]) p.setTargetAtTime(0, t, 0.03);
      this.vibDepth.gain.setTargetAtTime(0, t, 0.03);
    }
  }

  /** Shortest time a syllable's own notes may take: its consonants (a little compressed) plus a hearable vowel. */
  function minTime(seg, slow) {
    const cd = (c) => { const s = CONS[c]; if (!s) return 0; if (s.kind === "stop") return 0.065; const F = FRIC[c]; return F && !F.voice ? 0.11 : s.dur; };
    let fixed = 0;
    for (const p of seg.pre || []) if (!p.dur) { for (const c of p.onset) fixed += cd(c); fixed += 0.075 * Math.min(2, Math.max(1, slow)); }
    for (const c of seg.onset) fixed += cd(c);
    for (const x of seg.coda) fixed += x.c ? cd(x.c) : 0.09;
    return fixed * 0.7 + 0.1 * slow;
  }

  return { Singer, tokens, vowelOf, isVowelId, minTime };
})();
