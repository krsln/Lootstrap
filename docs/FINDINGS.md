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

| ID         | Title                                        | Severity | Area  |
|------------|----------------------------------------------|----------|-------|
| F-SCSS-007 | Button focus ring has less than 3:1 contrast | low      | scss/ |
| F-SCSS-016 | There is no Dropdown component               | medium   | scss/ |
| F-SCSS-017 | No `.Svg-bg` helper and no `F-night` filter  | low      | scss/ |

Severity: **high** breaks output or a supported use, **medium** degrades quality or will break later, **low** is cleanup.

## scss/

### F-SCSS-007 — Button focus ring has less than 3:1 contrast

- Severity: low (accepted for now)
- Location: `scss/Abstracts/_structural-variables.scss` (`$Btn-link-focus-box-shadow`)
- Verified: measured on a focused `.Btn-close` in Chromium: about 2.3:1 in Light and 2.6:1 in Dark.
- Impact: keyboard users may miss the focus position.
- Fix: raise the ring opacity or use a solid ring color.

### F-SCSS-016 — There is no Dropdown component

- Severity: medium
- Location: `scss/Structure/Components/` (no dropdown partial)
- Verified: the compiled CSS only positions `.Dropdown-menu` inside `.Navbar-nav` and `.Nav-tabs`; `.Dropdown-item` and
  `.Dropdown-divider` have no rules.
- Impact: dropdown markup renders as a plain, always visible list; `visual-tests/Forms/FormControlGroup.html` styles it
  locally.
- Fix: add a Dropdown component, then remove the page styles.

### F-SCSS-017 — No `.Svg-bg` helper and no `F-night` filter

- Severity: low
- Location: `scss/Structure/Utils/_filters.scss`
- Verified: the compiled CSS has `.F-light` and `.F-dark` but no `.F-night`, and nothing uses `--ls-svg-icon`.
- Impact: `visual-tests/Utilities/Filters.html` defines `.Svg-bg` locally, and its night sample is shown unfiltered.
- Fix: add the night color to the filter colors and decide whether an SVG background helper belongs in the library.

## javascript/

None.

#  TODOs
hsl to oklch changes
