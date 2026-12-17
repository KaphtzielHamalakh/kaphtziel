# Trope Studio One build notes

## Source provenance

Kinnor Software’s TropeTrainer 3.2 (2005) served as a reference for reverse engineering. The author recreated its cantillation patterns, pronunciation behavior, and reading-selection behavior; no TropeTrainer source code or data files were imported directly. The web edition and local iOS wrapper use the author’s Trope Studio implementation. Separate text, font, encoder, and voice notices still apply; see [the web edition’s source notices](README.md#source-notices).

## Release handoff

The GitHub Pages app is served from this directory. The iOS wrapper bundles its own web assets, so changes here do not replace the resources in a signed iOS archive already uploaded to Apple. Use a new build number and verify the About screen before distributing an updated iOS build. Do not use the legacy attribution in iOS 1.0 (2) for future release notes.
