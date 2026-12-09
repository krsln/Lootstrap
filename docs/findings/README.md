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

| Category | Scope                                                        |
|----------|--------------------------------------------------------------|
| `BLD`    | Build, npm scripts, packaging, versioning, release           |
| `DEP`    | Dependencies and toolchain                                   |
| `SCSS`   | Source under `scss/` (Abstracts, Structure)                  |
| `DOC`    | README, CHANGELOG and other documentation                    |
| `REPO`   | Repository hygiene (ignore rules, tracked files, structure)  |

New categories are added in `scripts/findings.mjs` (`CATEGORIES`) and in this table in the same change.

## Severity

| Severity   | Definition                                                                 |
|------------|----------------------------------------------------------------------------|
| `critical` | Broken release or published artifact, security issue, or data loss.        |
| `high`     | A supported workflow fails or produces wrong output; no easy workaround.   |
| `medium`   | Degraded quality or future breakage (deprecations, drift); workaround exists. |
| `low`      | Cleanup, cosmetic or maintainability issue with no functional effect.      |
| `info`     | Observation or idea, recorded for context. No action required.             |

## Status lifecycle

```
open ──► in-review ──► resolved
  │          │
  └──────────┴──► accepted-risk | wont-fix | invalid
```

| Status          | Meaning                                                              | Requires                         |
|-----------------|----------------------------------------------------------------------|----------------------------------|
| `open`          | Reported and verified, not yet being worked on.                      | Evidence                         |
| `in-review`     | A fix or decision is in progress.                                    |                                  |
| `resolved`      | Fixed and verified.                                                  | `resolved` date, `## Resolution` |
| `accepted-risk` | Understood and consciously left as is.                               | `## Resolution` with rationale   |
| `wont-fix`      | Valid, but will not be addressed.                                    | `## Resolution` with rationale   |
| `invalid`       | Turned out to be incorrect or not reproducible.                      | `## Resolution` with reason      |

## File format

Each finding is a Markdown file with a flat front matter block followed by fixed sections.

| Field       | Required | Notes                                                          |
|-------------|----------|----------------------------------------------------------------|
| `id`        | yes      | `F-<CAT>-NNN`, equals the file name.                           |
| `title`     | yes      | Short, factual, in the imperative or noun form.                |
| `status`    | yes      | See lifecycle.                                                 |
| `severity`  | yes      | See severity.                                                  |
| `category`  | yes      | Must equal the ID prefix.                                      |
| `reported`  | yes      | `YYYY-MM-DD`.                                                  |
| `updated`   | yes      | `YYYY-MM-DD`, bumped on every change.                          |
| `resolved`  | closed   | `YYYY-MM-DD`, only for `resolved`.                             |
| `locations` | yes      | List of repo paths, optionally with `:line`. Must exist unless the finding is resolved or invalid. |

Required sections: `Summary`, `Evidence`, `Impact`, `Recommendation`. Closed findings additionally need `Resolution`.
Findings are written in English.

## Workflow

1. **Report.** `npm run findings:new -- <CAT> <severity> "<title>"`, fill in the sections, include evidence.
2. **Register.** `npm run findings:index` regenerates `docs/FINDINGS.md`.
3. **Work.** Set `status: in-review` while a fix is in progress and bump `updated`.
4. **Close.** Set the closing status, add the `resolved` date (if resolved) and a `## Resolution` section that
   states what was done or why nothing will be done. The file stays in place; closed findings are history.
5. **Verify.** `npm run findings:check` must pass before a change is merged.

## Rules

- The register is generated. Edit finding files, then regenerate.
- Never delete a finding file. Close it instead, so IDs and history stay stable.
- A finding states facts and evidence. Opinions and proposals belong in `Recommendation`.
- Keep one problem per finding. Split compound findings.
- Update findings in the same change that affects them (fix, regression, new evidence).

## Tooling

| Command                                              | Purpose                                              |
|------------------------------------------------------|------------------------------------------------------|
| `npm run findings:new -- <CAT> <severity> "<title>"` | Create a finding from the template with the next ID. |
| `npm run findings:index`                             | Validate, then regenerate `docs/FINDINGS.md`.        |
| `npm run findings:check`                             | Validate all findings and fail if the register is stale. Suitable for CI and pre-commit hooks. |

Validation covers: required fields and sections, enum values, ID format and uniqueness, ID/file/category
consistency, date format and order, closing requirements, and that every `locations` path exists.
