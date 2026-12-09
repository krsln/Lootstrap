---
id: F-REPO-001
title: dist/ is git-ignored but its files are tracked
status: open
severity: medium
category: REPO
reported: 2026-12-09
updated: 2026-12-09
locations:
  - .gitignore
  - dist/css/lootstrap.css
---

## Summary

`.gitignore` contains `/dist`, yet `dist/css/lootstrap.css`, `lootstrap.css.map` and `lootstrap.min.css` are tracked in git.

## Evidence

`git ls-files dist` lists the three files; `.gitignore` ignores `/dist`. Re-checked after the 2026-12-09 branch update: unchanged, and the tracked files are still committed.

## Impact

Compiled output can drift from the source and produce noisy diffs. The ignore rule gives a false signal about intent.

## Recommendation

Decide intent. If build output should be versioned, remove `/dist` from `.gitignore`. Otherwise run `git rm --cached` on the files.
