# Findings

Verified issues in the library source. **Scope: `scss/` and `javascript/` only.** Build, packaging, documentation and
repository hygiene are handled through normal changes and are not tracked here.

## Rules

- A finding states what is wrong, where, and how it was verified. Unverified suspicions are not recorded.
- IDs are `F-SCSS-NNN` and `F-JS-NNN`, sequential and never reused.
- When a finding is fixed, delete its section in the same change and mention the ID in the commit message.
  Git history is the record of resolved findings.
- Keep this file current: add, update or remove entries in the same change that affects them.

## Summary

| ID         | Title                                                   | Severity | Area  |
|------------|---------------------------------------------------------|----------|-------|
| F-SCSS-001 | Deprecated `color.opacity()` used in `Opaque()`         | medium   | scss/ |
| F-SCSS-002 | Form partials in `Forms/ToDo` are excluded from output  | medium   | scss/ |
| F-SCSS-003 | TODO markers without a description or owner             | low      | scss/ |

Severity: **high** breaks output or a supported use, **medium** degrades quality or will break later, **low** is cleanup.
No findings are open for `javascript/`.

## scss/

### F-SCSS-001 — Deprecated `color.opacity()` used in `Opaque()`

- Severity: medium
- Location: `scss/Abstracts/Functions/_color.scss:35` (called from `scss/Structure/Components/_alert.scss:173`)
- Verified: `npx sass scss/lootstrap.scss` prints `DEPRECATION WARNING [color-opacity]`. It is the only warning in the build.
- Impact: Dart Sass removes deprecated functions in a future major version, which turns the warning into a build failure.
- Fix: replace `color.opacity($foreground)` with `color.channel($foreground, "alpha")` and confirm the compiled CSS is unchanged.

### F-SCSS-002 — Form partials in `Forms/ToDo` are excluded from output

- Severity: medium
- Location: `scss/Structure/Forms/index.scss:2-3`, `scss/Structure/Forms/ToDo/_input-fields.scss`
- Verified: the `@forward` lines for `ToDo/form-check` and `ToDo/input-fields` are commented out (`// TODO: uncomment`), and
  `_input-fields.scss` still has open cases (empty input, input with and without placeholder).
- Impact: these styles never reach the compiled CSS, so the form components they describe are not available.
- Fix: finish and enable them, or move them out of `scss/` so the source tree only contains what is built.

### F-SCSS-003 — TODO markers without a description or owner

- Severity: low
- Location:
  - `scss/Structure/Utils/_custom.scss:6` (Bg-gradient)
  - `scss/Structure/Components/Buttons/_btn.scss:245` (Btn-link)
  - `scss/Structure/Components/_card.scss:174` (empty `TODO: ...`)
  - `scss/Structure/Components/_calendar.scss:15` (no description)
  - `scss/Abstracts/_structural-variables.scss:24`, `scss/Abstracts/Mixins/_theme.scss:26` (commented-out code)
- Verified: `grep -rn TODO scss`.
- Impact: planned work is invisible outside these files, and the empty ones cannot be acted on.
- Fix: turn the meaningful ones into entries here, delete or rewrite the rest.

## javascript/

None.


#  TODOs
hsl to oklch changes
