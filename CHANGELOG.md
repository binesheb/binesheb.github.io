# Changelog

All notable changes to this repository are documented here.

This project follows [Semantic Versioning](https://semver.org/). For this static website, a release version represents the published site snapshot rather than an installed application.

## [Unreleased]

### Added
- CR-020: add the public Parking Management repository link to its project card.
- CR-019: add the public NavIC / GPS Bridge repository link to its project card.
- CR-017: declare the existing personal logo as the homepage favicon.
- CR-016: complete Open Graph sharing metadata with the existing hero photograph and image description.
- CR-015: declare the preferred HTTPS homepage URL with a self-referencing canonical link.
- CR-014: restore progressive-enhancement expertise animations with a one-time stagger and reduced-motion support.
- Added LetterVault / JCMS to selected projects, highlighting verified application architecture, correspondence workflows, access controls and document-rendering capabilities.

### Fixed
- CR-024: promote 20 section subheadings to H3 while retaining their H4 typography and card hover motion.
- CR-023: use supporting text semantics for the animated professional titles while retaining the primary name heading and existing animation.
- CR-021: make the five portfolio project link accessible names unique without changing their visible labels.
- CR-018: link the BINESH OS project card directly to its public repository.
- CR-012: show all six expertise cards without JavaScript-dependent scroll entrance animations.
- CR-011: darken the rotating hero title to improve contrast against the light fallback background.
- CR-010: constrain the hero subtitle width to reduce overlap with the portrait, and refresh the stylesheet version.
- CR-009: version the main stylesheet URL to avoid reuse of stale stylesheet cache entries after changes.
- CR-008: show the primary name heading independently of the image-loading callback without changing other animations.
- CR-007: provide a light hero fallback background with isolated stacking to preserve the photograph layer.
- CR-006: improve the 404 return button contrast to WCAG AA for normal-sized white text.
- CR-005: disable the JavaScript-dependent full-screen loading overlay without altering the existing scripts or animations.
- CR-004: retain the existing Capabilities navigation link by removing runtime navbar link deletion.
- CR-003: preserve the six canonical expertise cards, including titles, descriptions and icons, by removing runtime content rewriting.
- CR-002: preserve canonical About Me text by removing the duplicate JavaScript biography replacement.
- CR-001: keep existing portfolio project links visible without hover and provide a visible keyboard focus outline.
- Corrected the 404 page's return link so it remains portable when the site is served from a project or preview path instead of the domain root.

## [0.1.2] - 2026-08-22

### Added
- Added a GitHub Actions check that validates HTML parsing and verifies local asset references on pushes and pull requests targeting `main`.

## [0.1.1] - 2026-08-20

### Changed
- Added a clear repository and deployment overview to the project documentation.
- Documented safe manual updates, rollback, and the GitHub Pages deployment model.

## [0.1.0]

### Added
- Initial personal portfolio website baseline.
