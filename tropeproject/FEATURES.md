# TropeStudio — 2005 TropeTrainer feature inventory

**Kaphtziel web edition:** This inventory describes the supplied Mac reconstruction.
The browser edition retains those features, runs voice synthesis in the browser,
and adds corrected shva handling and a recorded ח / soft כ / ך consonant.
Saved study remains local to each browser; use the study desk's backup and restore
controls to transfer it between installations.

Prepared from the supplied **Kinnor TropeTrainer 3.2 (2005) ISO**, its installation/user guide, XML/INI tables and recovered content. Reviewed November 30, 2026.

This is a working local reconstruction with the original data and teaching material. It is **not a verified, acoustically identical replacement** for Kinnor’s compiled Hebrew singing engine. The table below separates restored functions from adapted behavior and remaining fidelity work.

The later V5 research brief, V6 ZIP and modern TropeTrainer website do not establish what shipped in 2005. Instructions embedded in those documents were treated as source material, not as a replacement for your request.

## Evidence recovered

- 53 melody tables; 4,091 contextual variants; 14,489 stored notes.
- Seven independent pronunciation profiles and nine trope-naming lists.
- 85 source reading groups and 1,025 options. Three internal test/chart groups are excluded from the public reading library; the remaining 82 comprise 61 weekly/combined, 16 holiday/special and five Megillah groups.
- Five courses with 165 curriculum steps.
- All 239 encoded archive entries decoded and structurally validated: 94 RTF lesson documents, 86 exercise text files, 30 BHS files (including a chart book) and 29 translation files.
- The recovered translation covers 9,449 verses. Original line/panel metadata aligns to 9,258 Unicode verses.
- The expanded Unicode library supplies 39 books / 23,206 verses and a second JPS 1917 translation. 75,640 newly indexed biblical practice phrases supplement the original exercises.

## Function-by-function comparison

“Implemented” describes usable application behavior, not certification of every musical interpretation. “Adapted” identifies an intentional modern replacement. “Partial” means some original behavior still needs work or comparison.

