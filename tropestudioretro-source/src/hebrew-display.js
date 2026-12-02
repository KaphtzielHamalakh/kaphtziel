import shapes from "./hebrew-glyphs.json";
const NS = "http://www.w3.org/2000/svg";
const markIds = {
  "֑": "ETNACHTA",
  "֒": "SEGOL",
  "֓": "SHALSHELET",
  "֔": "ZAKEF_KATON",
  "֕": "ZAKEF_GADOL",
  "֖": "TIPCHA",
  "֗": "REVIA",
  "֘": "ZARKA",
  "֙": "PASHTA",
  "֚": "YETIV",
  "֛": "TEVIR",
  "֜": "GERESH",
  "֝": "GERESH",
  "֞": "GERSHAYIM",
  "֟": "KARNEI_FARAH",
  "֠": "TELISHA_GEDOLA",
  "֡": "PAZER",
  "֣": "MUNACH",
  "֤": "MAPACH",
  "֥": "MERCHA",
  "֦": "MERCHA_CHEFULAH",
  "֧": "DARGA",
  "֨": "KADMA",
  "֩": "TELISHA_KETANA",
  "֪": "YERACH_BEN-YOMO",
  "ֽ": "SILLUQ",
};
export function shapedLetter(cluster, analysis, color) {
  const data = shapes.clusters[cluster.normalize("NFD")];
  if (!data) return document.createTextNode(cluster);
  const [width, placements] = data,
    svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${shapes.asc - shapes.desc}`);
  svg.setAttribute("width", width / 1000 + "em");
  svg.setAttribute("height", (shapes.asc - shapes.desc) / 1000 + "em");
  svg.setAttribute("class", "hebrew-glyph");
  svg.setAttribute("aria-hidden", "true");
  svg.style.verticalAlign = shapes.desc / 1000 + "em";
  svg.style.overflow = "visible";
  for (const [gid, x, y] of placements) {
    const glyph = shapes.glyphs[gid],
      p = document.createElementNS(NS, "path");
    p.setAttribute("d", glyph.d);
    let scale = 1;
    if (
      (glyph.cp === 0x5b0 && analysis?.v !== "ShvaNa") ||
      ([0x5b8, 0x5c7].includes(glyph.cp) && analysis?.v === "QamatzQatan")
    )
      scale = 0.72;
    const shift =
      scale < 1
        ? `translate(${glyph.cx} ${glyph.cy}) scale(${scale}) translate(${-glyph.cx} ${-glyph.cy})`
        : "";
    p.setAttribute(
      "transform",
      `translate(0 ${shapes.asc}) scale(1 -1) translate(${x} ${y}) ${shift}`,
    );
    const accent =
      (glyph.cp >= 0x591 && glyph.cp <= 0x5af) || glyph.cp === 0x5bd;
    if (accent && color) {
      const id = markIds[String.fromCodePoint(glyph.cp)],
        kind = [
          "SILLUQ",
          "ETNACHTA",
          "SEGOL",
          "SHALSHELET",
          "ZAKEF_KATON",
          "ZAKEF_GADOL",
        ].includes(id)
          ? 0
          : HEB.CONJUNCTIVE.has(id)
            ? 2
            : 1;
      p.setAttribute("fill", `var(--symbol${kind})`);
    } else p.setAttribute("fill", "currentColor");
    svg.append(p);
  }
  if (cluster.includes("ְ") || /[ָׇ]/u.test(cluster)) {
    const title = document.createElementNS(NS, "title");
    title.textContent = cluster.includes("ְ")
      ? analysis?.v === "ShvaNa"
        ? "Shva na — sounded"
        : "Shva nach — silent"
      : analysis?.v === "QamatzQatan"
        ? "Qamatz qatan"
        : "Qamatz gadol";
    svg.append(title);
  }
  return svg;
}
