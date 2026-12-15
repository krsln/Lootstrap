# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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
