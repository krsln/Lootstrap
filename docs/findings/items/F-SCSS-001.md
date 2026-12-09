---
id: F-SCSS-001
title: Deprecated color.opacity() used in Opaque()
status: open
severity: medium
category: SCSS
reported: 2026-12-09
updated: 2026-12-09
locations:
  - scss/Abstracts/Functions/_color.scss:35
  - scss/Structure/Components/_alert.scss:173
---

## Summary

The `Opaque()` function calls `color.opacity()`, which Dart Sass has deprecated in favour of `color.channel($color, "alpha")`.

## Evidence

`npx sass --no-source-map scss/lootstrap.scss /dev/null` prints `DEPRECATION WARNING [color-opacity]`, with the stack `_color.scss 35:56 Opaque()` called from `_alert.scss 173:14`. It is the only warning in the build.

## Impact

Deprecated functions are removed in a future Dart Sass major version, which would turn the warning into a build failure.

## Recommendation

Replace `color.opacity($foreground)` with `color.channel($foreground, "alpha")` and confirm the compiled CSS is unchanged.
