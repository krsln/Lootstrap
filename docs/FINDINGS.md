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

| ID         | Title                                             | Severity | Area  |
|------------|---------------------------------------------------|----------|-------|
| F-SCSS-007 | Button focus ring has less than 3:1 contrast      | low      | scss/ |
| F-SCSS-013 | Modal has no backdrop                             | medium   | scss/ |
| F-SCSS-014 | Vertical alignment utility is commented out       | medium   | scss/ |
| F-SCSS-015 | Navbar toggler icon is white on light backgrounds | medium   | scss/ |

Severity: **high** breaks output or a supported use, **medium** degrades quality or will break later, **low** is cleanup.

## scss/

### F-SCSS-007 — Button focus ring has less than 3:1 contrast

- Severity: low (accepted for now)
- Location: `scss/Abstracts/_structural-variables.scss` (`$Btn-link-focus-box-shadow`)
- Verified: measured on a focused `.Btn-close` in Chromium: about 2.3:1 in Light and 2.6:1 in Dark.
- Impact: keyboard users may miss the focus position.
- Fix: raise the ring opacity or use a solid ring color.

### F-SCSS-013 — Modal has no backdrop

- Severity: medium
- Location: `scss/Structure/Components/_modal.scss` (the `.Modal-backdrop` rules are commented out)
- Verified: opened the live demo on `visual-tests/Components/Modal.html` in Chromium; the page behind the modal is not
  dimmed.
- Impact: an open modal does not stand out from the page, and there is no class to add a backdrop.
- Fix: restore `.Modal-backdrop` with its variables, or dim the `.Modal` element itself.

### F-SCSS-014 — Vertical alignment utility is commented out

- Severity: medium
- Location: `scss/Structure/Utils/_utilities.scss` (`"Align"`)
- Verified: the compiled CSS has no `.Align-top`, `.Align-middle` or `.Align-bottom`.
- Impact: tables cannot be aligned with a utility class; `visual-tests/Components/Tables.html` defines them locally.
- Fix: restore the `Align` entry and remove the page styles.

### F-SCSS-015 — Navbar toggler icon is white on light backgrounds

- Severity: medium
- Location: `scss/Structure/Components/Nav/_navbar.scss` (`.Navbar-toggler-icon`)
- Verified: opened `visual-tests/Components/Navbar.html` at 420 px in Chromium; the icon is barely visible on the light
  navbar. Its SVG stroke is a fixed `rgba(255, 255, 255, 0.55)`.
- Impact: users on small screens may not find the menu button.
- Fix: choose the stroke color by theme or navbar variant.

## javascript/

None.

#  TODOs
hsl to oklch changes
