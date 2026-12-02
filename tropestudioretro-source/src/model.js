import { HebrewCalendar, HDate, parshiot } from "@hebcal/core";
export { HDate };
export const BASE = import.meta.env?.BASE_URL || "/tropestudioretro/";
export const BOOKS = window.TT_BOOKS,
  READINGS = structuredClone(window.TT_READINGS),
  SYSTEMS = window.TT_SYSTEMS;
// The supplied catalog starts this aliyah at the nonexistent Genesis 33:21.
// The preceding aliyah ends at 33:20; the continuation is Genesis 34:1.
for (const option of READINGS.find((r) => r.name === "Vayishlach").options)
  for (const section of option.sections)
    if (section[1] === "GEN" && section[2] === 33 && section[3] === 21) {
      section[2] = 34;
      section[3] = 1;
    }
export const bookInfo = (code) => BOOKS.find((b) => b.code === code);
export const pretty = (id) => (id || "").replaceAll("_", " ");
export const typeFor = (type) =>
  ["Maftir", "Torah"].includes(type) ? "Torah" : type;
export const refText = ([, b, c, v, ec, ev]) =>
  `${bookInfo(b)?.name || b} ${c}:${v}–${ec === c ? "" : ec + ":"}${ev}`;
export const MAJOR = new Set([
  "SILLUQ",
  "ETNACHTA",
  "ZAKEF_KATON",
  "ZAKEF_GADOL",
  "REVIA",
  "TEVIR",
  "SEGOL",
  "SHALSHELET",
  "PAZER",
  "TELISHA_GEDOLA",
]);
export const RANGE = {
  Bass: -24,
  Baritone: -19,
  Tenor: -12,
  Alto: -7,
  Soprano: 0,
  Child: 5,
};
export const DEFAULT_COLORS = [
  "#e3eedc",
  "#e2e9f6",
  "#fff0c9",
  "#eedff1",
  "#c00000",
  "#cc6900",
  "#008000",
];
export const COLOR_LABELS = [
  "Etnachta phrases",
  "Sof Pasuk phrases",
  "Zakef phrases",
  "Other phrases",
  "Full-pause symbols",
  "Short-pause symbols",
  "Connecting symbols",
];
export function validSection(s) {
  const [, code, c, v, ec, ev] = s,
    b = bookInfo(code);
  if (
    !b ||
    ![c, v, ec, ev].every(Number.isInteger) ||
    c < 1 ||
    ec < c ||
    ec > b.chapters.length ||
    v < 1 ||
    v > b.chapters[c - 1] ||
    ev < 1 ||
    ev > b.chapters[ec - 1] ||
    (ec === c && ev < v)
  )
    throw new Error(
      "Choose an existing book and a valid starting and ending verse.",
    );
  return s;
}
const pending = {},
  extras = {};
export async function loadBook(code) {
  if (!bookInfo(code)) throw new Error("Unknown book.");
  if (!pending[code])
    pending[code] = (async () => {
      if (!window.TT_TEXT?.[code])
        await new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = BASE + "data/text/" + code + ".js";
          s.onload = () =>
            window.TT_TEXT?.[code]
              ? resolve()
              : reject(new Error("Book data is unavailable."));
          s.onerror = () => {
            s.remove();
            reject(
              new Error(
                "Could not load the reading. Check your connection and try again.",
              ),
            );
          };
          document.head.append(s);
        });
      const r = await fetch(BASE + "data/verses/" + code + ".json");
      if (!r.ok)
        throw new Error(
          "Could not load the verse translation. Please try again.",
        );
      extras[code] = await r.json();
    })().catch((e) => {
      delete pending[code];
      throw e;
    });
  return pending[code];
}
export async function versesFor(sections, type) {
  sections.forEach(validSection);
  await Promise.all([...new Set(sections.map((s) => s[1]))].map(loadBook));
  const out = [];
  for (const [label, b, c1, v1, c2, v2] of sections) {
    for (let c = c1; c <= c2; c++)
      for (
        let v = c === c1 ? v1 : 1;
        v <= (c === c2 ? v2 : TT_TEXT[b][c - 1].length);
        v++
      ) {
        const extra = extras[b]?.[`${c}:${v}`] || {};
        out.push({
          book: b,
          ch: c,
          v,
          words: TT_TEXT[b][c - 1][v - 1],
          section: label,
          translation: extra.translation || "",
          scrollLines: extra.lines || [],
          flags: {
            end_of_chapter: v === bookInfo(b).chapters[c - 1],
            end_of_book:
              typeFor(type) === "Torah" &&
              c === bookInfo(b).chapters.length &&
              v === bookInfo(b).chapters[c - 1],
          },
        });
      }
    if (out.length && typeFor(type) === "Torah")
      out.at(-1).flags.end_of_aliyah = true;
  }
  return out;
}
export const tropeId = (U) =>
  U.an.events.filter((e) => e.id && !e.pause).at(-1)?.id || "";

