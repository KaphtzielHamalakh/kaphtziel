import { $, h, button, box, field, number, message } from "./ui.js";
import { BASE } from "./model.js";
import {
  legacyWords,
  decodeLegacyWord,
  LEGACY_LESSON_ALIASES,
  exerciseGroups,
} from "./legacy.js";
export function createTutorials(api) {
  const {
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
  } = api;
  let data = null;
  async function load() {
    if (data) return data;
    const files = ["training", "legacy-lessons", "legacy-exercises"];
    const d = await Promise.all(
      files.map(async (n) => {
        const r = await fetch(BASE + "data/" + n + ".json");
        if (!r.ok)
          throw new Error("The tutorial could not load. Please try again.");
        return r.json();
      }),
    );
    data = Object.fromEntries(files.map((n, i) => [n, d[i]]));
    return data;
  }
  async function open(course, index) {
    const token = ++S.navigation;
    stop();
    try {
      await load();
      if (token !== S.navigation) return;
      const catalog = data.training[course],
        lesson = catalog.lessons[index];
      S.type = lesson.type;
      S.system = chooseSystem(S.type);
      S.aux = null;
      S.tutorial = {
        course,
        index,
        lesson,
        example: 0,
        hidden: lesson.twoline === "TRUE",
        groups: [],
      };
      const raw = data["legacy-exercises"][lesson.r1?.toLowerCase()] || "";
      S.tutorial.groups = exerciseGroups(raw, lesson);
      prepareExample();
      $("#caption").textContent =
        `Trope Studio Retro - ${catalog.name}: ${lesson.name}`;
      document.title = lesson.name + " · Trope Studio Retro";
      renderSettings();
      render();
      showCurrent();
      status(
        `${catalog.name} · Step ${index + 1} of ${catalog.lessons.length}`,
      );
    } catch (e) {
      message("Tutorial", e.message);
    }
  }
  function prepareExample() {
    const t = S.tutorial,
      names = Object.entries(TT_NAMES[S.system.encoding]).map(([id, v]) => ({
        id,
        hebrew_translit: v[1],
      }));
    const raw = t.groups[t.example] || "",
      decoded = legacyWords(raw, names, S.system),
      words = decoded.map((w) => w.text);
    setVerses(
      words.length
        ? [
            {
              book: "TUT",
              ch: 1,
              v: 1,
              words,
              legacyWords: decoded.map(w => w.legacy),
              translation: t.lesson.name,
              flags: {},
            },
          ]
        : [],
    );
  }
  function nextExample() {
    T.stop(true);
    const t = S.tutorial;
    t.example = (t.example + 1) % t.groups.length;
    t.hidden = t.lesson.twoline === "TRUE";
    prepareExample();
    render();
    showCurrent();
  }
  function resolve(text, depth = 0) {
    if (depth > 3) return [text];
    return text.split(/(%[^%]+%)/g).map((p) => {
      if (!p.startsWith("%") || !p.endsWith("%")) return p;
      const key = p.slice(1, -1);
      if (key.startsWith("HEB_CHARS_")) {
        const v = TT_NAMES[S.system.encoding]?.[key.slice(10)];
        return h(
          "span",
          {
            lang: "he",
            dir: "rtl",
            style: { fontFamily: "Hebrew", fontSize: "24px" },
          },
          v ? decodeLegacyWord(v[1]).text : key.slice(10),
        );
      }
      if (key.startsWith("NOTE_"))
        return h(
          "span",
          {},
          resolve(S.system.notes[key.slice(5)] || "", depth + 1),
        );
      return getName(key === "SOF_PASUK" ? "SILLUQ" : key, S.system);
    });
  }
  function render() {
    const t = S.tutorial;
    if (!t || !data) return;
    const catalog = data.training[t.course],
      lesson = t.lesson;
    const runs =
      data["legacy-lessons"][
        LEGACY_LESSON_ALIASES[lesson.l1?.toLowerCase()] ||
          lesson.l1?.toLowerCase()
      ] || [];
    const hasExample = !!S.verses.length;
    const article = h(
      "article",
      { class: "lesson-article", tabindex: 0, "aria-label": lesson.name },
      runs.length
        ? runs.map((r) =>
            r.break
              ? h("br")
              : r.image
                ? h("img", {
                    src: BASE + r.image.replace(/^\//, ""),
                    alt: "Illustration from the original lesson",
                  })
                : h(
                    "span",
                    {
                      class:
                        r.font === "TGBTrope"
                          ? "legacy-font"
                          : r.size >= 30
                            ? "lesson-heading"
                            : "",
                      style: {
                        fontWeight: r.bold ? "bold" : "normal",
                        fontStyle: r.italic ? "italic" : "normal",
                      },
                    },
                    resolve(r.text),
                  ),
          )
        : h("h2", {}, lesson.name),
    );
    const left = h(
      "section",
      { class: "lesson-side" },
      article,
      box(
        "Lesson navigator",
        h(
          "div",
          { class: "lesson-controls" },
          button("◀ Previous", () => open(t.course, t.index - 1), {
            disabled: !t.index,
          }),
          button("Next ▶", () => open(t.course, t.index + 1), {
            disabled: t.index === catalog.lessons.length - 1,
          }),
          h(
            "span",
            { class: "lesson-counter" },
            `${t.index + 1} / ${catalog.lessons.length}`,
          ),
        ),
      ),
    );
    const layout = h(
      "div",
      { class: "tutorial-layout " + (!hasExample ? "lesson-only" : "") },
      left,
    );
    if (hasExample) {
      const examples = h(
        "div",
        {
          class: `tutorial-example ${S.groups ? "phrase-colors" : ""} ${S.special ? "special-lines" : ""}`,
          "aria-label": "Hebrew exercise",
        },
        S.verses.flatMap((v, vi) =>
          v.units.map((_, ui) => wordButton(vi, ui, false, t.hidden)),
        ),
      );
      layout.append(
        h(
          "section",
          { class: "example-side" },
          examples,
          box(
            "Exercise controls",
            h(
              "div",
              { class: "lesson-controls" },
              button("◀ Play", () => {
                t.hidden = false;
                render();
                play("all", { vi: 0, ui: 0 });
              }),
              button("Stop singing", stop),
              t.groups.length > 1 ? button("Next exercise", nextExample) : null,
              t.groups.length > 1
                ? field(
                    "Example:",
                    number(t.example + 1, 1, t.groups.length, (v) => {
                      T.stop(true);
                      t.example = v - 1;
                      t.hidden = lesson.twoline === "TRUE";
                      prepareExample();
                      render();
                    }),
                  )
                : null,
            ),
          ),
        ),
      );
    }
    $("#study").replaceChildren(layout);
    if (hasExample) showCurrent();
    else {
      $("#trope-name").textContent = "TUTORIAL";
      $("#syllables").textContent = lesson.name;
      $("#translation").textContent = catalog.name + " — " + lesson.name;
      $("#notation").replaceChildren();
      $("#status-position").textContent = "Lesson";
    }
  }
  function refresh() {
    const vi = S.vi, ui = S.ui;
    prepareExample();
    S.vi = Math.min(vi, Math.max(0, S.verses.length - 1));
    S.ui = Math.min(ui, Math.max(0, (S.verses[S.vi]?.units.length || 1) - 1));
    render();
  }
  return { open, render, refresh };
}
