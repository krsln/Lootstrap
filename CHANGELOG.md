# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Added the Dropdown component: `.Dropdown`, `.Dropdown-menu` (open with `.Show`), `.Dropdown-item`, `.Dropdown-divider`
  and `.Dropdown-menu-end`. It is styles only.
- Added the `.Modal-backdrop` class.
- Added the `Align-*` vertical alignment utilities, with responsive variants.
- Added a `:focus-visible` ring to `.Btn-close` for keyboard users.
- Added the `Color-Adjust-Lightness` Sass function.
- Added `Btn-ripple` usage to the README, including `install` / `destroy` for buttons rendered later.
- Added installation, SCSS usage and theme sections to the README.
- Added visual test pages for components, forms and utilities, with a tree menu.

### Changed
- **Breaking:** Sass functions were renamed to the `Group-Word-Word` style. Sass does not report the old names; they end up
  as literal text in the CSS.
- Removed the skeleton helpers `randomMinMax` and `RandomNumbersWithSum`.
- The unfinished form partials are no longer shipped in the package.
- **Visible change:** muted text is darker in the Light theme (`#5F6A77`) and slightly lighter in the Dark theme.
- Table captions, input placeholders, plaintext inputs and `.Fg-muted` now follow `--ls-fg-muted`.
- Readonly `.Form-control` values use the default text color; disabled inputs stay muted.
- `.Form-label` now has `width: 100%`.
- `.Avatar` SVG shapes use percentages for `cy`, `rx` and `ry`.
- Skeleton placeholder sizes are fixed values, so every build gives the same CSS.
- Moved unused color helpers from deprecated Sass functions to `sass:color`.
- Release version is chosen by the command: `p:live` publishes a release version, `p:beta` a beta version.

### Fixed
- **Visible change:** theme background colors were lightened where they should have been darkened. Dark and Night page
  backgrounds are now darker than their surfaces, and Light header colors no longer exceed 100% lightness.
- Importing the JavaScript no longer throws where there is no `document` (server-side rendering, Node).
- `.Form-control-plaintext` placeholders now follow the theme.
- Removed `preserveAspectRatio` from the avatar CSS, where browsers ignored it. To crop non-square images, set
  `preserveAspectRatio="xMidYMid slice"` on the `<image>` element.
- Fixed the sRGB formula in `wcag-safe-colors`.
- The JavaScript banner now shows the version being released.
- `.Card-horizontal` now sizes its image correctly, rounds the outer corners and stacks on small screens.
- The navbar toggler icon follows the text color, so it is visible on light backgrounds.
- `Color-WCAG-Find-Safe` (was `find-safe-color`) searches both directions and warns when the ratio cannot be reached.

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

- Theme Colors
- _Utils_
  - Spacing (Right and Left removed)
  - All utility classes

### Fixed

## [22.2.7-beta.0] - 2022-02-07

### Added

- _Components_
  - Badge
  - Themed
  - Tooltip
  - TreeView

- _Utils_
  - Position

### Changed

- _Components_ 
  - Alert
  - Caret
  - Pagination
  - Toast

### Fixed

- _Components_
  - **Pagination**; scale issue fixed when there is only 1 page 
