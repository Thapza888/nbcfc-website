# Homepage — the events band

Route: `/` → `src/app/page.tsx` → `src/pages/Home/Home.jsx` →
`src/components/WhatsHappening/`

## What it was

Originally a centred, image-free signpost: eyebrow, 56px headline, one line of
copy, one button. No dates, by design — the component's own header comment said
carrying none kept `src/data/events.js` out of the homepage bundle.

That reasoning was about bundle weight, and it was solved the wrong way. The
band sat directly under the hero, 468px tall on desktop, labelled **What's
happening**, and answered the question with a slogan.

## What it is now

A centred stack, one column: label, statement, one line of copy, the **single
next event** on a ruled row, then one door to the calendar.

```
              LIFE AT NBCFC
      There's always something happening
                  at NBCFC.
   Come and see: Sunday services, youth nights…

  ──────────────────────────────────────────────
   05    Operation Giving Hope              →
   DEC   Saturday 5 December 2026
  ──────────────────────────────────────────────

         [        See what's on  →        ]
```

**One event, not three.** The nearest event is the only one that answers "what
is on". Three rows made the block tall enough to be a section in its own right
and pushed the sermon and the ministries further down the page. It went from
658px to 507px on a phone.

### Where the data comes from

Selected **on the server** in `src/app/page.tsx` and passed as one trimmed
record, so `src/data/events.js` (49 KB) still never ships to the browser —
verified by reading every JS chunk the page loads.

`export const revalidate = 3600` keeps it current without a deploy: the page is
still statically generated and re-renders hourly, so a past event drops off on
its own. The filter is the `/events` page's own rule — `hidden` excluded, listed
through `endDate` inclusive, sorted by start date.

Link behaviour follows `/events` exactly:

| Event | Link | Target |
|---|---|---|
| Operation Giving Hope | Church Center registration URL | new tab, `noopener` |

### The centred layout

The block is centred by direction, not by default: an earlier version was
left-aligned in two columns and was asked for centred. Column width is 38rem,
one event row spans it, and on phones the button is the full width of the
column so its edges line up with the rules above it.

## Copy

**None written for this section.** The eyebrow, headline, lede and button label
are the strings that were already there. The only new visible text is the event
name, date and time, which come from the dataset.

The lede still reads "Come and see: Sunday services, youth nights, kids
ministry, small groups and conferences" — the line that repeats the Ministries
menu. It was left alone because replacing it means writing copy the church has
not approved.

## Measured

| | Desktop 1280 | Phone 375 |
|---|---|---|
| Section height | 546 px | 507 px |
| Event rows | 1, 544 px wide | 1, 335 px wide |
| Button | 189 × 52 | 335 × 52 (edges flush with the rules) |
| Horizontal overflow | none | none |

Before the single-event change: 508 px desktop, 658 px phone.

Contrast, computed from the rendered colours, light and dark:

- headline 15.96:1 light / 18.73:1 dark; accent word 5.23 / 7.59
- row meta and arrow at 0.7 alpha — ≥ 7:1 both themes
- button text on `--nbcfc-primary-dim` — 5.71:1

axe at 375 and 1280, dark and light, entrances settled: **0 violations** in all
four passes. The 2–3 `incomplete` items per pass are the pre-existing
colour-contrast checks on the hero photograph.

Keyboard: the event row and the button both take focus with a 2px
`--nbcfc-primary-text` outline at 3px offset. No target under 24px.

## Known, not fixed

The global floating **RESOURCES** tab still crosses the right ~110px of the
button while it passes through the bottom-right band on a 375px phone. Because
the tab is fixed and the button is full width, a tap on that corner opens the
feedback dialog instead of the calendar. The tab is one shared component used on
every route and has collided with four different blocks now; the fix belongs
there — either an auto-hiding tab or a 44px icon button on phones — not in this
section.

## Not verified

- Screen readers: not run against this route.
- Safari and Firefox: not driven. Chromium only.
