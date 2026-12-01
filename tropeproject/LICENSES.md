# Sources and third-party notices

This web edition adapts the owner-supplied TropeStudio Mac reconstruction for Kaphtziel Studios. Source code, build inputs and installed dependency notices accompany this delivered copy. There is no claim of affiliation with Kinnor or of new ownership of its materials.

## Original materials

Kinnor Software, Inc. TropeTrainer 3.2 (2005): melody tables, pronunciation tables, reading catalogue, lesson documents, exercise text, embedded illustrations, fonts, biblical-text preparation and English translation files. Original credits and notices are retained in `reference/2005-Users-Guide.pdf` and the recovered files. The original TGBS font's character map was adapted for Unicode; other original lesson fonts are unchanged. This document does not grant a new license to those materials.

## Biblical text

- **Open Scriptures Hebrew Bible / Westminster Leningrad Codex:** [upstream project](https://github.com/openscriptures/morphhb), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The underlying WLC text is public domain; the OSHB project's additional work is attributed to its contributors. TropeStudio converts OSIS into JSON, uses qere for reading while retaining ketiv for the scroll view, joins maqqef tokens, adjusts three verse-numbering boundaries, and adds aligned metadata from the supplied 2005 text.
- **JPS 1917 English Bible:** public-domain translation obtained from [Sefaria Export](https://github.com/Sefaria/Sefaria-Export). HTML markup is removed and the text is aligned with the app's verse numbering.
- **Original HNV translation:** preserved from the user's original `tan.ett` files and used where a verse is available. The app identifies the selected edition and falls back to JPS for additional books/verses.

## Installed software

Versions below describe the delivered lockfile. Complete notices remain in `node_modules`; copies for the primary runtime dependencies are also in `reference/licenses`.

| Package | Version | Notice / declared license |
|---|---|---|
| React and React DOM | 19.3.1 | MIT |
| Vite | 6.4.6 | MIT |
| Lucide React | 0.468.0 | ISC, with Feather attribution |
| Hebcal core | 6.17.0 | GPL-2.0-or-later |
| Hebcal hdate | 0.23.1 | GPL-2.0-or-later |
| havarotjs | 0.25.5 | MIT |
| DECtalk WASM | 0.2.0 | **The package's MIT metadata conflicts with its bundled FONIX proprietary notice. The bundled notice is preserved; this document does not resolve that discrepancy or describe the synthesizer as unambiguously MIT.** |
| Playwright test | 1.65.1 | Apache-2.0; development/testing only |
| Bundled Node.js | 22.14.0 | MIT and bundled component notices, preserved in reference/licenses/Node.js-LICENSE and the Mac app's runtime/bin/Node.js-LICENSE. [Official notice](https://github.com/nodejs/node/blob/v22.14.0/LICENSE). |
| wasm-heap-manager | 0.4.1 | MIT; used by the voice engine, with its notice preserved in the package. |

Upstream projects: [React](https://github.com/facebook/react), [Vite](https://github.com/vitejs/vite), [Lucide](https://github.com/lucide-icons/lucide), [Hebcal](https://github.com/hebcal/hebcal-es6), [havarotjs](https://github.com/charlesLoder/havarotjs), [DECtalk WASM](https://github.com/echogarden-project/dectalk-wasm), [Playwright](https://github.com/microsoft/playwright).

The original data, font and synthesizer notices are retained with the web edition; their inclusion does not relicense those materials.

## Recorded kh consonant

The web edition uses a short adapted recording by Peter Isotalo for the supplied profiles’ shared ח / soft כ / ך sound. Source: [Voiceless velar fricative](https://commons.wikimedia.org/wiki/File:Voiceless_velar_fricative.ogg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The 0.04–0.26 second consonant was extracted, its DC offset removed, short fades applied, and converted to WAV. This adapted recording remains CC BY-SA 3.0. See `voice/KH-ATTRIBUTION.md` in the published app.

The bundled DECtalk JavaScript loader preloads four pthread workers before synthesis to avoid browser startup deadlocks. Its WebAssembly binary is unchanged.
