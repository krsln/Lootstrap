---
id: F-BLD-002
title: Published package omits dist/js although main and module point to it
status: resolved
severity: medium
category: BLD
reported: 2026-12-09
updated: 2026-12-09
resolved: 2026-12-09
locations:
  - package.json
---

## Summary

`main` points to `../../../dist/js/lootstrap.js` and `module` to `dist/js/lootstrap.esm.js`, but the `files` list only publishes `dist/css` and `scss/**/*.scss`. The JS bundles are built into `dist/js` and then left out of the npm tarball.

## Evidence

`../../../package.json` `files` contains `dist/css` and `scss/**/*.scss`. `npm run js` (run in a clean copy of the branch) creates `dist/js/lootstrap(.esm|.bundle)(.min).js` plus source maps. Original report: the pipeline did not exist; it does now, which makes the packaging gap the remaining problem.

## Impact

Consumers who resolve the package through `main` or `module` get a path that is not in the published package, so JS imports fail.

## Recommendation

Add `../../../dist/js` to `files` (and decide whether `javascript/` sources should ship). If the JS output is not meant to be consumed, remove `main` and `module` instead.

## Resolution

`../../../dist/js` was added to the `files` list in `package.json`; the JS output is intended to be published. Verified with `npm run dist` followed by `npm pack --dry-run` in a clean copy: the tarball contains `dist/css` (8 files), `dist/js` (12 files, including the targets of `main` and `module`), `scss/**/*.scss`, `package.json`, `README.md` and `LICENSE`. Because `files` is an allow-list, `docs/`, `tests/`, `build/`, `javascript/`, `scripts/` and the CHANGELOG are already excluded and no `.npmignore` is needed.
