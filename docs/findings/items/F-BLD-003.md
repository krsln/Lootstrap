---
id: F-BLD-003
title: Stale hard-coded banner comment in build/Header.js
status: resolved
severity: low
category: BLD
reported: 2026-12-09
updated: 2026-12-09
resolved: 2026-12-09
locations:
  - build/Header.js
---

## Summary

`build/Header.js` starts with a literal 2021 banner comment (`Lootstrap v2021.7.29`) before the code that generates the real banner from `package.json`.

## Evidence

The block comment at the top of `build/Header.js` shows version `2021.7.29` and compile date `2021-07-30`, while the template literal below builds the banner dynamically.

## Impact

Misleading when reading the script; it looks like the version source of truth but is not.

## Recommendation

Remove the static comment.

## Resolution

`build/Header.js` was removed in the 2026-12-09 branch update. Banner generation now lives in `build/Banner.mjs` and `build/CssBanner.mjs`.
