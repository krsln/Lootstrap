---
id: F-SCSS-002
title: Form partials in Forms/ToDo are excluded from the build
status: open
severity: medium
category: SCSS
reported: 2026-12-09
updated: 2026-12-09
locations:
  - scss/Structure/Forms/index.scss:2
  - scss/Structure/Forms/ToDo/_input-fields.scss
---

## Summary

`Forms/index.scss` has the `@forward` lines for `ToDo/form-check` and `ToDo/input-fields` commented out with `// TODO: uncomment`. `_input-fields.scss` also contains unfinished cases (empty input, input with and without placeholder).

## Evidence

`scss/Structure/Forms/index.scss` lines 2-3; `grep -n TODO scss/Structure/Forms/ToDo/_input-fields.scss` shows several open cases.

## Impact

These styles never reach `dist/css`, so the form components they describe are not usable. Work in progress is mixed with the shipped source tree.

## Recommendation

Complete and enable them, or move them out of `scss/` (for example to a branch) so that the shipped tree only contains what is built.
