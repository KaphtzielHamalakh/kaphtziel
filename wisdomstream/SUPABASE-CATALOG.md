# Editing the Wisdom Stream catalog

Open the Stillwater/Wisdom Stream project in Supabase and choose Table Editor → `wisdom_cards`. The video catalog remains in `wisdom_video_library`.

1. For a new reading, create a row with a unique, permanent `card_id` and `kind = reading`. An artwork uses `kind = art`.
2. In `card` (JSON), use the exact same value for `id` as for `card_id`. Supply `group`, `theme`, `text`, `author`, `source`, `kind`, and a source `url` over HTTPS. For art, follow an existing artwork row and preserve rights and attribution. Use cleared material only.
3. Keep `published` off while drafting. Set it to true once the card is ready, then open Wisdom Stream and use Fresh mix or pull from the top. Readers can only see published rows. Never put names, notebook entries, or other private material in this table.
4. To correct a published card, edit the JSON and keep the ID. This preserves saved links. Published edits and additions do not need an App Store update once the remote-catalog iPhone build is installed.

Example (a published reading can omit an artwork image):

```json
{
  "id": "sw-okakura-tea-making-room",
  "group": "Aesthetics",
  "theme": "moss",
  "text": "The space inside a pitcher is what lets it hold water. In a room, the open space lets people move. Look for what a little unfilled space makes possible.",
  "author": "Kakuzō Okakura",
  "source": "The Book of Tea · III. Taoism and Zennism · The usefulness of empty space · 1906",
  "url": "https://www.gutenberg.org/files/769/769-h/769-h.htm",
  "kind": "Reading note"
}
```
