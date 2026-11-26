# Typography — one brand pair, one exception

**Status: enforced in source and verified on the built site.**

## The rule

NBCFC has two faces:

| Role | Face | Token |
|---|---|---|
| Display, headings, figures | Montserrat | `var(--font-display)` |
| Body, labels, inputs, controls | Poppins | `var(--font-body)` |

`src/app/lib/fonts.ts` loads those two and nothing else. A page may not
introduce a third family.

There are two exceptions, both owner-directed and both scoped to one route:

- **`/supernatural-bible-institute`** — Soccer League College is the
  primary/display face (its own `@font-face` in `pages/SBI/SBI.css`) and Poppins
  is the secondary/body face. `--sbi-font` exists for that page alone.
- **`/kids`** — Lego Thick is the display face for the hero title and the
  scripture reference (its own `@font-face` in `pages/Kids/Kids.css`), with
  Montserrat and Poppins doing the rest of the page.

## What was wrong

The `/new-building-project` landing page set its section headings in
`var(--font-heading, 'Oswald', sans-serif)`. `--font-heading` was defined
nowhere and Oswald was never loaded, so the route rendered whatever the
visitor's OS supplied, or plain `sans-serif`. Measured on the built page, the
hero rendered "Vision" at 162.70px — identical to generic `sans-serif` and
unlike Oswald's 170.72px. That is the defect the owner spotted.

The same sweep found more of the same, outside SBI:

- Inter — `PromoConference.css` (11 declarations), `SeriesDiscussionsSurvey.css`
  (2), `nbcfc.scss` (10, on the contact form), and `fonts.ts`.
- Bebas Neue — `PromoConference.css` (6) and `SeriesDiscussionsSurvey.css` (3).
- Outfit — `Youth.css` (6), loaded by `next/font` in `app/youth/page.tsx`.
- Georgia / Times New Roman — decorative quote marks on `/next-steps`, the
  italic word "Conference" on `/heartbeat-conference-promo`, and a quote glyph
  on `/sbi`.
- Arial — the first-visit survey modal, and every `<button>` in the tree that
  never set a family and therefore inherited the UA default.
- System mono — the header `kbd` chips, a worship chip, the pledge login code
  and the new-believers code, and the SBI banking digits.

## What changed

| Where | From | To |
|---|---|---|
| `NewBuilding.css`, `PledgeSection.module.css` | `var(--font-heading, 'Oswald', sans-serif)` | `var(--font-display)` |
| `PromoConference.css`, `SeriesDiscussionsSurvey.css` | Inter | `var(--font-body)` |
| same two files | Bebas Neue, weight 400 | `var(--font-display)`, weight 800 |
| `Youth.css` + `app/youth/page.tsx` | Outfit (next/font) | `var(--font-display)` |
| `Kids.css`, `KidsScriptureSplit.css` | — (Lego Thick is kept, see above) | — |
| `NextSteps.css`, `HeartbeatConferencePromo.css` | Georgia / Times | `var(--font-display)` |
| `ExperienceSurveyModal.css` | Arial | `var(--font-body)` |
| `SBI.css` | Georgia, Monaco | `var(--font-body)` + `tabular-nums` |
| `Header.css`, `WorshipModern.css`, `LoginForm`, `NewBelievers` | monospace / UA default | `var(--font-body)` |
| `global.css` | — | `button, input, select, textarea { font-family: inherit }` |

The global control rule is the systemic half of the fix: without it, every
control that does not name a family prints in the browser's default Arial,
however correct the surrounding page is. Buttons now inherit the voice of the
surface they sit on; anything that wants the display face still sets
`var(--font-display)` locally.

`fonts.ts` now loads Montserrat and Poppins only, and `rootFontClassName` is
those two variables.

## The Kids page keeps its face

The first pass of this sweep moved the kids hero title to Montserrat, and that
exposed why the rule should not apply there: the title carried
`text-shadow: 0 8px 0 rgba(0,0,0,0.15)`, an extrusion tuned to Lego Thick's
blocky strokes. On Montserrat the same offset printed the word a second time.
The face and its shadow are back exactly as they were — Lego Thick,
`0 8px 0` + `0 16px 24px`, `letter-spacing: 1px` — and the file
`public/fonts/Legothick.ttf` is restored.

## Verified

- **Computed family audit, 28 routes at 1280.** Walk every visible text node,
  read `font-family`, and flag anything outside Montserrat/Poppins. Result:
  every route is brand-only except `/supernatural-bible-institute`, whose h1
  resolves `"Soccer League College", Impact, "Arial Black", sans-serif` as
  intended.
- **Layout.** No horizontal overflow and no clipped heading on the routes whose
  display face changed (`/promo`, `/kids`, `/youth`,
  `/new-building-project`, `/heartbeat-conference-promo`), at 375, 768 and
  1280. `/promo` and `/heartbeat-conference-promo` were also read as
  screenshots at 375 and 1280.
- **Font transfer.** 8 `woff2` preloads on `/`, `/kids` and
  `/supernatural-bible-institute`, all Montserrat or Poppins. Inter, Bebas
  Neue and Outfit are gone from the build. Lego Thick ships as
  `Legothick.ttf` and is fetched by the Kids stylesheet on `/kids` only; Soccer
  League College likewise on the SBI route.
- **axe.** `/promo`, `/new-building-project` and
  `/supernatural-bible-institute` are clean at 375 and 1280 in both themes.
  `/kids`, `/youth`, `/heartbeat-conference-promo`, `/worship` and `/contact`
  still report the violations they reported before this change — a
  label/name mismatch, `aria-hidden` numerals, day badges, duplicate `main`
  landmarks and light-mode button/label colours. None of those selectors is in
  this diff, and the failing property in each is colour or ARIA, not family.
  Recorded, not fixed here.

## Not changed

- **HTML email templates** (`src/app/api/experience-survey`, `survey-email`,
  `prayer-registration`) still specify Arial in their inline styles. Mail
  clients strip or ignore `@font-face` often enough that a webfont stack is not
  reliable there; the owner should say whether email should carry Montserrat
  with an Arial fallback.
- **Per-weight trimming.** Montserrat 300/400 and Poppins 900 are declared but
  never requested with their family. Removing them cuts preloads; it also
  changes rendering wherever a weight is only inherited. Its own measurement
  pass.
- `/sbi`'s decorative quote glyph is now Poppins at 5rem. It was Georgia. It
  reads as a quote mark, not as serif typography.
- `Legothick.ttf` stays in `public/fonts`, referenced only by `Kids.css`.
