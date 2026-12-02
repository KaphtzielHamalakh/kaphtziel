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

;
// Trope Studio 4.5: browser adaptation of the supplied Mac user interface.
"use strict";

(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const el = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k !== null && k !== undefined) e.append(k instanceof Node ? k : document.createTextNode(k));
    return e;
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("tropestudioexp.v45." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("tropestudioexp.v45." + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };
  const toast = (msg) => {
    const t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toast.h); toast.h = setTimeout(() => { t.hidden = true; }, 2600);
  };

  // ------------------------------------------------------------------ constants
  const TORAH = new Set(["GEN", "EXO", "LEV", "NUM", "DEU"]);
  const BOOK_TYPE = (code) => TORAH.has(code) ? "Torah" : code === "EST" ? "Esther" : code === "LAM" ? "Eichah" :
    ["RUT", "SOS", "QOH"].includes(code) ? "Ruth-Koheles-ShirHashirim" : code === "PSA" ? "Tehillim" :
    ["JOS", "JUD", "1SA", "2SA", "1KI", "2KI", "ISA", "JER", "EZE", "HOS", "JOE", "AMO", "OBA", "JON", "MIC", "NAH", "HAB", "ZEP", "HAG", "ZEC", "MAL"].includes(code) ? "Haftarah" : "Torah";
  const OPTION_SYSTEM_TYPES = {
    Torah: ["Torah"], Maftir: ["Torah"], Haftarah: ["Haftarah"], HiHoliday: ["HiHoliday", "Torah"],
    Esther: ["Esther"], Eichah: ["Eichah"], "Ruth-Koheles-ShirHashirim": ["Ruth-Koheles-ShirHashirim"], Tehillim: ["Tehillim"],
  };
  const ORDER = ["SILLUQ", "ETNACHTA", "TIPCHA", "MERCHA", "MUNACH", "ZAKEF_KATON", "ZAKEF_GADOL", "PASHTA",
    "DOUBLE_PASHTA", "KADMA", "MAPACH", "YETIV", "SEGOL", "ZARKA", "REVIA", "TEVIR", "DARGA", "MERCHA_CHEFULAH",
    "GERESH", "AZLA", "GERSHAYIM", "TELISHA_KETANA", "TELISHA_GEDOLA", "PAZER", "KARNEI_FARAH", "YERACH_BEN-YOMO",
    "SHALSHELET", "MUNACH_LEGARMEH", "PESIK"];
  const KIND = (id) => ["SILLUQ", "ETNACHTA"].includes(id) ? "major" :
    ["SEGOL", "SHALSHELET", "ZAKEF_KATON", "ZAKEF_GADOL", "TIPCHA"].includes(id) ? "mid" :
    HEB.CONJUNCTIVE.has(id) || !id ? "conj" : "minor";
  const NOTE_NAMES = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "G♯", "A", "B♭", "B"];
  const noteName = (m) => m ? NOTE_NAMES[m % 12] + (Math.floor(m / 12) - 1) : "rest";
  const pretty = (id) => id.replace(/_/g, " ").replace(/-/g, " ");

  // ------------------------------------------------------------------ state
  const S = {
    mode: store.get("mode", "reading"),
    reading: store.get("reading", 0), option: store.get("option", 0), section: store.get("section", 0),
    book: store.get("book", "GEN"), chapter: store.get("chapter", 1),
    dialect: store.get("dialect", "U.S. Sephardi"),
    systemByType: store.get("systemByType", {}),
    tempo: store.get("tempo", 100), transpose: store.get("transpose", 0), voice: store.get("voice", "low"),
    voiceTexture: ["classic", "warm", "sampled"].includes(store.get("voiceTexture", "warm")) ? store.get("voiceTexture", "warm") : "warm",
    volume: store.get("volume", 80), size: store.get("size", 34),
    show: Object.assign({ vowels: true, tropes: true, names: true, translit: false, color: true, scroll: false, notation: true }, store.get("show", {})),
    verses: [], systemType: "Torah", system: null, vi: 0, ui: 0, repeat: false, tab: "read",
  };
  const T = new PLAYER.Transport();

  const settings = () => ({
    system: S.system, dialect: S.dialect, tempo: S.tempo, transpose: S.transpose,
    octave: S.voice === "low" ? -12 : 0, tone: S.voice === "tone",
  });
  const nameOf = (id) => {
    if (!id) return "";
    const tbl = TT_NAMES[S.system && S.system.encoding] || TT_NAMES.ASHKENAZ;
    if (tbl[id]) return tbl[id][0];
    if (id === "SILLUQ" && tbl.SOF_PASUK) return tbl.SOF_PASUK[0];
    if (id === "PESIK") return "PASEK";
    return pretty(id);
  };

  // ------------------------------------------------------------------ text loading
  const loaded = {};
  function loadBook(code) {
    if (window.TT_TEXT && TT_TEXT[code]) return Promise.resolve();
    if (loaded[code]) return loaded[code];
    loaded[code] = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "data/text/" + code + ".js";
      s.onload = () => window.TT_TEXT && TT_TEXT[code] ? res() : rej(new Error("Could not read " + code));
      s.onerror = () => { s.remove(); rej(new Error("Could not load " + code)); };
      document.head.append(s);
    }).catch((error) => { delete loaded[code]; throw error; });
    return loaded[code];
  }
  const bookInfo = (code) => TT_BOOKS.find((b) => b.code === code);

  async function versesFor(sections, isTorah) {
    const out = [];
    for (const [label, b, c1, v1, c2, v2] of sections) {
      await loadBook(b);
      const info = bookInfo(b);
      const startIdx = out.length;
      for (let c = c1; c <= c2; c++) {
        const chap = TT_TEXT[b][c - 1] || [];
        const from = c === c1 ? v1 : 1, to = c === c2 ? v2 : chap.length;
        for (let v = from; v <= to; v++) {
          if (!chap[v - 1]) continue;
          out.push({
            book: b, ch: c, v, words: chap[v - 1], section: label,
            flags: {
              end_of_chapter: v === chap.length,
              end_of_book: isTorah && c === info.chapters.length && v === chap.length,
            },
          });
        }
      }
      if (out.length > startIdx && isTorah) out[out.length - 1].flags.end_of_aliyah = true;
    }
    return out;
  }

  // ------------------------------------------------------------------ selectors
  function fillSelect(sel, items, value) {
    sel.innerHTML = "";
    items.forEach((it, i) => sel.append(el("option", { value: it.value !== undefined ? it.value : i }, it.label)));
    if (value !== undefined) sel.value = String(value);
    if (sel.selectedIndex < 0) sel.selectedIndex = 0;
  }

  function optionLabel(o) {
    const t = { Torah: "Torah", Maftir: "Maftir", Haftarah: "Haftarah", HiHoliday: "High Holiday", Esther: "Megillah",
      Eichah: "Eichah", "Ruth-Koheles-ShirHashirim": "Megillah", Tehillim: "Tehillim" }[o.type] || o.type;
    return t + " · " + o.name + (o.special && !o.name.includes(o.special) ? " (" + o.special + ")" : "");
  }

  function setupReadingSelectors() {
    fillSelect($("#selReading"), TT_READINGS.map((r) => ({ label: r.name })), S.reading);
    refreshOptions();
  }
  function refreshOptions() {
    const r = TT_READINGS[S.reading] || TT_READINGS[0];
    fillSelect($("#selOption"), r.options.map((o) => ({ label: optionLabel(o) })), S.option);
    S.option = +$("#selOption").value;
    refreshSections();
  }
  function refreshSections() {
    const o = currentOption();
    const items = o.sections.map((s) => ({ label: s[0] + " — " + refText(s) }));
    if (o.sections.length > 1) items.push({ label: "Whole reading", value: -1 });
    fillSelect($("#selSection"), items.map((x, i) => ({ label: x.label, value: x.value !== undefined ? x.value : i })), S.section);
    S.section = +$("#selSection").value;
  }
  const currentOption = () => {
    const r = TT_READINGS[S.reading] || TT_READINGS[0];
    return r.options[S.option] || r.options[0];
  };
  const refText = ([, b, c1, v1, c2, v2]) => {
    const n = bookInfo(b).name;
    return c1 === c2 ? `${n} ${c1}:${v1}–${v2}` : `${n} ${c1}:${v1}–${c2}:${v2}`;
  };

  function setupBrowse() {
    fillSelect($("#selBook"), TT_BOOKS.map((b) => ({ label: b.name, value: b.code })), S.book);
    refreshChapters();
  }
  function refreshChapters() {
    const b = bookInfo(S.book) || TT_BOOKS[0];
    fillSelect($("#selChapter"), b.chapters.map((_, i) => ({ label: "Chapter " + (i + 1), value: i + 1 })), S.chapter);
    S.chapter = +$("#selChapter").value;
  }

  function systemsFor(type) {
    const types = OPTION_SYSTEM_TYPES[type] || [type];
    let list = TT_SYSTEMS.map((s, i) => ({ s, i })).filter(({ s }) => types.includes(s.type));
    if (!list.length) list = TT_SYSTEMS.map((s, i) => ({ s, i })).filter(({ s }) => s.type === "Torah");
    return list;
  }
  function refreshSystems() {
    const list = systemsFor(S.systemType);
    const saved = S.systemByType[S.systemType];
    fillSelect($("#selSystem"), list.map(({ s, i }) => ({ label: s.name + (list.some((x) => x.s.type !== s.type) ? " (" + s.type + ")" : ""), value: i })),
      saved !== undefined && list.some((x) => x.i === saved) ? saved : list[0].i);
    S.system = TT_SYSTEMS[+$("#selSystem").value];
  }

  // ------------------------------------------------------------------ loading a passage
  let passageRequest = 0;
  async function loadPassage() {
    const request = ++passageRequest;
    try {
    T.stop(true); setPlayIcon(false);
    let verses, title, sub, note = "";
    if (S.mode === "reading") {
      const r = TT_READINGS[S.reading], o = currentOption();
      S.systemType = o.type === "Haftarah" && o.aux ? o.aux === "Eichah" ? "Haftarah" : o.type : o.type;
      const secs = S.section === -1 ? o.sections : [o.sections[S.section] || o.sections[0]];
      const isTorah = ["Torah", "Maftir", "HiHoliday"].includes(o.type);
      verses = await versesFor(secs, isTorah);
      title = r.name;
      sub = optionLabel(o) + " · " + (S.section === -1 ? "Whole reading" : secs[0][0] + " · " + refText(secs[0]));
      note = o.note || "";
    } else {
      S.systemType = BOOK_TYPE(S.book);
      const b = bookInfo(S.book);
      verses = await versesFor([["Chapter", S.book, S.chapter, 1, S.chapter, b.chapters[S.chapter - 1]]], TORAH.has(S.book));
      verses.forEach((v) => { delete v.flags.end_of_aliyah; });
      title = b.name + " " + S.chapter;
      sub = TORAH.has(S.book) ? "Torah" : S.systemType;
    }
    if (request !== passageRequest) return;
    refreshSystems();
    S.verses = verses; S.vi = 0; S.ui = 0;
    $("#title").textContent = title;
    $("#subtitle").textContent = sub;
    $("#note").hidden = !note; $("#note").textContent = note;
    reanalyse();
    if (S.tab === "tropes") renderLibrary();
    if (S.tab === "practice") newRound();
    } catch (error) {
      if (request !== passageRequest) return;
      $("#title").textContent = "Reading unavailable";
      $("#subtitle").textContent = "Check your connection and select a reading again.";
      $("#text").textContent = error.message;
    }
  }

  function reanalyse() {
    PLAYER.analyse(S.verses, settings());
    renderText();
    showNotation(S.vi, S.ui);
  }

  // ------------------------------------------------------------------ rendering text
  function displayWord(raw) {
    let s = raw;
    if (S.show.scroll) return HEB.stripMarks(s.replace(" ׀", "").replace("׃", ""), { vowels: false, tropes: false });
    return HEB.stripMarks(s, { vowels: S.show.vowels, tropes: S.show.tropes });
  }

  function renderText() {
    const box = $("#text");
    box.innerHTML = "";
    box.style.setProperty("--size", S.size + "px");
    box.classList.toggle("nocolor", !S.show.color);
    box.classList.toggle("scroll", S.show.scroll);
    S.verses.forEach((V, vi) => {
      const row = el("div", { class: "verse", "data-vi": vi });
      row.append(el("span", { class: "vnum" }, V.v === 1 || vi === 0 ? `${V.ch}:${V.v}` : String(V.v)));
      V.units.forEach((U, ui) => {
        const heb = U.unit.words.map((w) => displayWord(w.raw)).join(S.show.scroll ? " " : "");
        const evs = U.an.events.filter((e) => e.id);
        const main = evs.filter((e) => !e.pause).slice(-1)[0];
        const node = el("span", { class: "unit", role: "button", tabindex: "0", "aria-label": `${heb}, ${bookInfo(V.book).name} ${V.ch}:${V.v}`, "data-vi": vi, "data-ui": ui, title: "Click to chant · Alt/Option-click to chant from here" },
          el("span", { class: "heb" }, heb));
        if (S.show.names && !S.show.scroll) {
          node.append(el("span", { class: "tname k-" + KIND(main && main.id) }, evs.map((e) => nameOf(e.id)).join(" · ") || " "));
        }
        if (S.show.translit) {
          const tl = el("span", { class: "tlit" });
          U.translit.forEach((s, k) => {
            if (k) tl.append("-");
            const txt = s.pre.concat([s.text]).join("-");
            tl.append(s.stress ? el("b", {}, txt) : txt);
          });
          node.append(tl);
        }
        row.append(node);
      });
      const mark = V.words[V.words.length - 1];
      if (mark === "P" || mark === "S") row.append(el("span", { class: "pmark", title: mark === "P" ? "Open paragraph (petuchah)" : "Closed paragraph (setumah)" }, mark === "P" ? "פ" : "ס"));
      box.append(row);
    });
    markCurrentVerse();
  }

  box_events();
  function box_events() {
    $("#text").addEventListener("keydown", (ev) => {
      if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches(".unit")) {
        ev.preventDefault(); ev.target.click();
      }
    });
    $("#text").addEventListener("click", (ev) => {
      const u = ev.target.closest(".unit");
      if (!u) return;
      const vi = +u.dataset.vi, ui = +u.dataset.ui;
      S.vi = vi; S.ui = ui; markCurrentVerse(); showNotation(vi, ui);
      if (ev.altKey) playFrom(vi, ui);
      else playUnit(vi, ui);
    });
  }

  function markCurrentVerse() {
    $$(".verse.current").forEach((x) => x.classList.remove("current"));
    const v = $(`.verse[data-vi="${S.vi}"]`);
    if (v) v.classList.add("current");
  }

  // ------------------------------------------------------------------ notation strip
  function showNotation(vi, ui) {
    const box = $("#notation");
    box.hidden = !S.show.notation || S.tab !== "read";
    if (box.hidden) return;
    const V = S.verses[vi], U = V && V.units[ui];
    box.innerHTML = "";
    if (!U) return;
    const per = PLAYER.unitNotes(U, S.system, 67);
    const evs = U.an.events.filter((e) => e.id);
    box.append(el("div", { class: "nhead" },
      el("div", { class: "nheb", dir: "rtl" }, U.unit.words.map((w) => w.text).join("")),
      el("div", { class: "nname" }, evs.map((e) => nameOf(e.id)).join(" · ")),
      el("div", { class: "muted" }, `${bookInfo(V.book).name} ${V.ch}:${V.v}`)),
      el("div", { class: "staffbox" }, NOTATION.render(staffNotes(per, U.translit), { flats: preferFlats() })));
  }

  // ------------------------------------------------------------------ playback
  function setPlayIcon(on) {
    $("#btnPlay").textContent = on ? "⏸" : "▶";
    $("#btnPlay").setAttribute("aria-label", on ? "Pause playback" : "Play reading");
  }
  T.setVolume && 0;
  T.onUnit = (vi, ui) => {
    $$(".unit.playing").forEach((x) => x.classList.remove("playing"));
    const n = $(`.unit[data-vi="${vi}"][data-ui="${ui}"]`);
    if (n) {
      n.classList.add("playing");
      const r = n.getBoundingClientRect(), pr = $("#view-read").getBoundingClientRect();
      if (r.top < pr.top + 40 || r.bottom > pr.bottom - 40) n.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    if (vi !== S.vi) { S.vi = vi; markCurrentVerse(); }
    S.ui = ui;
    showNotation(vi, ui);
    const U = S.verses[vi] && S.verses[vi].units[ui];
    if (U) {
      const evs = U.an.events.filter((e) => e.id);
      const V = S.verses[vi];
      $("#now").innerHTML = "";
      $("#now").append(el("span", { class: "muted" }, `${bookInfo(V.book).name} ${V.ch}:${V.v} · `),
        el("b", {}, evs.map((e) => nameOf(e.id)).join(" · ")),
        el("span", { class: "heb-now", dir: "rtl" }, U.unit.words.map((w) => w.text).join("")));
    }
  };
  T.onEnd = () => {
    $$(".unit.playing").forEach((x) => x.classList.remove("playing"));
    setPlayIcon(false);
    if (S.repeat && S.lastRun && S.lastRun.verse) { setTimeout(() => playVerse(S.lastRun.vi), 350); return; }
    $("#now").innerHTML = '<span class="muted">Ready</span>';
  };

  function run(items, meta) {
    T.ensure(); T.setVolume(S.volume / 100);
    S.lastRun = meta || {};
    T.play(items, { tone: S.voice === "tone", voiceTexture: S.voiceTexture });
    setPlayIcon(true);
  }
  function playFrom(vi, ui = 0) {
    if (!S.verses.length) return;
    if (S.repeat) return playVerse(vi);
    run(PLAYER.timeline(S.verses, settings(), vi, ui));
  }
  function playVerse(vi) {
    const one = S.verses.slice(vi, vi + 1);
    const items = PLAYER.timeline(one, settings(), 0, 0).map((it) => Object.assign({}, it, { vi: vi }));
    run(items, { verse: true, vi });
  }
  function playUnit(vi, ui) {
    run(PLAYER.timeline(S.verses, settings(), vi, ui, true));
  }
  function togglePlay() {
    if (T.playing) {
      const c = T.current();
      T.stop(true); setPlayIcon(false);
      if (c) { S.vi = c.vi; S.ui = c.ui; }
      S.lastRun = null;
      return;
    }
    playFrom(S.vi, S.ui);
  }
  function step(d) {
    const was = T.playing;
    T.stop(true); setPlayIcon(false);
    S.vi = Math.max(0, Math.min(S.verses.length - 1, S.vi + d)); S.ui = 0;
    markCurrentVerse(); showNotation(S.vi, 0);
    const v = $(`.verse[data-vi="${S.vi}"]`); if (v) v.scrollIntoView({ block: "center", behavior: "smooth" });
    if (was) playFrom(S.vi, 0);
  }

  // ------------------------------------------------------------------ trope names sung (MC transliteration -> unit)
  const MC_CONS = ")BGDHWZX+YKLMNSC(PQR&$T";
  function mcUnit(mc) {
    if (!mc) return null;
    const words = [];
    let w = { raw: mc, letters: [], maqaf: false, paseq: false, sofPasuq: false, text: "" };
    let L = null, pendingAccent = false;
    for (let i = 0; i < mc.length; i++) {
      const ch = mc[i];
      if (MC_CONS.includes(ch)) {
        L = { ch: "", cons: ch, vowel: "", vowel2: "", dagesh: false, meteg: false, accents: [], shin: 0, override: "" };
        if (pendingAccent) { L.accents.push("֥"); pendingAccent = false; }
        w.letters.push(L);
      } else if (ch === "." && L) L.dagesh = true;
      else if (ch === "]" && L) L.override = "-";        // hand tag: shva nach / qamatz gadol
      else if (ch === "[" && L) L.override = "+";
      else if (ch === ":" ) { if (L) { const n = mc[i + 1]; if ("AFE".includes(n) && n) { L.vowel = ":" + n; i++; } else L.vowel = ":"; } }
      else if ("AFIEUO\"".includes(ch) && L) L.vowel = ch;
      else if (/\d/.test(ch) && /\d/.test(mc[i + 1] || "")) {
        const code = ch + mc[i + 1]; i++;
        if (code === "00" || code === "05") continue;
        if (!L) { pendingAccent = true; continue; }
        if (code === "10" || code === "14") continue;                 // prepositive marks
        L.accents.push("֥");
      } else if (ch === "-") {
        w.maqaf = true; words.push(w);
        w = { raw: "", letters: [], maqaf: false, paseq: false, sofPasuq: false, text: "" }; L = null;
      }
    }
    words.push(w);
    // holam male "OW" -> handled by the consonant rules (W after O is silent)
    return { words: words.filter((x) => x.letters.length) };
  }

  /** Fit a melody to the trope's own name: {an, per, lyrics}. */
  function nameLayout(id, notes, toneOnly) {
    const enc = TT_NAMES[S.system.encoding] || TT_NAMES.ASHKENAZ;
    const entry = enc[id] || (id === "SILLUQ" ? enc.SOF_PASUK : null);
    const unit = entry && !toneOnly ? mcUnit(entry[1]) : null;
    let an = unit && unit.words.length ? HEB.analyzeUnit(unit, false, S.dialect) : null;
    let per, stressK = -1;
    if (an && an.syllables.length) {
      const real = an.events.filter((e) => e.id && !e.pause);
      stressK = Math.min(real.length ? real[real.length - 1].syl : an.syllables.length - 1, an.syllables.length - 1);
      const m = MELODY.assign(notes, 0, an.syllables.length - 1, stressK);
      per = an.syllables.map((_, k) => m.get(k) || []);
    } else {
      an = { syllables: notes.map(() => ({ onset: ["Lamed"], vowel: "Patach", coda: [], pre: [] })), events: [] };
      per = notes.map((n) => [{ midi: n[0], dur: n[1], raw: n[3], up: n[2] }]);
    }
    const table = TT_PHONEMES[S.dialect] || TT_PHONEMES["U.S. Sephardi"];
    const lyrics = an.events.length ? HEB.translitUnit(an, table, new Set([stressK])) : null;
    return { an, per, lyrics };
  }

  function singNotes(id, notes, toneOnly) {
    const { an, per } = nameLayout(id, notes, toneOnly);
    run(PLAYER.syllableItems(an, per, settings()), {});
    return an;
  }

  const preferFlats = () => { const k = (S.system && S.system.key || "").toUpperCase(); return k.includes("-") || k.includes("MINOR") || k.startsWith("F"); };

  /** Flatten per-syllable notes into staff notes with lyrics under each syllable's first note. */
  function staffNotes(per, lyrics) {
    const out = [];
    per.forEach((arr, k) => arr.forEach((n, j) => {
      const L = lyrics && lyrics[k];
      out.push({ midi: n.midi, dur: n.dur, raw: n.raw, up: n.up,
        lyric: j === 0 && L ? L.pre.concat([L.text]).join("-") : "", stress: L && L.stress });
    }));
    return out;
  }
  function nameStaff(id, notes, small) {
    const { per, lyrics } = nameLayout(id, notes);
    return NOTATION.render(staffNotes(per, lyrics), { small, flats: preferFlats(), title: nameOf(id) });
  }

  // ------------------------------------------------------------------ library
  function tropeList() {
    const ids = Object.keys(S.system.tropes);
    const known = ORDER.filter((id) => ids.includes(id));
    const extra = ids.filter((id) => !ORDER.includes(id) && !/^V|^EST/.test(id));
    return known.concat(extra);
  }
  function describe(cond) {
    const parts = [];
    for (const [k, v] of Object.entries(cond)) {
      if (k === "default") parts.push("Usual melody");
      else if (k === "before") parts.push("before " + nameOf(v));
      else if (k === "after") parts.push("after " + nameOf(v));
      else if (k === "before_before") parts.push("two before " + nameOf(v));
      else if (k === "after_after") parts.push("two after " + nameOf(v));
      else if (k === "trope_group" || k === "tropegroup") parts.push("in a " + (v === "SOF_PASUK" ? nameOf("SILLUQ") : v === "END_OF_ALIYAH" ? "end-of-aliyah" : v === "END_OF_BOOK" ? "end-of-book" : nameOf(v)) + " phrase");
      else if (k === "end_of_aliyah") parts.push("end of an aliyah");
      else if (k === "end_of_book") parts.push("end of a book");
      else if (k === "end_of_chapter") parts.push("end of a chapter");
      else if (k === "on_one_word") parts.push("both on one word");
      else if (k === "song_of_moses") parts.push("Song of the Sea");
      else if (k === "in_creation_day") parts.push("days of Creation");
      else if (k === "in_journey") parts.push("journeys passage");
      else if (k === "attrib") parts.push("special passage " + v);
      else if (k === "monosyllabic" || k === "monosyllable") parts.push("one-syllable word");
      else parts.push(k + " " + v);
    }
    return parts.join(", ");
  }
  const glyphFor = (id) => "◌" + (HEB.TROPE_MARK[id] || "");
  const notesText = (notes) => notes.map((n) => (n[2] ? "·" : "") + noteName(n[0])).join(" ");
  const libName = (id) => id === "DOUBLE_PASHTA" && nameOf(id) === nameOf("PASHTA") ? nameOf(id) + " (first of two)" : nameOf(id);

  function renderLibrary() {
    if (!S.system) return;
    $("#libTitle").textContent = "Trope Library · " + S.system.name;
    $("#libSub").textContent = S.system.type + " · written in " + (S.system.key || "—").replace("-", "♭").toLowerCase().replace(/^./, (c) => c.toUpperCase()) + (S.system.description ? " · " + S.system.description : "");
    const grid = $("#tropeGrid"); grid.innerHTML = "";
    for (const id of tropeList()) {
      const ctxs = S.system.tropes[id];
      const def = ctxs.find((c) => "default" in c.c) || ctxs[0];
      const card = el("div", { class: "card" });
      const top = el("div", { class: "top", title: "Sing the name to its melody", onclick: () => singNotes(id, def.n) },
        el("div", { class: "glyph k-" + KIND(id), dir: "rtl" }, glyphFor(id)),
        el("div", {}, el("div", { class: "nm" }, libName(id)), el("div", { class: "sub" }, ctxs.length === 1 ? "1 melody" : ctxs.length + " melodies")));
      card.append(top, el("div", { class: "staffbox" }, nameStaff(id, def.n, true)));
      if (ctxs.length > 1) {
        const det = el("details", {}, el("summary", {}, "Variants"));
        let drawn = false;
        det.addEventListener("toggle", () => {
          if (!det.open || drawn) return;
          drawn = true;
          ctxs.forEach((c) => {
            det.append(el("div", { class: "var" },
              el("div", { class: "varhead" },
                el("button", { title: "Sing", onclick: () => singNotes(id, c.n) }, "▶"),
                el("button", { title: "Tune only", onclick: () => singNotes(id, c.n, true) }, "♪"),
                el("span", {}, describe(c.c))),
              el("div", { class: "staffbox" }, nameStaff(id, c.n, true))));
          });
        });
        card.append(det);
      }
      grid.append(card);
    }
    const L = $("#lessonNotes"); L.innerHTML = "";
    const notes = Object.entries(S.system.notes || {});
    if (notes.length) {
      L.append(el("h2", {}, "Notes on this tradition"));
      for (const [k, txt] of notes) {
        L.append(el("h3", {}, k.replace(/_/g, " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase())));
        L.append(el("p", {}, txt.replace(/%([A-Z_\-]+)%/g, (_, id) => nameOf(id))));
      }
    }
  }

  // ------------------------------------------------------------------ practice
  const G = { game: "see", score: 0, tries: 0, streak: 0, answered: false };
  function updateScore() { $("#score").textContent = G.score; $("#tries").textContent = G.tries; $("#streak").textContent = G.streak; }
  function pickChoices(correct, pool) {
    const others = pool.filter((x) => x !== correct && nameOf(x) !== nameOf(correct));
    const uniq = []; const seen = new Set([nameOf(correct)]);
    for (const x of others.sort(() => Math.random() - 0.5)) { if (!seen.has(nameOf(x))) { seen.add(nameOf(x)); uniq.push(x); } if (uniq.length === 3) break; }
    return uniq.concat([correct]).sort(() => Math.random() - 0.5);
  }
  function answer(btn, ok, correct, after) {
    if (G.answered) return;
    G.answered = true; G.tries++;
    if (ok) { G.score++; G.streak++; btn.classList.add("right"); $("#fb").textContent = "Correct!"; }
    else {
      G.streak = 0; btn.classList.add("wrong");
      $$(".choice").forEach((b) => { if (b.dataset.id === correct) b.classList.add("right"); });
      $("#fb").textContent = "It's " + nameOf(correct) + ".";
    }
    updateScore();
    if (after) after();
  }
  function newRound() {
    stopRecording();
    const box = $("#game"); box.innerHTML = ""; G.answered = false;
    if (!S.system || !S.verses.length) { box.append(el("p", {}, "Open a reading first.")); return; }
    if (G.game === "see") {
      const cand = [];
      S.verses.forEach((V, vi) => V.units.forEach((U, ui) => {
        const e = U.an.events.filter((x) => x.id && !x.pause).slice(-1)[0];
        if (e && S.system.tropes[e.id]) cand.push({ vi, ui, id: e.id });
      }));
      if (!cand.length) { box.append(el("p", {}, "No tropes in this passage.")); return; }
      const pick = cand[Math.floor(Math.random() * cand.length)];
      const U = S.verses[pick.vi].units[pick.ui];
      const pool = Array.from(new Set(cand.map((c) => c.id))).concat(tropeList());
      box.append(el("div", { class: "prompt" }, "Which trope is on this word?"),
        el("div", { class: "big" }, U.unit.words.map((w) => w.text).join("")),
        el("div", { class: "muted" }, `${bookInfo(S.verses[pick.vi].book).name} ${S.verses[pick.vi].ch}:${S.verses[pick.vi].v}`));
      const ch = el("div", { class: "choices" });
      for (const id of pickChoices(pick.id, pool)) {
        const b = el("button", { class: "choice", "data-id": id, onclick: () => answer(b, nameOf(id) === nameOf(pick.id), pick.id, () => playUnit(pick.vi, pick.ui)) }, nameOf(id));
        ch.append(b);
      }
      box.append(ch, el("div", { class: "feedback", id: "fb" }),
        el("div", { class: "actions" }, el("button", { class: "btn", onclick: () => playUnit(pick.vi, pick.ui) }, "Hear it"),
          el("button", { class: "btn primary", onclick: newRound }, "Next")));
    } else if (G.game === "hear") {
      const ids = tropeList().filter((id) => id !== "PESIK");
      const id = ids[Math.floor(Math.random() * ids.length)];
      const ctxs = S.system.tropes[id];
      const def = ctxs.find((c) => "default" in c.c) || ctxs[0];
      const play = () => singNotes(id, def.n, true);
      box.append(el("div", { class: "prompt" }, "Listen to the melody. Which trope is it?"),
        el("div", { class: "actions" }, el("button", { class: "btn primary", onclick: play }, "▶  Play melody")));
      const ch = el("div", { class: "choices" });
      for (const x of pickChoices(id, ids)) {
        const b = el("button", { class: "choice", "data-id": x, onclick: () => answer(b, nameOf(x) === nameOf(id), id, () => singNotes(id, def.n)) }, nameOf(x));
        ch.append(b);
      }
      box.append(ch, el("div", { class: "feedback", id: "fb" }),
        el("div", { class: "actions" }, el("button", { class: "btn primary", onclick: newRound }, "Next")));
      setTimeout(play, 250);
    } else {
      renderRecorder(box);
    }
  }

  // record yourself
  const R = { rec: null, url: null, stream: null, pending: false, generation: 0, audio: null };
  function stopRecording() {
    R.generation++;
    if (R.rec && R.rec.state === "recording") R.rec.stop();
    R.stream?.getTracks().forEach((track) => track.stop());
    R.audio?.pause();
  }
  function renderRecorder(box) {
    const V = S.verses[S.vi];
    box.append(el("div", { class: "prompt" }, "Chant the current verse, then compare with the computer."),
      el("div", { class: "big", style: "font-size:34px" }, V.units.map((U) => U.unit.words.map((w) => w.text).join("")).join(" ")),
      el("div", { class: "muted" }, `${bookInfo(V.book).name} ${V.ch}:${V.v} — pick another verse on the Read & Chant page.`));
    const status = el("div", { class: "feedback", id: "fb", role: "status" });
    const recBtn = el("button", { class: "btn primary" }, "● Record");
    const mineBtn = el("button", { class: "btn", disabled: !R.url }, "▶ Play mine");
    recBtn.onclick = async () => {
      if (R.rec && R.rec.state === "recording") { stopRecording(); return; }
      if (R.pending) return;
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        status.textContent = "Recording is unavailable in this browser. You can still listen and practice along.";
        return;
      }
      T.stop(true); setPlayIcon(false);
      const generation = ++R.generation;
      R.pending = true; recBtn.disabled = true;
      status.textContent = "Allow microphone access to record your practice.";
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (generation !== R.generation || !recBtn.isConnected) {
          stream.getTracks().forEach((track) => track.stop()); return;
        }
        const recorder = new MediaRecorder(stream), chunks = [];
        R.stream = stream; R.rec = recorder;
        recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
        recorder.onstop = () => {
          stream.getTracks().forEach((track) => track.stop());
          if (R.rec === recorder) { R.rec = null; R.stream = null; }
          if (!chunks.length) return;
          if (R.url) URL.revokeObjectURL(R.url);
          R.url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
          recBtn.textContent = "● Record again"; mineBtn.disabled = false;
          status.textContent = "Recorded. Play yours, then the computer's. This recording stays in this tab.";
        };
        recorder.onerror = () => {
          stopRecording(); status.textContent = "Recording stopped. Please try again.";
          recBtn.textContent = "● Record again";
        };
        recorder.start();
        recBtn.textContent = "■ Stop";
        status.innerHTML = '<span class="rec-dot"></span>Recording…';
      } catch (e) {
        stream?.getTracks().forEach((track) => track.stop());
        status.textContent = e.name === "NotAllowedError"
          ? "Microphone access was not granted. Allow it in your browser's site settings to record."
          : "Microphone not available: " + (e.message || e.name);
      } finally {
        R.pending = false; recBtn.disabled = false;
      }
    };
    mineBtn.onclick = () => {
      if (!R.url) return;
      R.audio?.pause(); T.stop(true); setPlayIcon(false);
      R.audio = new Audio(R.url);
      R.audio.play().catch(() => { status.textContent = "Could not play this recording. Please record again."; });
    };
    box.append(status, el("div", { class: "actions" },
      el("button", { class: "btn", onclick: () => playVerse(S.vi) }, "▶ Computer"), recBtn, mineBtn));
  }

  // ------------------------------------------------------------------ wiring
  function showTab(tab) {
    if (tab !== "practice") stopRecording();
    S.tab = tab;
    $$(".tab").forEach((b) => {
      const active = b.dataset.tab === tab;
      b.classList.toggle("active", active);
      if (active) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    $$(".view").forEach((v) => { v.hidden = v.id !== "view-" + tab; });
    if (tab === "tropes") renderLibrary();
    if (tab === "practice") newRound();
    showNotation(S.vi, S.ui);
  }
  $$(".tab").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
  $("#settingsToggle").addEventListener("click", () => {
    const open = $("#settingsPanels").classList.toggle("open");
    $("#settingsToggle").setAttribute("aria-expanded", String(open));
  });
  window.addEventListener("pagehide", () => { stopRecording(); T.stop(true); });

  $$("#modeSeg button").forEach((b) => b.addEventListener("click", () => {
    S.mode = b.dataset.mode; store.set("mode", S.mode); applyMode(); loadPassage();
  }));
  function applyMode() {
    $$("#modeSeg button").forEach((x) => x.classList.toggle("on", x.dataset.mode === S.mode));
    $("#readingPick").hidden = S.mode !== "reading";
    $("#browsePick").hidden = S.mode !== "browse";
  }
  $("#selReading").addEventListener("change", (e) => { S.reading = +e.target.value; S.option = 0; S.section = 0; store.set("reading", S.reading); refreshOptions(); saveSel(); loadPassage(); });
  $("#selOption").addEventListener("change", (e) => { S.option = +e.target.value; S.section = 0; refreshSections(); saveSel(); loadPassage(); });
  $("#selSection").addEventListener("change", (e) => { S.section = +e.target.value; saveSel(); loadPassage(); });
  $("#selBook").addEventListener("change", (e) => { S.book = e.target.value; S.chapter = 1; store.set("book", S.book); refreshChapters(); store.set("chapter", 1); loadPassage(); });
  $("#selChapter").addEventListener("change", (e) => { S.chapter = +e.target.value; store.set("chapter", S.chapter); loadPassage(); });
  function saveSel() { store.set("reading", S.reading); store.set("option", S.option); store.set("section", S.section); }

  $("#selSystem").addEventListener("change", (e) => {
    S.system = TT_SYSTEMS[+e.target.value];
    S.systemByType[S.systemType] = +e.target.value; store.set("systemByType", S.systemByType);
    T.stop(true); setPlayIcon(false);
    reanalyse();
    if (S.tab === "tropes") renderLibrary();
    if (S.tab === "practice") newRound();
  });
  fillSelect($("#selDialect"), Object.keys(TT_PHONEMES).map((d) => ({ label: d, value: d })), S.dialect);
  $("#selDialect").addEventListener("change", (e) => { S.dialect = e.target.value; store.set("dialect", S.dialect); T.stop(true); setPlayIcon(false); reanalyse(); });

  const showMap = { optVowels: "vowels", optTropes: "tropes", optNames: "names", optTranslit: "translit", optColor: "color", optScroll: "scroll", optNotation: "notation" };
  for (const [idn, key] of Object.entries(showMap)) {
    const c = document.getElementById(idn);
    c.checked = !!S.show[key];
    c.addEventListener("change", () => { S.show[key] = c.checked; store.set("show", S.show); renderText(); showNotation(S.vi, S.ui); });
  }
  $("#optSize").value = S.size;
  $("#optSize").addEventListener("input", (e) => { S.size = +e.target.value; store.set("size", S.size); $("#text").style.setProperty("--size", S.size + "px"); });

  $("#tempo").value = S.tempo; $("#tempoVal").textContent = S.tempo + "%";
  $("#tempo").addEventListener("input", (e) => { S.tempo = +e.target.value; $("#tempoVal").textContent = S.tempo + "%"; store.set("tempo", S.tempo); });
  $("#transpose").value = S.transpose; $("#transVal").textContent = (S.transpose > 0 ? "+" : "") + S.transpose;
  $("#transpose").addEventListener("input", (e) => { S.transpose = +e.target.value; $("#transVal").textContent = (S.transpose > 0 ? "+" : "") + S.transpose; store.set("transpose", S.transpose); });
  $$("#voiceSeg button").forEach((b) => {
    b.classList.toggle("on", b.dataset.voice === S.voice);
    b.addEventListener("click", () => { S.voice = b.dataset.voice; store.set("voice", S.voice); $$("#voiceSeg button").forEach((x) => x.classList.toggle("on", x === b)); });
  });
  const textureSelect = $("#selVoiceTexture");
  textureSelect.querySelector('option[value="sampled"]').disabled = !SAMPLEVOICE.available;
  if (S.voiceTexture === "sampled" && !SAMPLEVOICE.available) S.voiceTexture = "warm";
  textureSelect.value = S.voiceTexture;
  textureSelect.addEventListener("change", (event) => {
    S.voiceTexture = event.target.value;
    store.set("voiceTexture", S.voiceTexture);
    T.stop(true);
    setPlayIcon(false);
  });
  $("#volume").value = S.volume;
  $("#volume").addEventListener("input", (e) => { S.volume = +e.target.value; store.set("volume", S.volume); T.setVolume(S.volume / 100); });

  $("#btnPlay").addEventListener("click", togglePlay);
  $("#btnStop").addEventListener("click", () => { T.stop(true); setPlayIcon(false); S.ui = 0; S.lastRun = null; T.onEnd(); });
  $("#btnPrev").addEventListener("click", () => step(-1));
  $("#btnNext").addEventListener("click", () => step(1));
  $("#btnRepeat").addEventListener("click", () => { S.repeat = !S.repeat; $("#btnRepeat").classList.toggle("on", S.repeat); $("#btnRepeat").setAttribute("aria-pressed", String(S.repeat)); toast(S.repeat ? "Repeating the current verse" : "Repeat off"); });
  $$("#gameSeg button").forEach((b) => b.addEventListener("click", () => {
    G.game = b.dataset.game; $$("#gameSeg button").forEach((x) => x.classList.toggle("on", x === b)); newRound();
  }));

  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, select, textarea, button, a, summary, [role=button], [contenteditable=true]")) return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(-1); }
    else if (e.key === "r" || e.key === "R") $("#btnRepeat").click();
  });

  // ------------------------------------------------------------------ start
  applyMode();
  setupReadingSelectors();
  setupBrowse();
  loadPassage().catch((e) => { $("#text").textContent = "Could not load text: " + e.message; });
  window.TT_APP = { S, T, singNotes, playUnit, playVerse };
})();
