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

| ID         | Title                                                           | Severity | Area  |
|------------|-----------------------------------------------------------------|----------|-------|
| F-SCSS-007 | Button focus ring has less than 3:1 contrast                    | low      | scss/ |
| F-SCSS-012 | Horizontal card with the image on the right rounds left corners | low      | scss/ |

Severity: **high** breaks output or a supported use, **medium** degrades quality or will break later, **low** is cleanup.

## scss/

### F-SCSS-007 — Button focus ring has less than 3:1 contrast

- Severity: low (accepted for now)
- Location: `scss/Abstracts/_structural-variables.scss` (`$Btn-link-focus-box-shadow`)
- Verified: measured on a focused `.Btn-close` in Chromium: about 2.3:1 in Light and 2.6:1 in Dark.
- Impact: keyboard users may miss the focus position.
- Fix: raise the ring opacity or use a solid ring color.

### F-SCSS-012 — Horizontal card with the image on the right rounds left corners

- Severity: low
- Location: `scss/Structure/Components/_card.scss` (`.Card-horizontal .Card-img`)
- Verified: in Chromium, an image placed after `.Card-body` has a radius on its top-left and bottom-left corners and none
  on the top-right.
- Impact: the corners do not follow the card outline when the image is on the right.
- Fix: choose the rounded corners by position, for example with `:first-child` and `:last-child`.

## javascript/

None.

#  TODOs
hsl to oklch changes
