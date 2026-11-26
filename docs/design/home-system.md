# Homepage — type scale, radii, labels, primary action

Route: `/`. Touched: `src/styles/variables.css`, `src/components/Hero/`,
`src/pages/Home/`, `src/components/Ministries/`,
`src/components/GetInvolved/`, `src/components/LatestMessage/`,
`src/components/WhatsHappening/`.

The homepage was structurally right and systemically loose. Four changes, one
of them a behaviour change you can click.

## 1. Primary action is now "come this Sunday"

The hero's only button was **Watch Latest Message**, pointing at the sermon
block 1,300px further down. For a first-time visitor the question the page has
to answer is when and where, and the loudest thing on the page answered a
different question.

Now: **Plan Your Visit → `/visit`**. Same element, same styling, same position,
202 × 43 at desktop and 320 × 42 at 375.

The label is not new copy — it is the existing navigation item. The destination
is the existing `/visit` page, which already covers service times, parking, kids
check-in and what to wear.

**"Watch Latest Message" was removed from the hero.** The same action is still
on the page: the Latest Message section has a WATCH MESSAGE button, and that
section is what the old link scrolled to. If the hero should carry both, put it
back as `.hero__button--secondary` — the style already exists in `Hero.css` and
is currently used by nothing.

The seasonal Christmas hero that used to sit behind this flag has since been
deleted from the repository (see `DESIGN.md` §10), so `/` now renders one hero
and the button rules above apply to it alone.

## 2. One heading size

At 1280 the five section headings measured **49.6 / 40 / 36.8 / 52 / 52 px**,
each component having written its own `clamp`. Four sections shouted at
identical volume, so nothing stood out and nothing could be quiet.

`variables.css` now carries `--type-section: clamp(1.75rem, 2.6vw + 0.6rem, 2.5rem)`
and every section-level h2 references it:

| | Before 1280 | After 1280 | Before 375 | After 375 |
|---|---|---|---|---|
| Meet our Senior Pastors | 49.6 | 40 | 30.4 | 28 |
| There's always something… | 40 | 40 | 28 | 28 |
| Explore Ministry Life at NBCFC | 52 | 40 | 28 | 28 |
| Growing the next generation… | 52 | 40 | 32 | 28 |

Weight went 800 → 700 to match. Card titles (h3) are unchanged at 32/25.6 —
they sit inside cards, where context separates them from the section heading,
and they are not section headings.

`The Money Test` stays at 36.8: it is a sermon title inside a card, not a
section heading.

## 3. Two corner values

`variables.css` has documented one radius per role since the design contract was
written — `--radius-card: 16px` — and the homepage was ignoring it with nine
hardcoded values: **4, 18, 20, 22, 24, 26, 28, 32 px, 999px and 50%**.

Every rectangular surface now uses `var(--radius-card)` (16px). Measured on the
rendered page, the body of the homepage now contains exactly:

- `16px` — every card, panel, image frame, button and link
- `50%` — the play button and the carousel arrows
- `8px` — the site header only (`header__logo`, `header__mega-icon-wrap`), which
  is a shared component on every route and was left alone

The biggest visible changes: the Stay Connected panel 32 → 16, the sermon card
28 → 16, the pastors portrait and the two Kids/Youth cards 24 → 16.

## 4. Two section labels, not five

Removed:

| Label | Where | Why |
|---|---|---|
| SENIOR PASTORS | leadership | repeated the heading directly beneath it, word for word |
| FIND YOUR PLACE | ministries | the heading already says "Explore Ministry Life" |
| STAY CONNECTED | connect panel | the heading already says "Stay close to what God is doing" |

Kept: **LIFE AT NBCFC** and **KIDS & YOUTY** — each names a section whose
heading does not name it.

Both survivors are now set identically: bare uppercase Montserrat, 12px, weight
600, 0.2em tracking, teal, no chip, no border. Previously one was bare text and
the other a bordered capsule, which is the same drift the count was meant to
remove.

The card badges over photographs ("FAITH", "COMMUNITY", "3–12 YEARS") are not
section labels and were left as they are.

## Measured

| | Before | After |
|---|---|---|
| Page height, 1280 | 4973 px | 4820 px |
| Page height, 375 | 5754 px | 5720 px |
| Section heading sizes, 1280 | 5 | 1 |
| Rectangular corner values, body | 9 | 1 |
| Section labels | 5 | 2 |
| Hero primary button | Watch Latest Message | Plan Your Visit |

- axe, 375 and 1280, dark and light, entrances settled: **0 violations** in all
  four passes. The 2–3 `incomplete` items per pass are the same pre-existing
  colour-contrast checks on the hero photograph.
- Keyboard: 25 focusables in `<main>`, all reachable, all with a visible
  outline, none under 24 × 24.
- No horizontal overflow at either width. No console errors.
- Route JS unchanged: 159 kB first load as Next reports it.

## Not verified

- Screen readers: not run.
- Safari and Firefox: not driven. Chromium only.
- The hero photograph was left alone by instruction. It still carries its own
  large white lettering ("WELCOME HOME", "YOU WANT TO BELONG", "MEMBERSHIP",
  "ASK ME") behind the headline, and the dark layer over it is only 10% black at
  the point where the headline sits.
