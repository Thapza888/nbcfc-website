# Latest sermon — the dated print

Component: `src/components/LatestMessage/{LatestMessage.jsx,.css}`
Routes: `/` and `/resources` (the same component renders on both)

Previous record: the "dated edition" card (commit `b14ef3b`), rejected on sight.
It kept the card — a rounded surface with a poster on one side and a dark panel
on the other — and only rearranged what sat inside the panel. Same template,
tidier contents. That is what this pass removes.

## What it is now

There is no card. The poster is a print on the page: no frame, no radius, no
shadow, no overlay, no play disc. Beside it (or under it) is a dated label, and
the only lines in the block are the rules a page of type would have.

The poster already prints the sermon name **and** the preacher's name in
display type. The panel used to restate both. Neither is repeated anywhere now.

### Desktop (1025px+)

```
┌───────────────┬──────────────────────────────────────────────┐
│  22           │                                              │
│  NOVEMBER     │            the poster, full bleed             │
│               │            (its own title and preacher)       │
│               │                                              │
│ ───────────   │                                              │
│ Watch Latest  │                                              │
│ Sermon      → │                                              │
│ View All      │                                              │
│ Sermons       │                                              │
└───────────────┴──────────────────────────────────────────────┘
     label                  printed image
     (column rule is the section's only frame)
```

The date column is `minmax(13.5rem, 18.5rem)`, the numeral ramps
`6.25rem → 9.5rem` (100–152px: 134px at 1280, 151px at 1440). Date top, actions
bottom, one hairline closing the action. The column's right border is the only
vertical rule on the section — it is what separates label from image, and it
does the job a card's border used to do.

### Tablet and small windows (641–1024)

The label turns into a caption bar under the print: date bottom-left, actions
bottom-right, one rule across the full measure. Between 641 and 767 the two
actions stack on the right, so the bar holds at its narrowest; at 768 they go
into one row.

The breakpoint is 641, not 768. Above 641 the poster prints its own title at
40px or more, so the text title stops being painted. Between 641 and 768 the
phone stack would otherwise stretch to 721px with its arrow six hundred pixels
from its label.

### Phone (640 and below)

Poster, then the date as a kicker, then the sermon title, the summary, and the
two actions — the composition that was already there, minus the speaker. The
preacher's name is not printed in text at any width; it lives only on the
poster.

The title is painted here and not above 641 because the poster is 300–360px
wide on a phone: it prints the sermon name at about 26px and the preacher's name
at about 9px. The title is readable on the artwork; the speaker is not, and is
not restored in text.

## Why the name is gone

The user's instruction: do not repeat the pastor's name. The poster artwork
prints `PASTOR NICKY VAN DER WESTHUIZEN` about 300px from where the panel set
the same name in 13px caps. On a desktop the two sat side by side. Removing the
string was not a copy decision — nothing was rewritten — it was removing a
duplicate that the composition was drawing attention to.

With the name gone the label's only data is the date. That is also the only fact
in the dataset that makes "latest" mean anything, so the date became the label.

## Measured

All from the running build (`next start`, production output).

| | 1920 | 1440 | 1280 | 1025 | 1024 | 900 | 768 | 641 | 640 | 375 | 320 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Section height | 546 | 550 | 552 | 430 | 730 | 619 | 550 | 513 | 708 | 543 | 531 |
| Numeral | 152 | 151.2 | 134.4 | 107.6 | 72 | 66.4 | 60 | 60 | 60 | 52 | 44 |
| Layout | column | column | column | column | bar | bar | bar | bar | stack | stack | stack |
| Title painted | no | no | no | no | no | no | no | no | yes | yes | yes |

