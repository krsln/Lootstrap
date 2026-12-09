<!-- GENERATED FILE - DO NOT EDIT. Run `npm run findings:index` to regenerate. -->

# Findings Register

Single index of all tracked findings for this repository. Each finding lives in its own file under
[`docs/findings/items/`](findings/items/). Process, severity definitions and lifecycle are described in
[`docs/findings/README.md`](findings/README.md).

## Open findings by severity

| critical | high | medium | low | info |
|----------|------|--------|-----|------|
| 0        | 0    | 5      | 3   | 1    |

Total: **13** (open: 9, closed: 4)

## Open

| ID                                         | Title                                                                | Severity | Category           | Status | Updated    |
|--------------------------------------------|----------------------------------------------------------------------|----------|--------------------|--------|------------|
| [F-BLD-002](findings/items/F-BLD-002.md)   | Published package omits dist/js although main and module point to it | medium   | Build & Release    | open   | 2026-12-09 |
| [F-DOC-001](findings/items/F-DOC-001.md)   | CHANGELOG is years behind the package version                        | medium   | Documentation      | open   | 2026-12-09 |
| [F-REPO-001](findings/items/F-REPO-001.md) | dist/ is git-ignored but its files are tracked                       | medium   | Repository Hygiene | open   | 2026-12-09 |
| [F-SCSS-001](findings/items/F-SCSS-001.md) | Deprecated color.opacity() used in Opaque()                          | medium   | SCSS Source        | open   | 2026-12-09 |
| [F-SCSS-002](findings/items/F-SCSS-002.md) | Form partials in Forms/ToDo are excluded from the build              | medium   | SCSS Source        | open   | 2026-12-09 |
| [F-DOC-002](findings/items/F-DOC-002.md)   | scss/lootstrap.md contains outdated and unrelated content            | low      | Documentation      | open   | 2026-12-09 |
| [F-REPO-002](findings/items/F-REPO-002.md) | Empty firstCommit.deleteMe file at the repository root               | low      | Repository Hygiene | open   | 2026-12-09 |
| [F-SCSS-003](findings/items/F-SCSS-003.md) | Untracked TODO markers in SCSS sources                               | low      | SCSS Source        | open   | 2026-12-09 |
| [F-DEP-002](findings/items/F-DEP-002.md)   | package-lock.json is git-ignored and was removed                     | info     | Dependencies       | open   | 2026-12-09 |

## Closed

| ID                                       | Title                                                 | Severity | Category        | Status   | Updated    |
|------------------------------------------|-------------------------------------------------------|----------|-----------------|----------|------------|
| [F-BLD-001](findings/items/F-BLD-001.md) | npm scripts reference build files that do not exist   | high     | Build & Release | resolved | 2026-12-09 |
| [F-BLD-004](findings/items/F-BLD-004.md) | css-compile emits index.scss forwarders into dist/css | medium   | Build & Release | resolved | 2026-12-09 |
| [F-BLD-003](findings/items/F-BLD-003.md) | Stale hard-coded banner comment in build/Header.js    | low      | Build & Release | resolved | 2026-12-09 |
| [F-DEP-001](findings/items/F-DEP-001.md) | JavaScript build dependencies are unused              | low      | Dependencies    | resolved | 2026-12-09 |
