---
id: F-SCSS-003
title: Untracked TODO markers in SCSS sources
status: open
severity: low
category: SCSS
reported: 2026-12-09
updated: 2026-12-09
locations:
  - scss/Structure/Utils/_custom.scss:6
  - scss/Structure/Components/Buttons/_btn.scss:245
  - scss/Structure/Components/_card.scss:174
  - scss/Structure/Components/_calendar.scss:15
  - scss/Abstracts/_structural-variables.scss:24
  - scss/Abstracts/Mixins/_theme.scss:26
---

## Summary

Several TODO comments carry no tracking: Bg-gradient, Btn-link, an empty `TODO: ...` in the card, an unexplained one in the calendar, and two notes about removing or revisiting variables and mixins.

## Evidence

`grep -rn "TODO" scss` lists them. The calendar note has no description.

## Impact

Intended work is invisible to anyone not reading these files, and unexplained notes cannot be acted on.

## Recommendation

Promote the meaningful ones to findings with their own IDs, and delete or rewrite the rest.
