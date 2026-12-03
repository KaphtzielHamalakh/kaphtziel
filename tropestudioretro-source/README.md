# Trope Studio Retro

A separate Windows 98/2000-style web edition at **https://kaphtziel.com/tropestudioretro/**.

The source branch is `codex/trope-studio-retro`. GitHub Pages serves the compiled `tropestudioretro/` folder on `main`; `_config.yml` excludes these development sources. The existing `/tropestudio/`, `/tropestudio1/` and voice experiment are independent.

## Build and test

```sh
npm ci
npm test
npm run build
```

Run those commands from `tropestudioretro-source/`. Vite writes only `../tropestudioretro/`. Preview the repository root with `python3 -m http.server 4184` and open `http://127.0.0.1:4184/tropestudioretro/`. `npm run dev` also works with the configured base path.

## Included behavior

- Beveled resizable window; drag toolbar grips to reorder, double-click to undock, and use the return button to dock. Desktop maximize/minimize controls and a responsive layout for narrow screens.
- Reading catalog, year-sensitive combined parshiyot, Israel/Diaspora calendar with separate Gregorian and Hebrew month navigation, triennial options, holidays and five megillot.
- Custom named readings saved locally, with eight Torah sections or four Haftarah/Megillah sections, validated book/chapter/verse ranges, editing and deletion.
- Modern, STaM and Tikkun; click-to-select, double-click/Enter-to-chant, phrase backgrounds, independently colored trope glyphs, small shva nach/qamatz qatan marks, special-passage underlines and paged study panels.
- Optional full-passage transliteration beneath each word via View → Transliteration or the abc toolbar button. Uses the selected accent, bolds stressed syllables, persists between visits, and appears in printed readings and revealed tutorial examples. Recall answers stay hidden until revealed.
- Current-verse English translation, trope names and notation/transliteration; play from cursor, to verse end, by phrase or word, repeat and stop.
- All 53 supplied melody systems and seven accents. Pitch/range, speed and volume controls, elision, and main/secondary melody selection for the catalog's Haftarah/Eichah combination.
- Five original tutorial courses, 165 steps, original illustrations and recall exercises that reveal and sing the full trope names. Source exercise files contain both wrapped lines and omitted separators; the parser handles these explicitly.
- Seven customizable colors, local preferences and print range/odd/even/copies/orientation. The browser print dialog selects the actual printer or PDF destination.
- File → Export audio creates a 44.1 kHz mono file (16-bit WAV or 96 kbps MP3) for a selected verse range, with melody, accent, voice range, pitch, speed, volume and phrase smoothing. Preview before downloading. Export settings do not alter the open reading. Rendering uses the existing singer and recorded consonants, works verse by verse, supports cancellation and limits each file to 30 minutes.

## Engine and data

`public/js/{hebrew,melody,synth,player,notation}.js`, `public/data/core.js`, `public/data/fric.js`, biblical text and Noto Serif Hebrew come from the supplied Mac 4.5 app, via the existing `tropestudio1/` edition. Voice and phonetic files remain byte-identical. The formant voice includes the Mac app's recorded fricatives; this edition does not introduce a DECtalk/WASM dependency.

The Retro lesson adapter also preserves explicit shva/qamatz override tags from the original trope-name encoding, so names such as Mercha retain their silent shva.

Tutorials, original fonts, illustrations and translations come from `tropestudio-source/public`. Illustrations were converted losslessly from BMP to PNG. Supplementary verse files use the Mac book codes JUD/SOS/QOH in place of the earlier JDG/SNG/ECC aliases. One catalog typo, Genesis 33:21 at the start of Vayishlach's fifth aliyah, is normalized to the next existing verse, Genesis 34:1, in the Retro adapter; `core.js` is untouched.

Colored combining marks use the original Noto font's shaped glyph outlines so browser text shaping cannot paint an entire cluster with the letter's color. The checked-in `src/hebrew-glyphs.json` contains outlines and HarfBuzz positions. To regenerate it, install `fonttools==4.60.1` and `uharfbuzz==0.52.0`, then run:

```sh
node scripts/glyph-input.mjs | python3 scripts/build-hebrew-glyphs.py
```

Settings and custom readings use the `trope-studio-retro-v1.` localStorage namespace. No account, backend, microphone or analytics is required. Reading data loads from this application's own folder.

Study panel breaks are 42 displayed study lines, or 21 with transliteration to accommodate the additional text; they do not claim to match a particular handwritten scroll. Special-passage underlines identify study passages; the supplied Mac engine's melody-selection rules are retained. Underlined passages do not guarantee every historical special-case melody has been reconstructed. The browser's print margins/paper size can affect pagination. Local custom readings do not sync between devices.

See `public/LICENSES.md` and the retained notices for source credits.
