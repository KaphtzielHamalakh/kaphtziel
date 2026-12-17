# Trope Studio 4.5 — web edition

Published at **https://kaphtziel.com/tropestudio1/** using this repository's
existing GitHub Pages site. Adapted from the owner-supplied Trope Studio Mac app,
bundle version 4.5.0, on December 1, 2026.

This directory is the complete, editable, buildless application. No installation,
API key, backend, native executable, or special hosting headers are required.
Serve the repository root with `python3 -m http.server 4183` and open
`http://localhost:4183/tropestudio1/` for a local preview.

## Preserved from the Mac app

- All 39 biblical books, 53 melody systems, seven pronunciation profiles, and
  83 reading groups supplied in version 4.5.
- Read & Chant, Trope Library with contextual variants, notation, and the three
  practice modes, including recording and replaying a practice take.
- `hebrew.js`, `melody.js`, `synth.js`, `player.js`, `notation.js`, all data files,
  the recorded consonants, and the Hebrew font are unchanged from the app bundle.
  In particular, this edition uses the new formant voice and recorded consonants
  from Mac 4.5, rather than the earlier website's DECtalk adaptation.

## Browser adaptations

- Relative asset paths work beneath `/tropestudio1/`; all runtime assets are
  served from the same website. Book text is loaded as needed.
- Web branding, canonical URL, favicon, link to Kaphtziel Studios, and homepage
  and sitemap entries.
- Responsive reading area and a collapsible settings panel on narrow screens;
  larger labels, visible focus indicators, and keyboard activation of words.
- Settings use the `tropestudio1.v45.` local-storage prefix. They do not overwrite
  the other web edition's preferences and do not automatically import Mac data.
- Failed book downloads can be retried by selecting the reading again. An older
  download cannot replace a newer reading selection.
- Recording checks browser support, handles denied microphone access, and
  releases microphone tracks when stopped, when leaving recording practice, or
  when leaving the page. Audio stays in a temporary browser Blob and is never
  uploaded. Recordings are not retained after reload; preferences are retained.

The original `/tropestudio/` edition remains a separate application. This new
edition does not register a service worker or require cross-origin isolation.

## Verification

The port was checked with Node syntax validation and a data/engine check:

- All 39 book files match their listed chapter and verse counts.
- The seven core voice, analysis, notation and data files listed above match the
  supplied Mac files byte-for-byte.
- All seven pronunciation profiles analyze Genesis 6:9's
  `הִֽתְהַלֶּךְ־נֹֽחַ׃` with silent shva after tav and with Chaf/Chet retained;
  the furtive patach comes before the final Chet.

Browser verification covered initial load, Noach selection and sung playback,
trope variants and name playback, practice scoring, recording controls,
loading Psalms, settings persistence after reload, and desktop/390 × 844 layouts.
The phone layout had no document-level horizontal overflow. No console errors
or warnings were present in the completed preview checks.

Physical microphone capture, physical phones, and every browser/voice/tradition
combination were not tested. Playback checks do not certify the linguistic or
musical accuracy of the supplied synthesis engine.

## Source notices

Kinnor Software’s TropeTrainer 3.2 (2005) was a reference for reverse engineering. The project’s author recreated the cantillation patterns, pronunciation behavior, and reading-selection behavior rather than directly importing the original program’s code or data files. This web edition was then ported from the author’s own Trope Studio Mac app.
The supplied `data/fric.js` contains the recorded consonants used by the Mac app;
its synthesizer identifies them as recordings from a macOS Hebrew voice.

Biblical text: Westminster Leningrad Codex, via
[Open Scriptures Hebrew Bible](https://github.com/openscriptures/morphhb)
([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).
Font: Noto Serif Hebrew; the supplied SIL Open Font License is preserved in
[`fonts/OFL.txt`](fonts/OFL.txt).


## MP3 and phrase colors

Under Read & Chant, Export MP3 prepares the selected section (or Whole Reading)
using the current melody, pronunciation, tempo, pitch, voice and volume. Select
Download MP3 to save the result. The audio is rendered on the device; microphone
practice recordings are unchanged.

Show → Color phrases shades the Hebrew, trope names, and transliteration as a
unit using the existing trope-category colors. Transliteration is shown when
enabled separately.

The separate MP3 encoder is LAME via lamejs; see [notices](js/vendor/NOTICE.txt).
