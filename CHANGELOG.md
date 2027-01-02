# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Added the F-night filter.

## [27.1.1] - 2027.01.01

### Added

- Added the styles-only Dropdown component: `.Dropdown`, `.Dropdown-menu`, `.Dropdown-item`, `.Dropdown-divider`, and
  `.Dropdown-menu-end`. Add `.Show` to `.Dropdown-menu` to open it.
- Added the `.Modal-backdrop` class for standalone modal backdrops.
- Added the `Align-*` vertical alignment utilities with responsive variants.
- Added a `:focus-visible` focus ring to `.Btn-close` for keyboard accessibility.
- Added the `Color-Adjust-Lightness` Sass function.
- Added a visual testing environment covering components, forms, and utilities, with a tree-based navigation menu.
- Added the `check:visual` command to validate visual test pages, stylesheet classes, local resources, and HTML
  structure.
- Expanded the README with installation, SCSS usage, theme configuration, and `Btn-ripple` usage, including manual
  `install` and `destroy` methods for dynamically rendered buttons.

### Changed

- **Breaking:** Renamed Sass functions to follow the `Group-Word-Word` naming convention. Old function names are no
  longer supported and may be emitted as literal CSS values without a Sass compilation error.
- Removed the skeleton helper functions `randomMinMax` and `RandomNumbersWithSum`.
- Moved unfinished form partials out of the shipped SCSS source structure.
- **Visible change:** Darkened muted text in the Light theme (`#5F6A77`) and slightly lightened it in the Dark theme to
  improve readability and contrast.
- Updated table captions, input placeholders, plaintext inputs, and `.Fg-muted` to use `--ls-fg-muted`.
- Updated readonly `.Form-control` values to use the default text color while keeping disabled inputs muted.
- Set `.Form-label` width to `100%`.
- Updated `.Avatar` SVG shapes to use percentage-based values for `cy`, `rx`, and `ry`.
- Replaced randomized skeleton placeholder sizes with fixed values to ensure consistent CSS output across builds.
- Updated deprecated Sass color helpers to use modern `sass:color` functions.
- Updated the publishing workflow so `p:live` generates release versions and `p:beta` generates beta versions.

### Fixed

- **Visible change:** Corrected theme background lightness calculations. Dark and Night page backgrounds are now darker
  than their surfaces, and Light header colors no longer exceed 100% lightness.
- Fixed JavaScript imports in environments without `document`, including Node.js and server-side rendering.
- Fixed `.Form-control-plaintext` placeholder colors to follow the active theme.
- Removed the ineffective `preserveAspectRatio` declaration from avatar CSS. Non-square SVG images can now use
  `preserveAspectRatio="xMidYMid slice"` directly on the `<image>` element.
- Fixed the sRGB conversion formula in `wcag-safe-colors`.
- Fixed the JavaScript build banner to display the version being released.
- Fixed `.Card-horizontal` image sizing, outer corner rounding, and responsive stacking on small screens.
- Fixed the navbar toggler icon color to follow the current text color, ensuring visibility on light backgrounds.
- Improved `Color-WCAG-Find-Safe` to search in both directions and issue a warning when the requested contrast ratio
  cannot be reached.

## [26.12.15] - 2026.12.15

### Added

- Added a sequential color mixer playground using Bootstrap, MDBootstrap, MUI, and Primer color palettes.
- Added configurable mixing weights and activation controls for individual theme colors.
- Added `Btn-ripple` with a reusable JavaScript ripple effect implementation.
- Added Rollup configuration for UMD and ESM JavaScript builds.
- Added a visual testing environment with component demonstrations.
- Added SCSS architecture, grid system, publishing, and findings documentation.

### Changed

- Refactored SCSS color manipulation functions with a consistent `Color-*` naming convention.
- Added `Color-Composite`, `Color-Opaque`, `Color-To-RGB`, `Color-To-HSL`, and `Color-Round-RGB` utilities.
- Updated existing components and theme mixins to use the refactored color functions.
- Replaced deprecated color opacity handling with modern Sass color channel APIs.
- Updated theme overlay opacity calculations using `math.div()`.
- Corrected relative module paths across SCSS abstracts, mixins, and components.
- Updated SCSS entry points to explicitly reference their respective `index` modules.
- Separated main and basic stylesheet compilation targets.
- Updated CSS compilation and watch scripts.
- Updated package configuration to include JavaScript distribution files.

### Improved

- Expanded visual tests for Buttons, Alerts, Badges, Accordion, Sidenav, and Toasts.
- Improved component demonstrations covering button states, variants, sizes, icons, and ripple effects.
- Improved project documentation and build workflow.

## [22.2.10-beta.0] - 2022-02-10

### Added

### Changed

- Updated theme colors.
- Updated *Utils*:
    - Removed the right and left spacing utilities.
    - Updated all utility classes.

### Fixed

## [22.2.7-beta.0] - 2022-02-07

### Added

- Added *Components*:
    - Badge
    - Themed
    - Tooltip
    - TreeView
- Added *Utils*:
    - Position

### Changed

- Updated *Components*:
    - Alert
    - Caret
    - Pagination
    - Toast

### Fixed

- Fixed the scaling issue in *Pagination* when only one page is available.