- No horizontal overflow at any width, 320 → 1920.
- Nothing inside the section crosses the viewport edge at any width (checked
  every descendant's rectangle).
- Poster loads at every width: `naturalWidth` 1280, no fallback chain entered.
- Route JS unchanged: **11 kB page / 159 kB first load** — over the 120 kB
  church budget, pre-existing, and untouched by this pass.
- Page height 5005 at 1280 (was 4858 in the card version; the section grew 62px
  because the bar sits under the print).
- Zero console errors at every width tested.

Contrast of the two colours that are *not* run through axe (both the numeral and
the month are `aria-hidden`, so axe skips them — the ratios are computed from
the rendered values instead):

| | value | on | ratio | needs |
|---|---|---|---|---|
| Month, dark | `#6fb0b0` | `#121212` | 7.59:1 | 4.5:1 |
| Month, light | `#3a6f6f` | `#f5f5f5` | 5.23:1 | 4.5:1 |
| Month, Christmas wall | `#6e2b2b` | `#dacebe` | 6.63:1 | 4.5:1 |

Before the Christmas retone that month was `#6fb0b0` on the cream wall: **1.59:1**.
It was invisible on the seasonal surface and axe could not see it, because the
span is `aria-hidden`. Fixed in `Home.css` (§ "Seasonal").

## Accessibility

- axe at 375, 640, 768, 1024 and 1280, dark and light where the theme differs:
  **0 critical or serious violations** everywhere. The single `region`
  (moderate) at ≥768 is the pre-existing floating Resources tab, which is a
  sibling of `<main>`; not this component, and not introduced here.
- Three focusables, in this order: poster link → `Watch Latest Sermon` →
  `View All Sermons`. Every one takes a 2px visible outline at every width.
- The poster link's accessible name is its `aria-label`; the image alt is
  unchanged.
- The `<time>` element carries `dateTime` plus a clipped `22 Nov 2026`; the
  numeral and month are `aria-hidden` decorative spans. Removing the speaker
  string removed one piece of duplicated text from the accessibility tree, not
  a label.
- The `h2` stays in the document at every width. Above 641 it is clipped, not
  removed, so the heading order on `/` and `/resources` is unchanged.
- Target sizes: primary 216–264 × 42–61, secondary 123 × 28, poster ≥338 × 190.

## Seasonal

`/` can carry the Christmas wall (`SEASONAL_HOME` in
`components/Hero/heroVariant.ts`). The shared stylesheet already recolours
through `--text-*` and `--border-color`, which the page scope remaps; the
`Home.css` block that used to style the old card (filled button, shadow, near
white secondary, `tertiary`, `play-icon`) was stale and would have broken the
new markup. It now carries only what the token remap cannot:

- month and arrow → `--seasonal-focus` (teal is 1.59:1 on the cream wall)
- primary hover → `--seasonal-focus`
- poster keyline → `--seasonal-rule` (cream poster on a cream wall)
- focus ring → `--seasonal-focus`

Verified by flipping `SEASONAL_HOME` to `true`, building, screenshotting and
running axe at 1280 and 375 (0 violations), then flipping it back to `false`
and rebuilding. The flag is `false` as committed.

## What did not change

Poster, photo source, alt text, link targets, `target`/`rel`, `aria-label`s, the
title string, the summary, both action labels, the `h2`, the section's position
on the page, and the phone copy. No words were added, removed or rewritten —
the only text removed is the preacher's name, by instruction.

## Not verified

- Screen readers: not run against this route (no loopback audio device, no
  Windows host, no Android device). Evidence is the CDP accessibility tree.
- Safari and Firefox: not driven. Chromium only.
- Lighthouse mobile reads **89 / LCP 3.7s** on this local production build. The
  LCP element is `hero-poster-960.webp` (confirmed with a
  `PerformanceObserver`), which paints above the fold and is untouched here; the
  sermon section is ~3,000px down and its image weight is identical to the
  previous version. Reported, not attributed to this pass, and not fixed —
  fixing it means editing the hero, which was declined.

## Open

- 1024 → 1025 is a layout change, not a size change: the poster goes from
  full-measure (912px wide) to a two-column grid (584px wide) and the section
  shrinks from 730 to 430. It reads as a different composition, which it is.
- The phone stack at 640 paints the title and summary that the bar at 641 hides.
  That is deliberate (see above) but it is a content jump at one pixel.
