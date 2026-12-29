# Changelog

All notable changes to this project are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com), and versions follow [SemVer](https://semver.org).

## [2.6.0] - 2026-12-29

### Added

- The flagship on the home page is the whole Magnia project: the page walks into the kitchen, the kitchen becomes a site on
  a screen, and the front slides aside like a cabinet door to show the management system behind it (`Magnia.tsx`,
  `app/styles/motion/magnia.css`).
- A project page, `/work/magnia/`, with real screens, one request from the first message to a ready file, and a map of the
  ten n8n workflows with the state of each (`MagniaFlows.tsx`).

### Changed

- The before-and-after kitchen moved from the home page to `/work/magnia/` (`MagniaRequest.tsx`).
- Magnia is first in the project list and on `/dev/`. The CV keeps its projects and its two pages.

## [2.5.4] - 2026-12-27

### Changed

- On phones the words of the opening film stand under the picture, and on computers the cables pass over the title.
- In the kitchen section everything the agent writes is under the photo, and the Magnia logo is beside the title.

### Fixed

- On phones the top bar no longer stays over the title of a pinned scene.

## [2.5.3] - 2026-12-27

### Changed

- Scrolling turns each old tool in the services into today's, with a "then / today" switch in place of the pull cord.
- Scrolling carries the thread across the kitchen, and the photo can be dragged from any point.
- The opening button says what it does, and one press plays the film.

### Fixed

- The home page scenes advance by scroll on phones too, also when the browser bars are showing.

## [2.5.2] - 2026-12-27

### Changed

- Every demo credits One Thread, with new screenshots for Community OS and Signature Engine.

### Fixed

- The old tools in the services now always turn into today's by themselves.

## [2.5.1] - 2026-12-27

### Changed

- The Telegram bot demo wears the graphite and coral look and the One Thread logo, with new screenshots.

## [2.5.0] - 2026-12-27

### Added

- The flagship shows a neglected kitchen turning into a new one, whose parts then open one after the other.

### Changed

- The recruiters page, project pages, CV, accessibility statement and 404 page share the thread look of the homepage.
- The high contrast mode reaches every page, and the CV always prints dark on white.

## [2.2.1] - 2026-12-25

### Added

- `/dev/` opens with two floors of windows between the name and the details.
- A stop button for everything that moves by itself in the BOLD demo, and the licences of Gveret Levin and Plex Mono.

### Changed

- Shorter titles for three project pages, plain hyphens in search titles and fuller business details for search engines.
- Ganli demo: on phones the child's day has full-size buttons under the strip.
- Development tools updated (`npm audit` is clean).

## [2.2.0] - 2026-12-25

### Changed

- New colours, **warm sunrise**: nights are a warm near-black, days are cream, and cobalt stays only on buttons,
  bookings and links. The hours live in `app/styles/base/hours.css`; the skies between them pass through peach and
  terracotta. The link preview card follows (`public/og-liz-sunrise.jpg`).
- The night's windows and chat are larger, service rows answer the pointer, Ganli's page shows its dashboards from
  the first screen, and on phones the WhatsApp button hides while scrolling down.
- The home page closes in daylight: a sunrise leads into a cream contact section, with a dark footer under it.

### Added

- A painted sunrise between the night and the morning calendar (`components/night/Sunrise.tsx`): the same building
  from 05:30 to 08:00, with a business that lives on appointments behind each window. With motion off it is simply
  morning.

### Fixed

- On a phone held sideways the morning calendar opens, the opening fits one screen, and the night's conversations are
  laid out flat so no message is cut. The CV no longer runs off narrow screens at the largest text size.
- The menu mark clears at the top of the page, and phone menu links update the address.

## [2.1.0] - 2026-12-16

### Changed

- The site now speaks in **Ribua**, Liz's own typeface: Ribua ExtraBold and Black for headlines, Ribua Text Regular
  and Bold for reading. IBM Plex Sans Hebrew is gone; Plex Mono stays for code bits and the handwritten word in the
  hero stays. Headline sizes, tracking and line height were adjusted for the wider letters: no negative letter
  spacing, wider word gaps, room above the tall ל in animated titles, and a short last word stays on the line with
  the word before it.

### Fixed

- The lit step number in the Content Engine diagram switches in one step, so no in-between frame has weak contrast.

## [2.0.0] - 2026-12-14

### Changed

- New look: **ink & cobalt**. Warm paper, deep navy ink and one cobalt accent replace the rose palette, in day and night mode. Every text pair passes WCAG AA.
- New type: IBM Plex Sans Hebrew for the whole site. Headlines are light with the key words bold; the handwritten face is kept only for the word typed in the hero. IBM Plex Mono for code bits.
- Section labels are short Hebrew instead of English capitals; buttons are flat pills; service cards lost their numbering.
- The rules behind the change, from a study of Eden Jarmon's design method and demo sites, are in `docs/design-system.md`.

- Night is the default look; the day/night switch still remembers the visitor's choice.
- After the hero, a 3D stack of the real projects: scrolling flips through it, with a caption, a counter and keyboard support. It replaces the turning gallery.
- Services became a horizontal accordion: the open panel grows, the others show their title down the spine. Real buttons with `aria-expanded`; phones get plain cards.
- Project pages, rebuilt as a studio presents its work: the project's own screens on a tilted table fill the opening screen and the camera moves in as you scroll; a rounded sheet slides over it with the story in short; then the screens are staged in 3D (a phone leaning on a sunlit wall, phones on a table, a laptop that opens as it scrolls in, a browser that turns to face you), all in CSS around the real screenshots.
- Projects hosted on the site run live inside their page, in a browser frame with a computer / phone switch.
- Previous and next project across the full width, and a dark panel with the project's name that carries you into the next page.
- Section titles rise word by word, each word out of its own slot. Dark sections and the footer open with a rounded edge. Primary buttons carry the arrow in a circle and send one echo ring on hover. The footer ends with a `code & color` wordmark set exactly as wide as the page.

### Fixed

- Text that disappeared on hover or at night (service cards, ghost buttons, the contact form, the footer, the flow lab tabs, the sample chat, testimonial captions). An automated audit now checks every text against its real background on 8 pages, in day and night, at rest and while hovered: 0 failures.

### Removed

- The outlined ghost words behind section titles.
- The turning project gallery (replaced by the stack).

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
