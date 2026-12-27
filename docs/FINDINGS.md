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

| ID         | Title                                                  | Severity | Area        |
|------------|--------------------------------------------------------|----------|-------------|
| F-SCSS-002 | Form partials in `Forms/ToDo` are excluded from output | medium   | scss/       |
| F-SCSS-003 | Vague TODO marker in `_card.scss`                      | low      | scss/       |
| F-SCSS-004 | `preserveAspectRatio` written as a CSS property        | low      | scss/       |
| F-SCSS-005 | Wrong sRGB formula in unused `wcag-safe-colors`        | low      | scss/       |
| F-SCSS-006 | Muted foreground color has low contrast                | medium   | scss/       |
| F-SCSS-007 | Button focus ring has less than 3:1 contrast           | low      | scss/       |
| F-JS-001   | Ripple is not bound to buttons added later             | medium   | javascript/ |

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

### F-SCSS-004 — `preserveAspectRatio` written as a CSS property

- Severity: low
- Location: `scss/Structure/Components/_avatar.scss:111`
- Verified: `csstree-validator` on the compiled CSS reports an unknown property. `preserveAspectRatio` is an SVG
  attribute, not a CSS property.
- Impact: browsers ignore the line, so an avatar `<image>` keeps the default `xMidYMid meet` unless the markup sets the
  attribute.
- Fix: delete the line and set the attribute on the `<image>` element in the markup.

### F-SCSS-005 — Wrong sRGB formula in unused `wcag-safe-colors`

- Severity: low
- Location: `scss/Abstracts/Functions/Text-color/_wcag-safe-colors.scss:16`
- Verified: compared with the WCAG relative luminance definition, which divides `(c + 0.055)` by `1.055` before the
  power. The only call, in `_text-color.scss:46`, is commented out.
- Impact: none on the output today; contrast ratios would be wrong if the function were used.
- Fix: add the division, or delete the file and its `@use`.

### F-SCSS-006 — Muted foreground color has low contrast

- Severity: medium
- Location: `scss/Abstracts/_variables.scss:135` (`$Muted`)
- Verified: computed contrast of `#A7AFB9` on white is 2.21:1; WCAG asks for 4.5:1 for normal text.
- Impact: muted text, such as table captions, is hard to read in the Light theme.
- Fix: use a darker muted color, chosen per theme.

### F-SCSS-007 — Button focus ring has less than 3:1 contrast

- Severity: low (accepted for now)
- Location: `scss/Abstracts/_structural-variables.scss` (`$Btn-link-focus-box-shadow`)
- Verified: measured on a focused `.Btn-close` in Chromium: about 2.3:1 in Light and 2.6:1 in Dark.
- Impact: keyboard users may miss the focus position.
- Fix: raise the ring opacity or use a solid ring color.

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
