# Latest sermon card — the dated edition

Component: `src/components/LatestMessage/{LatestMessage.jsx,.css}`
Routes: `/` and `/resources` (the same component renders on both)

## What it was

A poster and a panel.

- **Desktop (1025px+):** poster 672 wide, panel 448 × 378 holding **two buttons
  and nothing else**. Measured: the buttons were 102px tall, with **82px of
  empty panel above them and 82px below**, inside 56px padding. The panel was a
  dark rectangle with two bars floating in the middle of it. The title, date and
  speaker were hidden there on purpose: the poster's own artwork already says
  *The Money Test* and *Pastor Nicky van der Westhuizen*, so repeating them in
  the panel made the two fight, and a text panel taller than a 16:9 frame
  stretched the media column and cropped the thumbnail.
- **Tablet (641–1024):** the phone layout enlarged. Poster full width, then a
  text block whose buttons stretched to **727–820px wide under a 396px
  paragraph**. At 1024 the card was 865px tall; at 1025 it was 308.
- **Play mark:** a 72px white disc with two pulsing rings, set 21px inside the
  poster's right edge. The rings reached 10px beyond the disc, so **the outer
  ring was sliced flat against the card edge at every width**. Two circles cut
  by a straight line read as a bug.

## What it is now

The poster says *what* and *who*. The panel says the one thing the poster cannot:
**when**. The date is the largest element in the panel, and the block reads as a
dated edition rather than a video widget.

### Desktop (1025px+)

```
PASTOR NICKY VAN DER WESTHUIZEN        ← running head, top

             (air)

22 NOV                                 ← 56–60px numeral, tabular
────────────────────────────────────── ← hairline, full panel width
[ WATCH LATEST SERMON ]
View All Sermons →                     ← quiet link, not a second box
```

Two anchors — the preacher at the top, the edition mark and the action at the
bottom — turn what used to be a hole into a margin. The rule above the action is
the panel's only ornament.

### Tablet (641–1024)

There is room here for the date to stand beside the copy, so it does: a vertical
rail (`22` over `NOV`, 46px), a hairline down the right of it, then the
preacher, the title, the summary and the actions. The rule runs the height of
the text block.

The buttons stop being a bar: one filled button, one text link with an arrow,
sitting under the paragraph's own measure.

### Phone (640 and below)

Unchanged composition: poster, meta line (preacher · full date), title,
summary, two full-width buttons. The rail is `display: none` and the meta line
carries the date, as it always did.

## Why the date

Every alternative needed new words or new data. The dataset has no series, no
duration, no episode number. It has a date and a preacher. The date is also the
only fact that makes "latest" mean anything — a block that exists to show the
newest message was setting its date in 13px type at the bottom of a paragraph
while the poster repeated the title.

So the date became the anchor, and the two things already in the data filled the
panel. No copy was written.

## Three repairs carried by the same pass

1. **The pulsing rings are gone.** One 56px disc, 52px on phones, set 0.9–1.25rem
   inside the poster. Nothing extends past the card edge, so nothing is clipped.
2. **The poster's inner corners are square.** The media carried its own 16px
   radius inside a card already clipping at 16px, which rounded the corners that
   sit against the panel and left a dark wedge on the seam. The card provides
   the radius; the media no longer does.
3. **The two buttons are the same height.** 45 and 47, because one had a 1px
   border and one did not. Both now carry a transparent 1px border: 47 and 47.

The 1px divider between poster and panel is also gone. The two halves are one
object.

## Measured

| | 1440 | 1280 | 1024 | 900 | 768 | 641 | 640 | 375 |
|---|---|---|---|---|---|---|---|---|
| Card height | 378 | 378 | 827 (was 865) | 757 (was 787) | 683 | 612 | 611 | 555 |
| Date rail | horizontal | horizontal | vertical 77×222 | vertical 77×222 | 77×229 | 77×229 | hidden | hidden |
| Actions | stacked 240 + link | stacked | row | row | row | row | two boxes 268 | two boxes 298 |

- Panel content never overflows its panel at any width (checked 1440 → 375).
- No horizontal overflow at any width.
- Play disc fully inside the poster at every width (`inMedia: true`).
- Route JS unchanged: **159 kB first load**, 11.1 kB page. No new dependency.
- Page height at 1280 unchanged (4858); the card is 378 because the 16:9 poster
  sets the height.

Contrast, from the rendered colours:

- Date numeral `#6fd1cb` on `#10201f`: **9.34:1**
- Month at 0.85 alpha: **7.07:1**
- "View All Sermons" at 0.8 alpha: **9.15:1**
- Primary white on `#3d7a7a`: 5.0:1 (unchanged)

## Accessibility

- axe at 375 and 1280, dark and light: **0 violations** in all four passes. The
  2–3 `incomplete` items are the pre-existing colour-contrast checks on the hero
  photograph, unchanged.
- Three focusables in the section: the poster link, the primary button, the
  secondary link. All take focus with a visible outline.
- The secondary link measures **140 × 29** — above the 24px minimum target.
- The date is announced as text: the numeral and month are `aria-hidden`, and a
  clipped `22 Nov 2026` inside the `<time>` element carries the accessible name.
  At 641px and up the meta line drops its date (the rail has it); at 640 and
  below the meta line keeps the full date.

## What did not change

Poster, photo, alt text, link targets, `target`/`rel`, the title string, the
summary, both button labels, the `h2`, the order of the section on the page, and
the phone composition. No words were added or rewritten.

## Not verified

- Screen readers: not run against this route (no loopback audio device, no
  Windows host, no Android device). Evidence is the CDP accessibility tree.
- Safari and Firefox: not driven. Chromium only.

## Open

At 1025–1199 the split panel is only 365–395px wide and cannot hold a date
column beside the copy, so the date turns horizontal and sits above the rule.
The preacher wraps to two lines at the narrowest of those widths. It holds, but
it is the tightest the card gets.
