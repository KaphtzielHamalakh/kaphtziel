"use strict";
const SAMPLEVOICE = (() => {
  const bank = typeof window === "undefined" ? null : window.TT_VOWEL_BANK;
  const sr = bank && bank.sr;
  const clips = new Map();
  function get(id) {
    if (!bank || !Object.hasOwn(bank.vowels, id)) return null;
    if (clips.has(id)) return clips.get(id);
    const clip = bank.vowels[id];
    const raw = atob(clip.pcm), data = new Float32Array(raw.length / 2);
    for (let i = 0; i < data.length; i++) {
      const n = raw.charCodeAt(i * 2) | raw.charCodeAt(i * 2 + 1) << 8;
      data[i] = (n << 16 >> 16) / 32768;
    }
    const half = Math.round(clip.period * 1.12);
    const windowed = new Float32Array(half * 2 + 1);
    for (let j = -half; j <= half; j++) windowed[j + half] = .5 + .5 * Math.cos(Math.PI * j / half);
    const val = { ...clip, data, half, windowed };
    clips.set(id, val); return val;
  }
  // The original melody supplies frequencies, rests and duration. Place
  // Hann-windowed recorded pitch cycles at its pulse times, without speeding
  // up the waveform inside each grain (which would shift the vocal formants).
  function render(id, length, notes, start, amp) {
    const clip = get(id);
    if (!clip || !Number.isFinite(length) || length < .026 || length > 12) return null;
    const active = notes.filter(n => n.end > start && n.start < start + length);
    if (!active.some(n => n.f) || active.some(n => n.f && (n.f < sr / clip.half * .53 || n.f > 650))) return null;
    const count = Math.ceil(length * sr), out = new Float32Array(count);
    const weight = new Float32Array(count);
    const { data, half, marks, windowed } = clip;
    let nextPulse = 0, ordinal = 0, prev = 0;
    for (const n of active) {
      const lo = Math.max(0, Math.round((n.start - start) * sr));
      const hi = Math.min(count, Math.round((n.end - start) * sr));
      if (hi <= lo) continue;
      if (!n.f) { nextPulse = hi; prev = 0; continue; }
      const step = sr / n.f;
      if (!prev) nextPulse = lo;
      else nextPulse = lo + Math.max(0, nextPulse - lo) * prev / n.f;
      // Carry phase between adjacent notes; a real rest starts a fresh onset.
      while (nextPulse < hi) {
        const center = Math.round(nextPulse);
        const cycle = 2 * (marks.length - 1);
        const index = ordinal++ % cycle;
        const source = marks[Math.min(index, cycle - index)];
        // Permit overlap across adjacent pitched notes, never into a rest
        // (the envelope below zeros precisely those scheduled samples).
        for (let j = Math.max(-half, -center); j <= Math.min(half, count-1-center); j++) {
          const w = windowed[j+half];
          out[center+j] += data[source+j] * w;
          weight[center+j] += w;
        }
        nextPulse += step;
      }
      prev = n.f;
    }
    const fade = Math.min(Math.floor(count / 4), Math.round(sr * .012));
    for (const n of active) {
      if (n.f) continue;
      const lo = Math.max(0, Math.round((n.start - start) * sr));
      const hi = Math.min(count, Math.round((n.end - start) * sr));
      for(let i = Math.max(0,lo-fade); i < Math.min(count,hi+fade); i++){
        const x = i < lo ? (lo-i)/fade : i >= hi ? (i-hi)/fade : 0;
        out[i] *= Math.max(0, Math.min(1,x));
      }
    }
    for (let i = 0; i < count; i++) {
      const edge = Math.min(1, i / fade, (count - 1 - i) / fade);
      out[i] = out[i] / Math.max(.55, weight[i]) * edge * Math.min(amp * 2.1, 1.8);
    }
    return { sr, out };
  }
  const consonants = typeof window === "undefined" ? null : window.TT_CONSONANT_BANK;
  const transients = new Map();
  function transient(ctx, id) {
    if (!consonants || !Object.hasOwn(consonants.consonants, id)) return null;
    if (transients.has(id) && transients.get(id).ctx === ctx) return transients.get(id).buffer;
    const raw = atob(consonants.consonants[id]);
    const buffer = ctx.createBuffer(1, raw.length / 2, consonants.sr), pcm = buffer.getChannelData(0);
    for (let i = 0; i < pcm.length; i++) {
      const value = raw.charCodeAt(i * 2) | raw.charCodeAt(i * 2 + 1) << 8;
      pcm[i] = (value << 16 >> 16) / 32768;
    }
    transients.set(id, { ctx, buffer }); return buffer;
  }
  return { render, transient, available: !!(bank && bank.vowels && Object.keys(bank.vowels).length) };
})();
