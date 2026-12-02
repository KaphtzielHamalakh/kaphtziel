// Michigan–Claremont notation, plus Kinnor's explicit stress and layout markers.
// Numeric mappings checked against the encoded source and Mechon Mamre tables.
export const LEGACY_ACCENTS = {
  "00": "׃",
  "01": "֒",
  "02": "֘",
  "03": "֙",
  33: "֙",
  "04": "֩",
  24: "֩",
  "05": "׀",
  10: "֚",
  11: "֝",
  13: "֭",
  14: "֠",
  44: "֠",
  60: "֫",
  61: "֜",
  62: "֞",
  63: "֨",
  64: "֬",
  65: "֓",
  70: "֤",
  71: "֥",
  72: "֦",
  73: "֖",
  74: "֣",
  75: "ֽ",
  80: "֔",
  81: "֗",
  82: "֘",
  83: "֡",
  84: "֟",
  85: "֕",
  91: "֛",
  92: "֑",
  93: "֪",
  94: "֧",
  35: "ֽ",
};
const letters = {
  ")": "א",
  B: "ב",
  G: "ג",
  D: "ד",
  H: "ה",
  W: "ו",
  Z: "ז",
  X: "ח",
  "+": "ט",
  Y: "י",
  K: "כ",
  L: "ל",
  M: "מ",
  N: "נ",
  S: "ס",
  "(": "ע",
  P: "פ",
  C: "צ",
  Q: "ק",
  R: "ר",
  T: "ת",
  $: "שׁ",
  "&": "שׂ",
  "#": "ש",
};
const marks = {
  A: "ַ",
  F: "ָ",
  E: "ֶ",
  '"': "ֵ",
  I: "ִ",
  O: "ֹ",
  U: "ֻ",
  ":": "ְ",
  ".": "ּ",
  "-": "־",
};
const finals = { כ: "ך", מ: "ם", נ: "ן", פ: "ף", צ: "ץ" };
export function decodeLegacyWord(raw) {
  let sourceTrope = raw.match(/V[:l]?\d+/)?.[0],
    text = "",
    sourceStress = null,
    count = 0,
    pending = "",
    input = raw.replace(/V[:l]?\d+/g, "");
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (c === "]") {
      const code = input[++i];
      if (code === "+" && text.endsWith("ָ")) text = text.slice(0, -1) + "ׇ";
      continue;
    }
    if (/\d/.test(c) && /\d/.test(input[i + 1] || "")) {
      const code = c + input[++i];
      if (code === "95") sourceStress = count - 1;
      const a = LEGACY_ACCENTS[code];
      if (a) {
        if (!count) pending += a;
        else text += a;
      }
      continue;
    }
    if (c === ":" && /[AEF]/.test(input[i + 1] || "")) {
      text += { A: "ֲ", E: "ֱ", F: "ֳ" }[input[++i]];
      continue;
    }
    if (letters[c]) {
      text += letters[c] + pending;
      pending = "";
      count++;
    } else if (marks[c]) text += marks[c];
  }
  text = text.replace(/ֹו/g, "וֹ");
  text = text.replace(
    /[כמנפצ](?=[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]*[׃׀־]?$)/g,
    (c) => finals[c],
  );
  text = text.replace(
    /[כמנפצ](?=[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]*־)/g,
    (c) => finals[c],
  );
  return {
    text: text.normalize("NFC"),
    sourceTrope,
    sourceStress,
    legacy: raw,
  };
}
export function legacyWords(text, names = [], system = {}) {
  text = text
    .replace(
      /(\S*?)\*([^*\s]+)\s+\*\*([^\s]+)/g,
      (_, prefix, ketiv, qere) => prefix + qere,
    )
    .replace(/\{[^}]*\}/g, "")
    .replace(
      /%HEB_VALUE_([^%]+)%/g,
      (_, id) => names.find((n) => n.id === id)?.hebrew_translit || "",
    )
    .replace(/%(\d{2})/g, "א$1")
    .replace(/א/g, ")");
  const result = [];
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    if (/^[PS@?!_=]+$/.test(raw)) {
      if (result.length) {
        if (raw.includes("?")) result.at(-1).lineAfter = true;
        if (raw.includes("!")) result.at(-1).panelAfter = true;
      }
      continue;
    }
    if (raw.startsWith("*") && !raw.startsWith("**")) continue;
    const w = decodeLegacyWord(raw.replace(/^\*+/, "").replace(/@/g, ""));
    if (!w.text) continue;
    w.lineAfter = raw.includes("?");
    w.panelAfter = raw.includes("!");
    w.sourceWords = raw.split("-").length;
    if (result.at(-1)?.text.endsWith("־")) {
      const prev = result.at(-1);
      prev.text += w.text;
      prev.legacy += " " + w.legacy;
      prev.lineAfter = w.lineAfter;
      prev.panelAfter = w.panelAfter;
      prev.sourceWords += w.sourceWords;
      if (w.sourceTrope) prev.sourceTrope = w.sourceTrope;
    } else result.push(w);
  }
  return result;
}

// H20.RTF is referenced twice by training.xml but absent from the 2005 CAB.
export const LEGACY_LESSON_ALIASES = { "h20.rtf": "20.rtf" };

export function exerciseGroups(raw, lesson = {}) {
  if (lesson.forcebook || lesson.wrapped?.toUpperCase() === "TRUE") return [raw];
  if (lesson.twoline === "TRUE") {
    // Some source files omit P? between a name row and the following prompt.
    // Collect contiguous name tokens, including wrapped lines, rather than
    // relying on alternating line numbers or perfectly paired delimiters.
    return raw.match(/(?:%HEB_VALUE_[^%]+%\s*)+/g) || [];
  }
  // P? ends an exercise. A newline can merely wrap a long encoded phrase.
  const groups = raw.split(/P\s*\?/.test(raw) ? /\s+P\s*\?/ : /\n+/).filter(x => x.trim());
  return groups;
}
