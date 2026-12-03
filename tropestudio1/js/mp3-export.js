// Export through the same chant timeline and voice as playback, without a microphone.
"use strict";
const MP3_EXPORT = (() => {
  const rate = 22050;
  const lead = 0.12;
  const tail = 0.2;
  let encoderScript;
  function loadEncoder() {
    if (!encoderScript) {
      encoderScript = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "js/vendor/lamejs-1.2.7.iife.js";
        script.onload = () => window.lamejs?.Mp3Encoder ? resolve(window.lamejs.Mp3Encoder) :
          reject(new Error("The MP3 encoder didn’t load."));
        script.onerror = () => reject(new Error("The MP3 encoder didn’t load."));
        document.head.append(script);
      }).catch((error) => { encoderScript = null; throw error; });
    }
    return encoderScript;
  }

  async function render(verses, settings, volume, onProgress) {
    const Context = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Context) throw new Error("This browser can’t export audio.");
    const timeline = PLAYER.timeline(verses, settings);
    if (!timeline.some((item) => item.seg && item.dur > 0)) throw new Error("There’s no chant audio to export.");
    const end = timeline[timeline.length - 1].t + lead + tail;
    const Encoder = await loadEncoder();
    const encoder = new Encoder(1, rate, 64);
    const parts = [];
    const pcm = new Int16Array(1152);
    let used = 0;
    let start = 0, first = 0;
    // Start a new render only between verses, where the synth is already resting.
    // This caps the size of each audio buffer, even when exporting a long reading.
    for (let i = 0; i < timeline.length; i++) {
      const last = i === timeline.length - 1;
      const item = timeline[i];
      if (!last && (!item.verseEnd || item.t + lead - start < 24)) continue;
      const boundary = last ? end : Math.min(end, timeline[i + 1].t + lead - 0.05);
      const startFrame = Math.round(start * rate);
      const endFrame = Math.round(boundary * rate);
      const ctx = new Context(1, endFrame - startFrame, rate);
      const gain = ctx.createGain();
      gain.gain.value = volume;
      gain.connect(ctx.destination);
      const singer = new SYNTH.Singer(ctx, gain);
      for (let j = first; j <= i; j++) {
        const step = timeline[j];
        const at = step.t + lead - start;
        if (step.seg) singer.syllable({ ...step.seg, t0: at }, { tone: settings.tone, amp: 0.9 });
        if (step.verseEnd) singer.rest(at);
      }
      const audio = (await ctx.startRendering()).getChannelData(0);
      for (let j = 0; j < audio.length; j++) {
        const value = Math.max(-1, Math.min(1, audio[j]));
        pcm[used++] = value < 0 ? value * 32768 : value * 32767;
        if (used === pcm.length) {
          const bytes = encoder.encodeBuffer(pcm);
          if (bytes.length) parts.push(new Uint8Array(bytes));
          used = 0;
        }
      }
      first = i + 1;
      start = endFrame / rate;
      onProgress(Math.round(boundary / end * 100));
    }
    if (used) parts.push(new Uint8Array(encoder.encodeBuffer(pcm.subarray(0, used))));
    parts.push(new Uint8Array(encoder.flush()));
    return new Blob(parts, { type: "audio/mpeg" });
  }
  return { render };
})();
