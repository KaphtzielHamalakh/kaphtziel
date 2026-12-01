// Trope melodies: context selection and note-to-syllable assignment.
"use strict";

const MELODY = (() => {
  const MAJOR_HEADS = new Set(["SOF_PASUK", "ETNACHTA", "SEGOL", "ZAKEF_KATON", "ZAKEF_GADOL",
    "REVIA", "TEVIR", "PAZER", "TELISHA_GEDOLA", "SHALSHELET", "KARNEI_FARAH"]);
  const MINOR_HEADS = new Set(["ZARKA", "TELISHA_KETANA", "GERESH", "GERSHAYIM", "PASHTA", "AZLA"]);
  const headName = (id) => (id === "SILLUQ" ? "SOF_PASUK" : id);

  /**
   * Annotate a flat list of events (across a passage) with the facts the conditions test.
   * events: [{id, verseKey, unitIdx, isLastOfVerse, flags:{end_of_aliyah,...}, oneWord, monosyllabic}]
   */
  function annotate(events) {
    const real = events.filter((e) => e.id && !e.pause);
    for (let i = 0; i < real.length; i++) {
      const e = real[i];
      e.before = real[i + 1] ? real[i + 1].id : "";
      e.beforeBefore = real[i + 2] ? real[i + 2].id : "";
      e.after = real[i - 1] ? real[i - 1].id : "";
      e.afterAfter = real[i - 2] ? real[i - 2].id : "";
      let major = "", minor = "";
      for (let j = i; j < real.length; j++) {
        const h = headName(real[j].id);
        if (!minor && MINOR_HEADS.has(h)) minor = h;
        if (MAJOR_HEADS.has(h)) { major = h; break; }
        if (real[j].verseEnd) break;
      }
      e.groups = new Set([major, minor].filter(Boolean));
      if (major === "SOF_PASUK" && e.flags.end_of_aliyah) e.groups.add("END_OF_ALIYAH");
      if (major === "SOF_PASUK" && e.flags.end_of_book) e.groups.add("END_OF_BOOK");
    }
  }

  function matches(cond, e) {
    for (const [k, v] of Object.entries(cond)) {
      switch (k) {
        case "default": break;
        case "before": if (e.before !== v) return false; break;
        case "after": if (e.after !== v) return false; break;
        case "before_before": if (e.beforeBefore !== v) return false; break;
        case "after_after": if (e.afterAfter !== v) return false; break;
        case "trope_group": case "tropegroup": if (!e.groups || !e.groups.has(v)) return false; break;
        case "end_of_aliyah": case "end_of_book": case "end_of_chapter":
          if (!(e.flags && e.flags[k] && e.inFinalPhrase)) return false; break;
        case "on_one_word": if (!e.oneWord) return false; break;
        case "monosyllabic": case "monosyllable": if (!e.monosyllabic) return false; break;
        default: return false;          // special passages (song of the sea, journeys, ...) not modelled
      }
    }
    return true;
  }

  /** Pick the best context of a trope for an event. Returns {notes, cond} or null. */
  function choose(system, id, e) {
    const ctxs = system.tropes[id];
    if (!ctxs || !ctxs.length) return null;
    let best = null, bestScore = -1;
    for (const c of ctxs) {
      const keys = Object.keys(c.c);
      if (keys.includes("default")) { if (bestScore < 0) { best = c; bestScore = 0; } continue; }
      if (!e || !matches(c.c, e)) continue;
      if (keys.length > bestScore) { best = c; bestScore = keys.length; }
    }
    if (!best) best = ctxs.find((c) => "default" in c.c) || ctxs[0];
    return { notes: best.n, cond: best.c };
  }

  /**
   * Assign an event's notes to its syllables.
   * sylls: syllable indexes covered [a..b], stressAt: absolute stressed syllable.
   * Returns a Map sylIdx -> [{midi, dur}]
   */
  function assign(notes, a, b, stressAt, preCount) {
    const out = new Map();
    for (let k = a; k <= b; k++) out.set(k, []);
    const up = notes.filter((n) => n[2]);
    const main = notes.filter((n) => !n[2]);
    const firstPitch = (up[0] || main[0] || [0])[0];
    // before the stress
    const pre = [];
    for (let k = a; k < stressAt; k++) pre.push(k);
    // A shva-na ("te-" of tehom) is a short lead-in inside the next syllable. When the melody has
    // more pickup notes than there are full syllables before the stress, those lead-ins sing them.
    const weak = [];
    if (preCount) for (let k = a; k <= stressAt; k++) for (let i = 0; i < preCount(k); i++) weak.push([k, i]);
    const spare = up.length - pre.length;
    if (spare > 0 && weak.length) {
      const use = weak.slice(-spare);
      const slots = [];
      for (let k = a; k <= stressAt; k++) {
        for (const [wk, wi] of use) if (wk === k) slots.push({ k, p: wi });
        if (k < stressAt) slots.push({ k });
      }
      const extra = up.length - slots.length;
      let mel = slots.findIndex((s) => s.p === undefined); if (mel < 0) mel = 0;
      let j = 0;
      slots.forEach((s, i) => {
        const cnt = i === mel ? extra + 1 : 1;
        for (let c = 0; c < cnt; c++, j++) {
          const o = { midi: up[j][0], dur: up[j][1], raw: up[j][3], up: 1 };
          if (s.p !== undefined) o.p = s.p;
          out.get(s.k).push(o);
        }
      });
    } else if (pre.length) {
      if (!up.length) {
        for (const k of pre) out.get(k).push({ midi: firstPitch, dur: 6 });
      } else if (pre.length >= up.length) {
        const extra = pre.length - up.length;
        pre.forEach((k, i) => {
          const n = i < extra ? up[0] : up[i - extra];
          out.get(k).push({ midi: n[0], dur: i < extra ? Math.min(n[1], 6) : n[1], raw: n[3], up: 1 });
        });
      } else {
        // more upbeat notes than syllables: first syllable takes the extras as a melisma
        const extra = up.length - pre.length;
        for (let i = 0; i <= extra; i++) out.get(pre[0]).push({ midi: up[i][0], dur: up[i][1], raw: up[i][3], up: 1 });
        for (let i = 1; i < pre.length; i++) out.get(pre[i]).push({ midi: up[extra + i][0], dur: up[extra + i][1], raw: up[extra + i][3], up: 1 });
      }
    }
    // from the stress on
    const post = [];
    for (let k = stressAt; k <= b; k++) post.push(k);
    const m = main.length ? main : up.slice(-1);
    if (!post.length) return out;
    if (m.length >= post.length) {
      const melisma = m.length - post.length;
      for (let i = 0; i <= melisma; i++) out.get(post[0]).push({ midi: m[i][0], dur: m[i][1], raw: m[i][3] });
      for (let i = 1; i < post.length; i++) out.get(post[i]).push({ midi: m[melisma + i][0], dur: m[melisma + i][1], raw: m[melisma + i][3] });
    } else {
      post.forEach((k, i) => {
        const n = m[Math.min(i, m.length - 1)];
        out.get(k).push({ midi: n[0], dur: i >= m.length ? Math.min(6, n[1]) : n[1], raw: n[3] });
      });
    }
    return out;
  }

  return { annotate, choose, assign };
})();
