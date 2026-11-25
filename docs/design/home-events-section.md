# Homepage — the events band

Route: `/` → `src/app/page.tsx` → `src/pages/Home/Home.jsx` →
`src/components/WhatsHappening/`

## What it was

A centred, image-free signpost: eyebrow, 56px headline, one line of copy, one
button. No dates, by design — the component's own header comment said carrying
none kept `src/data/events.js` out of the homepage bundle.

That reasoning was about bundle weight, and it was solved the wrong way. The
band sat directly under the hero, 468px tall on desktop, labelled **What's
happening**, and answered the question with a slogan. It was also the only
centred block left on an otherwise left-aligned page, so it read as a hero that
had drifted into the middle of the document.

Measured before:

| | Desktop 1280 | Phone 375 |
|---|---|---|
| Section height | 468 px | 443 px |
| Headline | 56 px / 800 | 32 px / 800 |
| Body line | 45 chars | 30 chars |
| Button | 231 × 53 | — |
| Dates shown | 0 | 0 |

## What it does now

Two columns from 900px up: the invitation on the left, the next three events on
the right, each with its day, month, weekday, date and time, on a ruled stack.
Below 900px they stack — invitation first, then the three rows.

The event data is selected **on the server**, in `src/app/page.tsx`, and arrives
in the client component as three trimmed records. `src/data/events.js` (49 KB)
is still never shipped to the browser: the build was checked by reading every
JS chunk the page actually loads — none contains the event dataset.

`export const revalidate = 3600` keeps the list honest without a deploy. The
page is still statically generated; once an hour it re-renders, so a past event
drops off on its own. The filter is the same rule the `/events` page uses:
`hidden` events are excluded, and an event stays listed through its `endDate`
inclusive.

Links follow the `/events` page exactly, so nothing new is promised:

| Event | Link | Target |
|---|---|---|
| Operation Giving Hope | Church Center registration URL | new tab, `noopener` |
| Growth Track — Step 1 | `/growth-track` | same tab |
| Growth Track — Step 2-3 | `/growth-track` | same tab |

## Copy

**None written for this section.** The eyebrow, headline, lede, button label and
button destination are all the strings that were already there. The only visible
text that is new is the event names, dates and times, which come from the
dataset. The lede still reads "Come and see: Sunday services, youth nights, kids
ministry, small groups and conferences" — the line that repeats the Ministries
menu. It was left alone because replacing it means writing copy the church has
not approved.

## Measured after

| | Desktop 1280 | Phone 375 |
|---|---|---|
| Section height | 508 px | 658 px |
| Headline | 40 px / 700 | 28 px / 700 |
| Event rows | 3 × 78 px, 521 px wide | 3 × 77 px, 335 px wide |
| Button | 181 × 50 | 181 × 50 |
| Horizontal overflow | none | none |

Phone is taller than before — 658 against 443 — because it now carries three
dated events instead of a sentence. That is the trade: the information moved
from behind a tap on `/events` to the page itself.

Contrast (measured from computed colours, light and dark):

- headline on background — 15.96:1 light, 18.73:1 dark
- accent word — 5.23:1 light, 7.59:1 dark
- eyebrow and month label — same tokens, same ratios
- row meta — 0.7 alpha over the page, ≥ 7:1 both themes
- button text on button — 5.71:1 (white on `--nbcfc-primary-dim`)

axe, 375 and 1280, dark and light, entrances settled: **0 violations** in all
four passes. The 2–3 `incomplete` items per pass are the same pre-existing
colour-contrast ones on the hero, not this section.

Keyboard: all three rows and the button take focus and show a 2px
`--nbcfc-primary-text` outline at 3px offset. Rows are 77–78px tall and full
width, so the target is far above 24px.

No header ids repeated; one `<main>`; no console errors.

## Known, not fixed

The global floating **RESOURCES** tab overlaps the right end of an event row
while scrolling through this band on a 375px phone — 110px across, up to 44px
down. It covers the arrow, and because the whole row is the link, tapping there
opens the feedback dialog instead of the event. That tab is one shared component
used on every page and already collides with three other blocks; fixing it is a
site-wide change, not a change to this section.

## Not verified

- Screen readers: not run against this route.
- Safari and Firefox: not driven. Chromium only.
