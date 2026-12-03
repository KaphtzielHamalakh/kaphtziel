import { h, button, field, select, number, check, box, dialog, message } from "./ui.js";
import { SYSTEMS, RANGE } from "./model.js";
import { prepareAudioExport, renderWavExport, renderMp3Export, verseLabel } from "./audio-export.js";

export function openAudioExport(S, stop) {
  if (!S.verses.length) {
    message("Export audio", "Open a reading or a tutorial exercise first.");
    return;
  }
  stop();
  const options = {
    from: 0, to: S.verses.length - 1, system: S.system, aux: S.aux,
    dialect: S.dialect, range: S.range, pitch: S.pitch, speed: S.speed,
    volume: S.volume, elision: S.elision, format: "wav",
  };
  const controller = new AbortController();
  let url = null, busy = false;
  const resetResult = () => {
    if (url) URL.revokeObjectURL(url);
    url = null;
    result.replaceChildren();
    progress.hidden = true;
    status.textContent = "Choose a verse range, style and audio format.";
  };
  const changed = (key, value) => {
    options[key] = value;
    resetResult();
    start.textContent = `Create ${options.format.toUpperCase()}`;
  };
  const verses = S.verses.map((v, i) => ({ value: i, label: verseLabel(v) }));
  const from = select(verses, options.from, v => changed("from", +v), { "aria-label": "Start verse" });
  const to = select(verses, options.to, v => changed("to", +v), { "aria-label": "End verse" });
  const melodySelect = (system, key, label) => field(label,
    select(SYSTEMS.map((s, i) => ({ value: i, label: s.name, type: s.type })).filter(s => s.type === system.type),
      SYSTEMS.indexOf(system), v => changed(key, SYSTEMS[+v]), { "aria-label": label }),
  );
  const inputs = h("div", { class: "export-fields" },
    box("Verses",
      h("p", {}, S.tutorial?.lesson.name || `${S.reading.name}: ${S.reading.optionName}`),
      field("From:", from), field("Through:", to),
      h("div", { class: "row" },
        button("Current verse", () => { options.from = options.to = S.vi; from.value = to.value = String(S.vi); resetResult(); }),
        button("All verses", () => { options.from = 0; options.to = S.verses.length - 1; from.value = "0"; to.value = String(options.to); resetResult(); }),
      ),
    ),
    field("Audio format:", select([{ value: "wav", label: "WAV" }, { value: "mp3", label: "MP3" }], options.format, v => changed("format", v), { "aria-label": "Audio format" })),
    box("Style",
      melodySelect(options.system, "system", S.aux ? `${S.system.type} melody` : "Melody"),
      S.aux ? melodySelect(options.aux, "aux", `${S.aux.type} melody`) : null,
      field("Pronunciation/accent:", select(Object.keys(TT_PHONEMES), options.dialect, v => changed("dialect", v), { "aria-label": "Export pronunciation and accent" })),
      field("Voice range:", select(Object.keys(RANGE), options.range, v => changed("range", v))),
      field("Pitch (semitones):", number(options.pitch, -12, 12, v => changed("pitch", v))),
      field("Speed:", number(options.speed, 1, 10, v => changed("speed", v))),
      field("Volume:", number(options.volume, 1, 10, v => changed("volume", v))),
      check("Smooth connected phrases", options.elision, v => changed("elision", v)),
    ),
  );
  const status = h("p", { role: "status", "aria-live": "polite" });
  const progress = h("progress", { hidden: true, max: 1, value: 0, "aria-label": "Audio export progress" });
  const result = h("div", { class: "export-result" });
  resetResult();
  const start = button("Create WAV", async () => {
    if (busy) return;
    resetResult();
    try {
      const plan = prepareAudioExport(S.verses, options);
      busy = true;
      start.disabled = true;
      inputs.querySelectorAll("input, select, button").forEach(e => e.disabled = true);
      progress.hidden = false;
      const mp3 = options.format === "mp3";
      const filename = mp3 ? plan.filename.replace(/\.wav$/, ".mp3") : plan.filename;
      const blob = await (mp3 ? renderMp3Export : renderWavExport)(plan, {
        signal: controller.signal,
        onProgress: (done, total, label) => {
          progress.max = total; progress.value = done;
          status.textContent = `Creating audio: ${done} of ${total} verses · ${label}`;
        },
      });
      if (controller.signal.aborted) return;
      url = URL.createObjectURL(blob);
      const duration = Math.ceil(plan.duration);
      status.textContent = `Ready · ${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, "0")} · ${(blob.size / 1048576).toFixed(1)} MB`;
      result.append(
        h("audio", { controls: true, src: url, "aria-label": "Exported reading preview" }),
        h("a", { href: url, download: filename, class: "download-wav" }, `Download ${options.format.toUpperCase()}`),
        h("small", {}, filename),
      );
    } catch (error) {
      if (error.name !== "AbortError") status.textContent = error.message || "Audio export failed. Try a shorter verse range.";
    } finally {
      busy = false;
      start.disabled = false;
      inputs.querySelectorAll("input, select, button").forEach(e => e.disabled = false);
      progress.hidden = true;
    }
  }, { class: "default" });
  const d = dialog("Export audio", h("div", { class: "audio-export" },
    inputs,
    h("p", { class: "note" }, "WAV or MP3 · 44.1 kHz · Open a different reading from File → Open to export its verses."),
    start, progress, status, result,
  ), [{ text: "Close / Cancel", action: close => close() }], "audio-export-dialog");
  d.node.addEventListener("close", () => {
    controller.abort();
    result.querySelector("audio")?.pause();
    if (url) URL.revokeObjectURL(url);
  });
}

