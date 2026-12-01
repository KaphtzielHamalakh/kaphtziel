# Web edition verification

## Automated checks

`npm test`: six passing regression tests covering the actual Genesis 6:9 text,
vocal and silent shva, furtive patach, all seven supplied pronunciation profiles,
the melody score's consonant segments, and the recorded /x/ waveform's duration,
level, fades and clipping limits.

`npm run build`: production build succeeds with `/tropestudio/` as the asset base.
Vite reports a non-blocking large-JavaScript-chunk advisory. The generated site
contains no API endpoint dependency or Mac launcher/runtime.

## Browser checks

Tested the production build in the Codex desktop in-app Chromium browser, served
by an ordinary static HTTP server at `/tropestudio/` with no custom headers:

- Initial service-worker setup and automatic reload complete; threaded browser
  synthesis starts successfully after preloading its workers.
- Custom Genesis 6:9 reading opens. The selected final word displays five
  syllables, with no inserted vowel after tav: hit-halech Noach.
- Sung selected-word playback completes; WAV export reports “Audio downloaded.”
  MIDI export reports “MIDI downloaded.”
- The final playback/export pass uses the recorded /x/ consonant. Generated
  noise was removed after the user's listening feedback.
- Melody-only playback starts, and Sung Hebrew can be selected again.
- Chumash, Tikkun and Scroll views switch successfully.
- Saving a reading and reopening it from My study desk preserves the word
  position. The study-backup control was exercised.
- Original lesson illustrations load from the app subpath. Reading calendar and
  melody archive render.
- Desktop and 390 × 844 viewport checks show a readable layout; the mobile
  document has no horizontal overflow. The mobile settings drawer opens.
- No browser console warnings or errors remained in the final preview pass.

Waveform checks verify signal properties, not human pronunciation accuracy.
The supplied voice and regional profiles remain approximations. Physical mobile
devices, Safari/Firefox, microphone recording and restoring a real Mac study
backup were not exercised in this pass.

## Deployment

The repository tracks editable `tropestudio-source/` and generated `tropestudio/`.
GitHub Pages excludes the source directory and serves the generated app. The
homepage and sitemap link to `/tropestudio/`. The service worker's scope is limited
to that path; it does not cache content or alter the other applications.
