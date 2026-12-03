import {
  $,
  $$,
  h,
  button,
  field,
  select,
  number,
  check,
  radio,
  box,
  row,
  tabs,
  dialog,
  message,
  store,
} from "./ui.js";
import {
  BASE,
  BOOKS,
  READINGS,
  SYSTEMS,
  HDate,
  RANGE,
  DEFAULT_COLORS,
  COLOR_LABELS,
  refText,
  typeFor,
  validSection,
  yearReadings,
  calendarMonth,
  calendarRange,
  readingForEvent,
  eventsForDate,
  optionsFor,
  getName,
  applyLegacyOverrides,
} from "./model.js";
import { decodeLegacyWord } from "./legacy.js";

export function createDialogs(api) {
  const {
    S,
    T,
    settings,
    openReading,
    update,
    changeSystem,
    chooseSystem,
    status,
    printReading,
    showTutorial,
  } = api;
  let year = store.get("year", new HDate().getFullYear()),
    il = store.get("israel", false),
    triennial = store.get("triennial", false),
    cycle = store.get("cycle", 1);
  const saveLocation = () => {
    store.set("year", year);
    store.set("israel", il);
    store.set("triennial", triennial);
    store.set("cycle", cycle);
  };
  function help() {
    message(
      "Using Trope Studio Retro",
      "Open a reading with the book button or File → Open. Click a Hebrew word to select it; double-click it or press Enter to chant it. The arrow keys move the word cursor. Space starts or stops playback when the reading pane has focus; Escape stops singing.\n\nThe six playback buttons play from the cursor, finish the verse, repeat, play a trope group, play one word, and stop. Change melody, accent, pitch, speed or volume in the tabs at the upper right. Changes during playback apply from the current word.\n\nModern includes vowels and trope. STaM shows consonants; Tikkun puts the scroll text on the left and pointed text on the right. Smaller shva and qamatz marks indicate shva nach and qamatz qatan. Choose View → Transliteration or the abc button to show pronunciation beneath every word, with stressed syllables in bold. It follows your selected accent and is saved between visits. Recall exercises keep transliteration hidden until you play to reveal the answer.\n\nView → Colored trope symbols toggles the trope marks' colors: red for major pauses, orange for other phrase endings, and green for connecting tropes. View → Phrase highlights adds matching backgrounds to Hebrew, transliteration, and the selected trope name. These can be combined with transliteration and special-passage underlines; change the colors in File → Customize.\n\nDrag a toolbar grip to reorder the bands. Double-click a grip to undock it; the return arrow docks it again. Drag a floating toolbar by its title bar. The window can be resized at its lower-right corner on a desktop.\n\nFile → Export audio lets you choose a verse range, melody, accent, voice range, pitch, speed and volume. Choose WAV or MP3, create and preview the file, then download it. The export settings do not change your reading settings.\n\nPrint uses the current text view, including transliteration when enabled. Study panels contain 42 lines, or 21 with transliteration to leave room for pronunciation. These study lines are not the exact layout of every handwritten Torah scroll.",
    );
  }
  function about() {
    dialog(
      "About Trope Studio Retro",
      h(
        "div",
        { class: "message" },
        h("h2", {}, "Trope Studio Retro"),
        h(
          "p",
          {},
          "A classic Windows-style cantillation study room for Kaphtziel.",
        ),
        h(
          "p",
          {},
          "Based on the supplied Trope Studio 4.5 Mac app, with the original tutorial lessons, reading catalog, 53 melody systems and seven pronunciation profiles.",
        ),
        h(
          "p",
          {},
          "Voice synthesis and your saved settings run in your browser.",
        ),
        h(
          "a",
          { href: BASE + "LICENSES.md", target: "_blank", rel: "noopener" },
          "Sources and acknowledgments",
        ),
      ),
      [{ text: "OK", primary: true, action: (c) => c() }],
    );
  }
  function melodyHelp() {
    dialog(
      "Melody Help",
      h(
        "div",
        { class: "melody-list" },
        SYSTEMS.map((s) =>
          h(
            "section",
            {},
            h("h3", {}, `${s.type} — ${s.name}`),
            h(
              "p",
              {},
              s.description ||
                "This melody is included in the original Trope Studio catalog.",
            ),
          ),
        ),
      ),
      [{ text: "Close", action: (c) => c() }],
    );
  }
  function melodies() {
    let main = SYSTEMS.indexOf(S.system),
      aux = SYSTEMS.indexOf(S.aux);
    const choices = (type) =>
      SYSTEMS.map((s, i) => ({ value: i, label: s.name, type: s.type })).filter(
        (s) => s.type === type,
      );
    dialog(
      "Select melodies",
      h(
        "div",
        { class: "message" },
        field(
          `Main melody — ${S.type}:`,
          select(choices(S.type), main, (v) => (main = +v)),
        ),
        S.aux
          ? field(
              `Secondary melody — ${S.aux.type}:`,
              select(choices(S.aux.type), aux, (v) => (aux = +v)),
            )
          : null,
        h(
          "p",
          { class: "note" },
          S.reading?.note || "The selected melody applies to this reading.",
        ),
      ),
      [
        {
          text: "OK",
          primary: true,
          action: (c) => {
            changeSystem(main);
            if (aux >= 0) changeSystem(aux, true);
            c();
          },
        },
        { text: "Cancel", action: (c) => c() },
        { text: "Melody Help", action: () => melodyHelp() },
      ],
    );
  }
  function customize() {
    let colors = [...S.colors],
      elision = S.elision;
    const content = h("div");
    const palette = [
      ["Black", "#000000"],
      ["White", "#ffffff"],
      ["Gray", "#c0c0c0"],
      ["Silver blue", "#e2e9f6"],
      ["Pale green", "#e3eedc"],
      ["Pale gold", "#fff0c9"],
      ["Pale lilac", "#eedff1"],
      ["Red", "#c00000"],
      ["Orange", "#cc6900"],
      ["Green", "#008000"],
      ["Blue", "#0000ff"],
      ["Navy", "#000080"],
      ["Magenta", "#800080"],
      ["Yellow", "#ffff00"],
      ["Teal", "#008080"],
    ];
    const render = () => {
      content.replaceChildren(
        box(
          "Display colors",
          h(
            "div",
            { class: "color-grid" },
            COLOR_LABELS.map((label, i) =>
              field(
                label,
                select(
                  palette.map(([label, value]) => ({ label, value })),
                  colors[i],
                  (v) => (colors[i] = v),
                ),
              ),
            ),
          ),
        ),
        button("Restore original colors", () => {
          colors = [...DEFAULT_COLORS];
          render();
        }),
        box(
          "Melody smoothing",
          check("Enable Elision", elision, (v) => (elision = v)),
          h(
            "p",
            { class: "note" },
            "Smooth a connected phrase by carrying an unused opening note onto the preceding connective trope when the next word is stressed on its first syllable.",
          ),
        ),
      );
    };
    render();
    dialog("Customize", content, [
      {
        text: "OK",
        primary: true,
        action: (c) => {
          update("colors", colors);
          update("elision", elision);
          c();
        },
      },
      { text: "Cancel", action: (c) => c() },
    ]);
  }
  function open(initial) {
    let index = Number.isInteger(initial) ? initial : (S.reading?.index ?? 17);
    if (index < 0 || index >= READINGS.length || index === 77) index = 17;
    let tab = index >= 61 ? 1 : 0,
      selection = { Torah: 0, Maftir: 0, Haftarah: 0, Other: 0 },
      chosenType = "Torah",
      section = 0;
    const content = h("div");
    let popup;
    const rangeContainer = h("div");
    function available(type) {
      if (type === "Other")
        return READINGS[index].options
          .map((o, i) => ({ ...o, index: i }))
          .filter(
            (o) =>
              !["Torah", "Maftir", "Haftarah", "HiHoliday"].includes(o.type),
          );
      return optionsFor(READINGS[index], type, triennial, cycle);
    }
    function chosen(type = chosenType) {
      const opts = available(type);
      return opts.find((o) => o.index === selection[type]) || opts[0];
    }
    function pick(i) {
      index = i;
      selection = { Torah: 0, Maftir: 0, Haftarah: 0, Other: 0 };
      chosenType = i >= 78 ? "Other" : "Torah";
      section = 0;
      render();
    }
    function doOpen(type = chosenType) {
      const o = chosen(type);
      if (!o) {
        message("Open reading", "Select an available reading first.");
        return;
      }
      popup.close();
      const selectedSection = type === chosenType && section < o.sections.length ? section : 0;
      openReading(index, o.index, selectedSection);
    }
    function renderRanges() {
      const o = chosen();
      rangeContainer.replaceChildren(
        field(
          "Passage:",
          select(
            o
              ? [
                  ...o.sections.map((s, i) => ({
                    value: i,
                    label: `${s[0]} — ${refText(s)}`,
                  })),
                  ...(o.sections.length > 1
                    ? [{ value: -1, label: "Whole reading" }]
                    : []),
                ]
              : [],
            section,
            (v) => (section = +v),
            { "aria-label": "Passage section" },
          ),
        ),
        h(
          "p",
          { class: "note" },
          o?.note ||
            o?.special ||
            "Select a reading option, then a section or the whole reading.",
        ),
      );
      if (o && (section >= o.sections.length || section < -1)) section = 0;
    }
    function render() {
      content.replaceChildren(
        h(
          "div",
          { class: "dialog-header" },
          h("strong", {}, "Select a reading"),
          h(
            "div",
            { class: "date-display" },
            new Date().toLocaleDateString(undefined, {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
            h("br"),
            new HDate().render("ashkenazi"),
          ),
          button("Calendar…", () =>
            calendar((i) => {
              popup.close();
              open(i);
            }),
          ),
        ),
        tabs(
          ["Shabbat & Mon./Thu.", "Holiday & special", "Custom readings"],
          tab,
          (i) => {
            tab = i;
            render();
          },
        ),
      );
      const pane = h("div", { class: "dialog-tab-content" });
      content.append(pane);
      if (tab === 2) {
        customPane(pane, () => popup.close());
        return;
      }
      if (tab === 0) {
        const enabled = yearReadings(year, il),
          groups = [
            ["Bereishis", 0, 11],
            ["Shemos", 12, 23],
            ["Vayikra", 24, 36],
            ["Bamidbar", 37, 48],
            ["Devarim", 49, 57],
          ];
        pane.append(
          h(
            "div",
            { class: "late-parsha" },
            [58, 59, 60].map((i) =>
              radio(
                READINGS[i].name,
                "parsha",
                i,
                index === i,
                pick,
                !enabled.has(i),
              ),
            ),
          ),
          h(
            "div",
            { class: "parsha-grid" },
            groups.map(([name, from, to]) =>
              box(
                name,
                READINGS.slice(from, to + 1).map((r, j) =>
                  radio(
                    r.name,
                    "parsha",
                    from + j,
                    index === from + j,
                    pick,
                    !enabled.has(from + j),
                  ),
                ),
              ),
            ),
          ),
          h(
            "p",
            { class: "note" },
            "Single and combined portions are enabled for the selected Hebrew year and location.",
          ),
        );
      } else
        pane.append(
          h(
            "div",
            { class: "holiday-grid" },
            READINGS.slice(61)
              .map((r, j) => ({ r, i: j + 61 }))
              .filter((x) => x.i !== 77)
              .map(({ r, i }) =>
                radio(r.name, "holiday", i, index === i, pick),
              ),
          ),
        );
      pane.append(
        h(
          "div",
          { class: "year-row row" },
          field(
            "Get readings for year:",
            number(
              year,
              5000,
              6500,
              (v) => {
                year = v;
                saveLocation();
                render();
              },
              { "aria-label": "Hebrew reading year" },
            ),
          ),
          h(
            "span",
            {},
            `(${new HDate(1, 7, year).greg().getFullYear()}/${new HDate(1, 6, year).greg().getFullYear()})`,
          ),
          radio("Diaspora", "location", false, !il, (v) => {
            il = v;
            saveLocation();
            render();
          }),
          radio("Israel", "location", true, il, (v) => {
            il = v;
            saveLocation();
            render();
          }),
          check("Use triennial Torah cycle", triennial, (v) => {
            triennial = v;
            saveLocation();
            render();
          }),
          field(
            `Cycle for ${year}:`,
            number(
              cycle,
              1,
              3,
              (v) => {
                cycle = v;
                saveLocation();
                render();
              },
              { disabled: !triennial },
            ),
          ),
        ),
      );
      const lists = h("div", { class: "reading-options" });
      ["Torah", "Maftir", "Haftarah"].forEach((type) => {
        const opts = available(type),
          o = chosen(type);
        selection[type] = o?.index;
        const list = select(
          opts.map((o) => ({ value: o.index, label: o.name })),
          o?.index,
          (v) => {
            selection[type] = +v;
            chosenType = type;
            section = 0;
            renderRanges();
          },
          { size: 5, "aria-label": type + " options", disabled: !opts.length },
        );
        list.addEventListener("focus", () => {
          if (chosenType !== type && opts.length) {
            chosenType = type;
            section = 0;
            renderRanges();
          }
        });
        lists.append(box(type + " options", list));
      });
      pane.append(lists);
      const other = available("Other");
      if (other.length) {
        if (!other.some((o) => o.index === selection.Other))
          selection.Other = other[0].index;
        chosenType = "Other";
      }
      if (!chosen())
        chosenType =
          ["Torah", "Haftarah", "Maftir", "Other"].find(
            (t) => available(t).length,
          ) || "Torah";
      renderRanges();
      pane.append(
        h(
          "div",
          { class: "reading-bottom" },
          box(
            "Other readings / selected passage",
            other.length
              ? select(
                  other.map((o) => ({ value: o.index, label: o.name })),
                  selection.Other,
                  (v) => {
                    selection.Other = +v;
                    chosenType = "Other";
                    section = 0;
                    renderRanges();
                  },
                  { "aria-label": "Other readings" },
                )
              : null,
            rangeContainer,
          ),
          h(
            "div",
            { class: "reading-open-actions" },
            button("Open Torah Portion", () => doOpen("Torah"), {
              disabled: !available("Torah").length,
            }),
            button("Open Haftarah", () => doOpen("Haftarah"), {
              disabled: !available("Haftarah").length,
            }),
            button("Open Reading", () => doOpen()),
          ),
        ),
      );
    }
    render();
    popup = dialog(
      "Open reading",
      content,
      [
        { text: "Cancel", action: (c) => c() },
        { text: "Help", action: () => help() },
      ],
      "reading-dialog",
    );
  }
  function customPane(pane, close) {
    let saved = store.get("customReadings", []),
      name = "",
      type = "Torah",
      rows = Array(8).fill(null),
      editing = -1;
    const content = h("div"),
      error = h("div", { class: "error", role: "alert" }),
      nameInput = h("input", {
        type: "text",
        list: "custom-reading-names",
        placeholder: "Name this reading",
        "aria-label": "Custom reading name",
        oninput: (e) => {
          name = e.target.value;
          if (saved.some(reading => reading.name === name)) load();
        },
      });
    const labels = () =>
      type === "Torah"
        ? [
            "Kohen",
            "Levi",
            "Shlishi",
            "Revi'i",
            "Chamishi",
            "Shishi",
            "Shvi'i",
            "Maftir",
          ]
        : type === "Haftarah"
          ? ["Part 1", "Part 2", "Part 3", "Part 4"]
          : ["Part 1", "Part 2", "Part 3", "Part 4"];
    function collect() {
      const sections = rows.slice(0, labels().length).filter(Boolean);
      if (!name.trim())
        throw new Error("Enter a name for this custom reading.");
      if (!sections.length)
        throw new Error("Add at least one passage with Edit.");
      sections.forEach(validSection);
      return { name: name.trim(), type, sections };
    }
    function load() {
      const chosen = saved.find((x) => x.name === nameInput.value);
      name = nameInput.value;
      if (chosen) {
        type = chosen.type;
        rows = Array(8).fill(null);
        chosen.sections.forEach((s, i) => {
          const slot = labels().indexOf(s[0]);
          rows[slot < 0 ? i : slot] = s;
        });
        editing = -1;
        render();
      }
    }
    nameInput.addEventListener("change", load);
    function render() {
      $$('input[name="custom-type"]', pane).forEach(input => {
        input.checked = input.value === type;
      });
      content.replaceChildren(
        h(
          "div",
          { class: "custom-rows" },
          labels().map((label, i) =>
            h(
              "div",
              { class: "custom-row" },
              h("span", {}, label),
              h("input", {
                readonly: true,
                value: rows[i] ? refText(rows[i]) : "",
                "aria-label": label + " reading",
              }),
              button("Edit", () => {
                editing = i;
                render();
              }),
              button(
                "Clear",
                () => {
                  rows[i] = null;
                  editing = -1;
                  render();
                },
                { disabled: !rows[i] },
              ),
            ),
          ),
        ),
      );
      if (editing >= 0) {
        const i = editing,
          initial = rows[i] || [labels()[i], "GEN", 1, 1, 1, 1];
        let [label, b, c, v, ec, ev] = initial;
        const editor = box("Edit " + labels()[i] + " reading");
        const err = h("div", { class: "error", role: "alert" });
        const values = h("div");
        const draw = () => {
          values.replaceChildren(
            row(
              field(
                "Select book:",
                select(
                  BOOKS.map((b) => ({ value: b.code, label: b.name })),
                  b,
                  (x) => {
                    b = x;
                    c = ec = v = ev = 1;
                    draw();
                  },
                ),
              ),
            ),
            row(
              field(
                "Starting chapter:",
                number(
                  c,
                  1,
                  BOOKS.find((x) => x.code === b).chapters.length,
                  (n) => {
                    c = n;
                  },
                ),
              ),
              field(
                "Verse:",
                number(v, 1, 200, (n) => (v = n)),
              ),
            ),
            row(
              field(
                "To chapter:",
                number(
                  ec,
                  1,
                  BOOKS.find((x) => x.code === b).chapters.length,
                  (n) => (ec = n),
                ),
              ),
              field(
                "Verse:",
                number(ev, 1, 200, (n) => (ev = n)),
              ),
            ),
          );
        };
        draw();
        editor.classList.add("custom-editor");
        editor.append(
          values,
          err,
          row(
            button("Set", () => {
              try {
                rows[i] = validSection([labels()[i], b, c, v, ec, ev]);
                editing = -1;
                render();
              } catch (e) {
                err.textContent = e.message;
              }
            }),
            button("Cancel", () => {
              editing = -1;
              render();
            }),
          ),
        );
        content.append(editor);
      }
    }
    const names = h(
      "datalist",
      { id: "custom-reading-names" },
      saved.map((r) => h("option", { value: r.name })),
    );
    pane.append(
      row(
        field("Custom reading name:", nameInput),
        names,
        button("Save", () => {
          try {
            const r = collect();
            saved = [...saved.filter((x) => x.name !== r.name), r];
            store.set("customReadings", saved);
            names.replaceChildren(
              ...saved.map((x) => h("option", { value: x.name })),
            );
            error.textContent = "";
            status("Custom reading saved in this browser.");
          } catch (e) {
            error.textContent = e.message;
          }
        }),
        button("Delete", () => {
          const r = saved.find((x) => x.name === nameInput.value);
          if (!r) {
            error.textContent = "Select a saved reading to delete.";
            return;
          }
          dialog(
            "Delete custom reading",
            h(
              "div",
              { class: "message" },
              `Delete “${r.name}” from this browser?`,
            ),
            [
              {
                text: "Delete",
                action: (c) => {
                  saved = saved.filter((x) => x.name !== r.name);
                  store.set("customReadings", saved);
                  names.replaceChildren(
                    ...saved.map((x) => h("option", { value: x.name })),
                  );
                  nameInput.value = "";
                  name = "";
                  rows = Array(8).fill(null);
                  render();
                  c();
                },
              },
              { text: "Cancel", action: (c) => c() },
            ],
          );
        }),
      ),
      row(
        ["Torah", "Haftarah", "Megilla"].map((t) =>
          radio(t, "custom-type", t, type === t, (v) => {
            type = v;
            editing = -1;
            render();
          }),
        ),
      ),
      content,
      error,
      button("Open custom reading", () => {
        try {
          let r = collect();
          if (r.type === "Megilla")
            r = {
              ...r,
              type:
                r.sections[0][1] === "EST"
                  ? "Esther"
                  : r.sections[0][1] === "LAM"
                    ? "Eichah"
                    : "Ruth-Koheles-ShirHashirim",
            };
          close();
          openReading(-1, 0, -1, r);
        } catch (e) {
          error.textContent = e.message;
        }
      }),
    );
    render();
  }
  function calendar(onOpen) {
    if (typeof onOpen !== "function") onOpen = (i) => open(i);
    let month = new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      selected = new Date(),
      selectedReading = null,
      hebrewMode = false,
      hebrewAnchor = new HDate();
    const content = h("div");
    let popup;
    function shift(n, hebrew = false) {
      if (hebrew) {
        if (!hebrewMode) hebrewAnchor = new HDate(selected);
        hebrewAnchor = new HDate(
          1,
          hebrewAnchor.getMonth(),
          hebrewAnchor.getFullYear(),
        ).add(n, "M");
        hebrewMode = true;
        selected = hebrewAnchor.greg();
        month = new Date(selected.getFullYear(), selected.getMonth(), 1);
      } else {
        hebrewMode = false;
        month = new Date(month.getFullYear(), month.getMonth() + n, 1);
        selected = new Date(month);
      }
      render();
    }
    function render() {
      const first = hebrewMode
        ? new HDate(
            1,
            hebrewAnchor.getMonth(),
            hebrewAnchor.getFullYear(),
          ).greg()
        : new Date(month.getFullYear(), month.getMonth(), 1);
      const last = hebrewMode
        ? new HDate(first).add(1, "M").add(-1, "d").greg()
        : new Date(month.getFullYear(), month.getMonth() + 1, 0);
      const totalDays =
        Math.round(
          (Date.UTC(last.getFullYear(), last.getMonth(), last.getDate()) -
            Date.UTC(first.getFullYear(), first.getMonth(), first.getDate())) /
            86400000,
        ) + 1;
      const events = calendarRange(first, last, il),
        hd1 = new HDate(first),
        hd2 = new HDate(last),
        eventList = eventsForDate(events, selected),
        choices = eventList
          .map((e) => ({
            value: readingForEvent(e),
            label: e.render("ashkenazi"),
          }))
          .filter((e) => e.value >= 0);
      selectedReading = choices[0]?.value ?? null;
      const monthLabel =
        first.toLocaleDateString(undefined, {
          month: "long",
          year: "numeric",
        }) +
        (first.getMonth() !== last.getMonth()
          ? " / " +
            last.toLocaleDateString(undefined, {
              month: "long",
              year: "numeric",
            })
          : "");
      const details = h(
        "div",
        { class: "calendar-selection" },
        choices.length
          ? field(
              "Reading:",
              select(choices, selectedReading, (v) => (selectedReading = +v), {
                "aria-label": "Calendar reading",
              }),
            )
          : h(
              "span",
              {},
              `${selected.toLocaleDateString()} — no festival or Shabbas reading is listed for this day.`,
            ),
      );
      content.replaceChildren(
        h(
          "div",
          { class: "calendar-header" },
          row(
            radio("Diaspora", "calendar-location", false, !il, (v) => {
              il = v;
              saveLocation();
              render();
            }),
            radio("Israel", "calendar-location", true, il, (v) => {
              il = v;
              saveLocation();
              render();
            }),
          ),
          h(
            "div",
            { class: "calendar-heading" },
            row(
              button("◀", () => shift(-1), {
                "aria-label": "Previous secular month",
              }),
              h("strong", {}, monthLabel),
              button("▶", () => shift(1), {
                "aria-label": "Next secular month",
              }),
            ),
            row(
              button("◀", () => shift(-1, true), {
                "aria-label": "Previous Hebrew month",
              }),
              h(
                "span",
                {},
                `${hd1.getMonthName()} ${hd1.getFullYear()}${hd1.getMonth() !== hd2.getMonth() ? " / " + hd2.getMonthName() + " " + hd2.getFullYear() : ""}`,
              ),
              button("▶", () => shift(1, true), {
                "aria-label": "Next Hebrew month",
              }),
            ),
            button("Today", () => {
              hebrewMode = false;
              selected = new Date();
              month = new Date(selected.getFullYear(), selected.getMonth(), 1);
              render();
            }),
          ),
        ),
      );
      const table = h(
          "table",
          { class: "calendar-grid", "aria-label": monthLabel },
          h(
            "thead",
            {},
            h(
              "tr",
              {},
              [
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Shabbas",
              ].map((d) => h("th", { scope: "col" }, d)),
            ),
          ),
        ),
        tbody = h("tbody");
      const cells = Math.ceil((first.getDay() + totalDays) / 7) * 7;
      for (let i = 0; i < cells; i += 7) {
        const tr = h("tr");
        for (let j = 0; j < 7; j++) {
          const day = i + j - first.getDay() + 1;
          if (day < 1 || day > totalDays) {
            tr.append(h("td", { class: "outside" }));
            continue;
          }
          const date = new Date(
              first.getFullYear(),
              first.getMonth(),
              first.getDate() + day - 1,
            ),
            hd = new HDate(date),
            ev = eventsForDate(events, date),
            isSelected = date.toDateString() === selected.toDateString(),
            today = date.toDateString() === new Date().toDateString();
          tr.append(
            h(
              "td",
              { class: today ? "today" : "" },
              button(
                [
                  h(
                    "span",
                    { class: "day" },
                    h("span", { class: "greg-day" }, date.getDate()),
                    h(
                      "span",
                      { class: "heb-day" },
                      `${hd.getDate()} ${hd.getMonthName()}`,
                    ),
                  ),
                  ev.map((e) =>
                    h(
                      "span",
                      {
                        class:
                          "calendar-event " +
                          (readingForEvent(e) >= 0 ? "reading-event" : ""),
                      },
                      e.render("ashkenazi"),
                    ),
                  ),
                ],
                () => {
                  selected = date;
                  render();
                },
                {
                  "aria-pressed": isSelected,
                  "aria-label":
                    date.toLocaleDateString() +
                    ", " +
                    ev.map((e) => e.render("ashkenazi")).join(", "),
                  ondblclick: () => {
                    const r = ev.map(readingForEvent).find((i) => i >= 0);
                    if (r !== undefined) {
                      popup.close();
                      onOpen(r);
                    }
                  },
                },
              ),
            ),
          );
        }
        tbody.append(tr);
      }
      table.append(tbody);
      content.append(table, details);
    }
    render();
    popup = dialog(
      "Trope Studio Calendar",
      content,
      [
        {
          text: "Open reading",
          primary: true,
          action: (c) => {
            if (selectedReading === null) {
              message(
                "Calendar",
                "Select a date with a listed Torah reading, then choose Open reading.",
              );
              return;
            }
            c();
            onOpen(selectedReading);
          },
        },
        { text: "Cancel", action: (c) => c() },
        {
          text: "Help",
          action: () =>
            message(
              "Calendar help",
              "Select a day to see its reading, then choose Open reading. The arrows on the first line move by secular month; those on the second line move by Hebrew month.\n\nChoose Diaspora or Israel to use the corresponding festival and weekly-portion schedule. Magenta entries have a reading in the supplied catalog. Weekday readings can be selected from a parsha in the Open reading dialog.",
            ),
        },
      ],
      "calendar-dialog",
    );
  }
  async function tutorial() {
    try {
      const r = await fetch(BASE + "data/training.json");
      if (!r.ok) throw new Error("Could not load tutorials. Please try again.");
      const courses = await r.json();
      let course = S.tutorial?.course || 0,
        lesson = S.tutorial?.index || 0;
      const body = h("div", { class: "tutorial-select" });
      const render = () => {
        body.replaceChildren(
          box(
            "Training Selection",
            courses.map((c, i) =>
              radio(
                c.name.replace(" Tutorial", ""),
                "tutorial-family",
                i,
                course === i,
                (v) => {
                  course = v;
                  lesson = 0;
                  render();
                },
              ),
            ),
          ),
          box(
            "Options",
            h(
              "div",
              { class: "lesson-choices" },
              courses[course].lessons
                .map((l, i) => ({ l, i }))
                .filter(({ l }) => l.display !== "FALSE")
                .map(({ l, i }) =>
                  radio(
                    l.name,
                    "tutorial-lesson",
                    i,
                    lesson === i,
                    (v) => (lesson = v),
                  ),
                ),
            ),
          ),
        );
      };
      render();
      dialog("Select a training option", body, [
        {
          text: "Open tutorial",
          primary: true,
          action: (c) => {
            c();
            showTutorial(course, lesson);
          },
        },
        { text: "Cancel", action: (c) => c() },
        {
          text: "Help",
          action: () =>
            message(
              "Tutorials",
              "Choose a family and a lesson. Previous and Next move through every step, including the exercises between the main lessons.\n\nIn recall exercises, the names are hidden until you choose Play. Next exercise changes the example. The same melody, pronunciation and playback controls are available throughout.",
            ),
        },
      ]);
    } catch (e) {
      message("Tutorials", e.message);
    }
  }
  function print() {
    const count = S.tutorial ? 1 : Math.max(1, $$(".scroll-panel").length);
    let opts = {
      all: true,
      from: 1,
      to: count,
      pages: "all",
      copies: 1,
      orientation: "portrait",
    };
    dialog(
      "Print",
      h(
        "div",
        { class: "print-options" },
        box(
          "Printer",
          h(
            "p",
            {},
            "Use the browser print dialog to choose your printer or save a PDF.",
          ),
          button("Printer setup…", () =>
            message(
              "Printer setup",
              "Choose Print to open your browser’s printer dialog. Select the printer, paper size and destination there. For matching page breaks, keep the paper size set to the browser default and turn off browser headers and footers.",
            ),
          ),
        ),
        box(
          "Print range",
          radio("All", "print-range", true, true, (v) => (opts.all = v)),
          row(
            radio("Range", "print-range", false, false, (v) => (opts.all = v)),
            field(
              "From:",
              number(1, 1, count, (v) => (opts.from = v)),
            ),
            field(
              "To:",
              number(count, 1, count, (v) => (opts.to = v)),
            ),
          ),
          h(
            "p",
            { class: "note" },
            `${count} page${count === 1 ? "" : "s"} in this view.`,
          ),
        ),
        box(
          "Pages and copies",
          field(
            "Pages:",
            select(
              [
                { value: "all", label: "All selected pages" },
                { value: "odd", label: "Odd pages" },
                { value: "even", label: "Even pages" },
              ],
              "all",
              (v) => (opts.pages = v),
            ),
          ),
          field(
            "Copies:",
            number(1, 1, 20, (v) => (opts.copies = v)),
          ),
        ),
        box(
          "Orientation",
          radio(
            "Portrait",
            "orientation",
            "portrait",
            true,
            (v) => (opts.orientation = v),
          ),
          radio(
            "Landscape",
            "orientation",
            "landscape",
            false,
            (v) => (opts.orientation = v),
          ),
        ),
      ),
      [
        {
          text: "Print",
          primary: true,
          action: (c) => {
            if (!opts.all && opts.from > opts.to) {
              message(
                "Print",
                "The first page must come before the last page.",
              );
              return;
            }
            c();
            printReading(opts);
          },
        },
        { text: "Cancel", action: (c) => c() },
      ],
    );
  }
  function library() {
    const sys = S.system,
      ids = Object.keys(sys.tropes).filter((id) => !/^V|^EST/.test(id));
    const body = h("div");
    const result = h(
      "div",
      { class: "note", role: "status" },
      "Choose a trope to hear its name and melody.",
    );
    function sing(id) {
      try {
        const entry =
          TT_NAMES[sys.encoding]?.[id] ||
          (id === "SILLUQ" ? TT_NAMES[sys.encoding]?.SOF_PASUK : null);
        const raw = entry ? decodeLegacyWord(entry[1]).text : "";
        const unit = raw ? HEB.verseUnits([raw])[0] : null;
        if (unit && entry) applyLegacyOverrides(unit, entry[1]);
        let an = unit ? HEB.analyzeUnit(unit, false, S.dialect) : null;
        const notes = MELODY.choose(sys, id, null)?.notes || [];
        if (!notes.length) return;
        let per;
        if (an?.syllables.length) {
          const stress =
              an.events.filter((e) => e.id && !e.pause).at(-1)?.syl ??
              an.syllables.length - 1,
            m = MELODY.assign(notes, 0, an.syllables.length - 1, stress);
          per = an.syllables.map((_, k) => m.get(k) || []);
        } else {
          an = {
            syllables: notes.map(() => ({
              onset: ["Lamed"],
              vowel: "Patach",
              coda: [],
              pre: [],
            })),
            events: [],
          };
          per = notes.map((n) => [{ midi: n[0], dur: n[1] }]);
        }
        T.ensure();
        T.setVolume(S.volume / 10);
        T.play(
          PLAYER.syllableItems(an, per, settings()).sort((a, b) => a.t - b.t),
          {},
        );
        result.textContent = getName(id, sys);
        result.append(NOTATION.render(per.flat(), { title: getName(id, sys) }));
      } catch (e) {
        result.textContent = e.message;
      }
    }
    body.append(
      h("p", {}, `${S.type} · ${sys.name}`),
      h(
        "div",
        { class: "library-grid" },
        ids.map((id) => button(getName(id, sys), () => sing(id))),
      ),
      result,
    );
    const d = dialog("Trope library", body, [
      { text: "Stop singing", action: () => T.stop(true) },
      {
        text: "Close",
        action: (c) => {
          T.stop(true);
          c();
        },
      },
    ]);
    d.node.addEventListener("close", () => T.stop(true));
  }
  return {
    open,
    calendar,
    tutorial,
    customize,
    print,
    melodyHelp,
    melodies,
    help,
    about,
    library,
  };
}
