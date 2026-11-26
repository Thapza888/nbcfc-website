# The floating RESOURCES tab — phones

Component: `src/components/Common/WebsiteFeedback/{WebsiteFeedbackFab.jsx,.css}`

## What it was

A fixed link to `/resources`: a vertical 44×120 tab from 768px up, a horizontal
pill (≈114×44) below that, sitting above `.back-to-top` in the bottom-right
corner and revealing itself after 380px of scroll.

## What it is now

Tablet and desktop unchanged. **Below 768px it is not rendered.**

## Why, and what it reverses

The tab had already been taken off phones once, then brought back on two
grounds: the old label was a 0.62rem vertical run (9.9px, rotated) and the
objection to it was legibility rather than width. Turning it horizontal fixed
the legibility. That half of the argument was correct.

The other half was wrong. It held that occlusion was not a ground, because the
tab only appears past 380px of scroll and by then the heroes' CTAs have left the
bottom band. That is true of the hero and false of the rest of the document:
past 380px the band is the middle of the page, and every block scrolls through
it.

Measured on `/` at 375px, the tab sat on:

| Block | What it covered |
|---|---|
| Senior pastors | right end of both Instagram pills, ~29px |
| Latest message | the pastor line on the sermon card |
| Events band | the event rows, then the right edge of the primary button |
| Hero CTAs on `/about`, `/about/story`, `/visit`, `/giving`, `/new-building-project` | already documented when the tab moved |

Together with `.back-to-top` it held a **114 × 96 block — 3.6% of a 375×812
viewport — in the thumb zone, for the whole length of every page.**

There is no better position, because the objection is to a fixed overlay on a
narrow screen rather than to this corner. Higher up is where the copy is; lower
down is the thumb; the left edge is where the headings break.

## Nothing is lost

`/resources` is still reachable on a phone:

- hamburger → **Watch & Listen** → Resources
- the footer's `Resources` link
- the search index, which carries it as `Resources Library`

Verified in a phone-sized browser: the drawer expands and the `/resources`
anchor is present.

## What remains in the corner

`.back-to-top` — 40px, appears only after scrolling, and in the corner position
people expect a control to occupy. It is not focusable when hidden and carries a
2px visible outline when it is.

## Measured after

| | 375 | 768 | 1280 |
|---|---|---|---|
| Tab rendered | no (display: none) | yes, 42×104 | yes, 44×120 |
| `.back-to-top` | 40×40 at x 319 y 754 | 44×44 | 44×44 |
| Tab reachable by keyboard | no | yes | yes |

axe at 375 and 1280, dark and light: **0 violations** in all four passes,
unchanged from before the removal.

## Still open, not fixed

`.back-to-top` is a 40px circle in the corner, so it still crosses the right
edge of a full-width button while that button passes the bottom band — on the
events band it is 36×40px at some scroll offsets. That is the conventional
behaviour of a back-to-top control and was left alone. It also briefly sits on
the sermon card's play button at one scroll position on the homepage, which
reads as two circles colliding.
