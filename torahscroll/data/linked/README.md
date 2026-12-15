# TorahScroll source library

The citation-only library has 158,612 distinct portion/source pairs over all 54 annual portions (1,721–3,000 per portion in its first release). It draws from [Sefaria’s December 2026 intertextual link export](https://github.com/Sefaria/Sefaria-Export). Each card links back to Sefaria and names the passage and its Torah anchor; no text edition, full quotations, or modern translations are copied. The hand-selected TorahScroll catalog is separate.

For each slug, `index.json` gives the delivered and available count, page size, and number of pages. The 1-based pages are `1.json`, `2.json`, and so on. Build this archive with `python3 torahscroll/scripts/build_linked_sources.py torahscroll/data/linked`. The builder prioritizes a variety of works and categories, including Or HaChaim, Hasidic commentary, Midrash, and Kabbalah.

The aggregate `index.json` reports measured counts for the available export and published subset.
