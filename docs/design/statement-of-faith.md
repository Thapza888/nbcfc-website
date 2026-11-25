# /statement-of-faith — layout record

Route: `/statement-of-faith` → `src/app/statement-of-faith/page.tsx` →
`src/pages/StatementOfFaith/StatementOfFaith.{jsx,css}`

## What the old page was

One 720px column. Ten identical blocks of teal heading over grey paragraph, a
hairline under the page title, and a centred grey card at the end. It was the
only content route on the site with no masthead — every other page opens on the
shared `page-hero` language — so it read as a page nobody had designed.

Measured before the change, at 375px, DPR 3, 4× CPU, 150 ms RTT, 1.6 Mbps,
cache disabled:

| | Before |
|---|---|
| LCP (median of 3) | 3196 ms |
| First-load JS | 194 KB gzip |
| DOM nodes | 423 |
| axe, 375/1280 × dark/light | 0 violations, 0 incomplete |

The LCP number was the animation, not the network: every block was mounted
inside a framer-motion `staggerContainer` starting at `opacity: 0`, so the h1
could not count as painted until the cascade reached it.

## What it is now

An editorial document, not a stack of cards.

- **Masthead** — accent rule, `10 BELIEFS` eyebrow, 4rem title, lede. Closed by
  a shell-width hairline.
- **Index** — the ten belief titles, numbered, in a sticky rail at ≥1024px and a
  two-column list above the article below that. `aria-current="location"` marks
  where the reader is.
- **Article** — one reading column at 58ch (66 characters per line measured in
  Poppins), sections divided by hairline rules that sit close to the heading
  they introduce, numbers in the section-heading baseline.
- **Verse** — the Matthew 28 quotation as a pull quote with an accent rule,
  instead of a grey rounded box.
- **Join Us in Faith** — heading and copy left, actions right, on a rule.

## What did not change

Every word of the ten beliefs, the subtitle, the CTA heading and copy, the two
link targets (`/visit`, `/contact`), the section `id`s, the blockquote `cite`,
the h1/h2 order, and the metadata. No photograph was added.

## Copy added — needs approval

One visible string: `10 beliefs`, rendered above the title. It is computed from
`SECTIONS.length`, so it cannot go stale, but it is my wording, not the church's.
Delete the `<p className="sof__eyebrow">` line and the masthead loses nothing.

## Measured after

Same profile: 375px, DPR 3, 4× CPU, 150 ms RTT, 1.6 Mbps, cache disabled.

| | Before | After |
|---|---|---|
| LCP (median of 3) | 3196 ms | 1000–1040 ms |
| First-load JS | 194 KB gzip | 194 KB gzip |
| DOM nodes | 423 | 478 |
| axe violations / incomplete | 0 / 0 | 0 / 0 |

- LCP runs: 1040, 1036, 1000 ms.
- axe: 375 and 1280, dark and light, entrances settled — 0 violations,
  0 incomplete in all four passes.
- Characters per line at 1280: 66 (measured from the Salvation paragraph's line
  boxes, not estimated).
- Targets: no interactive element under 44×44 CSS px at 375.
- Keyboard: 12 focusable elements in the page (10 index links, 2 CTAs), all
  reachable, all showing a 2px `--nbcfc-primary-text` outline at 3px offset.
- Index state: scrolls to Marriage → "08 Marriage" active; page foot →
  "10 The Holy Spirit" active.
- JS weight is unchanged. framer-motion is still in the shared shell bundle
  loaded by the app, so dropping the import here removed the animation but not
  the bytes. 194 KB remains over the 120 KB church budget for this route — a
  shell-level job, not this page's.

## Not verified

- Screen readers: not run. No VoiceOver/Safari, NVDA/Chrome or TalkBack/Chrome
  pass exists for this route. The claim above is keyboard and axe only.
- Browsers: Chromium only. Safari and Firefox were not driven.

## Build note

`next/font/google` fetches over the network during `next build`. Two builds in a
row failed with `TypeError: Cannot read properties of null (reading '1')` from
the font loader, then passed on retry with no code change. Nothing in this route
touches fonts; if it repeats on CI, that is the failure to look at.
