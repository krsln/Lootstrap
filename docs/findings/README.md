# Findings Process

A **finding** is a verified observation about the repository that needs a decision or an action: a defect,
an inconsistency, technical debt, or a risk. This directory is the system of record for findings; the
[register](../FINDINGS.md) is generated from it.

## Layout

```
docs/
├── FINDINGS.md              Generated register (index). Never edit by hand.
└── findings/
    ├── README.md            This document: process and definitions.
    ├── TEMPLATE.md          Template used by `findings new`.
    └── items/
        └── F-<CAT>-NNN.md   One file per finding, front matter + fixed sections.
scripts/
└── findings.mjs             Tooling: new, index, check (no dependencies).
```

## Identifiers

`F-<CAT>-NNN`, for example `F-BLD-001`. IDs are unique, sequential per category, and **never reused**, even for
invalid or withdrawn findings. The file name must equal the ID.

| Category | Scope                                                       |
|----------|-------------------------------------------------------------|
| `BLD`    | Build, npm scripts, packaging, versioning, release          |
| `DEP`    | Dependencies and toolchain                                  |
| `SCSS`   | Source under `scss/` (Abstracts, Structure)                 |
| `DOC`    | README, CHANGELOG and other documentation                   |
| `REPO`   | Repository hygiene (ignore rules, tracked files, structure) |

New categories are added in `scripts/findings.mjs` (`CATEGORIES`) and in this table in the same change.

## Severity

| Severity   | Definition                                                                    |
|------------|-------------------------------------------------------------------------------|
| `critical` | Broken release or published artifact, security issue, or data loss.           |
| `high`     | A supported workflow fails or produces wrong output; no easy workaround.      |
| `medium`   | Degraded quality or future breakage (deprecations, drift); workaround exists. |
| `low`      | Cleanup, cosmetic or maintainability issue with no functional effect.         |
| `info`     | Observation or idea, recorded for context. No action required.                |

## Status lifecycle

```
open ──► in-review ──► resolved
  │          │
  └──────────┴──► accepted-risk | wont-fix | invalid
```

| Status          | Meaning                                         | Requires                         |
|-----------------|-------------------------------------------------|----------------------------------|
| `open`          | Reported and verified, not yet being worked on. | Evidence                         |
| `in-review`     | A fix or decision is in progress.               |                                  |
| `resolved`      | Fixed and verified.                             | `resolved` date, `## Resolution` |
| `accepted-risk` | Understood and consciously left as is.          | `## Resolution` with rationale   |
| `wont-fix`      | Valid, but will not be addressed.               | `## Resolution` with rationale   |