# Sources and acknowledgments

Trope Studio Retro adapts the owner-supplied Trope Studio 4.5 Mac app for Kaphtziel. The full source and build inputs are in [the Kaphtziel repository](https://github.com/KaphtzielHamalakh/kaphtziel/tree/main/tropestudioretro-source).

## Original supplied materials

Kinnor Software, Inc., TropeTrainer 3.2 (2005): melody and pronunciation tables, reading catalog, tutorials, exercises, illustrations, original study fonts and translation files. Original credits remain in [the supplied user guide](reference/2005-Users-Guide.pdf). This web adaptation does not claim affiliation with Kinnor or grant new rights to these materials. The original STaM font has a Unicode character-map adaptation. Lesson illustrations are lossless PNG conversions of the supplied BMPs.

The speech synthesis, Hebrew analysis, note assignment, musical notation and recorded fricative samples are retained from the supplied Trope Studio 4.5 Mac reconstruction.

## Text and fonts

- Open Scriptures Hebrew Bible / Westminster Leningrad Codex: [upstream project](https://github.com/openscriptures/morphhb), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The underlying WLC text is public domain. The supplied Mac text is preserved; supplementary study translations are aligned from the earlier web edition.
- JPS 1917 English Bible: public-domain translation, originally obtained from [Sefaria Export](https://github.com/Sefaria/Sefaria-Export). The original supplied HNV translation is used when available, falling back to JPS.
- Noto Serif Hebrew: [SIL Open Font License](fonts/OFL.txt). The shaped SVG glyph outlines in this edition are derived from this font and retain that license.

## Calendar and build dependencies

- [Hebcal core](https://github.com/hebcal/hebcal-es6) 6.17.0, GPL-2.0-or-later. [Retained license](reference/licenses/hebcal-core-LICENSE).
- Hebcal hdate and noaa: GPL-2.0-or-later. [hdate license](reference/licenses/hebcal-hdate-LICENSE), [noaa license](reference/licenses/hebcal-noaa-LICENSE). Exact versions are recorded in the lockfile.
- Vite 6.4.6 and esbuild: build tools under MIT; their package notices are retained by npm installation.
- Optional glyph regeneration uses FontTools 4.60.1 (MIT) and uharfbuzz 0.52.0 (Apache-2.0). The generated font outlines are checked in; ordinary builds need neither tool.

These acknowledgments preserve the original notices and do not relicense the supplied materials.
