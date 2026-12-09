---
id: F-DOC-002
title: scss/lootstrap.md contains outdated and unrelated content
status: open
severity: low
category: DOC
reported: 2026-12-09
updated: 2026-12-09
locations:
  - scss/lootstrap.md
---

## Summary

The file describes installing `node-sass` and shows a generic `media` mixin example. The project uses Dart Sass (`sass`) with the module system (`@use`).

## Evidence

`scss/lootstrap.md` and the `sass` entry in `devDependencies`.

## Impact

Misleading setup instructions for contributors. The file sits next to the sources and is easy to mistake for current documentation.

## Recommendation

Update it to the current toolchain or delete it.
