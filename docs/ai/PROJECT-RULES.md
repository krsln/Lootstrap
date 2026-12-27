# Lootstrap Project Rules

- Repository: https://github.com/krsln/Lootstrap (public)
- Package: `@qrsln/lootstrap`, an SCSS library with a small JavaScript part
- Default branch: `master`

## Layout

- `scss/`: library sources. Entry points: `lootstrap.scss`, `lootstrap-basic.scss`
- `javascript/`: JavaScript sources
- `build/`: build scripts
- `visual-tests/`: HTML pages that check the library
- `docs/`: project documentation

## Verification

- `npm run css-dev`: build CSS
- `npm run js`: build JavaScript
- `npm run check:visual`: check visual-test pages against the SCSS

## Restrictions

- Do not run `npm run css` or `npm run dist`: they delete `dist/css`, change the version in `package.json` and rewrite `scss/_header.scss`.
- Never run `npm run p:live` or `npm run p:beta`: they publish to npm.
- Do not run `npm run release-build`: it deletes `dist/css` and rewrites `scss/_header.scss`.
- Do not edit `scss/_header.scss` by hand. It is generated.
- `npm run css-dev` rewrites tracked files in `dist/css/`, and `npm run js` rewrites tracked files in `dist/js/`. Do not deliver them. Run `git status` before building and restore only what your build changed.

## Findings

- `docs/FINDINGS.md` has its own maintenance rules. Update it in the same change: remove the entry you fix, and add a verified `scss/` or `javascript/` issue that you find but do not fix. Say which IDs changed.
