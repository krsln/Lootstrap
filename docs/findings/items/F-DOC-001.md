---
id: F-DOC-001
title: CHANGELOG is years behind the package version
status: open
severity: medium
category: DOC
reported: 2026-12-09
updated: 2026-12-09
locations:
  - CHANGELOG.md
  - package.json
---

## Summary

The latest CHANGELOG entry is `22.2.10-beta.0` dated 2022-02-10, while `package.json` is now at `26.12.9-beta.0`.

## Evidence

`CHANGELOG.md` has two entries (22.2.7-beta.0, 22.2.10-beta.0); `package.json` `version` is `26.12.9-beta.0`.

## Impact

Consumers cannot see what changed between versions, and the file claims to document all notable changes.

## Recommendation

Backfill from the git history or declare the file discontinued and point to GitHub releases. Decide a policy for future releases.
