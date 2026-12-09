---
id: F-DEP-002
title: package-lock.json is git-ignored and was removed
status: open
severity: info
category: DEP
reported: 2026-12-09
updated: 2026-12-09
locations:
  - .gitignore
  - package.json
---

## Summary

The lockfile was deleted and `package-lock.json` was added to `.gitignore` in the 2026-12-09 branch update. Dependencies are declared with caret ranges only.

## Evidence

`.gitignore` ends with `package-lock.json`; `devDependencies` use `^` ranges (for example `sass`, `postcss`, `rollup`).

## Impact

Installs are not reproducible: two checkouts can resolve different tool versions and produce different CSS or JS output. Recorded for awareness; ignoring the lockfile is a legitimate choice for a library.

## Recommendation

Keep as is if intended. If build reproducibility matters for releases, track the lockfile or pin the build tools exactly.