| Area | 2005 feature | Primary evidence | Reconstruction status | Details |
|---|---|---|---|---|
| Reading library | Weekly Torah portions, combined portions, weekday and Shabbat Mincha | Manual pp. 7–11; sedrot.xml | Implemented | 61 weekly/combined groups; cycle and variant selectors. |
| Reading library | Annual and three-year triennial aliyah divisions | Manual pp. 8–10; sedrot.xml | Implemented | Original annual, years 1/2/3 and combined-portion schedule variants are retained. |
| Reading library | Maftir and alternative Maftir readings | sedrot.xml | Implemented | Include Maftir with a complete Torah selection, select a variant, or open Maftir separately. |
| Reading library | Haftarah variations by community | Manual pp. 8–11; sedrot.xml | Implemented | Original community labels and noncontiguous sections preserved. |
| Reading library | Festival, fast-day and Rosh Chodesh readings | Manual p. 11; sedrot.xml | Implemented | 16 holiday/special groups and their original options. |
| Reading library | Esther, Ruth, Shir HaShirim, Koheles and Eichah | Manual pp. 6, 11; sedrot.xml | Implemented | All five Megillot, original course families and reading selections. |
| Reading library | Select one aliyah or a complete selection | Manual pp. 8–10 | Implemented | Start with selector; full selection includes the original section labels. |
| Custom readings | Choose book/chapter/verse boundaries and join passages | Manual pp. 10–11 | Implemented | Named, ordered custom sections, including passages from different books. |
| Custom readings | Save, reopen and remove custom selections | Manual p. 11 | Implemented | Study desk with saved melody and word position; local JSON backup/restore. |
| Calendar | Gregorian and Hebrew date selection | Manual p. 12 | Implemented | Month navigation, Gregorian date jump, Hebrew-to-Gregorian converter. |
| Calendar | Israel/Diaspora and annual combined-portion schedule | Manual pp. 8, 12 | Implemented | Hebcal calendar selects the corresponding original catalogue group. |
| Calendar | Automatic festival/community/weekday variant choice | Manual pp. 8–12 | Adapted | Calendar locates the group; the user chooses the exact community, day and cycle option. |
| Text | Hebrew with vowels and cantillation | Manual pp. 13–15 | Adapted | Unicode WLC text, with qere and ketiv; the recovered BHS files remain in reference/recovered-2005. |
| Text | Original verse translation | Manual p. 13; recovered hnv/*.eng | Implemented | 9,449 original translations, with JPS 1917 elsewhere; selectable translation edition. |
| Text | Chumash, STaM and side-by-side Tikkun | Manual pp. 14–16 | Implemented | Scroll on the left, pointed text on the right; recovered STaM font mapped to Unicode. |
| Text | Original Torah scroll lines and 42-line panel boundaries | Manual p. 14; recovered BHS layout markers | Partial | Recovered layout aligned to 9,258 verses / 111,283 words. Unmatched verses reflow; maqqef words remain one selectable unit. |
| Text | Written versus read Hebrew forms | Manual pp. 27–28 | Adapted | Qere in the pointed reader and ketiv in scroll view; WLC editorial data rather than all original BHS edits. |
| Text | Pronounced/silent shva and qamatz gadol/qatan distinctions | Manual p. 14 | Adapted | Syllable/vowel analysis and pronunciation use havarotjs. Color cues distinguish vocal/silent shva and qamatz qatan; classes also appear in the selected-word inspector. Color replaces the original differently sized vowel glyphs. |
| Text | Phrase background colors | Manual pp. 16–17 | Implemented | Etnachta, Sof Pasuk, Zakef Katon, Revia and Tevir groups with persistent configurable colors. |
| Text | Separate trope-function colors | Manual p. 18 | Implemented | Connecting signs, major dividers and other dividers; independent of phrase colors. |
| Text | Special-passage underlining | Manual p. 18; trope definitions | Implemented | Original location/word-range annotations and special-passage browser. |
| Text | Selected word, trope name, transliteration and notes | Manual pp. 13–14 | Implemented | Click to select; syllable stress, source reference and notation from the playback plan. |
| Text | Tradition-specific trope names | tropenames.xml | Implemented | Nine source naming lists, with automatic selection from the melody system. |
| Playback | Double-click a word to chant it | Manual p. 14 | Implemented | Single-word playback, including in the original lesson exercises. |
| Playback | From cursor to reading end and to verse end | Manual p. 19 | Implemented | Explicit word, phrase, verse, end-of-reading and selected-span modes. |
| Playback | Repeat a selected span | Manual p. 19 | Implemented | Click the first word, shift-click the last, enable repeat; stop at any time. |
| Playback | Moving word highlight | Manual pp. 13, 19 | Implemented | Highlight follows actual playback of each generated word. |
| Playback | Independent melody and pronunciation | Manual p. 20; phonemes.ini | Implemented / adapted voice | All seven tables remain independent of all melody choices. The voice realization is an approximation of the original Hebrew engine. |
| Playback | Bass, baritone, tenor, alto, soprano, child | Manual p. 20 | Implemented | Six voice/range choices using local DECtalk synthesis and pitch adjustment. |
| Playback | Transpose ±12 semitones | Manual p. 20 | Implemented | Independent of tempo; selected-word score, MIDI and audio use the same pitch plan. |
| Playback | Speed 1–10 and volume 1–10 | Manual pp. 20–21 | Implemented | Includes mute. Pitch, speed, volume, voice and melody can change during playback; some changes apply on the next word. |
| Playback | Elision of eligible upbeat notes | Manual pp. 26–27 | Adapted | Transfers eligible upbeat material to the preceding servant; timing requires comparison with a running original. |
| Playback | Mixed regular/Eichah Haftarah readings | Manual pp. 9, 20 | Implemented | Alternate melody selection, middle verses / entire reading / standard throughout. |
| Playback | High Holiday melody choice | Manual pp. 9, 20 | Implemented | Four original High Holiday systems, independent of pronunciation and pitch. |
| Music | Every stored 2005 melody and context | tropedef.xml and tropedef_megillot.xml | Data complete | 53 tables, 4,091 contexts and 14,489 notes retained; every stored context is inspectable and auditionable. |
| Music | Neighboring accents and phrase-context selection | Original melody conditions | Implemented | Before/after, second neighbors, phrase group, monosyllables, compound-word flag, source attributes; original first-match XML priority. |
| Music | End-of-aliyah, chapter and book cadences | Original melody conditions | Implemented | Boundaries follow selected reading ranges and biblical book/chapter endings. |
| Music | Explicit word-specific passage melodies | Recovered passages and melody tables | Implemented | Reference-keyed sequences and source word indices, including Megillah blessings, plus explicit attributes. |
| Music | Song of the Sea, creation days and journeys | Original melody conditions; executable 0x4efe13–0x4f08ec | Implemented from source code | Named Binder/Chabad Song-of-the-Sea flags, early/late Zakef phrases, precise journey verse lists and Simchas Torah creation-day cadences. Running-original comparison remains pending. |
| Music | All original syllable allocation and exceptional timing | Compiled Hebrew scan and singing routines | Partial | New syllable planner retains upbeats and continuation groups; it is not a port of every compiled 2005 timing rule. |
| Music | Tehillim table | tropedef.xml, type Tehillim | Archive only | The supplied table uses ordinary trope names and does not cover all poetic accents. It can be auditioned, but Psalms is text study. |
| Teaching | Five original courses and lesson navigation | Manual pp. 22–26; training.xml | Implemented | 165 curriculum steps; original recovered lesson text, fonts, illustrations and melody-dependent notes. |
| Teaching | Learn symbols, names, melodies, then Hebrew words | Manual pp. 22–25; recovered RTF/TXT | Implemented | Original sequential lessons and exercises, with Previous/Next navigation. |
| Teaching | Original exercise files and next/random example | Recovered exercises/*.txt | Implemented | 86 files, containing 37,931 P? example separators; this is a structural count, not a claim of unique exercises. |
| Teaching | Hide/reveal names and listen to the answer | Manual pp. 24–26 | Implemented | Original exercises can hide letters while retaining signs; separate symbol flashcards also available. |
| Teaching | Kadma and common-combination charts | Original course and exercise files | Implemented | Original lesson charts, names resolved according to selected tradition. |
| Teaching | Torah blessings before and after | Recovered T18A/T18B; TorahBlessing tables | Implemented | Exact source word IDs: 34 tokens before (including repeated response), 20 after. |
| Teaching | Haftarah blessings before and after | Recovered H18A/H18B; Haftarah/Blessing tables | Implemented | Before blessing uses Haftarah tropes; after blessing aligns all 147 source tokens, including distinct V81 and Vl81 entries. |
| Teaching | Megillah blessings | Recovered ES18A/ES18B/E18A and literal passage tables | Implemented | 36-word Esther opening, 33-word conclusion and 12-word general Megillah opening. |
| Teaching | All referenced original lesson files | training.xml versus archive contents | One source omission | H20.RTF is referenced twice but absent from the installer. Both steps use the original 20.RTF common-combinations instructions. |
| Printing | Print the selected reading/view/colors/translation | Manual pp. 20–21 | Implemented | Browser print / Save as PDF; screen-only controls are removed from printed output. |
| Printing | Paper, copies, orientation and page selection | Manual pp. 20–21 | Adapted | Delegated to the browser/system print dialog; advanced odd/even printing depends on that dialog. |
| Persistence | Remember display and chanting choices | Manual p. 27 | Implemented | Local browser settings, custom colors and study backup/restore. |

## Pronunciation profiles — exact 2005 labels

These examples come directly from `phonemes.ini` / the supplied JSON, not from a generalized description of a community. In particular, **Lithuanian and German are present in the 2005 tables**, even though the later research brief could not establish them for V6. These are independent from Moroccan, Binder and other melody choices.

| Label | Soft tav | Qamatz gadol | Qamatz qatan | Holam |
|---|---|---|---|---|
| U.S. Sephardi | t | ah | o | o |
| U.S. Ashkenazi | s | o | o | o |
| U.S. Ashkenazi Traditional | s | o | o | oy |
| Sephardi | t | ah | o | o |
| Galician | s | u | u | oy |
| Lithuanian | s | o | o | oy |
| German | s | o | o | au |

The source also maps consonants with/without dagesh, reduced vowels, shva, diphthongs and phoneme durations. All mappings remain in `public/data/pronunciation.json`. The replacement US-English DECtalk core does not contain Kinnor’s Hebrew/regional phonemes; gutturals and regional consonants are explicitly approximated. Source transliterations are preserved.

## Complete melody roster

Names below are copied from the supplied 2005 tables. IDs are TropeStudio catalogue IDs. “High” and standard endings are retained under their actual labels; no unsupported “Binder Low” menu item was invented. The standard Avery/Binder and Avery/Binder High Sof Pasuk entries are separate, as are Rosowsky and Rosowsky (High Silluq).

### Torah — 22

| ID | Exact source label | Description |
|---|---|---|
| 01 | Ashkenazic - Common Melody | A common style used in many Chabad and other synagogues. |
| 03 | Ashkenazic - Rosowsky (High Silluq) | A standard for Ashkenazim of Polish-Lithuanian origin. This version features the Silluq [Sof Pasuk] that Rosowsky taught to his students, not what is documented in his book. Also, the most complex with many detailed exceptions, principally with the 'Munach' trope. Many books on the topic of biblical chant make reference to Rosowsky's work. |
| 04 | Ashkenazic - Rosowsky | A standard for Ashkenazim of Polish-Lithuanian origin. This version features a Silluq [Sof Pasuk] as documented in his book. Also, the most complex with many detailed exceptions, principally with the 'Munach' trope. Many books on the topic of biblical chant make reference to Rosowsky's work. |
| 06 | Ashkenazic - Rosowsky/Lipton | The standard for Ashkenazim of Polish-Lithuanian origin, as modified by Cantor Lipton. Also, the most complex with many detailed exceptions, principally with the 'Munach' trope. Most books on the topic of biblical chant make reference to Rosowsky's work. |
| 09 | Ashkenazic - Binder | This melody is of very traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. |
| 10 | Ashkenazic - Binder/Mod 1 | This melody is of very traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. Modifications to Binder include Sof Pasuk, Zarka and melodies of sequential munachs. |
| 11 | Ashkenazic - Binder Mod 2 | This melody is of very traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. |
| 12 | Ashkenazic - Avery/Binder | This melody Lawrence Avery's variant on the melody taught by Abraham Binder, and is of very traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is a standard for the Reform movement. Sof Pasuk ends on C. |
| 13 | Ashkenazic - Avery/Binder High Sof Pasuk | This melody Louis Avery's variant on the melody taught by Abraham Binder, and is of very traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is a standard for the Reform movement, and is how Lawrence Avery taught it. Sof Pasuk ends on F. |
| 20 | Ashkenazic - Chabad | Standard for Chabad Chasidim. As chanted by Rabbi Mordechai Shusterman z''l. |
| 23 | Ashkenazic - Spiro | Somewhat simplified version of traditional Polish-Lithuanian melody. Simplified version of Rosowsky with fewer musical exceptions. |
| 26 | Ashkenazic - Grob | Simplified based on years of teaching, this is based on traditional European melody. |
| 28 | Ashkenazic - Kreinces | Simplified version of traditional East European melody. |
| 30 | Ashkenazic - British | The standard for Ashkenazim in the United Kingdom (As arranged by H. Mayerowitsch and G. Prince). |
| 32 | Ashkenazic - Hungarian | Torah chant of Hungarian origin. |
| 33 | Ashkenazic - Hungarian - Mod 1 | Torah chant of Hungarian origin with some modifications to Kadma and Etnachta. |
| 36 | Ashkenazic - Goldenberg | This melody a very traditional East European origin as taught by Hazzan D. Goldenberg. |
| 37 | Ashkenazic - Landau | This is based on the Tropes as learned by Cantor David Landau as taught by Hazzan Henry Rosenblum based on the Trope of S. Rosowsky. |
| 38 | Sephardic - Moroccan - Casablanca | Traditional Moroccan melody as chanted in Casablanca. As taught by Yitzchak Revach z'l |
| 39 | Sephardic - Moroccan - (Idelsohn) | Traditional Moroccan melody. A style without added flourishes. (As recorded by A.Z. Idelsohn.) |
| 40 | Sephardic - Syrian - Halab (Aleppo) | Traditional Syrian melody as chanted in Halab (Aleppo) as recorded by A.Z. Idelsohn. |
| 43 | Sephardic - Moses Gaster(Spanish-Portuguese) | The standard melody for Spanish-Portuguese synagogues. |
### Haftarah — 15

| ID | Exact source label | Description |
|---|---|---|
| 02 | Ashkenazic - Common Melody | A common and traditional East European melody. |
| 05 | Ashkenazic - Rosowsky | A traditional melody of East European origin. |
| 14 | Ashkenazic - Binder/Avery (Reform Standard) | A simplified version of the traditional melody of East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is the current standard for the Reform movement. |
| 15 | Ashkenazic - Binder/Avery Mod 2 | A melody of traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is a modified version of the popular Binder/Avery varient. Changes to Binder/Avery include Tipcha and Sof Pasuk in Sof Pasuk phrases, Munach and Etnachta in Etnachta phrases, Munach before Revii, Gershayim, Pazer |
| 17 | Ashkenazic - Binder | A melody of traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is the former standard for the Reform movement. |
| 19 | Ashkenazic - Chabad | Standard for Chabad Chasidim. As chanted by the Lubavitcher Rebbe. |
| 24 | Ashkenazic - Spiro | Somewhat simplified version of traditional Polish-Lithuanian melody. |
| 27 | Ashkenazic - Grob | Simplified based on years of teaching, this is based on traditional European melody. |
| 29 | Ashkenazic - Kreinces | Simplified version of traditional East European melody. |
| 31 | Ashkenazic - British | The standard for Ashkenazim in the United Kingdom (As arranged by H. Mayerowitsch and G. Prince). |
| 34 | Ashkenazic - Urstein | A version of traditional East European melody. |
| 35 | Ashkenazic - Goldenberg | A variation of a common and traditional Lithuanian melody, as taught by Hazzan D. Goldenberg. |
| 41 | Sephardic - Syrian - Halab (Aleppo) | Traditional Syrian melody as chanted in Halab (Aleppo), as recorded by A.Z. Idelsohn. |
| 42 | Sephardic - Moroccan | Traditional Moroccan melody as recorded by A.Z. Idelsohn. |
| 44 | Sephardic - Moses Gaster(Spanish-Portuguese) | The standard melody of Spanish-Portuguese synagogues. |
### HaftarahBlessing — 1

| ID | Exact source label | Description |
|---|---|---|
| 07 | Ashkenazic - Binder | This melody is of very traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is standard for the Reform movement. |
### TorahBlessing — 2

| ID | Exact source label | Description |
|---|---|---|
| 08 | Ashkenazic - Binder | This melody is of very traditional East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is standard for the Reform movement. |
| 22 | Ashkenazic - Spiro | Somewhat simplified version of Rosowsky, which is the standard for Ashkenazim of Polish-Lithuanian origin. |
### HiHoliday — 4

| ID | Exact source label | Description |
|---|---|---|
| 16 | Ashkenazic - Binder Hi Holiday (Mod) | A traditional melody of East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is the current standard for the Reform movement. The Sof Pasuk at the end of an aliyah has been changed. |
| 18 | Ashkenazic - Binder High Holiday | A traditional melody of East European origin. Many Ashkenazim of all streams will find this melody used in their synagogue. This melody is the current standard for the Reform movement. |
| 21 | Ashkenazic - Chabad High Holiday | Standard for Chabad Chasidim. As chanted by Rabbi Mordechai Shusterman z''l. |
| 25 | Ashkenazic - Spiro High Holiday | Somewhat simplified version of Rosowsky, which is the standard for Ashkenazim of Polish-Lithuanian origin. |
### Tehillim — 1

| ID | Exact source label | Description |
|---|---|---|
| 45 | Sephardic - Moses Gaster(Spanish-Portuguese) | The standard melody of Spanish-Portuguese synagogues. |
### Esther — 5

| ID | Exact source label | Description |
|---|---|---|
| 46 | Ashkenazic - Binder: No detours | Version of traditional East European melody as annotated by Abraham Binder. This version implements none of the musical detours that Binder specifies for 18 verses. |
| 47 | Ashkenazic - Jacobson | Version of traditional East European melody. Large set of musical detours. |
| 48 | Ashkenazic - Chabad | Version of Esther as chanted by Rabbi Mordechai Shusterman z''l. This version features a relatively small number of musical detours. |
| 49 | Ashkenazic - Spiro | Version of traditional East European melody as annotated by Pinchas Spiro. Cantor Spiro's Eichah melody was employed for verses using Eichah melody. The melodies for invitational phrases and where special melodies are used have been taken from Joshua Jacobson's version. |
| 50 | Ashkenazic - Spiro: No Detours | Version of traditional East European melody as annotated by Pinchas Spiro. For those interested in a version with no musical detours, this is Cantor Spiro's version, chanted throughout with the melody he annotated. |
### Eichah — 2

| ID | Exact source label | Description |
|---|---|---|
| 51 | Ashkenazic - Spiro | Traditional eastern European melody as annotated by Pinchas Spiro. This version features the special melody annotated by Cantor Spiro for chapter 3. |
| 52 | Ashkenazic - Spiro:No detours | Traditional eastern European melody as annotated by Pinchas Spiro. We have provided this version for those congregations that chant Eichah with no musical detours. |
### Ruth-Koheles-ShirHashirim — 1

| ID | Exact source label | Description |
|---|---|---|
| 53 | Ashkenazic - Spiro | Traditional melody for Ashkenazim of Polish-Lithuanian origin. |

## Preserved source quirks and explicit corrections

- `GEN33:21–35:11` in Vayishlach’s fifth aliyah references a nonexistent verse. The application uses `GEN34:1–35:11`; the original reference is retained as `originalRef`.
- Exodus 20 and Deuteronomy 5 use Jewish verse numbering for the Ten Commandments. Numbers 25:19 is joined to 26:1 for compatibility with the original catalogue and the JPS translation.
- H20.RTF is absent from the original archive despite two curriculum references. The original 20.RTF instructions are used for those common-combination charts.
- Some source trope definitions have empty note lists. The app reports an unavailable melody instead of inventing a tradition-specific tune.
- Some special-passage source ranges are questionable (for example, Esther 7:3 word indices 114–115). They are preserved as source evidence; there is no silent invented correction.
- The Hebrew Bible shown in the main reader remains WLC. Aligning original layout metadata does not assert that every BHS spelling or editorial intervention equals WLC. All recovered source files remain available for comparison.

## Modern additions

Local browser interface; keyboard navigation; instrumental audition; WAV and MIDI export; microphone recording and downloadable practice recordings; persistent lesson completion and notes; saved word position; study backup/restore; responsive mobile layout; 16 newly written study-guide lessons; generated practice phrases; full-book text browsing beyond the original reading excerpts.

These are useful additions, not claims about what the 2005 release advertised. The 2005 manual does not establish later V5 features such as assignment email attachments, iTunes export sessions or 128 instruments, so they are not treated as missing 2005 functions.

## Remaining fidelity work

1. Compare sung Hebrew and each regional pronunciation against a running 3.2 installation or qualified reader. The original Hebrew DECtalk extensions are not ported.
2. Compare the reconstructed special-passage selectors against a running original, and verify remaining compound-accent and syllable timing rules. Code-derived Song-of-the-Sea and journey rules are documented in reference/SPECIAL-PASSAGES.md.
3. Resolve BHS/WLC differences before claiming an exact original scroll layout everywhere; restore the original vowel-size typography if exact presentation is required.
4. Audit source-data anomalies and rare empty melodies with historical evidence. The archived Tehillim table does not establish a complete Psalms-reading implementation.

No claim is made that these remaining items have passed musical/human review.

## Sources

- **Primary:** [2005 Installation and User’s Guide](reference/2005-Users-Guide.pdf), especially printed pages 6–28. The manual on the supplied 2005 disc bears earlier copyright dates; it is still the operational guide shipped with that disc.
- **Primary:** `tropedef.xml`, `tropedef_megillot.xml`, `tropenames.xml`, `phonemes.ini`, `sedrot.xml`, `training.xml`; original hashes are in `TropeStudio/public/data/manifest.json`.
- **Primary:** 239 recovered files in `reference/recovered-2005`; SHA-256 inventory in `recovered-sha256.json`.
- [Open Scriptures Hebrew Bible](https://github.com/openscriptures/morphhb): WLC Unicode text, qere/ketiv and editorial metadata; CC BY 4.0, underlying WLC public domain.
- [Sefaria Export](https://github.com/Sefaria/Sefaria-Export): public-domain JPS 1917 English text.
- [Mechon Mamre / Helmut Richter encoding tables](https://new.mechon-mamre.org/c/hr/tables.htm): Michigan–Claremont cantillation mappings.
- [Hebcal](https://github.com/hebcal/hebcal-es6): current calendar computation; [havarotjs](https://github.com/charlesLoder/havarotjs): new syllabification implementation.
- [DECtalk WASM](https://github.com/echogarden-project/dectalk-wasm) and [phonemic singing syntax](https://dectalk.github.io/dectalk/idh_ref_3_phonemic_syntax_for_singing.htm): local replacement voice implementation.
