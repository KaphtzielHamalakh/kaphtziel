import "./style.css";
import { shapedLetter } from "./hebrew-display.js";
import {
  $,
  $$,
  h,
  button,
  select,
  field,
  number,
  tabs,
  dialog,
  message,
  store,
} from "./ui.js";
import {
  BASE,
  READINGS,
  SYSTEMS,
  bookInfo,
  typeFor,
  refText,
  versesFor,
  phraseGroups,
  unitText,
  tropeId,
  specialVerse,
  makeTimeline,
  notesFor,
  getName,
  RANGE,
  DEFAULT_COLORS,
  analyseVerses,
} from "./model.js";
import { createDialogs } from "./dialogs.js";
import { createTutorials } from "./tutorials.js";
import { openAudioExport } from "./audio-export-dialog.js";

const defaults = {
  view: "modern",
  translit: false,
  groups: false,
  symbols: true,
  special: true,
  dialect: "U.S. Sephardi",
  range: "Tenor",
  pitch: 0,
  speed: 5,
  volume: 7,
  elision: true,
  colors: DEFAULT_COLORS,
  systems: {},
  fontSize: 32,
};
const S = {
  ...defaults,
  ...store.get("settings", {}),
  verses: [],
  vi: 0,
  ui: 0,
  type: "Torah",
  system: null,
  aux: null,
  reading: null,
  tutorial: null,
  repeat: false,
  playMode: "all",
  start: { vi: 0, ui: 0 },
  settingTab: 0,
  navigation: 0,
};
if (!TT_PHONEMES[S.dialect]) S.dialect = defaults.dialect;
const T = new PLAYER.Transport();
let menuOpen = null;
function save() {
  store.set(
    "settings",
    Object.fromEntries(Object.keys(defaults).map((k) => [k, S[k]])),
  );
}
function status(text) {
  $("#status-text").textContent = text;
}
function settings() {
  return {
    system: S.system,
    dialect: S.dialect,
    tempo: 40 + S.speed * 12,
    transpose: S.pitch,
    octave: RANGE[S.range] ?? -12,
    tone: false,
    elision: S.elision,
  };
}
function systemFor(vi) {
  return S.aux && vi > 0 && vi < S.verses.length - 1 ? S.aux : S.system;
}
function chooseSystem(type) {
  const i = S.systems[type];
  return SYSTEMS[i]?.type === type
    ? SYSTEMS[i]
    : SYSTEMS.find((s) => s.type === type) || SYSTEMS[0];
}
function applyColors() {
  S.colors.forEach((c, i) =>
    document.documentElement.style.setProperty(
      i < 4 ? "--group" + i : "--symbol" + (i - 4),
      c,
    ),
  );
}
function update(key, value) {
  const was = T.playing;
  S[key] = value;
  save();
  if (key === "volume") {
    T.setVolume(value / 10);
    return;
  }
  if (key === "colors") {
    applyColors();
    return;
  }
  if (key === "dialect") {
    analyseVerses(S.verses, settings());
    S.verses.forEach(phraseGroups);
    renderDocument();
  }
  if (["view", "translit", "groups", "symbols", "special", "fontSize"].includes(key))
    renderDocument();
  if (
    was &&
    !["view", "translit", "groups", "symbols", "special", "fontSize"].includes(key)
  )
    play(S.playMode, { vi: S.vi, ui: S.ui });
  else showCurrent();
}
function changeSystem(index, aux = false) {
  const sys = SYSTEMS[index];
  if (!sys) return;
  S.systems[sys.type] = +index;
  if (aux) S.aux = sys;
  else S.system = sys;
  save();
  renderSettings();
  if (S.tutorial) tutorials.refresh();
  if (T.playing) play(S.playMode, { vi: S.vi, ui: S.ui });
  else showCurrent();
}
function icon(name) {
  const paths = {
    book: "M2 3h7l3 2 3-2h7v16h-7l-3 2-3-2H2z M12 5v16 M5 7h4m-4 4h4m6-4h4m-4 4h4",
    tutorial: "M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6 M6 10h12v3h-4v8h-4v-8H6z",
    calendar:
      "M3 4h18v17H3z M3 9h18 M7 2v5m10-5v5 M7 12h2m3 0h2m3 0h1M7 16h2m3 0h2m3 0h1",
    print: "M6 2h12v7H6z M5 17H2V9h20v8h-3 M6 14h12v8H6z M17 11h2",
    library: "M3 4h13M3 8h13M3 12h9M3 16h9 M16 13l5 4-5 4z",
  };
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const p = document.createElementNS(svg.namespaceURI, "path");
  p.setAttribute("d", paths[name]);
  p.setAttribute("fill", name === "tutorial" ? "#000080" : "none");
  p.setAttribute("stroke", "#111");
  p.setAttribute("stroke-width", "1.5");
  svg.append(p);
  return svg;
}
function ib(label, content, fn, attrs = {}) {
  return button(content, fn, {
    class: "icon-btn",
    title: label,
    "aria-label": label,
    ...attrs,
  });
}
const D = createDialogs({
  S,
  T,
  settings,
  openReading,
  update,
  changeSystem,
  chooseSystem,
  status,
  printReading,
  showTutorial: (c, l) => tutorials.open(c, l),
  showLibrary,
});
const tutorials = createTutorials({
  S,
  T,
  settings,
  chooseSystem,
  stop,
  setVerses,
  showCurrent,
  wordButton,
  play,
  renderSettings,
  status,
  getName,
});
function menu(name, items) {
  const wrap = h("div", { class: "menu-wrap" });
  const trigger = button(
    name,
    () => {
      if (menuOpen === wrap) {
        closeMenus();
        return;
      }
      closeMenus();
      const list = h(
        "div",
        { class: "menu-popup", role: "menu" },
        items.map(([label, fn, key, checked]) =>
          button(
            [label, h("small", {}, key || (checked?.() ? "✓" : ""))],
            () => {
              closeMenus();
              fn();
            },
            checked
              ? { role: "menuitemcheckbox", "aria-checked": checked(), "aria-label": label }
              : { role: "menuitem" },
          ),
        ),
      );
      wrap.append(list);
      trigger.setAttribute("aria-expanded", "true");
      menuOpen = wrap;
      list.querySelector("button")?.focus();
    },
    {
      class: "menu-trigger",
      "aria-haspopup": "menu",
      "aria-expanded": "false",
    },
  );
  wrap.append(trigger);
  return wrap;
}
function closeMenus() {
  if (menuOpen) {
    $(".menu-popup", menuOpen)?.remove();
    $(".menu-trigger", menuOpen).setAttribute("aria-expanded", "false");
    menuOpen = null;
  }
}
function makeBand(id, className, content) {
  const band = h("section", {
    class: `band ${className}`,
    "aria-label": id + " toolbar",
    "data-band": id,
  });
  const grip = button("", () => {}, {
    class: "grip",
    title: "Drag to rearrange; double-click to undock",
    "aria-label": "Move " + id + " toolbar",
    ondblclick: () => floatBand(band),
    onpointerdown: () => {
      band.draggable = true;
    },
  });
  band.append(grip, h("div", { class: "band-content" }, content));
  band.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  });
  band.addEventListener("dragend", () => {
    band.draggable = false;
    $$(".drag-over").forEach((e) => e.classList.remove("drag-over"));
  });
  band.addEventListener("dragover", (e) => {
    e.preventDefault();
    band.classList.add("drag-over");
  });
  band.addEventListener("dragleave", () => band.classList.remove("drag-over"));
  band.addEventListener("drop", (e) => {
    e.preventDefault();
    const other = $(`[data-band="${e.dataTransfer.getData("text/plain")}"]`);
    if (other && other !== band && other.parentNode === band.parentNode)
      band.before(other);
    band.classList.remove("drag-over");
  });
  return band;
}
function floatBand(band) {
  if (band.closest(".floating-band")) return;
  const marker = document.createComment("toolbar dock");
  band.before(marker);
  const floating = h("div", { class: "floating-band" });
  const dock = () => {
    marker.replaceWith(band);
    floating.remove();
  };
  const bar = h(
    "div",
    { class: "titlebar" },
    h("span", {}, band.dataset.band + " toolbar"),
    button("↩", dock, { "aria-label": "Dock toolbar" }),
  );
  floating.append(bar, band);
  document.body.append(floating);
  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    const r = floating.getBoundingClientRect(),
      dx = e.clientX - r.left,
      dy = e.clientY - r.top;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = (m) => {
      floating.style.left =
        Math.max(0, Math.min(innerWidth - 150, m.clientX - dx)) + "px";
      floating.style.top =
        Math.max(0, Math.min(innerHeight - 35, m.clientY - dy)) + "px";
    };
    bar.onpointerup = () => (bar.onpointermove = null);
  });
}
function frame() {
  const menuBand = makeBand("File", "band-menu", [
    h(
      "nav",
      { class: "menus", "aria-label": "Application menus" },
      menu("File", [
        ["Open…", D.open, "Ctrl+O"],
        ["Open calendar…", D.calendar],
        ["Open tutorial…", D.tutorial],
        ["Export audio…", () => openAudioExport(S, stop)],
        ["Print…", D.print, "Ctrl+P"],
        ["Customize…", D.customize],
        ["Kaphtziel website", () => location.assign("/")],
      ]),
      menu("Play", [
        ["Play from cursor", () => play("all"), "Space"],
        ["Play to end of verse", () => play("verse")],
        ["Repeat", toggleRepeat],
        ["Play trope group", () => play("group")],
        ["Play word", () => play("word")],
        ["Stop", stop, "Esc"],
      ]),
      menu("View", [
        ["Modern", () => setView("modern")],
        ["STaM", () => setView("stam")],
        ["Tikkun", () => setView("tikkun")],
        ["Transliteration", () => toggleDisplay("translit"), null, () => S.translit],
        ["Phrase highlights", () => toggleDisplay("groups"), null, () => S.groups],
        ["Colored trope symbols", () => toggleDisplay("symbols"), null, () => S.symbols],
        ["Underline special melodies", () => toggleDisplay("special"), null, () => S.special],
        [
          "Larger Hebrew",
          () => update("fontSize", Math.min(44, S.fontSize + 2)),
        ],
        [
          "Smaller Hebrew",
          () => update("fontSize", Math.max(22, S.fontSize - 2)),
        ],
        [
          "Restore toolbar docking",
          () => $$(".floating-band .titlebar button").forEach((b) => b.click()),
        ],
      ]),
      menu("Help", [
        ["Using Trope Studio Retro", D.help],
        ["Melody help", D.melodyHelp],
        ["About Trope Studio Retro", D.about],
      ]),
    ),
    h(
      "div",
      { class: "toolbar-row" },
      ib("Open reading", icon("book"), D.open),
      ib("Open tutorial", icon("tutorial"), D.tutorial),
      ib("Open calendar", icon("calendar"), D.calendar),
      ib("Print reading", icon("print"), D.print),
      ib("Trope library", icon("library"), showLibrary),
    ),
  ]);
  const controls = makeBand("Reading", "band-controls", [
    h(
      "div",
      { class: "toolbar-row", role: "group", "aria-label": "Text display" },
      ...["modern", "stam", "tikkun"].map((v, i) =>
        ib(
          [
            "Modern letters, vowels and trope",
            "STaM scroll letters",
            "Tikkun side by side",
          ][i],
          ["אָ", "א", "א׃"][i],
          () => setView(v),
          {
            class: "icon-btn glyph",
            "data-view": v,
            "aria-pressed": S.view === v,
          },
        ),
      ),
      h("span", { class: "separator" }),
      ib(
        "Display transliteration",
        h("span", { class: "translit-icon" }, "abc"),
        () => toggleDisplay("translit"),
        { "data-toggle": "translit", "aria-pressed": S.translit },
      ),
      ib(
        "Display color codes for trope groups",
        "▧",
        () => toggleDisplay("groups"),
        { "data-toggle": "groups", "aria-pressed": S.groups },
      ),
      ib(
        "Display color codes on trope symbols",
        h("span", { style: { color: "#bd0000" } }, "֑א"),
        () => toggleDisplay("symbols"),
        { "data-toggle": "symbols", "aria-pressed": S.symbols },
      ),
      ib(
        "Underline special melodies",
        h("u", {}, "א"),
        () => toggleDisplay("special"),
        { "data-toggle": "special", "aria-pressed": S.special },
      ),
    ),
    h(
      "div",
      {
        class: "toolbar-row",
        role: "group",
        "aria-label": "Playback controls",
      },
      ib("Play from cursor", "◀", () => play("all"), { id: "play-button" }),
      ib("Play until end of verse", "◀│", () => play("verse")),
      ib("Repeat playback", "↻", toggleRepeat, {
        id: "repeat-button",
        "aria-pressed": false,
      }),
      ib("Play trope group", "◀▤", () => play("group")),
      ib("Play word", "◀א", () => play("word")),
      ib("Stop singing", "■", stop, { id: "stop-button" }),
    ),
  ]);
  const mini = makeBand(
    "Settings",
    "band-settings",
    h("div", { id: "settings-panel" }),
  );
  const w = h(
    "div",
    { class: "window", id: "retro-window" },
    h(
      "header",
      { class: "titlebar", ondblclick: () => w.classList.toggle("maximized") },
      h(
        "span",
        { class: "caption" },
        h("img", { src: BASE + "icon.svg", alt: "" }),
        h("span", { id: "caption" }, "Trope Studio Retro"),
      ),
      h(
        "div",
        { class: "window-buttons" },
        button("_", () => w.classList.toggle("minimized"), {
          "aria-label": "Minimize or restore window",
        }),
        button("□", () => w.classList.toggle("maximized"), {
          "aria-label": "Maximize or restore window",
        }),
        button("?", D.help, { "aria-label": "Help" }),
      ),
    ),
    h("div", { class: "toolbar" }, menuBand, controls, mini),
    h(
      "section",
      {
        class: "study inset",
        id: "study",
        "aria-label": "Reading and lessons",
      },
      h("div", { class: "document loading" }, "Loading reading…"),
    ),
    h(
      "footer",
      { class: "footer" },
      h("div", {
        class: "translation inset",
        id: "translation",
        "aria-label": "Current verse translation",
      }),
      h(
        "div",
        { class: "notation-row" },
        h(
          "div",
          { class: "trope-box inset" },
          h("strong", { id: "trope-name" }, "TROPE STUDIO"),
          h("small", { id: "syllables" }, "Click a word to select it."),
        ),
        h("div", {
          class: "notation inset",
          id: "notation",
          "aria-label": "Current word musical notation",
        }),
      ),
    ),
    h(
      "div",
      { class: "statusbar" },
      h(
        "span",
        { id: "status-text", role: "status", "aria-live": "polite" },
        "Ready",
      ),
      h("span", { id: "status-position" }, ""),
      h("span", {}, h("a", { href: "/" }, "Kaphtziel")),
    ),
  );
  $("#app").replaceChildren(w);
  renderSettings();
  applyColors();
}
function setView(v) {
  update("view", v);
  $$("[data-view]").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.view === v),
  );
}
function toggleDisplay(v) {
  update(v, !S[v]);
  $(`[data-toggle="${v}"]`).setAttribute("aria-pressed", S[v]);
}
function renderSettings() {
  const body = h("div", {
    class: "setting-body",
    role: "tabpanel",
    "aria-label": ["Melody", "Pronunciation/Accent", "Pitch", "Speed/Volume"][
      S.settingTab
    ],
  });
  if (S.settingTab === 0) {
    const available = SYSTEMS.map((s, i) => ({
      value: i,
      label: s.name,
      type: s.type,
    })).filter((s) => s.type === S.type);
    if (S.aux)
      body.append(
        h(
          "div",
          { class: "dual-info" },
          h("div", {}, `${S.type}: ${S.system.name}`),
          h("div", {}, `${S.aux.type}: ${S.aux.name}`),
        ),
        button("Change…", D.melodies),
      );
    else
      body.append(
        select(available, SYSTEMS.indexOf(S.system), (v) => changeSystem(+v), {
          "aria-label": "Melody",
        }),
      );
    body.append(button("Melody Help", D.melodyHelp));
  }
  if (S.settingTab === 1)
    body.append(
      field(
        "Accent:",
        select(
          Object.keys(TT_PHONEMES),
          S.dialect,
          (v) => update("dialect", v),
          { "aria-label": "Pronunciation and accent" },
        ),
      ),
    );
  if (S.settingTab === 2)
    body.append(
      field(
        "Range:",
        select(Object.keys(RANGE), S.range, (v) => update("range", v)),
      ),
      field(
        "Pitch:",
        number(S.pitch, -12, 12, (v) => update("pitch", v), {
          "aria-label": "Pitch in semitones",
        }),
      ),
    );
  if (S.settingTab === 3)
    body.append(
      field(
        "Speed:",
        number(S.speed, 1, 10, (v) => update("speed", v)),
      ),
      field(
        "Volume:",
        number(S.volume, 1, 10, (v) => update("volume", v)),
      ),
      h("small", {}, "5: learning · 10: fluent"),
    );
  $("#settings-panel").replaceChildren(
    tabs(
      ["Melody", "Pronunciation/Accent", "Pitch", "Speed/Vol"],
      S.settingTab,
      (i) => {
        S.settingTab = i;
        renderSettings();
        $("[aria-selected=true]", $("#settings-panel"))?.focus();
      },
    ),
    body,
  );
}
function setVerses(verses) {
  S.verses = verses;
  S.vi = 0;
  S.ui = 0;
  analyseVerses(verses, settings());
  verses.forEach(phraseGroups);
}
async function openReading(index = 17, option = 0, section = 0, custom = null) {
  const token = ++S.navigation;
  stop();
  status("Loading reading…");
  const r = custom ? { name: custom.name, options: [custom] } : READINGS[index],
    o = r?.options[option] || r?.options[0];
  if (!o) return;
  try {
    const sections = section < 0 ? o.sections : [o.sections[section]];
    const verses = await versesFor(sections, o.type);
    if (token !== S.navigation) return;
    S.tutorial = null;
    S.type = typeFor(o.type);
    S.system = chooseSystem(S.type);
    S.aux = o.aux ? chooseSystem(o.aux) : null;
    S.reading = {
      index,
      option,
      section,
      name: r.name,
      optionName: o.name,
      special: o.special,
      note: o.note,
      sections,
      custom,
    };
    setVerses(verses);
    if (!custom) store.set("lastReading", { index, option, section });
    $("#caption").textContent = `Trope Studio Retro - ${r.name}: ${o.name}`;
    document.title = `${r.name} · Trope Studio Retro`;
    renderSettings();
    renderDocument();
    showCurrent();
    status("Ready — double-click a word to chant.");
  } catch (e) {
    status("Reading could not be opened.");
    message("Open reading", e.message);
  }
}
function heading() {
  const r = S.reading;
  return h(
    "header",
    { class: "reading-heading" },
    h("h1", {}, `[${r.name}: ${r.optionName}]`),
    r.special ? h("div", { class: "occasion" }, `[${r.special}]`) : null,
    h(
      "div",
      { class: "book" },
      [...new Set(S.verses.map((v) => bookInfo(v.book)?.name))].join(" · "),
    ),
    h(
      "div",
      { class: "section-label" },
      r.sections.length === 1
        ? `${r.sections[0][0]} · ${refText(r.sections[0])}`
        : "Complete reading",
    ),
  );
}
function pointedText(U) {
  const out = h("span", { class: "word-text" });
  U.unit.words.forEach((w, wi) => {
    let li = 0;
    const clusters =
      w.text.match(
        /[א-ת][\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]*|[^א-ת]/gu,
      ) || [];
    for (const cluster of clusters) {
      if (!/^[א-ת]/u.test(cluster)) {
        out.append(cluster);
        continue;
      }
      const analysis = U.an.letters.find((x) => x.wi === wi && x.li === li++);
      out.append(shapedLetter(cluster, analysis, S.symbols));
    }
    out.append(w.maqaf ? "־" : w.sofPasuq ? "׃" : w.paseq ? " ׀" : "");
  });
  return out;
}
function phraseColorGroup(unit) {
  return unit.group === "ETNACHTA" ? 0 : unit.group === "SILLUQ" ? 1 : unit.group?.startsWith("ZAKEF") ? 2 : 3;
}
function wordButton(vi, ui, stam = false, hide = false) {
  const V = S.verses[vi],
    U = V.units[ui],
    g = phraseColorGroup(U);
  const text = unitText(U);
  const b = button([], () => selectWord(vi, ui), {
    class: `word group${g}${specialVerse(V) ? " special" : ""}`,
    "data-vi": vi,
    "data-ui": ui,
    lang: "he",
    dir: "rtl",
    "aria-label": hide
      ? "Hidden trope — play to reveal"
      : `${text} · ${V.book === "TUT" ? "Exercise" : V.ch + ":" + V.v}`,
    "aria-pressed": false,
    ondblclick: () => play("word", { vi, ui }),
    onkeydown: (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        selectWord(vi, ui);
        play("word", { vi, ui });
      }
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        const all = S.verses.flatMap((v, i) => v.units.map((_, j) => [i, j])),
          index = all.findIndex(([i, j]) => i === vi && j === ui),
          next = all[index + (e.key === "ArrowLeft" ? 1 : -1)];
        if (next) {
          selectWord(...next);
          $(`.word[data-vi="${next[0]}"][data-ui="${next[1]}"]`)?.focus();
        }
      }
    },
  });
  if (ui === 0 && V.book !== "TUT") {
    if (vi === 0 || S.verses[vi - 1].ch !== V.ch)
      b.append(h("span", { class: "chapter-number", dir: "ltr" }, `(${V.ch})`));
    b.append(h("span", { class: "verse-number", dir: "ltr" }, V.v));
  }
  b.append(
    hide
      ? h(
          "span",
          { class: "word-text" },
          text
            .replace(/[א-ת]/g, "□")
            .replace(/[\u05B0-\u05BC\u05C1\u05C2\u05C7]/g, ""),
        )
      : stam
        ? h(
            "span",
            { class: "word-text" },
            HEB.stripMarks(text, { vowels: false, tropes: false }),
          )
        : pointedText(U),
  );
  if (S.translit && !hide) {
    const pronunciation = h("span", {
      class: "transliteration",
      lang: "he-Latn",
      dir: "ltr",
    });
    U.translit.forEach((syllable, i) => {
      if (i) pronunciation.append("-");
      const text = syllable.pre.concat([syllable.text]).join("-");
      pronunciation.append(syllable.stress ? h("b", {}, text) : text);
    });
    b.classList.add("transliterated");
    b.setAttribute("aria-label", `${b.getAttribute("aria-label")} · ${pronunciation.textContent}`);
    b.append(pronunciation);
  }
  return b;
}
function renderDocument() {
  if (S.tutorial) {
    tutorials.render();
    return;
  }
  if (!S.reading) return;
  const perLine = S.translit && S.view === "tikkun"
      ? Math.max(1, Math.min(3, Math.floor(innerWidth / 360)))
      : innerWidth <= 540 ? (S.view === "tikkun" ? 3 : 4) : 7,
    panelWords = perLine * (S.translit ? 21 : 42);
  const flat = S.verses.flatMap((v, vi) =>
    v.units.map((_, ui) => ({ vi, ui })),
  );
  const doc = h("div", { class: "document", id: "document" }),
    text = h("div", {
      class: `reading-text ${S.groups ? "phrase-colors" : ""} ${S.special ? "special-lines" : ""}`,
      style: { "--hebrew-size": S.fontSize + "px" },
    });
  doc.append(heading(), text);
  for (let start = 0; start < flat.length; start += panelWords) {
    const panel = h("section", {
      class: `scroll-panel${S.translit ? " with-transliteration" : ""}`,
      "aria-label": "Scroll panel " + (start / panelWords + 1),
    });
    const end = Math.min(flat.length, start + panelWords);
    for (let i = start; i < end; i += perLine) {
      const line = flat.slice(i, Math.min(i + perLine, end));
      const makeLine = (stam) =>
        h(
          "div",
          { class: "hebrew-line " + (stam ? "stam" : "pointed") },
          line.map(({ vi, ui }) => wordButton(vi, ui, stam)),
        );
      panel.append(
        S.view === "tikkun"
          ? h("div", { class: "tikkun-row" }, makeLine(true), makeLine(false))
          : makeLine(S.view === "stam"),
      );
    }
    panel.append(
      h("div", { class: "panel-number" }, `— ${start / panelWords + 1} —`),
    );
    text.append(panel);
  }
  $("#study").replaceChildren(doc);
  showCurrent();
}
function selectWord(vi, ui, follow = false) {
  if (!S.verses[vi]?.units[ui]) return;
  S.vi = vi;
  S.ui = ui;
  showCurrent();
  if (follow) {
    const b = $(`.word[data-vi="${vi}"][data-ui="${ui}"]`),
      container = b?.closest(".document,.tutorial-example");
    if (b && container) {
      const r = b.getBoundingClientRect(),
        c = container.getBoundingClientRect();
      if (r.top < c.top + 12 || r.bottom > c.bottom - 12)
        b.scrollIntoView({ block: "center", inline: "nearest" });
    }
  }
}
function showCurrent() {
  const V = S.verses[S.vi],
    U = V?.units[S.ui];
  if (!U) return;
  $$(".word.current").forEach((b) => {
    b.classList.remove("current");
    b.setAttribute("aria-pressed", "false");
  });
  $$(`.word[data-vi="${S.vi}"][data-ui="${S.ui}"]`).forEach((b) => {
    b.classList.add("current");
    b.setAttribute("aria-pressed", "true");
  });
  const tropeName = $("#trope-name");
  tropeName.style.backgroundColor = S.groups && !S.tutorial?.hidden ? `var(--group${phraseColorGroup(U)})` : "";
  if (S.tutorial?.hidden) {
    tropeName.textContent = "RECALL";
    $("#syllables").textContent = "Play to reveal";
    $("#notation").replaceChildren();
    $("#translation").textContent = S.tutorial.lesson.name;
    $("#translation").title = S.tutorial.lesson.name;
    $("#status-position").textContent = "Tutorial";
    return;
  }
  const sys = systemFor(S.vi),
    ids = [
      ...new Set(
        U.an.events
          .filter((e) => e.id && !e.pause)
          .map((e) => getName(e.id, sys)),
      ),
    ];
  tropeName.textContent = ids.join(" / ") || "RECITATION";
  $("#syllables").textContent = U.translit
    .map((x) => x.pre.concat([x.text]).join("-"))
    .join(" · ");
  const translation =
    (V.book === "TUT" ? "" : `${V.ch}:${String(V.v).padStart(2, "0")}  `) +
    (V.translation ||
      (V.book === "TUT"
        ? "Tutorial example"
        : "Translation is not included for this verse."));
  $("#translation").textContent = translation;
  $("#translation").title = translation;
  $("#status-position").textContent =
    V.book === "TUT" ? "Tutorial" : `${bookInfo(V.book)?.name} ${V.ch}:${V.v}`;
  const per = notesFor(S.verses, S.vi, S.ui, settings(), sys),
    notes = [];
  per.forEach((arr, k) =>
    arr.forEach((n, j) => {
      const l = U.translit[k];
      notes.push({
        ...n,
        lyric: j === 0 && l ? l.pre.concat([l.text]).join("-") : "",
        stress: l?.stress,
      });
    }),
  );
  $("#notation").replaceChildren(
    NOTATION.render(notes, {
      flats: sys.key?.includes("F"),
      title: ids.join(" / "),
    }),
  );
}
function play(mode = "all", start = { vi: S.vi, ui: S.ui }, repeating = false) {
  if (!S.verses.length) return;
  if (S.tutorial?.hidden) {
    S.tutorial.hidden = false;
    tutorials.render();
  }
  S.playMode = mode;
  if (!repeating) S.start = { ...start };
  try {
    T.ensure();
    T.setVolume(S.volume / 10);
    const items = makeTimeline(S.verses, settings(), start, mode, systemFor);
    T.play(items, { tone: false });
    $("#play-button").setAttribute("aria-pressed", "true");
    status(S.repeat ? "Chanting · repeat on" : "Chanting…");
  } catch (e) {
    stop();
    message("Playback", e.message || "Audio is unavailable in this browser.");
  }
}
function stop() {
  S.repeat = false;
  T.stop(true);
  $("#repeat-button")?.setAttribute("aria-pressed", "false");
  $("#play-button")?.setAttribute("aria-pressed", "false");
  if ($("#status-text")) status("Ready");
}
function toggleRepeat() {
  S.repeat = !S.repeat;
  $("#repeat-button").setAttribute("aria-pressed", S.repeat);
  if (S.repeat && !T.playing) play(S.playMode);
  status(S.repeat ? "Repeat on" : "Repeat off");
}
T.onUnit = (vi, ui) => selectWord(vi, ui, true);
T.onEnd = () => {
  if (S.repeat) play(S.playMode, S.start, true);
  else {
    $("#play-button").setAttribute("aria-pressed", "false");
    status("Ready");
  }
};
function showLibrary() {
  D.library();
}
function printReading(opts) {
  stop();
  $$(".print-only").forEach((e) => e.remove());
  const output = h("div", {
    class: `print-only ${opts.orientation} ${S.groups ? "phrase-colors" : ""} ${S.special ? "special-lines" : ""}`,
  });
  let panels;
  if (S.tutorial) panels = [$(".tutorial-layout").cloneNode(true)];
  else panels = $$(".scroll-panel").map((p) => p.cloneNode(true));
  const selected = panels
    .map((p, i) => ({ p, n: i + 1 }))
    .filter(
      ({ n }) =>
        (opts.all || (n >= opts.from && n <= opts.to)) &&
        (opts.pages === "all" || n % 2 === (opts.pages === "odd" ? 1 : 0)),
    );
  if (!selected.length) {
    message("Print", "No pages match the selected range.");
    return;
  }
  for (let copy = 0; copy < opts.copies; copy++)
    for (const { p, n } of selected) {
      const page = h(
        "article",
        { class: "print-page" },
        S.tutorial ? h("h1", {}, S.tutorial.lesson.name) : heading(),
        p.cloneNode(true),
        h("small", {}, `Trope Studio Retro · Page ${n}`),
      );
      $$("button", page).forEach((b) => {
        b.removeAttribute("aria-pressed");
        b.classList.remove("current");
        b.setAttribute("tabindex", "-1");
      });
      output.append(page);
    }
  const style = h(
    "style",
    {},
    `@page {size: ${opts.orientation}; margin: 10mm}`,
  );
  output.append(style);
  document.body.append(output);
  window.print();
}
document.addEventListener("pointerdown", (e) => {
  if (menuOpen && !menuOpen.contains(e.target)) closeMenus();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenus();
    stop();
    return;
  }
  if (document.querySelector("dialog[open]")) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "o") {
    e.preventDefault();
    D.open();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
    e.preventDefault();
    D.print();
    return;
  }
  if (e.code === "Space" && !e.target.closest("input,select,textarea,button")) {
    e.preventDefault();
    T.playing ? stop() : play();
  }
});
let lastNarrow = innerWidth <= 540;
window.addEventListener("resize", () => {
  const narrow = innerWidth <= 540;
  if (narrow !== lastNarrow) {
    lastNarrow = narrow;
    renderDocument();
  }
});
window.addEventListener("pagehide", () => T.stop(true));
S.system = chooseSystem("Torah");
frame();
const last = store.get("lastReading", { index: 17, option: 0, section: 0 });
openReading(last.index, last.option, last.section);

