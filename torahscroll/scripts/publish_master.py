#!/usr/bin/env python3
"""TorahScroll editorial export: derive public commentary JSON from the private master.
Export the Google Doc as UTF-8 plain text. This script does not access Google,
publish files, or include its private URL. Review source changes before export.
"""
from __future__ import annotations
import argparse
import json
from pathlib import Path
import re
from urllib.parse import quote, urlparse

ID_RE = re.compile(r"^ID: ([a-z0-9-]+) \| Portion: ([a-z0-9-]+) \| Era: (.+?) \| Tradition: (.+)$")
SOURCE_RE = re.compile(r"^Source: (.+?) \| Voice: (.+)$")
REF_RE = re.compile(r"^(.*) ([0-9][0-9ab:–-]*)$")
LICENSE = "Original TorahScroll rendering of the historical source; no modern English edition reproduced."

def compile_master(master: str, base: dict, registry: dict | None, allow_removals: bool) -> dict:
    rows = [line.strip() for line in master.splitlines() if line.strip()]
    old = {card["id"]: card for card in base.get("cards", [])}
    updated = []
    seen = set()
    for index, line in enumerate(rows):
        if not line.startswith("ID: "):
            continue
        match = ID_RE.fullmatch(line)
        if not match or index < 2 or index + 2 >= len(rows):
            raise ValueError(f"Invalid editorial line: {line}")
        entry_id, parsha, era, tradition = match.groups()
        if entry_id in seen:
            raise ValueError(f"Duplicate ID: {entry_id}")
        seen.add(entry_id)
        title = rows[index - 2]
        source = SOURCE_RE.fullmatch(rows[index - 1])
        if not source or not rows[index + 1].startswith("Card: "):
            raise ValueError(f"Missing source or card text for {entry_id}")
        source_ref, attribution = source.groups()
        excerpt = rows[index + 1].removeprefix("Card: ")
        offset = index + 2
        rendering = None
        if rows[offset].startswith("Rendering: "):
            rendering = rows[offset].removeprefix("Rendering: ")
            if rendering not in {"paraphrase", "translation", "original-reflection"}:
                raise ValueError(f"Unknown rendering type for {entry_id}: {rendering}")
            offset += 1
        parts = []
        if offset < len(rows) and rows[offset].startswith("Translation: "):
            parts.append(rows[offset].removeprefix("Translation: "))
            offset += 1
            while offset < len(rows) and rows[offset].startswith("Translation continued: "):
                parts.append(rows[offset].removeprefix("Translation continued: "))
                offset += 1
        translation = "\n\n".join(parts)
        if not excerpt or len(excerpt) > 240:
            raise ValueError(f"Keep a concise excerpt for {entry_id}")
        if rendering in (None, "translation") and (not translation or excerpt.casefold() not in translation.casefold()):
            raise ValueError(f"Translation excerpts must occur verbatim in the optional full translation for {entry_id}")
        verified = old.get(entry_id)
        if not verified or verified.get("sourceRef") != source_ref:
            verified = (registry or {}).get(entry_id)
            if not verified or verified.get("sourceRef") != source_ref:
                raise ValueError(f"Check original source and rights, then register new reference {entry_id}: {source_ref}")
        source_url = verified.get("sourceUrl")
        if not source_url:
            source_match = REF_RE.fullmatch(source_ref)
            if not source_match:
                raise ValueError(f"Verified primary publication URL required for {entry_id}")
            series, section = source_match.groups()
            source_url = "https://www.sefaria.org/" + quote(series.replace(" ", "_"), safe="") + "." + section.replace(":", ".") + "?lang=he"
        link = urlparse(source_url)
        if link.scheme != "https" or not link.hostname or link.username or link.password or link.hostname in {"docs.google.com", "drive.google.com", "chatgpt.com"}:
            raise ValueError(f"Non-public or invalid source link for {entry_id}")
        row = {
            **verified, "id": entry_id, "parsha": parsha, "type": "commentary",
            "title": title, "sourceRef": source_ref, "sourceUrl": source_url,
            "era": era, "tradition": tradition, "excerpt": excerpt,
            "translation": translation, "attribution": attribution, "license": verified.get("license", LICENSE),
        }
        if rendering:
            row.update(rendering=rendering, teacher=attribution)
        updated.append(row)
    missing = [card["id"] for card in base.get("cards", []) if card.get("type") == "commentary" and card.get("id", "").startswith("ts-") and card["id"] not in seen]
    if not updated or (missing and not allow_removals):
        raise ValueError(f"Master has no content or would remove {missing}; validate before using --allow-removals")
    other = [card for card in base.get("cards", []) if not (card.get("type") == "commentary" and card.get("id", "").startswith("ts-"))]
    if set(seen).intersection(card["id"] for card in other):
        raise ValueError("An editorial ID conflicts with a media ID.")
    return {**base, "schemaVersion": 1, "cards": updated + other}

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("master", type=Path, help="Plain-text Google Docs export")
    p.add_argument("base", type=Path, help="Last verified public catalog JSON")
    p.add_argument("output", type=Path, help="New staged JSON; review before publishing")
    p.add_argument("--verified-registry", type=Path,
                   help="New or changed source audit: object keyed by ID, with sourceRef/sourceUrl/attribution/licensing metadata")
    p.add_argument("--allow-removals", action="store_true")
    args = p.parse_args()
    base = json.loads(args.base.read_text(encoding="utf-8"))
    registry = json.loads(args.verified_registry.read_text(encoding="utf-8")) if args.verified_registry else None
    data = compile_master(args.master.read_text(encoding="utf-8"), base, registry, args.allow_removals)
    args.output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Staged {len(data['cards'])} cards at {args.output}")

if __name__ == "__main__":
    main()

