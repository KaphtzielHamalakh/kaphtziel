# TorahScroll editorial releases

The feed reads `data/torahscroll-catalog.json`. The public JSON is a reviewed snapshot of the private editorial master plus curated media. Do not publish the private master, an export of the master, or its Drive URL.

1. Make editorial changes in the private master. Give each teaching a stable ID, concise source-attributed card, portion, tradition, and era. Only include a full rendering when it is ready for readers.
2. Export the master as UTF-8 plain text. Use the same editorial field format and keep the export outside the repository.
3. From the `torahscroll` folder, build a staged catalog, checking new and changed source references in a separate verified registry before using `--verified-registry`:

   ```shell
   python3 scripts/publish_master.py /path/to/private-master.txt data/torahscroll-catalog.json /tmp/next-catalog.json
   ```

4. Review the staged diff for attribution, missing cards, licenses, and publicly usable links. Replace the catalog and open a GitHub review. Media (official third-party embeds and appropriately licensed images) stays in the runtime catalog when regenerating commentary.

Native consent or App Store handling is outside this web app. For inline web playback, the official privacy-enhanced iframe is created only for the currently eligible visible player; opting out leaves previews.
