# Design system: ink & cobalt (Dec 2026)

> Updated 25 Dec 2026: the pages run on the hours in `app/styles/base/hours.css` (warm near-black nights, cream days).
> Cobalt is now for buttons, bookings and links only, never a background. The table below is the earlier palette.

Why this exists: in December 2026 the site moved from the rose palette to **ink & cobalt**, after studying how the
designer Eden Jarmon builds sites (her skill page at academy.eden-jarmon.com/skill and the 19 demo sites built with
it). Nothing was copied from her sites; these are the principles taken from them, applied to this brand.

## What the research showed

- **Method before pixels.** Every project starts from a brief and questions (who is the audience, what is the
  goal, what gets most of the space, what happens after the click, how it looks on a phone). Then one design
  direction, then a check on desktop and phone before handoff.
- **One idea per site.** Each demo has a single concept that carries the page (a boarding pass, a fingerprint, a
  book that opens). Her own rule: a site that looks like the previous one in other colours is rejected.
- **Two weights in one headline.** Large headings are set light (200 to 400), and the words that matter are bold
  (700 to 900) or in the one accent colour. This weight contrast is most of the elegance.
- **One accent on a quiet base.** Warm paper or deep navy, ink text, and exactly one accent colour used for the
  primary button, the key word and small markers.
- **Small labels in the reader's language**, with a dot or square marker, not tracked English capitals.
- **Pill buttons**, flat, with the arrow inside a circle on the primary action.

The most formal palettes among the demos were ink and cobalt on paper (a travel studio, an accounting app), navy
and gold (an evening study hall) and stone and brass (a luxury housing project). Ink and cobalt fits a studio that
writes code and designs: it reads as trust and precision, and cobalt is the colour of a link.

## Tokens

| Role | Day | Night |
| --- | --- | --- |
| Paper | `#fbf9f4` | `#0e1124` |
| Paper 2 (fills) | `#f1eee6` | `#151a36` |
| Card | `#ffffff` | `#1a2042` |
| Ink (text) | `#151a2e` | `#f3f1ea` |
| Muted text | `#555b72` | `#a9aec6` |
| Deep sections | `#121731` | `#080a18` |
| Accent (cobalt) | `#2b3fd6` | `#7d8cff` |
| Accent on deep | `#a3aeff` | `#aab4ff` |
| Accent tint | `#e8ebfd` | `#1e2554` |

60% paper, 30% ink and deep sections, 10% cobalt. Every text pair passes WCAG AA (muted on paper 6.4:1, cobalt on
paper 7.2:1). Yellow `#ffc83d` is only the light of the bulb in the hero. Lammy keeps her pink sweater: it is her
own colour, not the site's. WhatsApp buttons stay WhatsApp green.

## Type

- **Ribua**, Liz's own typeface (`app/fonts/ribua`, loaded with `next/font/local`), for headlines: ExtraBold 800,
  with `<em>` in Black 900 (no italics, no colour change, except where a section sets it). Token `--font-head`.
- **Ribua Text** for reading and the interface: Regular 400 and Bold 700. Tokens `--font-display` and `--font-body`.
  Ribua is wide: headline tracking stays near 0 (-0.01em) and line height near 1.1, and clipping slots (`.mask`,
  `.rw`) leave 0.26em above for the tall ל. Only four files ship; other weights fall to the nearest of these.
- **IBM Plex Mono** only for real code bits (the terminal line, the business card's small print).
- **Gveret Levin** only for the one signature: the word typed in the hero, in cobalt.
- Labels (`.eyebrow`): short Hebrew, medium weight, muted, with a small cobalt square.

## Signature pieces (from her engine library, rebuilt in-house)

- **Project stack** (`components/features/work-stack`, `lib/scroll-fx/workStack.ts`): a tall section with a sticky
  stage; scroll progress decides which card is in front, cards behind sink under a veil. Like her diagonal stack.
- **Horizontal accordion** for services (`components/sections/ServicesAccordion.tsx`): one open panel, vertical
  titles on the spines (vertical-rl turned 180deg, so Hebrew reads top to bottom).
- **Words rising in their slots** for section titles (`lib/scroll-fx/titleRise.ts`).
- **Rounded edges** on dark sections and the footer, **arrow-in-circle buttons with an echo**, and a **wordmark
  set exactly as wide as the page** in the footer (`components/layout/FitWord.tsx`).
- **Project pages** (`components/case-study`, `app/styles/motion/case.css`), after her project pages: a full-screen
  opening made of the project's own screens on a tilted table, the camera pushing in on scroll; a paper sheet with
  rounded corners sliding over it; the screens staged in 3D on a deep panel (all CSS around real screenshots, moved by
  `--p` from `lib/scroll-fx/scrub.ts`); the live site in a frame with a computer / phone switch (from her skill page's
  demo room); previous and next across the full width; and a panel with the project's name between pages
  (`components/motion/PageWipe.tsx`).
- Not taken (generic or not ours): fade-up on every block, stock gradients, a marquee for its own sake.

## Rules for new sections

1. Start with the question the section answers; write the title as that answer, light with the key words bold.
2. One accent use per section at most (a button or a key word).
3. No ghost words, no handwritten accents in titles, no numbered markers unless the content is a sequence.
4. Check desktop 1440, phone 390, night mode and reduced motion before calling it done.
5. Never pair a token that flips at night (`ink`, `paper`, `muted`) with a fixed colour (`white`, `#fff`, a hex) on the
   same element. Text on a fixed light surface gets a fixed dark colour; on hover use `on-ink` for text on `ink`.
6. Run the contrast audit (every text against its real background, day and night, at rest and hovered) before
   publishing.
