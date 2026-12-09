---
id: F-BLD-002
title: Published package omits dist/js although main and module point to it
status: open
severity: medium
category: BLD
reported: 2026-12-09
updated: 2026-12-09
locations:
  - package.json
---

## Summary

`main` points to `dist/js/lootstrap.js` and `module` to `dist/js/lootstrap.esm.js`, but the `files` list only publishes `dist/css` and `scss/**/*.scss`. The JS bundles are built into `dist/js` and then left out of the npm tarball.

## Evidence

`package.json` `files` contains `dist/css` and `scss/**/*.scss`. `npm run js` (run in a clean copy of the branch) creates `dist/js/lootstrap(.esm|.bundle)(.min).js` plus source maps. Original report: the pipeline did not exist; it does now, which makes the packaging gap the remaining problem.

## Impact

Consumers who resolve the package through `main` or `module` get a path that is not in the published package, so JS imports fail.

## Recommendation

Add `dist/js` to `files` (and decide whether `javascript/` sources should ship). If the JS output is not meant to be consumed, remove `main` and `module` instead.
