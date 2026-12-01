// Hebrew text -> letters, tropes, syllables, pronunciation.
// The pronunciation rules are a port of the logic reconstructed from tropetrainer.exe
// (FUN_004ebb50 vowel resolver, FUN_004eb28c consonant resolver).
"use strict";

const HEB = (() => {
  const LETTER_MC = {
    "א": ")", "ב": "B", "ג": "G", "ד": "D", "ה": "H", "ו": "W", "ז": "Z", "ח": "X", "ט": "+",
    "י": "Y", "כ": "K", "ך": "K", "ל": "L", "מ": "M", "ם": "M", "נ": "N", "ן": "N", "ס": "S",
    "ע": "(", "פ": "P", "ף": "P", "צ": "C", "ץ": "C", "ק": "Q", "ר": "R", "ש": "$", "ת": "T",
  };
  const VOWEL_MC = {
    "ְ": ":", "ֱ": ":E", "ֲ": ":A", "ֳ": ":F", "ִ": "I", "ֵ": '"',
    "ֶ": "E", "ַ": "A", "ָ": "F", "ֹ": "O", "ֺ": "O", "ֻ": "U",
    "ׇ": "F",
  };
  const ACCENT_ID = {
    "֑": "ETNACHTA", "֒": "SEGOL", "֓": "SHALSHELET", "֔": "ZAKEF_KATON",
    "֕": "ZAKEF_GADOL", "֖": "TIPCHA", "֗": "REVIA", "֘": "ZARKA",
    "֙": "PASHTA", "֚": "YETIV", "֛": "TEVIR", "֜": "GERESH",
    "֝": "GERESH", "֞": "GERSHAYIM", "֟": "KARNEI_FARAH", "֠": "TELISHA_GEDOLA",
    "֡": "PAZER", "֢": "ETNACHTA", "֣": "MUNACH", "֤": "MAPACH",
    "֥": "MERCHA", "֦": "MERCHA_CHEFULAH", "֧": "DARGA", "֨": "KADMA",
    "֩": "TELISHA_KETANA", "֪": "YERACH_BEN-YOMO", "֫": "MAPACH", "֬": "MUNACH",
    "֭": "TIPCHA", "֮": "ZARKA",
  };
  // One representative mark per trope id, for drawing the symbol.
  const TROPE_MARK = {
    ETNACHTA: "֑", SEGOL: "֒", SHALSHELET: "֓", ZAKEF_KATON: "֔",
    ZAKEF_GADOL: "֕", TIPCHA: "֖", REVIA: "֗", ZARKA: "֮", PASHTA: "֙",
    DOUBLE_PASHTA: "֨֙", YETIV: "֚", TEVIR: "֛", GERESH: "֜", AZLA: "֜",
    GERSHAYIM: "֞", KARNEI_FARAH: "֟", TELISHA_GEDOLA: "֠", PAZER: "֡",
    MUNACH: "֣", MUNACH_LEGARMEH: "֣", MAPACH: "֤", MERCHA: "֥",
    MERCHA_CHEFULAH: "֦", DARGA: "֧", KADMA: "֨", TELISHA_KETANA: "֩",
    "YERACH_BEN-YOMO": "֪", SILLUQ: "ֽ", PESIK: "",
  };
  const POSTPOSITIVE = new Set(["֒", "֙", "֮", "֩"]);
  const PREPOSITIVE = new Set(["֠", "֚", "֝", "֭"]);
  const CONJUNCTIVE = new Set(["MUNACH", "MAPACH", "MERCHA", "MERCHA_CHEFULAH", "DARGA", "KADMA",
    "TELISHA_KETANA", "YERACH_BEN-YOMO"]);
  const isAccent = (c) => c >= "֑" && c <= "֯";
  const isLetter = (c) => c >= "א" && c <= "ת";

  const DIALECT_CODE = {
    "U.S. Sephardi": 9, "U.S. Ashkenazi": 1, "U.S. Ashkenazi Traditional": 2, "Sephardi": 3,
    "Galician": 6, "Lithuanian": 5, "German": 0,
  };

  // ------------------------------------------------------------------ parsing

  /** Parse one display word into letter records. */
  function parseWord(raw) {
    let s = raw;
    const w = { raw, paseq: false, sofPasuq: false, maqaf: false, letters: [] };
    if (s.endsWith(" ׀")) { w.paseq = true; s = s.slice(0, -2); }
    if (s.endsWith("׃")) { w.sofPasuq = true; s = s.slice(0, -1); }
    if (s.endsWith("־")) { w.maqaf = true; s = s.slice(0, -1); }
    w.text = s;
    let L = null;
    for (const ch of s) {
      if (isLetter(ch)) {
        L = { ch, cons: LETTER_MC[ch], vowel: "", vowel2: "", dagesh: false, meteg: false,
          accents: [], shin: 0, override: "" };
        w.letters.push(L);
        continue;
      }
      if (!L) continue;
      if (VOWEL_MC[ch] !== undefined) {
        if (L.vowel && !L.vowel2) L.vowel2 = VOWEL_MC[ch]; else L.vowel = VOWEL_MC[ch];
        if (ch === "ׇ") L.override = "+";
      } else if (ch === "ּ") L.dagesh = true;
      else if (ch === "ֽ") L.meteg = true;
      else if (ch === "ׁ") L.shin = 1;
      else if (ch === "ׂ") { L.shin = 2; L.cons = "&"; }
      else if (isAccent(ch)) L.accents.push(ch);
    }
    // Two vowels on one letter (e.g. Yerushalayim): insert the unwritten yod.
    for (let i = 0; i < w.letters.length; i++) {
      const x = w.letters[i];
      if (x.vowel2) {
        const v2 = x.vowel2; x.vowel2 = "";
        w.letters.splice(i + 1, 0, { ch: "", cons: "Y", vowel: v2, dagesh: false, meteg: false,
          accents: [], shin: 0, override: "", virtual: true });
      }
    }
    substituteDivineName(w);
    // Holam male: vav carrying holam after a letter with no vowel -> vowel belongs to that letter.
    for (let i = 1; i < w.letters.length; i++) {
      const x = w.letters[i], p = w.letters[i - 1];
      if (x.cons === "W" && x.vowel === "O" && !x.dagesh && p.vowel === "") {
        p.vowel = "O"; x.vowel = ""; x.holamMale = true;
        if (x.accents.length && !p.accents.length) { p.accents = x.accents; x.accents = []; }
        if (x.meteg) { p.meteg = true; x.meteg = false; }
      }
    }
    return w;
  }

  /** The tetragrammaton is read Adonai (or Elohim when pointed with chirik). Pronunciation only. */
  function substituteDivineName(w) {
    const Ls = w.letters, n = Ls.length;
    if (n < 4) return;
    const k = n - 4;
    if (!(Ls[k].cons === "Y" && Ls[k + 1].cons === "H" && Ls[k + 2].cons === "W" && Ls[k + 3].cons === "H")) return;
    if (k > 2) return;                                   // at most a short prefix (ו ל ב מ כ ה ש)
    const elohim = Ls[k + 2].vowel === "I" || Ls[k + 3].vowel === "I";
    const accents = [], meteg = Ls.slice(k).some((L) => L.meteg);
    Ls.slice(k).forEach((L) => accents.push(...L.accents));
    const mk = (cons, vowel) => ({ ch: "", cons, vowel, vowel2: "", dagesh: false, meteg: false, accents: [], shin: 0, override: "", virtual: true });
    const rep = elohim
      ? [mk(")", ":E"), mk("L", "O"), mk("H", "I"), mk("Y", ""), mk("M", "")]
      : [mk(")", ":A"), mk("D", "O"), mk("N", "F"), mk("Y", "")];
    rep[2].accents = accents;
    rep[2].meteg = meteg;
    if (k > 0 && ["A", "E", "I", "F"].includes(Ls[k - 1].vowel)) rep[0].vowel = "";  // la-donai, va-donai
    w.letters = Ls.slice(0, k).concat(rep);
    w.divineName = true;
  }

  // ------------------------------------------------------------------ pronunciation rules

  const EMPTY = { cons: "", vowel: "", dagesh: false, meteg: false, accents: [], override: "",
    maqafAfter: false, boundary: 0 };

  const longBefore = (prev, prev2) =>
    (prev.cons === "W" && prev.dagesh) || (prev.cons === "W" && prev2.vowel === "O") ||
    (prev.cons === ")" && prev2.vowel === "O") || prev.vowel === "O" ||
    (prev.cons === "Y" && prev.vowel === "" && prev2.vowel === "I") || prev.vowel === '"';
  const longBeforeExt = (prev, prev2) =>
    longBefore(prev, prev2) || (prev2.vowel === '"' && prev.cons === "Y") || prev.vowel === "F";

  function isShvaNa(cur, prev, prev2, nxt, index, wordStart, wordEnd, prevIsStressed) {
    if (cur.override === "+") return true;
    if (cur.override === "-") return false;
    if (wordStart) return true;
    if (index === 1 && prev.cons === "W" && prev.dagesh) return false;
    if (wordEnd) return false;
    if (nxt.vowel === ":") return false;
    if (prev.vowel === ":") return true;
    if (!prev.accents.length && longBefore(prev, prev2)) return true;
    if (cur.dagesh) return true;
    if (cur.cons === nxt.cons) return true;
    if (index === 1 && prev.cons === "W" && prev.vowel === "A") return false;
    const metegCtx = prev.meteg || (prev2.meteg && prev.cons === ")" && prev.vowel === "") ||
      (prev.cons === "W" && prev.dagesh) || (prev.cons === "W" && prev2.vowel === "O") ||
      (prev.cons === "Y" && prev.vowel === "");
    if (metegCtx && longBeforeExt(prev, prev2)) return true;
    const secondary = prev.accents.length > 0 && !prevIsStressed;
    if (secondary && longBeforeExt(prev, prev2)) return true;
    if (prev.meteg) return false;
    if (secondary) return false;
    if (prev.vowel === "F") {
      if (prev.accents.length) return false;
      if (cur.accents.length) return cur.cons !== "(" && cur.cons !== "Y";
      return false;
    }
    return false;
  }

  function isQamatzQatan(cur, prev, nxt, nxt2) {
    if (cur.override === "+") return true;
    if (cur.override === "-") return false;
    if ((nxt.maqafAfter || nxt2.maqafAfter) && !cur.accents.length && !cur.meteg &&
      prev.vowel !== ":F" && !(prev.vowel === ":" && "Q+M".includes(prev.cons || "_")) &&
      nxt.cons !== "H") return true;
    if (cur.accents.length || cur.meteg) return false;
    if (nxt.vowel === ":") {
      if (nxt2.vowel === ":") return true;
      if (nxt.dagesh) return false;
      if (nxt.accents.length) return false;
      return true;
    }
    return false;
  }

  const SIMPLE_V = { A: "Patach", I: "Chirik", E: "Segol", '"': "Tsere", U: "Qubutz", O: "Holam",
    ":A": "ChatafPatach", ":F": "ChatafQamatz", ":E": "ChatafSegol" };

  function resolveVowel(cur, prev, prev2, nxt, nxt2, index, wordStart, wordEnd, prevIsStressed,
    dialectName) {
    const dialect = DIALECT_CODE[dialectName] || 0;
    cur.vocal = false;
    const v = cur.vowel;
    if (v === "") return (cur.cons === "W" && cur.dagesh && prev.vowel === "") ? "Shuruk" : "Silence";
    if (SIMPLE_V[v]) return SIMPLE_V[v];
    if (v === "F") {
      const q = isQamatzQatan(cur, prev, nxt, nxt2);
      cur.vocal = q;
      if (dialectName === "Galician" && wordStart) return "EarlyQamatz";
      return q ? "QamatzQatan" : "QamatzGadol";
    }
    if (v === ":") {
      const na = isShvaNa(cur, prev, prev2, nxt, index, wordStart, wordEnd, prevIsStressed);
      cur.vocal = na;
      if (na) return "ShvaNa";
      const seph = dialect === 9 || dialect === 10;
      const c = cur.cons, n = nxt.cons;
      const cluster = (c === "D" && n === "+") || (c === "D" && n === "T" && (seph || nxt.dagesh)) ||
        (c === "+" && n === "T" && (seph || nxt.dagesh)) || (c === "T" && n === "+" && (seph || cur.dagesh)) ||
        (c === "&" && n === "T" && !seph && nxt.dagesh) || (c === "T" && n === "&" && !seph && !cur.dagesh);
      if (!cluster) return "Silence";
      if (["F", "A", "I", ":F", ":A", "U", "O", '"'].includes(nxt.vowel) || (nxt.vowel === ":" && nxt2.cons)) return "";
      return "ShvaNach";
    }
    return "";
  }

  const DAGESH_C = { "$": "ShinD", "&": "SinD", "(": "AyinD", ")": "Aleph", "+": "TetD", B: "Bet",
    C: "TsadeD", D: "DaletD", G: "GimelD", K: "Kaf", L: "LamedD", M: "MemD", N: "NunD", P: "Peh",
    Q: "QofD", R: "ReshD", S: "SamechD", T: "Tav", X: "ChetD", Z: "ZayinD" };
  const PLAIN_C = { "$": "Shin", "&": "Sin", "(": "Ayin", "+": "Tet", B: "Vet", C: "Tsade",
    D: "Dalet", G: "Gimel", K: "Chaf", L: "Lamed", M: "Mem", N: "Nun", P: "Feh", Q: "Qof",
    R: "Resh", S: "Samech", T: "Sav", X: "Chet", Z: "Zayin" };

  function resolveConsonant(cur, prev, nxt, wordEnd) {
    const c = cur.cons;
    if (!c) return "Silence";
    const materYod = cur.vowel === "" && !wordEnd && (["I", '"', "E"].includes(prev.vowel) || prev.cons === "Y");
    if (cur.dagesh) {
      if (c === "H") return "MapikHe";
      if (c === "W") return (prev.vowel === "" && cur.vowel === "") ? "Silence" : "VavD";
      if (c === "Y") return materYod ? "Silence" : "YudD";
      return DAGESH_C[c] || "Silence";
    }
    if (c === ")") return cur.vowel ? "Aleph" : "Silence";
    if (c === "H") return (wordEnd && cur.vowel === "") ? "Silence" : "He";
    if (c === "W") {
      if (cur.holamMale) return "Silence";
      if (prev.vowel === "O" && cur.vowel === "") return "Silence";
      if (nxt.cons === "L" && cur.vowel === "" && prev.vowel === "") return "Silence";
      if (prev.cons === ")" && cur.vowel === "" && prev.vowel === "") return "Silence";
      return "Vav";
    }
    if (c === "Y") {
      if (materYod) return "Silence";
      // Final yod after chirik/tsere/segol is also a vowel letter.
      if (wordEnd && cur.vowel === "" && ["I", '"', "E"].includes(prev.vowel)) return "Silence";
      return "Yud";
    }
    return PLAIN_C[c] || "Silence";
  }

  // ------------------------------------------------------------------ units (maqaf groups)

  /** Split a verse (array of raw words) into units joined by maqaf. */
  function verseUnits(rawWords) {
    const units = [];
    let cur = null;
    for (let i = 0; i < rawWords.length; i++) {
      const r = rawWords[i];
      if (r === "P" || r === "S") continue;
      const w = parseWord(r);
      w.index = i;
      if (!cur) { cur = { words: [] }; units.push(cur); }
      cur.words.push(w);
      if (!w.maqaf) cur = null;
    }
    return units;
  }

  function lastVowelLetter(w) {
    for (let i = w.letters.length - 1; i >= 0; i--) {
      const L = w.letters[i];
      if (L.vowel && L.vowel !== ":") return i;
      if (L.cons === "W" && L.dagesh && !L.vowel) return i;
    }
    return Math.max(0, w.letters.length - 1);
  }

  function isFinalSyllableLetter(w, li) {
    for (let i = li + 1; i < w.letters.length; i++) {
      const L = w.letters[i];
      if (L.vowel && L.vowel !== ":") return false;
      if (L.cons === "W" && L.dagesh && !L.vowel) return false;
    }
    return true;
  }

  /** Letter carrying the main stress of a word whose only marks are pre/postpositive. */
  function impliedStress(w) {
    for (let i = 0; i < w.letters.length; i++) {
      for (const a of w.letters[i].accents) if (!POSTPOSITIVE.has(a) && !PREPOSITIVE.has(a)) return i;
    }
    return lastVowelLetter(w);
  }

  /**
   * Trope events for a unit, in reading order: [{id, wordIdx, letterIdx}]
   * letterIdx is the letter whose syllable carries that trope's stress.
   */
  function unitTropes(unit, isLastUnit) {
    const ev = [];
    const words = unit.words;
    words.forEach((w, wi) => {
      const isSilluqWord = isLastUnit && wi === words.length - 1;
      const accs = [];
      w.letters.forEach((L, li) => L.accents.forEach((a) => accs.push({ a, li })));
      const chars = accs.map((x) => x.a);
      const pashtas = chars.filter((c) => c === "֙").length;
      const dbl = pashtas > 0 && (pashtas > 1 || chars.includes("֨"));
      let dblDone = false;
      const local = [];
      for (const { a, li } of accs) {
        let id = ACCENT_ID[a];
        if (!id) continue;
        let at = li;
        if (dbl && (a === "֙" || a === "֨")) {
          if (!dblDone) { dblDone = true; id = "DOUBLE_PASHTA"; at = li; }
          else { id = "PASHTA"; at = lastVowelLetter(w); }
        } else if (a === "֘" && chars.includes("֮")) {
          continue;                                         // stress copy of zarqa
        } else if ((a === "֒" || a === "֩") && local.some((e) => e.a === a)) {
          continue;                                         // doubled segol / telisha ketana
        } else if (POSTPOSITIVE.has(a) || PREPOSITIVE.has(a)) {
          at = impliedStress(w);
        }
        if (a === "֜" && isFinalSyllableLetter(w, at)) id = "AZLA";
        if (isSilluqWord && !CONJUNCTIVE.has(id)) continue;  // silluq replaces any disjunctive
        local.push({ id, wordIdx: wi, letterIdx: at, a });
      }
      if (isSilluqWord) {
        let m = -1;
        for (let i = w.letters.length - 1; i >= 0; i--) if (w.letters[i].meteg) { m = i; break; }
        local.push({ id: "SILLUQ", wordIdx: wi, letterIdx: m >= 0 ? m : lastVowelLetter(w) });
      }
      if (w.paseq) {
        let legarmeh = false;
        for (const e of local) {
          if (e.id === "MUNACH") { e.id = "MUNACH_LEGARMEH"; legarmeh = true; }
          if (e.id === "SHALSHELET") legarmeh = true;
        }
        if (!legarmeh && wi === words.length - 1) local.push({ id: "PESIK", wordIdx: wi, letterIdx: w.letters.length - 1, pause: true });
      }
      ev.push(...local);
    });
    const seen = new Set();
    return ev.filter((e) => {
      const k = e.id + "@" + e.wordIdx + ":" + e.letterIdx;
      if (seen.has(k)) return false;
      seen.add(k); return true;
    }).sort((x, y) => x.wordIdx - y.wordIdx || x.letterIdx - y.letterIdx || (x.pause ? 1 : 0) - (y.pause ? 1 : 0));
  }

  /**
   * Full analysis of a unit: trope events, per-letter pronunciation and syllables.
   * Each syllable: {onset:[key], vowel:key, coda:[{c}|{v}], pre:[{onset,vowel}], wi, li}
   * Each event gets .syl = index of the syllable carrying its stress.
   */
  function analyzeUnit(unit, isLastUnit, dialectName) {
    const events = unitTropes(unit, isLastUnit);
    const flat = [];
    unit.words.forEach((w, wi) => {
      w.letters.forEach((L, li) => {
        const x = Object.assign({}, L);
        x.wi = wi; x.li = li;
        x.maqafAfter = li === w.letters.length - 1 && w.maqaf;
        x.boundary = 0;
        flat.push(x);
      });
    });
    const stressed = new Set();
    for (const e of events) {
      if (e.pause) continue;
      const gi = flat.findIndex((x) => x.wi === e.wordIdx && x.li === e.letterIdx);
      if (gi >= 0) stressed.add(gi);
    }
    // a word with no marks at all (rare outside maqaf groups) is stressed on its last vowel
    if (!events.some((e) => !e.pause)) {
      const w = unit.words[unit.words.length - 1];
      events.unshift({ id: null, wordIdx: unit.words.length - 1, letterIdx: lastVowelLetter(w) });
    }

    const letters = [];
    for (let i = 0; i < flat.length; i++) {
      const cur = flat[i];
      const prev = flat[i - 1] || EMPTY, prev2 = flat[i - 2] || EMPTY;
      const nxt = flat[i + 1] || EMPTY, nxt2 = flat[i + 2] || EMPTY;
      const wordStart = i === 0 || prev.maqafAfter;
      const wordEnd = i === flat.length - 1 || cur.maqafAfter;
      const v = resolveVowel(cur, prev, prev2, nxt, nxt2, cur.li, wordStart, wordEnd, stressed.has(i - 1), dialectName);
      const c = resolveConsonant(cur, prev, nxt, wordEnd);
      const furtive = wordEnd && cur.vowel === "A" && i > 0 &&
        (cur.cons === "X" || cur.cons === "(" || (cur.cons === "H" && cur.dagesh)) &&
        prev.vowel !== ":" && !(prev.vowel === "" && !(prev.cons === "W" || prev.cons === "Y" || prev.cons === ")"));
      letters.push({ c, v, furtive, wi: cur.wi, li: cur.li, vocal: cur.vocal, cons: cur.cons, vowel: cur.vowel });
    }

    // syllables
    const sylls = [];
    let pending = [];
    let last = null;
    const nucleus = (v) => v && v !== "Silence" && v !== "ShvaNach";
    for (const o of letters) {
      if (o.furtive && last) {
        last.coda.push({ v: "Patach" });
        if (o.c !== "Silence") last.coda.push({ c: o.c });
        continue;
      }
      if (o.c && o.c !== "Silence") pending.push(o.c);
      if (nucleus(o.v)) {
        const light = o.v === "ShvaNa" || o.v.startsWith("Chataf");
        if (last && pending.length > 1 && !last.light) last.coda.push({ c: pending.shift() });
        last = { onset: pending, vowel: o.v, coda: [], wi: o.wi, li: o.li, light };
        pending = [];
        sylls.push(last);
      } else if (o.v === "ShvaNach" && last) {
        for (const c of pending) last.coda.push({ c });
        pending = [];
        last.coda.push({ v: "ShvaNach" });
      }
    }
    if (last) for (const c of pending) last.coda.push({ c });
    else sylls.push({ onset: pending, vowel: "", coda: [], wi: 0, li: 0, light: false });

    // fold light syllables (vocal shva, chataf) into the next syllable as a quick pre-vowel
    const out = [];
    for (let k = 0; k < sylls.length; k++) {
      const s = sylls[k];
      if (s.light && k + 1 < sylls.length) {
        const n = sylls[k + 1];
        n.pre = (s.pre || []).concat([{ onset: s.onset, vowel: s.vowel }]).concat(n.pre || []);
        n.wi0 = s.wi; n.li0 = s.li;
        continue;
      }
      out.push(s);
    }
    // map events to syllables
    const sylOf = (wi, li) => {
      let best = 0;
      out.forEach((s, k) => {
        const swi = s.wi0 !== undefined ? s.wi0 : s.wi, sli = s.li0 !== undefined ? s.li0 : s.li;
        if (swi < wi || (swi === wi && sli <= li)) best = k;
      });
      return best;
    };
    for (const e of events) e.syl = e.pause ? out.length - 1 : sylOf(e.wordIdx, e.letterIdx);
    return { events, syllables: out, letters };
  }

  /** Transliteration of a unit with the given dialect table: [{text, stress}] per syllable. */
  function translitUnit(an, table, stressSyls) {
    const T = (k) => (k && table[k] ? table[k][1] : "");
    const fix = (s) => s.replace(/"/g, "e");
    return an.syllables.map((s, k) => {
      const pre = (s.pre || []).map((p) => p.onset.map(T).join("") + fix(T(p.vowel)));
      let t = s.onset.map(T).join("") + fix(T(s.vowel));
      for (const x of s.coda) t += x.c ? T(x.c) : fix(T(x.v));
      return { pre, text: t, stress: stressSyls.has(k) };
    });
  }
  // ------------------------------------------------------------------ display helpers

  function stripMarks(s, { vowels, tropes }) {
    let out = "";
    for (const ch of s) {
      const code = ch.charCodeAt(0);
      if (!tropes && ((code >= 0x0591 && code <= 0x05AF) || ch === "ֽ" || ch === "׀")) continue;
      if (!vowels && ((code >= 0x05B0 && code <= 0x05BC) || ch === "ׁ" || ch === "ׂ" || ch === "ׇ" || ch === "ֿ" || ch === "ֽ")) continue;
      out += ch;
    }
    return out;
  }

  return { parseWord, verseUnits, analyzeUnit, unitTropes, translitUnit, stripMarks, TROPE_MARK,
    CONJUNCTIVE, DIALECT_CODE, resolveVowel, resolveConsonant };
})();
