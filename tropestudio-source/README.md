# TropeStudio for Kaphtziel

Browser edition of the supplied TropeStudio Mac app, published at
https://kaphtziel.com/tropestudio/ through this repository's GitHub Pages site.

## Build and preview

Use Node 22 or newer, then run from `tropestudio-source`:

```sh
npm ci
npm test
npm run build
```

The build replaces only `../tropestudio/`. Both the editable source and the built
site are tracked. `_config.yml` excludes this source folder from Pages.
Serve the repository root with `python3 -m http.server 4182` and visit
http://localhost:4182/tropestudio/ to test the same subpath as production.

No application server, API key, account, or audio service is needed. Reading data,
fonts, illustrations, the voice runtime, and the consonant recording are served
from the same path. The Mac launcher and bundled Node executable are not deployed.

## Audio

Sung Hebrew is generated in a module Web Worker. The threaded DECtalk WASM engine
requires cross-origin isolation. A small service worker adds COOP/COEP response
headers only within `/tropestudio/`; it claims new clients and reloads once before
React mounts. It does not cache requests, upload data, or control the rest of the
Kaphtziel website. If isolation is unavailable, the app explains the requirement;
text study and Melody only remain available.

The Emscripten loader is adapted to preload four pthread workers before synchronous
synthesis. Without preloading, a browser can deadlock while loading nested workers.
Voice requests are serialized, bounded by a timeout, and cached in memory.

### Pronunciation corrections

- A meteg alone no longer makes a following shva vocal. The actual Genesis 6:9
  `הִֽתְהַלֶּךְ־נֹֽחַ׃` reads hit-halech Noach, without an extra vowel after tav.
  Initial shva na, the second of consecutive medial shvas, and the usual long-vowel
  rules remain active. The displayed vowel cues use the same syllable analysis.
- The supplied profiles' `cz` phoneme now remains distinct from English `hx`.
  ח and כ/ך without dagesh use a recorded /x/ consonant; כּ retains `k`, and ה
  retains `h`. Furtive patach precedes the final ח in Noach, ruach, and koach.
- The consonant recording stays at its native sample rate, follows the surrounding
  speech level, and uses short fades. No generated noise or added vowel is used.
  Attribution and the recording's CC BY-SA 3.0 license accompany the audio.

The voice is a study aid; reconstructed regional diction and melody timing remain
approximations, as in the supplied Mac edition.

## Saved study

Settings, bookmarks, notes, and progress stay in this browser's local storage.
To transfer Mac study work, use **My study desk → Back up study** in the Mac app,
then **Restore** in the web edition. Localhost and kaphtziel.com have separate
browser storage, so work is not transferred automatically. Recording starts only
when the visitor chooses it and grants microphone permission.

## Verification

`npm test` checks the exact Genesis 6:9 syllables and score, vocal/silent shva
contrasts, all seven pronunciation profiles, chet/soft-kaf/hard-kaf distinctions,
and the recorded consonant's duration, fades, level, and clipping limits.

Browser verification and limitations are recorded in `WEB-VERIFICATION.md`.
Original source and dependency notices are retained in `LICENSES.md` and
`public/reference/licenses/`.
