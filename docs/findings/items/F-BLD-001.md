---
id: F-BLD-001
title: npm scripts reference build files that do not exist
status: resolved
severity: high
category: BLD
reported: 2026-12-09
updated: 2026-12-09
resolved: 2026-12-09
locations:
  - package.json
  - build/VersionUpdater.mjs
  - build/CssBanner.mjs
  - build/Config/postcss.config.mjs
---

## Summary

The `Change-version`, `Change-header` and `css-prefix-main` scripts call `build/VersionUpdater.mjs`, `build/CssBanner.mjs` and `build/Config/postcss.config.mjs`. None of these paths exist. The repository contains `build/Header.js`, `build/VersionUpdater.js` and `build/postcss.config.js`, and has no `build/Config/` directory.

## Evidence

`npm run Change-version` fails with `Error: Cannot find module '/.../build/VersionUpdater.mjs'`. `Change-version` and `Change-header` are part of `css-pre`, which is the first step of `css`, `dist`, `p:live` and `p:beta`. Compiling directly with `npx sass scss/lootstrap.scss` succeeds, so only the npm script chain is broken.

## Impact

The documented build and release commands (`npm run css`, `dist`, `p:live`, `p:beta`) cannot run, so a release cannot be produced through the defined pipeline.

## Recommendation

Choose one layout and make scripts and files agree: either point the scripts at the existing `build/*.js` files (the banner script is `Header.js`), or rename and move the files to `build/*.mjs` and `build/Config/`. Verify with a full `npm run css`.

## Resolution

Fixed upstream in the 2026-12-09 branch update: `build/VersionUpdater.mjs`, `build/CssBanner.mjs`, `build/Banner.mjs` and `build/Config/postcss.config.mjs` now exist and match the script paths in `package.json`. Verified by running the full `npm run css` in a clean copy of the branch: it completes and writes `dist/css/lootstrap(.min).css`.
