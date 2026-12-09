---
id: F-BLD-004
title: css-compile emits index.scss forwarders into dist/css
status: resolved
severity: medium
category: BLD
reported: 2026-12-09
updated: 2026-12-09
resolved: 2026-12-09
locations:
  - package.json
  - scss/Abstracts/index.scss
  - scss/Structure/Components/index.scss
---

## Summary

`css-compile` runs `sass scss/:dist/css/`, which compiles every non-partial file under `scss/`. The `index.scss` forwarder files are therefore compiled too and written to `dist/css/Abstracts/` and `dist/css/Structure/`.

## Evidence

After `npm run css` in a clean copy of the branch, `dist/css/Abstracts` (about 208 KB) and `dist/css/Structure` (about 908 KB) exist and contain 8 extra `.css` files with maps, next to the real `lootstrap*.css` outputs.

## Impact

`dist/css` is published through `files`, so the package ships over 1 MB of fragments that are not entry points, and consumers see misleading files next to the real bundles.

## Recommendation

Compile only the two entry points (`scss/lootstrap.scss` and `scss/lootstrap-basic.scss`) instead of the whole directory, or rename the forwarders to partials (`_index.scss`).

## Resolution

`css-compile` and `sass:Watch` in `package.json` now compile only the two entry points, `scss/lootstrap.scss` and `scss/lootstrap-basic.scss`, to `dist/css/lootstrap.css` and `dist/css/lootstrap-basic.css`. The downstream `css-clean`, `css-prefix` and `css-minify` steps already targeted these files and need no change. Verified with a full `npm run css` in a clean copy: `dist/css` contains exactly the 8 expected files (no `Abstracts/` or `Structure/`), and `lootstrap(-basic)(.min).css` match the previous build apart from the randomised widths and gradients that `scss/Structure/Components/_placeholders.scss` generates on every compile.