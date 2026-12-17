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
| F-SCSS-002 | Form partials in `Forms/ToDo` are excluded from output  | medium   | scss/ |
| F-SCSS-003 | Vague TODO marker in `_card.scss`             | low      | scss/ |

Severity: **high** breaks output or a supported use, **medium** degrades quality or will break later, **low** is cleanup.
No findings are open for `javascript/`.

## scss/

### F-SCSS-002 — Form partials in `Forms/ToDo` are excluded from output

- Severity: medium
- Location: `scss/Structure/Forms/index.scss:2-3`, `scss/Structure/Forms/ToDo/_input-fields.scss`
- Verified: the `@forward` lines for `ToDo/form-check` and `ToDo/input-fields` are commented out (`// TODO: visually test`), and
  `_input-fields.scss` still has open cases (empty input, input with and without placeholder).
- Impact: these styles never reach the compiled CSS, so the form components they describe are not available.
- Fix: finish and enable them, or move them out of `scss/` so the source tree only contains what is built.

### F-SCSS-003 — Vague TODO marker in `_card.scss`

- Severity: low
- Location:
  - `scss/Structure/Components/_card.scss:174` (empty `TODO: ...`)
- Verified: `grep -rn TODO scss`.
- Impact: the intended work cannot be acted on without knowing what to improve.
- Fix: state what to improve (or turn it into an entry here), or delete the marker.

## javascript/

None.


#  TODOs
hsl to oklch changes
