import { analyseVerses, makeTimeline, RANGE, SYSTEMS, bookInfo } from "./model.js";

export const SAMPLE_RATE = 44100;
const MAX_SECONDS = 30 * 60;
export const verseLabel = (v) => v.book === "TUT"
  ? "Current exercise"
  : `${bookInfo(v.book)?.name || v.book} ${v.ch}:${v.v}`;

export function prepareAudioExport(source, options) {
  const { from, to, system, aux, dialect, range, pitch, speed, volume, elision } = options;
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < from || to >= source.length)
    throw new Error("Choose a start verse that comes before or matches the end verse.");
  if (!SYSTEMS.includes(system) || (aux && !SYSTEMS.includes(aux)) || !TT_PHONEMES[dialect] || !(range in RANGE))
    throw new Error("Choose a melody, pronunciation and voice range.");
  if (!Number.isInteger(pitch) || pitch < -12 || pitch > 12 ||
      !Number.isInteger(speed) || speed < 1 || speed > 10 ||
      !Number.isInteger(volume) || volume < 1 || volume > 10)
    throw new Error("Pitch must be −12 to 12; speed and volume must be 1 to 10.");
  const settings = {
    system, dialect, tempo: 40 + speed * 12,
    transpose: pitch, octave: RANGE[range], elision: !!elision, tone: false,
  };
  // Analyse an independent copy so export settings cannot change the open reading.
  const verses = source.slice(from, to + 1).map(({ units, ...v }) => structuredClone(v));
  analyseVerses(verses, settings);
  const items = makeTimeline(verses, settings, { vi: 0, ui: 0 }, "all", (vi) =>
    aux && from + vi > 0 && from + vi < source.length - 1 ? aux : system,
  );
  const chunks = [];
  for (let vi = 0; vi < verses.length; vi++) {
    const events = items.filter(item => item.vi === vi);
    const first = events.find(item => item.seg);
    if (!first) throw new Error(`${verseLabel(verses[vi])} has no audio to export.`);
    // Split in the silence between verses, retaining a short lead-in for the synth.
    const start = vi === 0 ? -0.12 : first.t - 0.04;
    const next = items.find(item => item.vi === vi + 1 && item.seg);
    const end = next ? next.t - 0.04 : events.find(item => item.verseEnd).t + 0.35;
    chunks.push({ events, start, frames: Math.ceil((end - start) * SAMPLE_RATE), label: verseLabel(verses[vi]) });
  }
  const frames = chunks.reduce((n, chunk) => n + chunk.frames, 0);
  if (frames / SAMPLE_RATE > MAX_SECONDS)
    throw new Error("This selection is longer than 30 minutes. Export a shorter verse range at a time.");
  const first = source[from], last = source[to];
  const filename = `Trope-Studio-Retro-${first.book}-${first.ch}-${first.v}-to-${last.book}-${last.ch}-${last.v}-${system.name}`
    .normalize("NFKD").replace(/[^a-zA-Z0-9-]+/g, "-").replace(/-+/g, "-").slice(0, 170).replace(/-$/, "") + ".wav";
  return { chunks, frames, duration: frames / SAMPLE_RATE, volume, filename, settings };
}

export function wavHeader(frames, sampleRate = SAMPLE_RATE) {
  const header = new Uint8Array(44), view = new DataView(header.buffer);
  const text = (at, value) => [...value].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF"); view.setUint32(4, 36 + frames * 2, true); text(8, "WAVE");
  text(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, 1, true); view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true);
  view.setUint16(34, 16, true); text(36, "data"); view.setUint32(40, frames * 2, true);
  return header;
}

export function pcm16(samples) {
  const bytes = new Uint8Array(samples.length * 2), view = new DataView(bytes.buffer);
  for (let i = 0; i < samples.length; i++) {
    const sample = Number.isFinite(samples[i]) ? Math.max(-1, Math.min(1, samples[i])) : 0;
    view.setInt16(i * 2, Math.round(sample * (sample < 0 ? 32768 : 32767)), true);
  }
  return bytes;
}

function checkCancelled(signal) {
  if (signal?.aborted) throw new DOMException("Export cancelled", "AbortError");
}
async function renderChunk(chunk, volume, OfflineContext) {
  const context = new OfflineContext(1, chunk.frames, SAMPLE_RATE);
  const master = context.createGain();
  master.gain.value = volume / 10;
  master.connect(context.destination);
  const singer = new SYNTH.Singer(context, master);
  for (const item of chunk.events) {
    const at = item.t - chunk.start;
    if (item.seg) singer.syllable({ ...item.seg, t0: at }, { tone: false, amp: 0.9 });
    if (item.verseEnd) singer.rest(at);
  }
  const buffer = await context.startRendering();
  return pcm16(buffer.getChannelData(0));
}
export async function renderWavExport(plan, { signal, onProgress = () => {} } = {}) {
  checkCancelled(signal);
  const OfflineContext = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!OfflineContext) throw new Error("Audio export is unavailable in this browser. Try a current Safari, Chrome, Edge or Firefox browser.");
  const parts = [wavHeader(plan.frames)];
  for (let i = 0; i < plan.chunks.length; i++) {
    checkCancelled(signal);
    onProgress(i, plan.chunks.length, plan.chunks[i].label);
    parts.push(await renderChunk(plan.chunks[i], plan.volume, OfflineContext));
    checkCancelled(signal);
    onProgress(i + 1, plan.chunks.length, plan.chunks[i].label);
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  checkCancelled(signal);
  return new Blob(parts, { type: "audio/wav" });
}

let encoderPromise;
function loadMp3Encoder() {
  if (window.lamejs?.Mp3Encoder) return Promise.resolve(window.lamejs.Mp3Encoder);
  if (!encoderPromise) {
    encoderPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = import.meta.env.BASE_URL + "js/vendor/lamejs-1.2.7.iife.js";
      const failed = () => {
        script.remove();
        reject(new Error("The MP3 encoder failed to load. Try again or export WAV."));
      };
      script.onload = () => window.lamejs?.Mp3Encoder ? resolve(window.lamejs.Mp3Encoder) : failed();
      script.onerror = failed;
      document.head.append(script);
    }).catch(error => { encoderPromise = null; throw error; });
  }
  return encoderPromise;
}

export async function renderMp3Export(plan, { signal, onProgress = () => {} } = {}) {
  checkCancelled(signal);
  const OfflineContext = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!OfflineContext) throw new Error("Audio export is unavailable in this browser. Try a current Safari, Chrome, Edge or Firefox browser.");
  const Encoder = await loadMp3Encoder();
  checkCancelled(signal);
  const encoder = new Encoder(1, SAMPLE_RATE, 96);
  const pcm = new Int16Array(1152);
  const parts = [];
  let used = 0;
  function append(bytes) {
    if (bytes.length) parts.push(new Uint8Array(bytes));
  }
  for (const [i, chunk] of plan.chunks.entries()) {
    checkCancelled(signal);
    onProgress(i, plan.chunks.length, chunk.label);
    const bytes = await renderChunk(chunk, plan.volume, OfflineContext);
    checkCancelled(signal);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    for (let at = 0; at < view.byteLength; at += 2) {
      pcm[used++] = view.getInt16(at, true);
      if (used === pcm.length) {
        append(encoder.encodeBuffer(pcm));
        used = 0;
      }
    }
    onProgress(i + 1, plan.chunks.length, chunk.label);
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  checkCancelled(signal);
  if (used) append(encoder.encodeBuffer(pcm.subarray(0, used)));
  append(encoder.flush());
  return new Blob(parts, { type: "audio/mpeg" });
}

