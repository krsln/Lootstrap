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

| ID         | Title                                                    | Severity | Area        |
|------------|----------------------------------------------------------|----------|-------------|
| F-SCSS-002 | Form partials in `Forms/ToDo` are excluded from output   | medium   | scss/       |
| F-SCSS-003 | Vague TODO marker in `_card.scss`                        | low      | scss/       |
| F-SCSS-007 | Button focus ring has less than 3:1 contrast             | low      | scss/       |
| F-SCSS-008 | `find-safe-color` can miss the requested ratio           | low      | scss/       |
| F-SCSS-010 | Sass function names follow no single convention          | low      | scss/       |
| F-SCSS-011 | Readonly inputs and Dark sub-header text are below 4.5:1 | low      | scss/       |
| F-JS-001   | Ripple is not bound to buttons added later               | medium   | javascript/ |

Severity: **high** breaks output or a supported use, **medium** degrades quality or will break later, **low** is cleanup.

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

### F-SCSS-007 — Button focus ring has less than 3:1 contrast

- Severity: low (accepted for now)
- Location: `scss/Abstracts/_structural-variables.scss` (`$Btn-link-focus-box-shadow`)
- Verified: measured on a focused `.Btn-close` in Chromium: about 2.3:1 in Light and 2.6:1 in Dark.
- Impact: keyboard users may miss the focus position.
- Fix: raise the ring opacity or use a solid ring color.

### F-SCSS-008 — `find-safe-color` can miss the requested ratio

- Severity: low
- Location: `scss/Abstracts/Functions/Text-color/_wcag-safe-colors.scss:29-62`
- Verified: compiled the function directly. For `#6f42c1` it returns black at 3.23:1 when 4.5:1 is requested; for
  `#198754` it returns white at 4.53:1 when 7:1 is requested.
- Impact: none on the output today, because it is not called. A caller would get a failing color without any warning.
- Fix: also search in the other direction and report a failure, or delete the unused functions.

### F-SCSS-010 — Sass function names follow no single convention

- Severity: low
- Location: `@function` declarations under `scss/Abstracts/`
- Verified: listed all 30 declarations. At least these styles exist side by side: `Color-To-RGB`, `Color-ByLightness`,
  `Color-contrast-best`, `find-safe-color`, `sRGBToLinear`, `Luminance`.
- Impact: names are hard to predict, and renaming gets more costly once users of the SCSS sources call them.
- Fix: pick one convention (`_color.scss` mostly uses `Color-Tint` / `Color-To-RGB`), rename across `scss/` and check that
  the compiled CSS is unchanged.

### F-SCSS-011 — Readonly inputs and Dark sub-header text are below 4.5:1

- Severity: low
- Location: `scss/Structure/Forms/_form-control.scss` (`&:disabled, &[readonly]`), `scss/Abstracts/Mixins/_theme.scss`
  (`$C-muted` in Dark)
- Verified: readonly input text measured in Chromium at 1.85:1 in Light and 4.03:1 in Dark; muted color on the Dark
  sub-header background computed at 4.23:1.
- Impact: readonly values are content to be read, but they are styled like disabled ones.
- Fix: give `[readonly]` its own text color, and use a slightly lighter muted color on the Dark sub-header.

## javascript/

### F-JS-001 — Ripple is not bound to buttons added later

- Severity: medium
- Location: `javascript/src/Btn-ripple.js` (automatic `install` at the end)
- Verified: in Chromium, a `.Btn-ripple` button inserted after the script had loaded showed no ripple until
  `Impulse.install` was called for it.
- Impact: frameworks that render after load (for example Angular) must call `install` themselves, and this is not
  documented.
- Fix: document `install` / `destroy`, or bind one delegated listener on `document` (changes how `destroy` works).


#  TODOs
hsl to oklch changes
