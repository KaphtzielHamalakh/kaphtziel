// Staff notation for trope melodies (SVG, treble clef).
// Pitches are spelled as TropeTrainer wrote them: accidentals are explicit on each note,
// so no key signature is drawn (the system's key is shown as a label instead).
"use strict";

const NOTATION = (() => {
  const LETTERS = "cdefgab";
  const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const DIGIT = { 1: "a", 2: "b", 3: "c", 4: "d", 5: "e", 6: "f", 7: "g" };
  const SVGNS = "http://www.w3.org/2000/svg";

  /** {letter, octave, alter, explicit} for a note. */
  function spell(midi, raw, preferFlats) {
    if (raw) {
      let letter = raw[0];
      if (DIGIT[letter]) letter = DIGIT[letter];
      letter = letter.toLowerCase();
      if (SEMI[letter] !== undefined) {
        const suf = raw.slice(1);
        const alter = suf === "-" ? -1 : suf === "#" ? 1 : suf === "x" ? 2 : suf === "--" ? -2 : 0;
        const octave = Math.round((midi - alter - SEMI[letter]) / 12) - 1;
        return { letter, octave, alter, natural: suf === "/" };
      }
    }
    const pc = ((midi % 12) + 12) % 12, oct = Math.floor(midi / 12) - 1;
    const sharps = ["c", "c#", "d", "d#", "e", "f", "f#", "g", "g#", "a", "a#", "b"];
    const flats = ["c", "d-", "d", "e-", "e", "f", "g-", "g", "a-", "a", "b-", "b"];
    const n = (preferFlats ? flats : sharps)[pc];
    return { letter: n[0], octave: oct, alter: n[1] === "#" ? 1 : n[1] === "-" ? -1 : 0, natural: false };
  }

  /** Visual note value from TropeTrainer ticks (8 = eighth note). */
  function value(ticks) {
    if (ticks <= 3) return { flags: 3, dot: false, filled: true };
    if (ticks <= 5) return { flags: 2, dot: false, filled: true };
    if (ticks <= 7) return { flags: 2, dot: true, filled: true };
    if (ticks <= 11) return { flags: 1, dot: false, filled: true };
    if (ticks <= 15) return { flags: 1, dot: true, filled: true };
    if (ticks <= 22) return { flags: 0, dot: false, filled: true };
    if (ticks <= 28) return { flags: 0, dot: true, filled: true };
    return { flags: 0, dot: false, filled: false };
  }

  const mk = (tag, attrs, text) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text !== undefined) e.textContent = text;
    return e;
  };

  /**
   * Render notes as a staff.
   * notes: [{midi, dur, raw, up, lyric?, label?}]  (midi 0 = rest)
   * opts: {flats, small, title, highlight: index}
   */
  function render(notes, opts = {}) {
    const g = opts.small ? 6 : 7.5;          // half the distance between staff lines
    const lineGap = g * 2;
    const left = opts.small ? 34 : 42;
    const top = g * 6;                       // room for ledger lines / stems above
    const bottomLine = top + lineGap * 4;    // E4
    const hasLyrics = notes.some((n) => n.lyric);
    const hasLabels = notes.some((n) => n.label);
    const spelled = notes.map((n) => n.midi ? spell(n.midi, n.raw, opts.flats) : null);
    // horizontal layout
    const xs = [];
    let x = left + 8;
    const seen = {};
    const accs = spelled.map((s) => {
      if (!s) return "";
      const key = s.letter + s.octave;
      const prev = seen[key];
      let acc = "";
      if (s.alter === -1) acc = "♭"; else if (s.alter === 1) acc = "♯"; else if (s.alter === 2) acc = "𝄪"; else if (s.alter === -2) acc = "𝄫";
      else if (s.natural || (prev !== undefined && prev !== 0)) acc = "♮";
      seen[key] = s.alter;
      return acc;
    });
    notes.forEach((n, i) => {
      if (accs[i]) x += g * 2.2;
      xs.push(x);
      const lyr = (n.lyric || "").length;
      x += Math.max(g * 3.6, lyr * (opts.small ? 6.4 : 7.6) + 8);
    });
    const width = Math.max(x + 10, opts.minWidth || 0);
    const height = bottomLine + g * 6 + (hasLyrics ? 18 : 0) + (hasLabels ? 14 : 0);
    const svg = mk("svg", { viewBox: `0 0 ${width} ${height}`, width, height, class: "staff", role: "img" });
    if (opts.title) svg.append(mk("title", {}, opts.title));
    for (let k = 0; k < 5; k++) {
      const y = top + k * lineGap;
      svg.append(mk("line", { x1: 4, x2: width - 4, y1: y, y2: y, class: "sl" }));
    }
    svg.append(mk("text", { x: 4, y: bottomLine + g * 1.1, class: "clef", "font-size": g * 8.6 }, "𝄞"));
    const stepY = (s) => bottomLine - ((s.octave * 7 + LETTERS.indexOf(s.letter)) - 30) * g;
    notes.forEach((n, i) => {
      const s = spelled[i], cx = xs[i];
      const cls = "n" + (n.up ? " up" : "") + (opts.highlight === i ? " hl" : "");
      const grp = mk("g", { class: cls });
      if (!s) {                                   // rest: an eighth-rest-like mark
        const ry = top + lineGap * 1.5;
        grp.append(mk("circle", { cx: cx - g * 0.5, cy: ry, r: g * 0.45, class: "head" }));
        grp.append(mk("path", { d: `M${cx - g * 0.5} ${ry + g * 0.3} Q ${cx + g * 0.3} ${ry + g * 0.5} ${cx + g * 0.9} ${ry - g * 0.4} L ${cx - g * 0.2} ${ry + g * 3.2}`, class: "stem", fill: "none" }));
        svg.append(grp);
        return;
      }
      const y = stepY(s);
      const v = value(n.dur);
      // ledger lines
      for (let ly = bottomLine + lineGap; ly <= y + 0.1; ly += lineGap) grp.append(mk("line", { x1: cx - g * 1.7, x2: cx + g * 1.7, y1: ly, y2: ly, class: "sl" }));
      for (let ly = top - lineGap; ly >= y - 0.1; ly -= lineGap) grp.append(mk("line", { x1: cx - g * 1.7, x2: cx + g * 1.7, y1: ly, y2: ly, class: "sl" }));
      if (accs[i]) grp.append(mk("text", { x: cx - g * 2.9, y: y + g * 0.9, class: "acc", "font-size": g * 2.9 }, accs[i]));
      grp.append(mk("ellipse", { cx, cy: y, rx: g * 1.18, ry: g * 0.82, transform: `rotate(-20 ${cx} ${y})`, class: v.filled ? "head" : "head open" }));
      if (v.dot) grp.append(mk("circle", { cx: cx + g * 1.9, cy: (Math.round((bottomLine - y) / g) % 2 === 0) ? y - g : y, r: g * 0.28, class: "head" }));
      const up = y > top + lineGap * 2 - 0.1;     // below the middle line: stem up
      const sx = up ? cx + g * 1.08 : cx - g * 1.08;
      const sy2 = up ? y - g * 7 : y + g * 7;
      grp.append(mk("line", { x1: sx, x2: sx, y1: y, y2: sy2, class: "stem" }));
      for (let f = 0; f < v.flags; f++) {
        const dir = up ? 1 : -1;
        const fy = sy2 + dir * f * g * 1.5;
        const d = `M${sx} ${fy} C ${sx + g * 0.2} ${fy + dir * g * 1.6} ${sx + g * 2.4} ${fy + dir * g * 2.2} ${sx + g * 1.9} ${fy + dir * g * 4.6} ` +
          `C ${sx + g * 1.9} ${fy + dir * g * 3.2} ${sx + g * 0.9} ${fy + dir * g * 2.5} ${sx} ${fy + dir * g * 2.1} Z`;
        grp.append(mk("path", { d, class: "flag" }));
      }
      if (n.lyric) grp.append(mk("text", { x: cx, y: bottomLine + g * 5.4, class: "lyr" + (n.stress ? " st" : ""), "text-anchor": "middle" }, n.lyric));
      if (n.label) grp.append(mk("text", { x: cx - g, y: height - 3, class: "lbl" }, n.label));
      svg.append(grp);
    });
    return svg;
  }

  return { render, spell };
})();
