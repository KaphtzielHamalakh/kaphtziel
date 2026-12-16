# TorahScroll catalog

The browser reads `data/torahscroll-catalog.json` (schema version 1) at launch. This is the published snapshot of the master translation library plus the media record set. A reader does not need Google Drive access. Edits in the private master document must be copied into a validated catalog snapshot to reach the app; there is no live sync from the private editor's copy. Keep unpublished notes and private documents out of the public catalog.

## Records
- Required: `id` (stable unique ID for saves), `parsha` (Hebcal-compatible slug), `type` (`commentary`, `text`, `reflection`, `video`, `audio`, or `image`), `title`, `sourceRef`, `sourceUrl` (public HTTPS evidence), `excerpt`, `attribution`, `license`.
- Commentary: `era`, `tradition`, longer `translation` (or clearly credited original paraphrase), optional `hebrew`. Confirm the rights of the exact source edition before copying text. For contemporary protected work, write an original paraphrase and link the original instead of copying it.
- YouTube: `videoId` only after checking that the publisher makes the clip embeddable. Leave it out for source links that are not confirmed to be embeddable. Set `embedReference` to the publisher's corroborating page; this is a provenance field.
- Art: `imageUrl`, `imageAlt`, public object/rights link in `sourceUrl`, and exact artist/collection credit plus rights statement. Keep art in the approved asset hosts or store a cleared copy under this path.
- The calendar chooses the week in Israel or Diaspora. A combined portion draws from both components. Existing editorial cards and edition reading links remain available even if the catalog cannot load.
- JSON posts are limited to the reviewed catalog. Batches append automatically as the reader approaches the end. There is also a keyboard-accessible Show more button. The finite edition does not repeat cards.
- Choosing inline video on stores a local preference. The player does not load while off. When on and eligible, only one official privacy-enhanced player loads at a time, begins muted with more than half the player in view, and unloads when it leaves. Reduced Motion requires the reader to click Play here. The original video link is always available.

## Reviewed editorial pages

- Every public feed card, including video, audio, and art, must give at least one meaningful sentence about what the underlying source actually says or shows, and connect it to the parsha. Write original explanations for copyrighted editions. Verify the exact ref and meaning against the primary source before setting `editorialStatus: "reviewed"`. Titles, citations, link prompts, and generic summaries do not satisfy this standard.
- Publish only approved cards to `data/editorial/{slug}/N.json` (1-based `N`, usually 60 cards per page; shape `{schemaVersion:1,cards:[...]}`). Keep stable IDs and deduplicate by exact source citation within the portion. Publish pages before updating `index.json`: `{schemaVersion:1,count,pageSize,pages}`, with `pages = ceil(count/pageSize)`. Use the same destination on web and native. The compatibility catalog at `data/torahscroll-catalog.json` may also include reviewed cards so earlier builds see them.
- `data/linked/` is a raw, behind-the-scenes bibliography for editorial discovery. Never mount it in the feed or fall back to its records when editorial pages run out. A failed or missing editorial fetch leaves curated cards intact.
