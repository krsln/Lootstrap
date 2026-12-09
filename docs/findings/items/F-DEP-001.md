---
id: F-DEP-001
title: JavaScript build dependencies are unused
status: resolved
severity: low
category: DEP
reported: 2026-12-09
updated: 2026-12-09
resolved: 2026-12-09
locations:
  - package.json
---

## Summary

`rollup`, `@rollup/plugin-*` and `terser` are listed in `devDependencies` but are only referenced by the JS pipeline described in F-BLD-002, which has no sources.

## Evidence

No JavaScript source or rollup config exists in the repository (see F-BLD-002).

## Impact

Longer installs, a larger lockfile and extra dependency updates with no benefit.

## Recommendation

Decide F-BLD-002 first. If JS is dropped, remove these packages and regenerate `package-lock.json`.

## Resolution

The premise no longer holds: the repository now has a JavaScript pipeline (`javascript/`, `build/Config/rollup.config.mjs`) that uses `rollup`, `@rollup/plugin-*` and `terser`. Verified by running `npm run js`, which produced all `dist/js` bundles.
