// Passages -> analysed units -> a sung timeline, and real-time playback.
"use strict";

const PLAYER = (() => {
  const TICK = 0.032;               // seconds per tick at 100% tempo (8 ticks = eighth note @ 100 bpm)
  const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

  /**
   * Analyse a passage.
   * verses: [{book, ch, v, words, flags:{end_of_aliyah, end_of_book, end_of_chapter}}]
   * Returns verses with .units = [{unit, an, events, translit}]
   */
  function analyse(verses, settings) {
    const table = TT_PHONEMES[settings.dialect] || TT_PHONEMES["U.S. Sephardi"];
    const allEvents = [];
    for (const V of verses) {
      const units = HEB.verseUnits(V.words);
      V.units = units.map((u, k) => {
        const an = HEB.analyzeUnit(u, k === units.length - 1, settings.dialect);
        const stressSyls = new Set(an.events.filter((e) => e.id && !e.pause).map((e) => e.syl));
        const real = an.events.filter((e) => e.id && !e.pause);
        for (const e of an.events) {
          e.flags = V.flags || {};
          e.oneWord = real.length > 1 && real.filter((x) => x.wordIdx === e.wordIdx).length > 1;
          e.monosyllabic = an.syllables.length === 1;
          allEvents.push(e);
        }
        return { unit: u, an, translit: HEB.translitUnit(an, table, stressSyls) };
      });
      // events after the last etnachta form the verse's final phrase
      const evs = V.units.flatMap((x) => x.an.events);
      let lastEt = -1;
      evs.forEach((e, i) => { if (e.id === "ETNACHTA") lastEt = i; });
      evs.forEach((e, i) => { e.inFinalPhrase = i > lastEt; });
      if (evs.length) evs[evs.length - 1].verseEnd = true;
    }
    MELODY.annotate(allEvents);
    return verses;
  }

  /** Notes per syllable for one analysed unit. Returns array (per syllable) of [{midi,dur}] in ticks. */
  function unitNotes(U, system, fallbackPitch) {
    const { an } = U;
    const n = an.syllables.length;
    const per = Array.from({ length: n }, () => []);
    const evs = an.events.filter((e) => !e.pause);
    let start = 0;
    evs.forEach((e, j) => {
      const isLast = j === evs.length - 1;
      const stressAt = Math.max(start, Math.min(e.syl, n - 1));
      const end = isLast ? n - 1 : stressAt;
      let notes = null;
      if (e.id) {
        const ch = MELODY.choose(system, e.id, e);
        if (ch) { notes = ch.notes; e.cond = ch.cond; }
      }
      if (!notes || !notes.length) notes = [[fallbackPitch, 6, 0]];
      if (start > end) {
        // nothing left for this event: append its melody to the stressed syllable
        per[Math.min(e.syl, n - 1)].push(...notes.map((x) => ({ midi: x[0], dur: x[1], raw: x[3], up: x[2] })));
      } else {
        const m = MELODY.assign(notes, start, end, stressAt, (k) => (an.syllables[k].pre || []).length);
        for (const [k, arr] of m) per[k].push(...arr);
      }
      start = end + 1;
    });
    // any syllables left without notes: recite on the last pitch
    let last = fallbackPitch;
    for (let k = 0; k < n; k++) {
      if (!per[k].length) per[k].push({ midi: last, dur: 6 });
      const p = per[k].filter((x) => x.midi).slice(-1)[0];
      if (p) last = p.midi;
    }
    return per;
  }

  /** Sung segment for one syllable. notes: [{midi, dur(ticks)}] */
  function segFor(s, notesT, table, tick, shift) {
    const P = (key) => (key && table[key] ? table[key][0] : "");
    const ids = (key) => SYNTH.tokens(P(key));
    const seg = {
      pre: (s.pre || []).map((p) => ({ onset: p.onset.flatMap(ids).filter((c) => !SYNTH.isVowelId(c)), vowel: SYNTH.vowelOf(ids(p.vowel)) || "e" })),
      onset: s.onset.flatMap(ids).filter((c) => !SYNTH.isVowelId(c)),
      vowel: SYNTH.vowelOf(ids(s.vowel)) || "@",
      coda: s.coda.flatMap((x) => x.c ? ids(x.c).filter((c) => !SYNTH.isVowelId(c)).map((c) => ({ c })) : [{ v: SYNTH.vowelOf(ids(x.v)) || "e" }]),
    };
    const hz = (n) => ({ f: n.midi ? midiHz(n.midi + shift) : 0, dur: n.dur * tick });
    seg.notes = notesT.filter((n) => n.p === undefined).map(hz);
    // lead-in (shva na) syllables that carry their own pickup note
    seg.pre.forEach((p, i) => {
      const mine = notesT.filter((n) => n.p === i).map(hz);
      if (mine.length) { p.dur = mine.reduce((a, n) => a + n.dur, 0); p.f = (mine.find((n) => n.f) || {}).f || 0; }
    });
    seg.slow = Math.max(1, Math.min(2, tick / TICK));
    // never squeeze a syllable below what its consonants and a hearable vowel need
    const need = SYNTH.minTime(seg, tick / TICK);
    const have = seg.notes.reduce((a, n) => a + n.dur, 0);
    if (seg.notes.length && have < need) seg.notes[seg.notes.length - 1].dur += need - have;
    seg.all = seg.pre.filter((p) => p.dur).map((p) => ({ f: p.f, dur: p.dur })).concat(seg.notes);
    return seg;
  }

  /** Timeline items for an analysed unit given its per-syllable notes (used for trope names too). */
  function syllableItems(an, per, settings, t = 0, vi = 0, ui = 0) {
    const table = TT_PHONEMES[settings.dialect] || TT_PHONEMES["U.S. Sephardi"];
    const tick = TICK * 100 / settings.tempo;
    const shift = ((settings.system && settings.system.pitchbend) || 0) + settings.transpose + (settings.octave || 0);
    const items = [];
    const start = t;
    an.syllables.forEach((s, k) => {
      const seg = segFor(s, per[k] || [], table, tick, shift);
      const dur = seg.all.reduce((a, n) => a + n.dur, 0);
      items.push({ t, dur, seg, vi, ui, k });
      t += dur;
    });
    items.push({ marker: true, t: start, end: t, vi, ui });
    return items;
  }

  /**
   * Build a timeline for verses[from..] (relative seconds).
   * Returns syllable items {t, dur, seg, vi, ui}, unit markers {marker, t, end, vi, ui} and verse ends.
   */
  function timeline(verses, settings, startVi = 0, startUi = 0, onlyOne = false) {
    const items = [];
    let t = 0;
    let lastPitch = 67;
    for (let vi = startVi; vi < verses.length; vi++) {
      const V = verses[vi];
      for (let ui = vi === startVi ? startUi : 0; ui < V.units.length; ui++) {
        const U = V.units[ui];
        const per = unitNotes(U, settings.system, lastPitch);
        const its = syllableItems(U.an, per, settings, t, vi, ui);
        const mk = its[its.length - 1];
        t = mk.end;
        for (const p of per) { const q = p.filter((x) => x.midi).slice(-1)[0]; if (q) lastPitch = q.midi; }
        if (U.an.events.some((e) => e.pause)) { t += 0.22 * 100 / settings.tempo; mk.end = t; }
        items.push(...its);
        if (onlyOne) return items;
      }
      items.push({ verseEnd: true, t, vi });
      t += 0.55 * 100 / settings.tempo;
    }
    return items;
  }

  class Transport {
    constructor() {
      this.ctx = null; this.singer = null; this.timer = null; this.raf = null;
      this.items = []; this.idx = 0; this.t0 = 0; this.playing = false;
      this.onUnit = () => {}; this.onEnd = () => {};
    }
    ensure() {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
        this.singer = new SYNTH.Singer(this.ctx, this.master);
      }
      if (this.ctx.state === "suspended") this.ctx.resume();
    }
    setVolume(v) { if (this.master) this.master.gain.value = v; }
    play(items, opts) {
      this.ensure();
      this.stop(true);
      this.items = items; this.idx = 0; this.opts = opts || {};
      this.singer.setTexture(this.opts.tone ? "classic" : this.opts.voiceTexture);
      this.t0 = this.ctx.currentTime + 0.12;
      this.playing = true;
      this.lastMarker = null;
      const tick = () => this._schedule();
      tick();
      this.timer = setInterval(tick, 80);
      const loop = () => { this._follow(); if (this.playing) this.raf = requestAnimationFrame(loop); };
      this.raf = requestAnimationFrame(loop);
    }
    _schedule() {
      const horizon = this.ctx.currentTime + 0.6;
      while (this.idx < this.items.length) {
        const it = this.items[this.idx];
        const at = this.t0 + it.t;
        if (at > horizon) break;
        if (it.seg) this.singer.syllable(Object.assign({}, it.seg, { t0: at }), { tone: this.opts.tone, amp: 0.9 });
        if (it.verseEnd) this.singer.rest(at);
        this.idx++;
      }
      const last = this.items[this.items.length - 1];
      if (this.idx >= this.items.length) {
        const endAt = this.t0 + (last ? (last.end || last.t + (last.dur || 0)) : 0);
        if (this.ctx.currentTime > endAt + 0.05) {
          this.singer.rest(this.ctx.currentTime);
          this.stop(true);
          this.onEnd();
        }
      }
    }
    _follow() {
      const now = this.ctx.currentTime - this.t0;
      let cur = null;
      for (const it of this.items) {
        if (!it.marker) continue;
        if (it.t <= now + 0.02 && now < it.end) { cur = it; break; }
      }
      if (cur && cur !== this.lastMarker) { this.lastMarker = cur; this.onUnit(cur.vi, cur.ui); }
    }
    stop(silent) {
      if (this.timer) clearInterval(this.timer);
      if (this.raf) cancelAnimationFrame(this.raf);
      this.timer = null; this.raf = null;
      const was = this.playing;
      this.playing = false;
      if (this.singer) this.singer.silence();
      if (!silent && was) this.onEnd();
    }
    current() { return this.lastMarker; }
  }

  return { analyse, timeline, unitNotes, syllableItems, Transport, midiHz, TICK };
})();