// The old lesson encoding includes explicit shva/qamatz decisions (]- and ]+).
// Carry these onto the Mac parser's letter records before reanalysing a name.
export function applyLegacyOverrides(unit, raw = '') {
  if (!/[\[\]]/.test(raw)) return false;
  const letters = [];
  for (let i = 0; i < raw.length; i++) {
    const char = raw[i];
    if (')BGDHWZX+YKLMNSC(PQR&$T'.includes(char)) letters.push({cons: char, override: ''});
    else if (char === ']' && letters.length) {
      const tag = raw[++i];
      if (tag === '-' || tag === '+') letters.at(-1).override = tag;
    } else if (char === '[' && letters.length) letters.at(-1).override = '+';
  }
  const parsed = unit.words.flatMap(word => word.letters.filter(letter => !letter.virtual));
  if (parsed.length !== letters.length || parsed.some((letter, i) => letter.cons !== letters[i].cons)) return false;
  let changed = false;
  parsed.forEach((letter, i) => {
    if (letters[i].override) { letter.override = letters[i].override; changed = true; }
  });
  return changed;
}

export function analyseVerses(verses, settings) {
  PLAYER.analyse(verses, settings);
  const table = TT_PHONEMES[settings.dialect];
  for (const verse of verses) {
    verse.units.forEach((unit, i) => {
      if (!applyLegacyOverrides(unit.unit, verse.legacyWords?.[i])) return;
      const previous = unit.an.events;
      const analysis = HEB.analyzeUnit(unit.unit, i === verse.units.length - 1, settings.dialect);
      analysis.events = analysis.events.map((event, j) => ({...previous[j], ...event, monosyllabic: analysis.syllables.length === 1}));
      unit.an = analysis;
      unit.translit = HEB.translitUnit(analysis, table, new Set(analysis.events.filter(e => e.id && !e.pause).map(e => e.syl)));
    });
  }
  MELODY.annotate(verses.flatMap(verse => verse.units.flatMap(unit => unit.an.events)));
  return verses;
}
export function phraseGroups(verse) {
  let group = "SILLUQ";
  for (let i = verse.units.length - 1; i >= 0; i--) {
    const u = verse.units[i],
      id = tropeId(u);
    if (MAJOR.has(id)) group = id;
    u.group = group;
  }
}
export function unitText(U) {
  return U.unit.words
    .map(
      (w) => w.text + (w.maqaf ? "־" : w.sofPasuq ? "׃" : w.paseq ? " ׀" : ""),
    )
    .join("");
}
export function specialVerse(v) {
  return (
    (v.book === "EXO" &&
      ((v.ch === 15 && v.v <= 21) ||
        (v.ch === 14 && [29, 31].includes(v.v)))) ||
    (v.book === "DEU" && v.ch === 32) ||
    (v.book === "EST" &&
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].includes(v.ch) &&
      ((v.ch === 9 && v.v >= 6 && v.v <= 10) ||
        (v.ch === 3 && v.v === 15) ||
        (v.ch === 8 && v.v === 15) ||
        (v.ch === 6 && v.v === 1))) ||
    (v.book === "NUM" && v.ch === 33)
  );
}
export function notesFor(verses, vi, ui, settings, system) {
  const U = verses[vi].units[ui],
    per = PLAYER.unitNotes(U, system, 67);
  const next = verses[vi].units[ui + 1];
  if (settings.elision && HEB.CONJUNCTIVE.has(tropeId(U)) && next) {
    const event = next.an.events.find((e) => e.id && !e.pause);
    if (event?.syl === 0 && !next.an.syllables[0]?.pre?.length) {
      const chosen = MELODY.choose(system, event.id, event);
      if (chosen?.notes.some((n) => !n[2]) && per.length)
        per
          .at(-1)
          .push(
            ...chosen.notes
              .filter((n) => n[2])
              .map((n) => ({ midi: n[0], dur: n[1], raw: n[3] })),
          );
    }
  }
  return per;
}
export function makeTimeline(verses, settings, start, mode, systemFor) {
  const items = [];
  let t = 0,
    done = false;
  for (let vi = start.vi; vi < verses.length && !done; vi++) {
    const V = verses[vi];
    for (let ui = vi === start.vi ? start.ui : 0; ui < V.units.length; ui++) {
      const U = V.units[ui],
        system = systemFor(vi),
        per = notesFor(verses, vi, ui, settings, system);
      const a = PLAYER.syllableItems(
        U.an,
        per,
        { ...settings, system },
        t,
        vi,
        ui,
      );
      t = a.at(-1).end;
      if (U.an.events.some(event => event.pause)) {
        t += .22 * 100 / settings.tempo;
        a.at(-1).end = t;
      }
      items.push(...a);
      if (mode === "word" || (mode === "group" && MAJOR.has(tropeId(U)))) {
        done = true;
        break;
      }
    }
    items.push({ verseEnd: true, t, vi });
    t += (0.55 * 100) / settings.tempo;
    if (mode === "verse" || mode === "group") done = true;
  }
  return items.sort((a, b) => a.t - b.t);
}
const singles = READINGS.slice(0, 61).filter((r) => !r.name.includes("+"));
export function parshaIndex(event) {
  if (!event.parsha) return -1;
  const names = event.parsha.map((p) => singles[parshiot.indexOf(p)]?.name);
  return READINGS.findIndex((r) => r.name === names.join("+"));
}
export function yearReadings(year, il) {
  const ev = HebrewCalendar.calendar({
    year,
    isHebrewYear: true,
    sedrot: true,
    il,
  });
  return new Set([60, ...ev.map(parshaIndex).filter((i) => i >= 0)]);
}
export function calendarRange(start, end, il) {
  return HebrewCalendar.calendar({ start, end, sedrot: true, il });
}
export function calendarMonth(year, month, il) {
  return HebrewCalendar.calendar({ year, month: month + 1, sedrot: true, il });
}
const holidayMap = [
  [/Rosh Chodesh/i, 61],
  [/Rosh Hashana/i, 62],
  [/Gedalia/i, 63],
  [/Yom Kippur/i, 64],
  [/Hoshana/i, 66],
  [/Shmini Atzeret|Shmini Atzeres|Shemini Atzer/i, 67],
  [/Simchat Torah|Simchas Torah/i, 68],
  [/Sukkot|Sukkos/i, 65],
  [/Chanukah/i, 69],
  [/Tevet|Teves/i, 70],
  [/Esther/i, 71],
  [/^Purim$/i, 72],
  [/Pesach/i, 73],
  [/Shavuot|Shavuos/i, 74],
  [/Tammuz/i, 75],
  [/Tish.a B.Av/i, 76],
];
export function readingForEvent(e) {
  const i = parshaIndex(e);
  if (i >= 0) return i;
  return holidayMap.find(([re]) => re.test(e.getDesc()))?.[1] ?? -1;
}
export function eventsForDate(events, date) {
  return events.filter((e) => {
    const d = e.getDate().greg();
    return (
      d.getFullYear() === date.getFullYear() &&
      d.getMonth() === date.getMonth() &&
      d.getDate() === date.getDate()
    );
  });
}
export function optionsFor(group, type, triennial, cycle) {
  return group.options
    .map((o, i) => ({ ...o, index: i }))
    .filter((o) =>
      type === "Torah"
        ? ["Torah", "HiHoliday"].includes(o.type)
        : o.type === type,
    )
    .filter(
      (o) =>
        !["1", "2", "3"].includes(o.cycle) || (triennial && +o.cycle === cycle),
    );
}
export function getName(id, system) {
  const table = TT_NAMES[system.encoding] || Object.values(TT_NAMES)[0];
  return (
    table[id]?.[0] ||
    (id === "SILLUQ" ? table.SOF_PASUK?.[0] : null) ||
    pretty(id)
  );
}
