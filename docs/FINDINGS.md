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
| F-SCSS-017 | No `.Svg-bg` helper                          | low      | scss/ |
| F-SCSS-018 | `F-black` and `F-none` apply the dark filter | low      | scss/ |

Severity: **high** breaks output or a supported use, **medium** degrades quality or will break later, **low** is cleanup.

## scss/

### F-SCSS-007 — Button focus ring has less than 3:1 contrast

- Severity: low (accepted for now)
- Location: `scss/Abstracts/_structural-variables.scss` (`$Btn-link-focus-box-shadow`)
- Verified: measured on a focused `.Btn-close` in Chromium: about 2.3:1 in Light and 2.6:1 in Dark.
- Impact: keyboard users may miss the focus position.
- Fix: raise the ring opacity or use a solid ring color.

### F-SCSS-017 — No `.Svg-bg` helper

- Severity: low
- Location: `scss/Structure/Utils/_filters.scss`
- Verified: nothing in the compiled CSS uses `--ls-svg-icon`.
- Impact: `visual-tests/Utilities/Filters.html` defines `.Svg-bg` locally.
- Fix: decide whether an SVG background helper belongs in the library.

### F-SCSS-018 — `F-black` and `F-none` apply the dark filter

- Severity: low
- Location: `scss/Abstracts/_variables.scss` (`$Filter-colors`, `"black"` and `"none"`)
- Verified: in Chromium, a black square with `.F-black` renders as `#353B41`, the same as `.F-dark`; `"none"` points to
  the same value.
- Impact: `.F-black` is not black, and `.F-none` recolors the element.
- Fix: give `black` its own filter, and let `none` apply no color filter.

## javascript/

None.

#  TODOs
hsl to oklch changes
