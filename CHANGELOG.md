# Changelog

All notable changes to this project are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com), and versions follow [SemVer](https://semver.org).

## [1.4.0] - 2026-11-29

### Added

- A new project, **Content Engine · Lammy**: the brand kit and daily content engine built in n8n. Its page shows both workflows as one animated diagram (the nine stations light up in order) and four real drafts from one day's run as swipeable Instagram-style carousels, copied from the engine's summary email.
- Lammy now knows where she comes from and links to the content engine page.

## [1.3.0] - 2026-11-29

### Added

- Lammy, the site's 3D guide (Three.js, built in code from her character sheet): she greets first-time visitors once, gives a 7-stop tour of the home page, and answers questions in a chat. Every answer comes from the site's own content; what she doesn't know goes to Liz on WhatsApp with the question written.
- Scroll-linked 3D (`lib/scroll-fx`): the page slides over the hero like a curtain while the hero sinks back, a 3D gallery of real project screenshots, a project deck that tips back as cards stack, and text that fills word by word.

### Accessibility

- All the new motion stands still with reduced motion or the accessibility switch; Lammy then stays still but keeps answering. Desktop-only 3D; phones get a plain swipeable gallery.

## [1.2.0] - 2026-11-08

### Changed

- Moved the design to Tailwind CSS v4: every page is styled with utility classes. No visual change, checked by comparing the computed style of every element on every page, in day and night mode, at three widths.
- Regrouped the remaining CSS into `base/`, `components/` and `motion/` with cascade layers. The accessibility modes sit in their own layer, above the components.

### Removed

- About 100 unused CSS rules from earlier versions of the site (old project grid, SVG robot, filters, orbits).

### Fixed

- The header blur works again in Chrome (an old minifier step had dropped the standard `backdrop-filter`).

## [1.1.0] - 2026-11-05

### Changed

- Reorganized the code by responsibility: routes, content, UI components and logic are now separate.
- Split large files into small components and functions, each with a short comment.
- Split the stylesheet into ordered files. No visual change.

### Added

- Unit tests (Vitest) and browser tests (Playwright).
- Prettier, commit message checks, CI and Dependabot.

## [1.0.0] - 2026-11-01

### Added

- A business site and a separate technical page for recruiters.
- Rose palette with a day/night switch.
- Headline written letter by letter with React Bits TechText.
