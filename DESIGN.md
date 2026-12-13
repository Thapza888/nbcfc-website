# Design System: NBCFC

G1 candidate contract. The shape of the brand, exact enough that two runs of the
pledge feature from this document produce the same UI. Existing tokens in
`src/styles/variables.css`, `src/styles/nbcfc.scss`, and
`src/app/lib/fonts.ts` are referenced as canonical; new tokens for the
pledge feature are declared in §5 and §6.

**Declared validation scope: whole-site NBCFC design system.** The historical and unit-scoped audits
below are retained as records of their stated scope; they are not a current
site-wide pass. The root contract's fifteen checks include a complete 50–950
neutral ladder, a semantic info role, complete state rows for its mandatory
component set, and responsive behavior for each component. Owner-approved
documentation mappings are now recorded below, but the checked-in source does
not contain those neutral/info CSS declarations and the full site-wide audit is
not complete. **Current whole-site G1 status: BLOCK.** See the authoritative
validator at the end for separate whole-site and `/about/pastors` route results.
Every later embedded PASS/signature is scoped to its named feature, unit,
historical revision, or audit sample. It is not a whole-document G1 verdict;
no historical evidence is deleted or rewritten by this scope clarification.

---

## 1. Visual Theme & Atmosphere

**Three adjectives + the evidence that delivers each.**

| Adjective | Evidence |
|---|---|
| **Grounded** | Montserrat is the global heading face (`src/styles/global.css:47–50`), with the display scale bounded by the authored `clamp()` rows in §3; the separate pledge-card heading cap is 30px. Weights 600–900 are in shipped page styles, so weight 700 is not exclusive to actions. The barometers are horizontal rails (no diagonal/thermometer theatrics) — a construction-fund tool, not a startup pitch deck. |
| **Quiet warmth** | Brand teal `#458787` (`--nbcfc-primary`), not neon. Backgrounds are `#121212` (dark default) and `#f5f5f5` (light) — never `#ffffff`. Section padding 96px / 56px (desktop / mobile). Radius 4px on text inputs and 16px on controls and cards; no 24px bubbles. |
| **Honest** | Barometer percentages are calculated from real sums, never fabricated. The rail maps 0 → goal and the fill is clamped to the end of it; an overshoot is stated in words — "112% — over target" in the warning token — never drawn as a bar escaping its own track. Numbers are written in plain Rand, not engineered. No celebratory language ("You're amazing!") above R0. |

**Density.** `balanced`. Vertical rhythm 56px section padding mobile / 96px desktop, 24px inside a card, 16px inside a group, 8px between an icon and its label.

**Reference lineage (two, different industries).**

1. **GoFundMe** — applies the Fitts pattern: the Pledge button is a fixed-width full-radius pill, navy on teal, visible above the fold. Borrowed: the *one* action is sized so one thumb finds it without looking.
2. **Stripe Sigma dashboard** — barometers as horizontal rails with a thin progress fill inside a rounded rail track, percentage right-aligned in tabular numerals. Borrowed: the reader's eye finishes on the number, not the fill. (This describes *Stripe*, not this system. Ours is a 14px-tall track with `--radius-pill`; see §5.)

**Anti-reference.** The page must never resemble a Kickstarter reward-tier page, a crypto-airdrop progress bar, or a stock-trading app's "you are here" gauge. Consequence: no diagonal thermometers, no fire/confetti animations when a pledge lands, and no autoplay video on pledge or campaign surfaces. A narrowly scoped, silent Growth Track welcome-footage background is specified in §4/§8; it is never a site-wide video precedent and never plays audio.

**Scope note.** The adjectives and numeric rhythm above describe the pledge
surface, not a fully reconciled site-wide visual language. Route-specific
surface palettes are separately documented in §§10–13 and later appendices.
They introduce additional hues beyond one site-wide accent; the root
contract's one-accent-hue rule therefore cannot be claimed for the whole
repository without an owner ruling on whether route-scoped palettes are
exceptions.

---

## 2. Color Palette & Roles

Tokens live in `src/styles/variables.css`. Both modes are independently authored
in source; this does not make the complete required palette present in both
modes. Dark is default; light class on `<html>` (`.light`). Never `filter: invert`.

### Brand

| Token | Hex | HSL | Role | Contrast against own foreground |
|---|---|---|---|---|
| `--nbcfc-primary` | `#458787` | `hsl(180 32% 40%)` | Primary actions, accessible barometer fill, focus ring | 4.14:1 vs white — fails AA for text and for a white label; decorative, never text |
| `--nbcfc-primary-dim` | `#3a6f6f` | `hsl(180 31% 33%)` | Primary carrying text, button backgrounds with white text | 5.70:1 vs white — passes WCAG AA for normal text |
| `--nbcfc-on-primary` | `#ffffff` | `hsl(0 0% 100%)` | Text on `--nbcfc-primary-dim` | 5.70:1, AA |
| `--nbcfc-secondary` | `#5d9c7e` | `hsl(151 25% 49%)` | Success state, `Received` barometer fill, confirmations | 3.22:1 vs white — large text only |
| `--nbcfc-light` | `#8bb8b8` | `hsl(180 31% 63%)` | Teal that carries text on **dark** surfaces (eyebrows, inline links, step icons) and the light stop on hero rails | 8.61:1 on `#121212`, 7.99:1 on a dark card — AAA. **2.00:1 on `#f5f5f5`** — dark-only, never text on light |
| `--nbcfc-primary-tint` | `rgba(69,135,135,0.15)` | `hsl(180 32% 40% / 15%)` (source RGBA, converted representation) | Hover surface on primary backgrounds | n/a |
| `--nbcfc-primary-border` | `rgba(69,135,135,0.4)` | `hsl(180 32% 40% / 40%)` (source RGBA, converted representation) | Form input borders in focus state | n/a |

**Forbidden:** raw hex in JSX (`text-[#458787]` is a gate failure). Default Tailwind palette (`#3B82F6`, `#6B7280`, `#EF4444`) appearing as brand is a failure. The forbidden `#ba877c` per brand guidelines.

**Color contract status and HSL documentation method.** Owner approved the
neutral stops and info mapping recorded below. They are **documented semantic
mapping proposals approved for the design contract only**; `variables.css` has
not been changed and they are not existing CSS custom properties. HSL values in
this document are documentation conversions only, not a claim that CSS is
authored in HSL. Conversion is deterministic: parse sRGB hex bytes to [0,1],
convert using standard HSL max/min/delta formulas, then round hue degrees and
saturation/lightness percentages to nearest integer (half up). RGBA tokens
must be measured after compositing on their named surface; their source alpha
form and computed display HSL are distinct representations. A complete audit
of every literal/hex across this historical document and the source tree is
still open. The 84-pair script is a bounded feature/site sample, not a
repository-wide palette validator. Owner has also approved documenting
deterministic HSL conversions without changing the CSS source format: the HSL
columns in this section are representations, not CSS declarations. The root
contract's required canonical HSL custom-property format remains unresolved;
`variables.css` continues to use its existing hex/RGBA authoring.

**Two tokens this section did not name until now, and one colour that stays a literal.**

`--nbcfc-light` (`#8bb8b8`) was declared in the same `:root` block as `--nbcfc-primary` and
`--nbcfc-secondary` (`variables.css:21`) and used in 15 places, without ever appearing here — so the
palette this document describes had two live teals and named one. The 15 decompose as: **seven**
declarations set `color` on it directly, **one** defines a text token from it (`--events-brand-text`),
**three** build alpha tints with `color-mix`, **one** sets `border-color` to it directly, and **three**
use it as a gradient stop. 7 + 1 + 3 + 1 + 3 = 15. *(An earlier draft said "four build alpha tints and
borders with `color-mix`" and so counted a plain `border-color` as a `color-mix` use; the total was
right and the bucket was over by one.)* Its role is narrow and **mode-bound** — it carries text on
dark surfaces only. Three of the **five** consuming files scope it to dark (`html.dark .…` /
`.dark .…` in `NewBelievers.css` and `Groups.css`) or swap it in light (`Events.css:38–39` →
`--nbcfc-primary-dim`), which is the correct pattern; the remaining two are `Hero.css`, whose two uses
are gradient hairlines rather than text and are already counted in the gradient bucket above, and
`Giving.css`, which follows.

**Two of the 15 reach no paint, and one of them is an orphan rule.** `Giving.css:593`
(`.giving__impact-report-link:hover`) has **zero consumers**: the class appears twice in the entire
tree, both inside `Giving.css` (`:587`, `:593`), and the markup died in `da402f8` (*"…remove impact
section"*), which deleted `IMPACT_AREAS` and its section from `Giving.jsx` and left the rules behind.
`grep -c IMPACT_AREAS src/pages/Giving/Giving.jsx` is 0. §7's Don't 10 states the rule this breaks —
*a selector that is provably unreachable is deleted, not guarded* — and it is logged here rather than
fixed, because deleting a rule is item 24's class of change and this unit is not that. **An earlier
draft of this paragraph made a worse error than leaving it alone: it cited that selector as a live
consumer and put it on the page background at 1.997:1.** A link inside the removed section could only
ever have sat on `.giving__section--impact`, which is `background: var(--card-bg)` (`Giving.css:561`)
— `#fafafa` in light mode — where the figure is **2.086:1**, not 1.997:1. So the sentence inverted its
own contrast. `web-design-system` caught it on the second G1 pass, after missing it on the first.

The second is `--events-brand-text` (`Events.css:32`, re-pointed at `:39`), which **nothing reads** —
`grep -rn 'var(--events-brand-text' src` returns nothing, and the token is not referenced from JS
either. Two declarations, one variable, no paint.

**One live consumer remains, and it is the finding.** `Giving.css:729` (`.giving__card-btn:hover`)
sets `--nbcfc-light` unscoped on top of a base state of `--nbcfc-primary-text` (`#3a6f6f`, 5.46:1 at
rest **on the card** — 5.23:1 is the same colour on the page, which is not the surface these links
sit on). Three call sites (`Giving.jsx:250, 261, 270`) — but only **two** of them reach it: the first
also carries `giving__card-btn--primary`, and `.giving__card-btn--primary:hover` (`:747`) re-declares
`color: #fff` at equal specificity later in the file, so the primary button's hover is white on its
own gradient fill. The two bare links (`:261`, `:270`) are direct children of `.giving__card`,
`background: var(--card-bg)` — `#fafafa` in light mode — so their hover measures **2.086:1**: the text
gets *less* readable on hover than at rest. *(An earlier version of this paragraph counted all three
call sites as reaching 2.086:1. Same shape of error as the 1.997:1 above — a surface asserted rather
than traced through the cascade — and caught by following which rule actually wins, not by reading
the selector.)* Reported, not fixed: it is a fifth surface, outside the four the G3 pass was given,
and an a11y colour decision authored by the principal and verified by nobody is a self-assessment,
which is not a review. The fix is small and mode-scoped; it needs `web-a11y` on the next pass.

A **third teal is in the tree and stays a literal, deliberately.** `rgba(107, 190, 162, α)` —
`#6bbea2`, which is neither `--nbcfc-primary` nor `--nbcfc-light` — appears in **22** declarations
(`Header.css` 19, `nbcfc.scss` 2, `Sermons.css` 1) as separators, hover fills and hairline borders.
It is un-tokenised because unifying it would change a visible accent across the header and every
hover surface that uses it, and a visual change of that size needs the rendered before/after the
gate requires — the screenshot row, which is `VERIFICATION: UNAVAILABLE` this session.
**Counted here so the next pass starts from 22, not from zero.**

`--nbcfc-gray` (`#6b7280`) has been **removed** from `:root`. It had zero consumers anywhere in the
tree — no `var(--nbcfc-gray)`, no JS, no script — and its value is the default-Tailwind grey this
section already forbids, so it was a dead declaration carrying a forbidden value. It measures 3.88:1
on `#121212` and 4.43:1 on `#f5f5f5`: below AA on both. Nothing read it, so removing it cannot move
a rendered pixel. This is the same class of change as §13.12 item 24's orphan-rule deletions: a
declaration whose selector — or here, whose variable — provably reaches nothing.

**One caveat on `--nbcfc-gray` that is not this section's to fix.** The same hex is still live as
the SCSS variable `$nbcfc-gray` (`nbcfc.scss:7`, consumed at line 119), and that file **does not
compile** — see §13.12 item 29. The declaration it feeds ships invalid and is dropped, which is why
removing the CSS token changes nothing.

### Existing neutral and surface source values

The checked-in `variables.css` has semantic surface values, but no nine neutral
custom properties. The source facts below remain separate from the approved
documentation mapping that follows.

| Token | Dark | Light | Role | Measured contrast |
|---|---|---|---|---|
| `--text-primary` | `#ffffff` (`hsl(0 0% 100%)`) | `#1a1a1a` (`hsl(0 0% 10%)`) | Headlines, h2, primary CTA text | 17.40:1 dark / 16.67:1 light on a card — AAA |
| `--text-secondary` | `rgba(255,255,255,0.7)` (`hsl(0 0% 100% / 70%)`) | `rgba(26,26,26,0.75)` (`hsl(0 0% 10% / 75%)`) | Body, descriptions | 9.00:1 / 6.84:1 on a card — AAA |
| `--text-tertiary` | `rgba(255,255,255,0.5)` (`hsl(0 0% 100% / 50%)`) | `rgba(26,26,26,0.6)` (`hsl(0 0% 10% / 60%)`) | Metadata on the page background only; approved disabled mapping | 5.32:1 dark / 4.44:1 light on `--bg-primary` |
| `--text-meta` | `rgba(255,255,255,0.55)` (`hsl(0 0% 100% / 55%)`) | `rgba(26,26,26,0.68)` (`hsl(0 0% 10% / 68%)`) | Small uppercase metadata **on a card** (barometer labels, timestamps, helper text) | 6.03:1 / 5.46:1 |

### Owner-approved neutral scale — documentation mapping, not CSS declarations

The owner approved nine stops and the encoded-sRGB interpolation/endpoints in
`docs/design/root-contract-proposals.md`. Values are documented semantic
tokens for future consumption; they are **not present in `variables.css`** and
must not be treated as implemented until separately authorized. Starting with
source endpoints, interpolate each encoded sRGB channel at `t=i/8`, `i=0…8`,
round each 8-bit channel to nearest integer (half up), and assign stops in
light-to-dark order. Both modes are independently authored mappings; no filter
or inversion is involved. The approved stop IDs are exactly nine, not the ten
stop conventional 50–950 ladder some systems use.

| Proposed semantic token | Stop | Dark hex | Dark HSL | Light hex | Light HSL | Proposed role |
|---|---:|---|---|---|---|---|
| `--neutral-50` | 50 | `#fafafa` | `hsl(0 0% 98%)` | `#fafafa` | `hsl(0 0% 98%)` | Lightest neutral; non-text light neutral only |
| `--neutral-100` | 100 | `#dcdcdc` | `hsl(0 0% 86%)` | `#dedede` | `hsl(0 0% 87%)` | Inactive track/decorative neutral candidate |
| `--neutral-200` | 200 | `#bebebe` | `hsl(0 0% 75%)` | `#c2c2c2` | `hsl(0 0% 76%)` | Neutral icon/border candidate |
| `--neutral-300` | 300 | `#a0a0a0` | `hsl(0 0% 63%)` | `#a6a6a6` | `hsl(0 0% 65%)` | Strong non-text boundary candidate |
| `--neutral-500` | 500 | `#828282` | `hsl(0 0% 51%)` | `#8a8a8a` | `hsl(0 0% 54%)` | Mid-neutral candidate, not body text without surface audit |
| `--neutral-700` | 700 | `#646464` | `hsl(0 0% 39%)` | `#6e6e6e` | `hsl(0 0% 43%)` | Darker neutral / raised-surface candidate |
| `--neutral-800` | 800 | `#464646` | `hsl(0 0% 27%)` | `#525252` | `hsl(0 0% 32%)` | Dark neutral boundary candidate |
| `--neutral-900` | 900 | `#282828` | `hsl(0 0% 16%)` | `#363636` | `hsl(0 0% 21%)` | Near-base neutral candidate |
| `--neutral-950` | 950 | `#0a0a0a` | `hsl(0 0% 4%)` | `#1a1a1a` | `hsl(0 0% 10%)` | Darkest neutral; source dark sunken / light primary-text endpoint |

The sequence is monotonically darker in both modes by encoded-sRGB channel
ordering. These are not assigned as text colors, so no text contrast is
implied. Border/icon use still requires 3:1 against the actual adjacent
surface. Semantic surface tokens remain separate; the neutral ladder does not
replace `--bg-primary`, `--bg-secondary`, `--bg-tertiary`, or `--card-bg`.

`--text-tertiary` clears 4.5:1 on the page background but **not** on a card
(4.44:1 light), so anything sitting inside a card uses `--text-meta`. Every
figure above is the historical measurement recorded for its stated surface.
The current `node scripts/contrast-audit.mjs` run covers 84 named feature/site
pairs and reports 0 failures; it does not test every text token in the repository
or every component adjacency. Owner approved reuse of `--text-tertiary` as the
disabled-text semantic mapping, with a 3:1 advisory (not a 4.5:1 requirement);
this remains a documentation mapping, not a new or aliased declaration in
`variables.css`. Measure effective foreground against the actual composited
surface for each control because alpha tokens render differently on each one.

| Disabled candidate | Source token | Actual surface | Effective foreground after alpha composite | Measured contrast | Advisory |
|---|---|---|---|---:|---|
| Dark page | `rgba(255,255,255,.5)` | `#121212` | `#888888` | 5.32:1 | ≥3:1 pass |
| Dark card | `rgba(255,255,255,.5)` | `#1a1a1a` | `#8c8c8c` | 5.21:1 | ≥3:1 pass |
| Light page | `rgba(26,26,26,.6)` | `#f5f5f5` | `#727272` | 4.44:1 | ≥3:1 pass; disabled exemption applies |
| Light card | `rgba(26,26,26,.6)` | `#fafafa` | `#747474` | 4.50:1 | ≥3:1 pass |

Disabled semantics, boundary, focusability and discoverability are control-specific; do not use opacity-only styling. The existing global input border does not meet 3:1, so this foreground mapping does not approve that boundary.

### Surfaces

| Token | Dark | Light | Role |
|---|---|---|---|
| `--bg-primary` | `#121212` (`hsl(0 0% 7%)`) | `#f5f5f5` (`hsl(0 0% 96%)`) | Page base |
| `--bg-secondary` | `#1a1a1a` (`hsl(0 0% 10%)`) | `#e8e8e8` (`hsl(0 0% 91%)`) | Card base |
| `--bg-tertiary` | `#0a0a0a` (`hsl(0 0% 4%)`) | `#dcdcdc` (`hsl(0 0% 86%)`) | Sunken surface (code blocks, disabled) |

### Borders

| Token | Source value: dark / light | Documentation HSL: dark / light | Role |
|---|---|---|---|
| `--border-color` | `rgba(255,255,255,0.1)` / `rgba(0,0,0,0.12)` | `hsl(0 0% 100% / 10%)` / `hsl(0 0% 0% / 12%)` | Subtle separators |
| `--border-hover` | `rgba(255,255,255,0.25)` / `rgba(0,0,0,0.2)` | `hsl(0 0% 100% / 25%)` / `hsl(0 0% 0% / 20%)` | Stronger hover boundary |

Inputs use `--input-border`; cards use `--card-border`. The named two border
roles do not replace those component-specific boundaries. **One rule:** form
inputs carry borders; cards carry shadow OR border, never both at full strength
(see §6). `--card-border` is dark `#333333` (`hsl(0 0% 20%)`) and light
`rgba(0,0,0,.12)` (`hsl(0 0% 0% / 12%)`); it is a separate source value and
not a third semantic border tier. Its adjacent-surface contrast is not
measured in the bounded 84-pair script.

### Semantic

Each semantic colour needs **three** roles. One hex cannot clear WCAG on a
near-black card and a light one at the same time, and the measurement below is
what forced the split — the single-hex version passed on dark and failed on
light.

| Role | Dark hex / HSL | Light hex / HSL | Purpose | Threshold |
|---|---|---|---|---|
| `--nbcfc-primary-text` | `#6fb0b0` / `hsl(180 29% 56%)` | `#3a6f6f` / `hsl(180 31% 33%)` | Teal that carries *text* (eyebrow, links). `--nbcfc-primary-dim` is tuned for light surfaces and only measures 3.29:1 on dark | 4.5:1 — 7.59 / 5.23 |
| `--nbcfc-success-text` | `#7fbf9d` / `hsl(148 33% 62%)` | `#2f5c45` / `hsl(149 32% 27%)` | Success copy and the Active badge | 4.5:1 — 6.60 / 5.50 |
| `--nbcfc-warning-text` | `#d4a14a` / `hsl(38 62% 56%)` | `#6d4f0c` / `hsl(41 80% 24%)` | "Pledge over goal" copy | 4.5:1 — 7.46 / 6.18 |
| `--nbcfc-danger-text` | `#e07a76` / `hsl(2 63% 67%)` | `#a8342f` / `hsl(2 56% 42%)` | Error copy, Deleted badge | 4.5:1 — 5.98 / 5.36 |
| `--nbcfc-danger-strong` | `#b9453f` / `hsl(3 49% 49%)` | `#b9453f` / `hsl(3 49% 49%)` | Red fill carrying white text (Wipe button). `--nbcfc-danger` gives only 4.36:1 under white | 4.5:1 — 5.27 |
| `--nbcfc-secondary-dim` | `#5d9c7e` / `hsl(151 25% 49%)` | `#3d7359` / `hsl(151 31% 35%)` | `Received` barometer fill against the rail track | 3:1 — 6.15 / 4.04 |
| `--nbcfc-{success,warning,danger}` | as specified | as specified | Borders, icons, indicators — never text | 3:1 |
| `--input-border-strong` | `rgba(255,255,255,0.35)` / `hsl(0 0% 100% / 35%)` | `rgba(0,0,0,0.5)` / `hsl(0 0% 0% / 50%)` | Identifiable form-control boundary (WCAG 1.4.11). The global `--input-border` measures 1.59:1 / 1.31:1 and is left alone — promoting it would restyle every form on the site | 3:1 — 3.22 / 3.81 |
| `--nbcfc-{x}-tint` | 12% alpha | 12% alpha | Paired surface variant for backgrounds | n/a |

**Approved disabled mapping, RGBA HSL documentation.** Alpha values below are
the checked-in source values. HSL is a deterministic representation of the
uncomposited source RGB plus the unchanged alpha; effective contrast still
depends on actual surface. `--text-disabled` remains a semantic role mapping to
`--text-tertiary`, not an existing property.

| Token / semantic role | Source declaration | Documentation HSL | Role |
|---|---|---|---|
| `--text-primary` | `#ffffff` / `#1a1a1a` | `hsl(0 0% 100%)` / `hsl(0 0% 10%)` | Primary text |
| `--text-secondary` | `rgba(255,255,255,.7)` / `rgba(26,26,26,.75)` | `hsl(0 0% 100% / 70%)` / `hsl(0 0% 10% / 75%)` | Secondary text |
| `--text-tertiary` (`--text-disabled` mapping) | `rgba(255,255,255,.5)` / `rgba(26,26,26,.6)` | `hsl(0 0% 100% / 50%)` / `hsl(0 0% 10% / 60%)` | Metadata; owner-approved disabled-text candidate |
| `--text-meta` | `rgba(255,255,255,.55)` / `rgba(26,26,26,.68)` | `hsl(0 0% 100% / 55%)` / `hsl(0 0% 10% / 68%)` | Small card metadata |

The measured effective pairings for the disabled mapping are in the table
above: 5.32:1 dark page, 5.21:1 dark card, 4.44:1 light page, and 4.50:1 light
card. The owner-approved 3:1 advisory is met on those four surfaces. Each
control's rendered adjacent surface must be measured separately; this does not
approve a global disabled boundary or replace per-control state semantics.

**Owner-approved info role — documentation mapping, not CSS declarations.**
Info conveys neutral contextual guidance, not success, warning or danger. It
reuses the existing mode-aware `--nbcfc-primary-text` and an 8% sRGB mix of the
locked `--nbcfc-primary` over the actual base/card surface. The foreground and
surface mapping is documented here; no `--info-*` declaration has been added to
`variables.css`. Pair with visible “info” text or an appropriate icon; color
alone never communicates status.

| Mode/surface | Info foreground (existing token) | Foreground HSL | Proposed 8% info surface | Surface HSL | Measured text contrast |
|---|---|---|---|---|---:|
| Dark page base | `#6fb0b0` | `hsl(180 29% 56%)` | `#161b1b` | `hsl(180 10% 10%)` | 7.05:1 |
| Dark raised card | `#6fb0b0` | `hsl(180 29% 56%)` | `#1d2323` | `hsl(180 9% 13%)` | 6.46:1 |
| Light page base | `#3a6f6f` | `hsl(180 31% 33%)` | `#e7ecec` | `hsl(180 12% 92%)` | 4.78:1 |
| Light raised card | `#3a6f6f` | `hsl(180 31% 33%)` | `#ecf1f1` | `hsl(180 15% 94%)` | 5.00:1 |

Surface derivation is `color-mix(in srgb, #458787 8%, <actual surface>)`; the
HSL values above are documentation conversions only. Foreground contrast is
≥4.5:1 for the listed pairs. Any other surface or opacity requires a new
measurement; the semantic surface variant is not assumed to be interchangeable
between page and card.

**Primary interaction values remain component/route-specific.** The
shipped `--nbcfc-primary` / `--nbcfc-primary-dim` values and the component-level
button rows below do not define one exact semantic-token value for primary
hover and active across the site. The `6% darker` / `8% darker` language in the
pledge button row is not a named CSS token or a mode-authored hex/HSL pair.
There is no global primary-hover or primary-active custom property in
`variables.css`, and owner approved no global value. Use the exact source-backed
per-component treatment where it exists; do not normalize it site-wide.

The barometer's rail is not an interactive control, so WCAG 1.4.11 applies to
**fill against track** (the thing carrying the state), not to the decorative
outer border — which sits at 1.34:1 by design.

### Focus ring

`2px solid var(--nbcfc-primary)` with `outline-offset: 3px`. Passes 3:1 vs both `--bg-primary` (dark) and `--bg-primary` (light). Required on every interactive element.


### Landing-page alignment contract

The pledge section is a **sibling section** on `/new-building-project`. It does
not get to invent its own rhythm; it inherits that page's language. Every value
below was read off the built page, not copied from intent.

| Property | Landing page value | Source |
|---|---|---|
| Section rhythm | `padding: 6rem 1.5rem`; `4rem 1.25rem` at ≤768 | `.building__section` |
| Container | `max-width: 1100px; margin: 0 auto` (padding lives on the section, not the container) | `.building__container` |
| Section heading | `font-family: var(--font-display)` (Montserrat); `clamp(2rem, 4vw, 3rem)`; `700`; `text-transform: uppercase`; `text-align: center`; `margin-bottom: 1.5rem` | `.building__section-title` |
| Section intro | `max-width: 800px`; `margin: 0 auto 3rem`; `1.125rem`; `line-height: 1.8`; `text-align: center`; `--text-secondary` | `.building__section-intro` |
| Card | `border-radius: 16px`; `border: 1px solid var(--border-color)`; `background: var(--card-bg)` | `.building__why-card` |
| Button | `padding: 1rem 2.25rem`; `border-radius: 999px`; `600`; `1rem`; fill `--nbcfc-primary-dim`; `2px solid transparent` border; hover `translateY(-2px)`; full width ≤768 | `.building__btn`, `.building__btn--primary` |
| Entrance | `variants={fadeUp}` + `whileInView`, `viewport={{ once: true, amount: 0.15 }}` | `NewBuilding.jsx` |

Adopting this contract is the whole of the alignment fix: the pledge heading was
Montserrat / sentence case / left-aligned / `clamp(1.75rem, 3.6vw, 2.5rem)` in a
`1240px` container at `clamp(2.5rem, 7vw, 5.5rem)` padding — four independent
mismatches against the page it sits inside.

**Constraint, not a preference.** The entrance animation is applied to
`.container`, never to a wrapper around the whole `<section>`. The sticky bar and
the modal overlay are `position: fixed` children of the section; a
`transform`/`filter` on any ancestor turns that ancestor into a containing block
and pins both to the section box instead of the viewport. The sticky/modal pair
are siblings of `.container`, so animating `.container` is safe and animating the
section is not.

**Canonical heading decision — enforced.** Montserrat is the heading face for
this system, and `/new-building-project` now requests it through the shared
token rather than an undefined `--font-heading` with an Oswald fallback.
`.building__section-title`, `.building__hero-title` and the pledge section's
heading all resolve `var(--font-display)`, so the built page renders the face
the contract specifies. The measurement that exposed the old fallback —
"Vision" at 162.70px, identical to generic `sans-serif` and unlike Oswald's
170.72px — is superseded by that source change.

**The face rule for the whole repository.** Montserrat (display) and Poppins
(body) are the NBCFC brand, and they are the only two faces `fonts.ts` loads.
Two pages carry a third face, each through its own `@font-face` and each scoped
to that page alone:

- **`/supernatural-bible-institute`** — Soccer League College as its primary
  face, Poppins as its secondary (`--sbi-font` in `pages/SBI/SBI.css`).
- **`/kids`** — Lego Thick as its display face, on the hero title and the
  scripture reference (`pages/Kids/Kids.css`), with Montserrat and Poppins doing
  the rest of the page.

Oswald, Inter, Bebas Neue, Outfit, Arial, Georgia, Times New Roman and the
system mono stack have been removed from the tree wherever they stood in for
brand type.

---

## 3. Typography Rules

### Pairing

- **Display / H1 / H2**: Montserrat via `src/app/lib/fonts.ts` (`--font-montserrat`). Variable; configured weights 300–900. The shared global heading rule in `src/styles/global.css:47–50` also selects Montserrat at weight 700.
- **Two faces, and two sanctioned thirds.** Montserrat and Poppins are the brand pair and the only families in `fonts.ts`. No page may introduce a third family of its own. There are exactly two exceptions, both owner-directed and both scoped to one route: `/supernatural-bible-institute` uses Soccer League College as its primary face (its own `@font-face` in `pages/SBI/SBI.css`) with Poppins as its secondary, and `/kids` uses Lego Thick as its display face (its own `@font-face` in `pages/Kids/Kids.css`) with Montserrat and Poppins around it. Away from those two pages, a font declaration is `var(--font-display)` or `var(--font-body)` — never a named third family.
- **Figures** — the `Received` amount — stays on `--font-display` (Montserrat) with tabular numerals at every size. Two faces do the section's work: the host page's face for the heading, the design system's face for the data. A third is not added.
- **Body / labels / inputs**: Poppins (`--font-poppins`). Configured weights 300–900; `body` uses Poppins in `src/app/layout.tsx` and `global.css`.
- **Numbers in barometers**: Montserrat with `font-feature-settings: 'tnum' 1`. Tabular numerals so the 0 doesn't shift while the figure animates.
- **Stack strings** (CSS variable ready):

```css
--font-display: var(--font-montserrat), 'Montserrat', system-ui, sans-serif;
--font-body:    var(--font-poppins),    'Poppins',   system-ui, sans-serif;
--font-mono:    ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
```

The mono stack is the platform fallback; `fonts.ts` loads no mono face and the
source contract has no named mono token. It is not asserted that a dedicated
mono face is a brand pairing. This remains a whole-site owner decision; a route
that does not use mono may catalogue it as unused for that route.

### Scale

Every step uses `clamp()` for display/heading; body is fixed.

| Token | Size | Line-height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `display-2xl` | `clamp(2.5rem, 5vw, 3.5rem)` | 1.05 | -0.02em | 800 | Hero h1 only |
| `display-xl` | `clamp(2rem, 4vw, 2.75rem)` | 1.1 | -0.015em | 700 | Pledge section h2 |
| `display-lg` | `clamp(1.5rem, 3vw, 2rem)` | 1.15 | -0.01em | 700 | Barometer amount (R30,000) |
| `display-md` | `clamp(1.25rem, 2.6vw, 1.875rem)` | 1.2 | -0.005em | 700 | Card headings |
| `body-lg` | `1.0625rem` (17px) | 1.55 | 0 | 400 | Pledge section description |
| `body-md` | `1rem` (16px) | 1.6 | 0 | 400 | Default body |
| `body-sm` | `0.875rem` (14px) | 1.5 | 0 | 400 | Helper, metadata |
| `caption` | `0.75rem` (12px) | 1.4 | 0.05em | 600 | Last-updated label; UPPERCASE where stated — below the 14px floor and not legal microcopy |
| `number-xl` | `clamp(2.25rem, 5vw, 3.5rem)` | 1.0 | -0.02em | 800 | R-barometer big number, tabular |

**Below-floor scale exception — owner decision still open.** `caption` is
12px and is not legal microcopy; it is retained because it is an existing
source token. The root contract allows below-14px type only for legal
microcopy with a stated reason. This remains a whole-site ambiguity: approve
the non-legal exception or authorize raising it to at least 14px and verify
affected components. A route that does not use `caption` is not blocked by
this site-wide font-size exception. The under-14px exception remains expressly
unapproved.

**Measure**: pledge description and form helper text — `max-width: 60ch`. Body paragraphs — `66ch`. Above 75ch on desktop breaks comprehension on long pledge copy.

**Fluid type**: `clamp()` on display and heading steps only. Body stays fixed at 16px; fluid body breaks zoom behaviour.

**Weights in use and loading inventory.** The root font module configures Montserrat and Poppins at 300/400/500/600/700/800/900 and nothing else. Three faces that used to load there — Inter 400–700, Bebas Neue 400 and Outfit (declared on `/youth` only) — were removed with their last consumers. Shipped page styles use weights 300 through 900, and no stylesheet names a family outside the pair except the two page-scoped ones: the SBI page's `--sbi-font` (Soccer League College) and the Kids page's `'LegoThick'`. `grep -r 'font-inter\|font-bebas\|font-outfit\|Oswald' src` returns nothing.

**Loading**: `next/font/google`, `subsets: ['latin']`, `display: 'swap'` in `src/app/lib/fonts.ts`. No `adjustFontFallback`, `size-adjust`, or equivalent is specified there, so CLS suppression by size-adjust is not evidenced. `src/app/layout.tsx` declares `lang="en-ZA"`; the font subset is Latin. The claim of verified glyph coverage for all actual site content is not supported by a repository-wide script/content audit. Owner decision needed: approve English/Afrikaans as the complete language set and accept Latin coverage, or name additional scripts to verify.

**Mono**: no first-party mono font is loaded. `ui-monospace, SFMono-Regular,
Menlo, Consolas, monospace` is a documented system fallback only. Whole-site
G1 remains open until the owner decides whether NBCFC needs a dedicated mono
face or explicitly approves system mono. `/about/pastors` does not use mono,
so this is not a route blocker.

---

## 4. Component Stylings

State row set format: `state → tokens consumed → behaviour → ARIA → test`.
Source-of-truth reference: `references/component-states.md` (loaded when
authoring any pledge component).

### Pl-exposed component set

The pledge feature exposes / extends these components. Each must ship with state rows before code.

**Root-contract coverage gap.** The following minimum set is mandatory for a
site-wide G1 pass: button (primary / secondary / ghost / destructive × sm / md /
lg), link (inline / standalone), input, textarea, select, checkbox, radio,
switch, card, badge, alert, tooltip, modal, drawer, tabs, table, pagination,
nav, breadcrumb, avatar, skeleton and empty state. The pledge-specific rows
below are not a substitute for that set. Root `DESIGN.md` has no full five-field
state row set for most of these components; elsewhere in this document are
scoped component records and historical audits, not complete state contracts
for every variant/size. Existing component behavior is deliberately not guessed
here. For each missing component, the owner must approve its shipped anatomy,
tokens, sizes and interactions before its states can be specified.

**State-row audit against `~/.config/opencode/references/component-states.md`.**
This is a gap register, not a replacement for complete state contracts. For
each named state below, no five-field row is being fabricated: `tokens consumed
→ UNRESOLVED; behaviour → UNRESOLVED; ARIA → UNRESOLVED; test → UNRESOLVED`.
The component's source anatomy/interaction and owner-approved treatment are
needed first. Existing scoped rows in this section do not close these
site-wide gaps.

| Mandatory component / source state set | State rows not established site-wide |
|---|---|
| Button — primary / secondary / ghost / destructive × sm / md / lg | Existing pledge row covers default, hover, focus-visible, active, disabled only for its described instance. **Missing** loading; selected/toggle; destructive variant; and every per-variant/per-size state mapping. Each missing row: `state → tokens consumed UNRESOLVED → behaviour UNRESOLVED → ARIA UNRESOLVED → test UNRESOLVED`. |
| Link — inline / standalone | Drawer-link rows cover one navigation instance. **Missing** site-wide variant anatomy, tokens and sizes for inline and standalone links; for each type, default / visited / hover / focus-visible / active row mapping is not established. Each missing row has all four remaining fields UNRESOLVED. |
| Input | Pledge text input rows cover default/focus/error only. **Missing** hover / filled / success / disabled / readonly / prefix-suffix, and global default/focus/error mapping. All missing rows have tokens, behaviour, ARIA and test UNRESOLVED. |
| Textarea | **Missing** default / hover / focus / filled / error / success / disabled / readonly / prefix-suffix, resize behavior, and counter states (absent / within / at limit / over limit). Each row's tokens, behaviour, ARIA and test are UNRESOLVED. |
| Select | **Missing** closed / open / option-hover / option-selected / disabled / multi-value-overflow. Tokens, behaviour, ARIA and test are UNRESOLVED per state. |
| Checkbox | Pledge consent has a scoped default row only. **Missing** unchecked / checked / indeterminate / hover / focus-visible / disabled / error mapping and all sizes/instances. All fields beyond state are UNRESOLVED per row. |
| Radio | **Missing** unchecked / checked / indeterminate (not applicable to native radio; owner must confirm omission) / hover / focus-visible / disabled / error. Tokens, behaviour, ARIA and test are UNRESOLVED; whether the reference's checkbox-shared indeterminate row applies to radio requires owner decision. |
| Switch | **Missing** off / on / hover / focus-visible / disabled / pending. Tokens, behaviour, ARIA and test are UNRESOLVED per state. |
| Card | Pledge console and drawer tile are scoped. **Missing** generic default / hover-if-clickable / focus-visible / selected / disabled / skeleton; conditional clickable-vs-static anatomy and tokens are UNRESOLVED. |
| Badge | **Missing** info / success / warning / danger / dismissible states, sizes, anatomy, token use, ARIA and exact tests. |
| Alert | **Missing** info / success / warning / danger / dismissible states, sizes, anatomy, token use, ARIA and exact tests. |
| Tooltip | **Missing** hidden / visible / delayed / dismissed; trigger semantics, keyboard/touch invocation and timing are unresolved. |
| Modal | Pledge modal and drawer share some scoped patterns. **Missing** global entering / open / exiting / scroll-locked / dismiss-blocked rows and variant-wide tokens, ARIA and tests. |
| Drawer | Navigation and admin drawers are scoped. **Missing** global entering / open / exiting / scroll-locked / dismiss-blocked rows for remaining variants. |
| Tabs | **Missing** default / hover / focus-visible / selected / disabled / overflow, including keyboard model and overflow response. |
| Table (table row states) | Admin table is scoped. **Missing** generic row default / hover / selected / focused / expanded / loading / empty with tokens, behavior, ARIA and tests. |
| Pagination | **Missing** default / hover / focus-visible / current / disabled / truncated / loading. |
| Nav item | Drawer tile and shared header records are scoped. **Missing** site-wide default / hover / focus-visible / active-current / disabled mapping for all nav families. |
| Breadcrumb | **Missing** default / hover / focus-visible / current-not-link / truncated / collapsed. |
| Avatar | **No component state set is present in component-states.md**; anatomy, fallback and sizes still require source/owner definition before a contract can be written. |
| Skeleton | State reference covers skeleton geometry under loading but not a separate component state row. Global anatomy, source-specific dimensions and reduced-motion behavior are not defined here. |
| Empty state | **No separate state row is present in component-states.md**; content/action/tone, anatomy, responsive behavior and exact test require owner/source decisions. |

The component-state reference also lists Toast, Combobox/Autocomplete,
Date/Time picker, Multi-step wizard and Slider/Range, none of which are in the
root contract's minimum set. Their existence as reference categories does not
assert these components ship in NBCFC; if the owner confirms any are in scope,
their complete state sets must be added before those components are built.

#### `Button` (primary / secondary / ghost × sm / md / lg)

Anatomy: button element, optional leading icon (decorative only — no icons on pages per brand, so the icon variant is reserved for admin surfaces).

| State | Tokens | Behaviour | ARIA | Test |
|---|---|---|---|---|
| default | `--nbcfc-primary-dim` fill, `--nbcfc-on-primary` text | 12px vertical / 28px horizontal padding (md); radius 999px (full pill) | implicit `button` role | axe: button-name |
| hover | 6% darker | `transform: translateY(-1px)` 220ms ease-out, shadow elevates 1 step | — | keyboard: visible focus |
| focus-visible | 2px `--nbcfc-primary` outline, 3px offset | none | — | axe: focus-order |
| active | 8% darker | `transform: translateY(0)` 120ms | — | — |
| disabled | `--border-color` fill, `--text-tertiary` text, `cursor: not-allowed` | none | `disabled` attribute + `aria-disabled="true"` | axe: aria-allowed-attr |

Sizes follow container-driven: sm = 36px tall (admin), md = 44px tall (pledger primary action; one-thumb reach), lg = 56px tall (homepage hero CTA never larger than this).

#### `PledgeConsole` — the single campaign instrument (`PledgeConsole.tsx`)

**One card, one shared scale, two series — not two progress cards.** The
pledged/received pair is a *comparison*, and two independent cards with two
independent rails force the reader to hold one width in their head while
looking at the other. The console puts both rows on one `0 → goal` axis, in
aligned columns, so the shorter bar is legibly shorter than the longer one.

Anatomy, top to bottom:

1. **Figures band** — one readout. `RECEIVED` meta label → amount
   (`--font-display`, `clamp(1.875rem, 4.5vw, 2.75rem)`, `800`, tabular) →
   `17.8% of goal`. Received is the campaign's measure now: the console reports
   money finance has confirmed, against the goal. (A second `PLEDGED` figure sat
   to its right until 5 Dec 2026, when the owner removed it — see §14.11.)
2. **Scale band** — one row, `[label 8ch] [rail 1fr]`. `Received` →
   `--nbcfc-secondary-dim`. The rail is `aria-hidden` decoration; the figure it
   encodes is already in band 1 as text. The rail *is* the goal line — a fill
   never leaves its track.
3. **Foot band** — `Received last updated 2 November 2026`, in
   `caption`/`--text-meta`. Never the operator's name (§7 Don't #5). A
   `$n pledges made` count sat to its left until 5 Dec 2026, removed with the
   pledged figure.

| State | Tokens | Behaviour | ARIA | Test |
|---|---|---|---|---|
| default | card `--bg-secondary` + `1px --border-color` + `16px` radius; rail `--bg-tertiary`; fill as above | fill width = `clamp(0, received/goal, 1)` — capped at the end of the rail, because the rail *is* the goal line | wrapper `role="status"`, `aria-label` names the received figure and the goal; fill `aria-hidden="true"` | axe: aria-allowed-attr |
| loading | rails render at 0 | no shimmer; section carries `aria-busy` | `aria-busy="true"` on section | query `[aria-busy]` during fetch |
| over-target | rail fill still caps at 100%; the percentage text turns `--nbcfc-warning-text` and reads `112% — over target` | the overshoot is stated in words, never drawn as a bar leaving its track | — | axe: text contrast; label contains "over target" |
| reduced-motion | fill animates 0 → final over `0ms` | instant, at both CSS and JS layer | `prefers-reduced-motion` honoured | `matchMedia('(prefers-reduced-motion: reduce)')` |
| error-fetching | last good figures retained | a failed poll never repaints `R0 of R0` | `role="status"` re-announces only on value change | stub the endpoint, assert figures unmoved |

**Drift corrected.** This table previously specified `clamp(0, sum/goal, 1.10)`
"to render 110% as slightly over", which contradicts §1 and §7 (Don't #4) and
never matched the shipped code. The fill caps at **1**; overshoot is words.

#### `PledgeForm` (modal)

Anatomy: `role="dialog" aria-modal="true"`, labelled by the modal heading, described by the consent warning. Five fields + consent + honeypot + reCAPTCHA. Sticky footer with submit.

| Field | Tokens | Behaviour | ARIA | Test |
|---|---|---|---|---|
| text input default | `--input-bg` fill, `--input-border` 1px | height 44px, radius 4px, padding 12px | `aria-required="true"` if blank after blur | axe: label-content-name-mismatch |
| text input focus | `--input-border` 2px `--nbcfc-primary-dim` | label animates up, 4px gap | `aria-invalid` set on error only | tab order, focus rings |
| text input error | border `--semantic-danger` (2px), helper text below in danger | shake 200ms once | `aria-describedby` points at helper | axe: aria-allowed-attr |
| checkbox default (consent) | unchecked 16×16, border `--nbcfc-primary-dim` | click/tap = check | unchecked state has no extra aria; checked sets `aria-checked="true"` | axe: aria-allowed-attr |
| submit default | button primary, full-width on mobile | `disabled` until reCAPTCHA score > 0.5 confirmed | button labelled "Pledge" via visible text | axe: button-name |
| submit loading | spinner replaces label, button stays | spinner inside button | `aria-busy="true"` on button | query for `.spinner` |
| submit success | form replaced by thank-you panel | focus moves to thank-you heading | `role="status"` on confirmation, `aria-live="polite"` | focus moves to heading |
| honeypot | hidden input, position absolute, opacity 0, tabindex -1 | non-empty = bot | `aria-hidden="true"`, `tabindex="-1"`, never read aloud | DOM check: input is `aria-hidden` |

**Don't**: stack fields in >2 columns on mobile. Inputs stay full-width under `768px`. Two columns max above.

#### `AdminPanel` (locked behind `/admin/*`)

A table with sortable columns, edit/delete in a side drawer, and a single button to update the `Received` figure. Not exposed publicly.

| Element | Tokens | Behaviour | ARIA | Test |
|---|---|---|---|---|
| table | rows `--bg-secondary`, header sticky `--bg-primary`, separators `--border-color` | zebra off; separators | `<table>` with `<caption>` for screen readers | axe: scope |
| row action | icon button 32×32, border --border-color, hover state | exposes Delete + Edit | `aria-label="Delete pledge for {name}"` | axe: button-name |
| edit drawer | right-side drawer slides 280ms ease-out, 360px wide on desktop, full-screen on mobile | focus trap inside drawer on open | `role="dialog"` with `aria-modal="true"` | tab cycles inside |
| update received widget | number input + amount field + "Last updated" display | onSave updates, locks to row.total | input labelled `<label for>` | submit form via Enter |

#### Existing components reused

The pledge feature reuses the existing `Modal` (SbiPromoPopup instance) and `ThemeSwitcher` patterns. No new modal scaffolding.

### Mobile navigation drawer amendment — unit scope

This subsection is the mobile-only refinement for the approved `docs/previews/nbcfc-mobile-drawer-preview-v2.html` concept. It consumes, and does not replace, the global system above: the nine-step neutral scale and both authored modes in §2; the Montserrat/Poppins pairing and fixed body type in §3; the 4px spacing scale, 16px control/card/modal radius, named z-layers and 44px touch-target floor in §5/§8; and the authored elevation/scrim policy in §6. The cross-industry references in §1 remain the lineage. No additional brand hue, neutral ladder, typeface, radius, or global interaction model is introduced here.

**Anatomy and exact order.** A right-side modal drawer contains, in order: existing NBCFC logo link and close control; the five top-level labels **About, Next Gen, Next Steps, Watch & Listen, Ministries** in a two-column tile grid (the fifth tile spans both columns); one submenu panel for the selected tile; **Plan a Visit** then **Give Online**; the existing utility links; contact/address, WhatsApp, email and social links; and the existing theme switcher. Keep every current label, destination, submenu order, action, logo asset and contact/social destination from `Header.jsx`. The approved layout changes the mobile presentation only; desktop nav and mega menus remain untouched. All five sections are disclosure tiles, including About and Next Gen; the direct hrefs they currently expose remain reachable as their first submenu destination (Who We Are and NBCFC Kids respectively), not discarded.

**Open/close interaction.** Opening the drawer leaves every tile collapsed, matching current `DrawerSection` initial state; the preview's open Next Steps tile is a demonstration state only. Activating a tile expands its submenu; activating that same tile again collapses it. Activating another tile closes the prior and opens the new section. A route link closes the drawer. The opener, close button, scrim and Escape all dismiss; focus starts on Close, remains within the modal while open, then returns to the opener. No search, route, label or action is added or removed.

**Grid and shared tokens.** At 375px the concept's drawer has 12px horizontal padding, two equal columns, 8px column/row gap, 64px minimum tile height, and a 38px icon well with 10px label gap. Use semantic global surfaces instead of preview literals: drawer `--bg-primary` (`#121212` dark / `#f5f5f5` light), tile and submenu `--card-bg` (`#1a1a1a` dark / `#fafafa` light), text `--text-primary` / `--text-secondary`, active text `--nbcfc-primary-text`, and outlines `--nbcfc-primary`. `--card-bg` is used rather than `--bg-secondary` on the light tile so the inherited teal focus ring remains ≥3:1 on both adjacent surfaces. All clickable tile/links use `--radius-control` (16px); the submenu panel uses `--radius-card` (16px); circular close control uses 50%. The prototype's 10px icon gap, 13px tile radius and other surface literals are not production tokens. Spacing gaps resolve to the existing scale: 8px tile gap; 8px icon-to-label gap (nearest existing token; the preview's 10px is normalized to the project's `--space-2`); 16px between tile group, submenu and CTA group; 8px CTA gap; 8px utility gap. The last tile spans both columns.

**Submenu.** Exactly one tile is expanded at a time; activating another tile collapses the prior and displays its existing destinations in the single panel below the grid. The panel is in normal drawer flow (not a popover); it may grow with its content, while the whole nav region scrolls vertically. Each submenu link is at least 44px high, has 8px icon/text gap, uses the existing link text and destination, and wraps rather than truncates. The approved preview's 42px submenu link is raised to 44px to satisfy the established 44px main-target floor. Keep each section's existing destination order, including About's seven and Next Steps' five links; don't cap/hide links behind a separate “View all” preview state. Existing utility/contact/social/theme controls remain below the primary actions in the current order.

**Contrast contract for the drawer (measured source tokens, not preview colors).** Ratios are against the stated actual global surface, following the existing project contrast tables and `node scripts/contrast-audit.mjs`; text threshold is 4.5:1 and focus/non-text threshold is 3:1.

| Semantic role | Dark mode token → surface; ratio | Light mode token → surface; ratio | Use |
|---|---|---|---|
| Primary text | `--text-primary` white → tile `--card-bg` `#1a1a1a`; **17.40:1** | `--text-primary` `#1a1a1a` → tile `--card-bg` `#fafafa`; **16.67:1** | Tile and submenu labels; §2 measured card pair |
| Secondary text | `--text-secondary` white at .70 → `--card-bg`; **9.00:1** | `--text-secondary` `#1a1a1a` at .75 → `--card-bg`; **6.84:1** | Supporting/contact text; §2 measured card pair |
| Active/current text | `--nbcfc-primary-text` `#6fb0b0` → tile `--card-bg` `#1a1a1a`; **7.06:1** | `--nbcfc-primary-text` `#3a6f6f` → tile `--card-bg` `#fafafa`; **5.46:1** | Current submenu destination and active tile indicator |
| Focus ring | `--nbcfc-primary` `#458787` → drawer `--bg-primary` `#121212`; **4.52:1**; to tile `--card-bg` `#1a1a1a`; **4.20:1** | `--nbcfc-primary` `#458787` → drawer `--bg-primary` `#f5f5f5`; **3.80:1**; to tile `--card-bg` `#fafafa`; **3.38:1** | 2px visible ring with 3px offset; passes 3:1 on both adjacent surfaces in both modes |

Use existing `--text-meta` for small supporting copy inside a panel (6.03:1 dark / 5.46:1 light on `--card-bg`, per §2). Never put `--text-tertiary` on a light card: its existing 4.44:1 there is below AA. Primary teal `--nbcfc-primary` is not small text; white text on that fill is only 4.14:1. The Give action must use `--nbcfc-primary-dim` with `--nbcfc-on-primary` (5.70:1), not primary teal under white text. The concept's green WhatsApp brand glyph remains its existing third-party/service mark and is not the navigation accent; its text label and number use `--text-secondary` to keep readable contrast.

**State row sets.** Each row carries the required five fields: state → tokens consumed → visible/interaction behaviour → ARIA → exact test. Global `Button`, `Link`, `Nav item`, `Modal/Drawer`, and `ThemeSwitcher` contracts remain in force; the following rows specify this drawer's concrete instances. State names follow `~/.config/opencode/references/component-states.md`.

#### Drawer (`role="dialog"`, scrim, scroll lock)

**Do:** keep the drawer modal, scroll-contained, and dismissible by close, Escape, scrim and route selection; return focus to opener. **Don't:** let background content scroll or trap dismissal; consequence: the navigation obscures the page without a recoverable keyboard path.

| State | Tokens consumed | Behaviour | ARIA | Test |
|---|---|---|---|---|
| entering | `--bg-primary`, §6 modal scrim: `rgba(0,0,0,0.6)` dark / `rgba(255,255,255,0.4)` light, existing scrim/panel z-values 300/400, elevation 3, reduced-motion media query | Panel enters from right; scrim covers viewport; underlay is locked; reduced motion skips transition | `role="dialog"`, `aria-modal="true"`, accessible name “Mobile navigation”; opener `aria-expanded="true"`, `aria-controls="mobile-navigation-drawer"` | Playwright at 375px: activate opener, assert dialog visible, scrim visible, body overflow locked, and opener expanded; repeat with reduced motion and assert no transition |
| open | `--bg-primary`, `--card-bg`, `--text-primary`, `--text-secondary`, `--border-color`, `--nbcfc-primary-text`, `--radius-modal`, `--space-2`, `--space-4` | Close receives initial focus; Tab/Shift+Tab cycle within panel; Escape/scrim/close dismiss; nav region scrolls vertically; selecting a route closes | `role="dialog"`, `aria-modal="true"`, labelled “Mobile navigation”; current destination `aria-current="page"` | Keyboard test: focus starts on close; Tab at last wraps to first and Shift+Tab at first wraps to last; assert `aria-current`, vertical scroll works and background stays locked |
| exiting | `--bg-primary`, `--overlay-bg`, elevation 3, reduced-motion media query | Close control, Escape, scrim, or route selection closes panel; restore focus to opener; reduced motion skips exit transition | Dialog removed after close; opener `aria-expanded="false"`; focus returns to opener | Exercise each close path independently; after each assert dialog absent, body lock removed, opener focused and collapsed |
| scroll-locked | `--bg-primary`, `--overlay-bg`; `body.drawer-open` behavior | Background document does not scroll; `.drawer__nav` is the vertical scroller; submenu scroll is not a second nested scroller | Dialog remains modal; no additional ARIA state | Playwright: wheel/touch on underlay leaves `scrollY` unchanged; wheel inside nav changes its `scrollTop`; horizontal overflow remains absent |
| dismiss-blocked | No additional token; no blocking condition exists in the current flow | Not emitted: no action has a confirmation or unsaved-work guard. Dismissal stays available in every open state; adding a blocked state requires a separate product decision | Close remains enabled and Escape remains a dismissal path | Assert close is not disabled and Escape closes even after expanding each section |

#### Navigation tile (`button`, disclosure and current-section indicator)

**Do:** keep each existing group label visible with its Lucide icon and use one-expanded-at-a-time state. **Don't:** turn the tile into an icon-only shortcut or use hover to reveal its purpose; consequence: touch and keyboard users lose navigation meaning.

| State | Tokens consumed | Behaviour | ARIA | Test |
|---|---|---|---|---|
| default | `--card-bg`, `--text-primary`, `--border-color`, `--radius-control`, `--space-2`, `--space-4` | 2-column tile, 64px minimum height, 38px icon well; icon is decorative and label stays visible | Native button; `aria-expanded="false"`, `aria-controls` points to the one submenu region | Assert five named buttons, exact order, 64px min height and icon `aria-hidden="true"` |
| hover | `--card-bg`, `--border-hover`, `--nbcfc-primary-text` | Existing header hover: background `rgba(69,135,135,.08)` and teal text; no new content revealed only by hover | No ARIA change | Hover each tile; assert existing 8% teal wash/text and unchanged submenu state; touch path remains identical |
| focus-visible | `--nbcfc-primary` focus ring, `--radius-control` | 2px outline / 3px offset; no layout shift | No ARIA change | Keyboard Tab to tile; assert computed outline width 2px and measured adjacent contrast ≥3:1 in both themes |
| active/current | `--card-bg`, `--nbcfc-primary-text`, `--border-hover` | `aria-expanded="true"`; teal text/icon and strong border mark selected tile; selecting a second tile transfers the one-open state | `aria-expanded="true"`, `aria-controls` | Click each tile; assert only one expanded, the matching panel heading/links update, exact destinations remain unchanged |
| disabled | `--text-secondary`, `--border-color`; no disabled nav destination is defined | Not used by current content; if a future route is unavailable, it is removed from activation only by an approved rule, never silently hidden | Current implementation must not set `disabled` or `aria-disabled` on any of the five tiles | DOM assertion: all five tiles are enabled; if product adds a disabled tile, require an explicit decision and new test before implementation |

#### Submenu and action links (`Link`)

**Do:** preserve exact existing text/href/order, visible focus, and a 44px minimum row. **Don't:** truncate labels or depend on hover for destination information; consequence: long or touch-only navigation becomes undiscoverable.

| State | Tokens consumed | Behaviour | ARIA | Test |
|---|---|---|---|---|
| default | `--text-secondary`, `--bg-primary`, `--radius-control`, `--space-2`, `--space-3`, `--space-4` | 44px minimum row; 8px icon/text gap; text wraps, icons decorative; visited links retain the same readable text role | Native anchor with exact href and visible label | Assert each current submenu label/href and `min-height >= 44px`; verify no icon-only links |
| visited | `--text-secondary`, `--bg-primary` | Same visual hierarchy as unvisited; no browser-default purple/blue drift | No ARIA change | Visit a submenu URL then return; computed link color remains semantic token color |
| hover | `--card-bg`, `--nbcfc-primary-text`, `--radius-control` | Existing header hover uses `rgba(69,135,135,.08)` wash and teal text; label remains visible and destination is never hover-only | No ARIA change | Mouse hover and touch tap reveal same destination; assert text remains visible |
| focus-visible | `--nbcfc-primary` focus ring | 2px outline / 3px offset, no layout shift | No ARIA change | Tab through every submenu link in DOM order; assert visible ring and no focus escape |
| active | `--nbcfc-primary-text`, `--bg-secondary`, `--nbcfc-primary` | Current-page link gets teal text plus inset 2px teal marker; selection closes drawer after navigation | `aria-current="page"` only on current destination | Open each representative route; assert exactly the matching link has `aria-current="page"`; activate and assert close/focus restoration |

**Drawer-specific button state coverage.** Tile triggers use the complete button state model (default, hover, active/pressed, focus-visible, disabled, loading, selected/toggle). Close is a **48×48 CSS px circular icon button** with the same focus/pressed behavior and accessible name “Close menu”; its hit box remains 48×48 in every state. This unit-specific target exceeds the inherited 44×44 floor, while the minimum for every other drawer control stays unchanged. The tile's selected state is the `active/current` row above. There is no async drawer operation, so loading is not emitted; assert no tile carries `aria-busy`. Disabled is not emitted; see the explicit disabled row. The section toggle is native `<button>`, not `role="menuitem"`; sublinks are native anchors in a labelled `<nav>`, not application-menu keyboard semantics. **Do:** retain native button semantics and announce open/closed state. **Don't:** use `role="menuitem"` without the menu keyboard model; consequence: assistive technology gets a role whose arrow-key behavior is not implemented.

| Button state | Tokens consumed | Behaviour | ARIA | Test |
|---|---|---|---|---|
| default | `--card-bg`, `--text-primary`, `--border-color`, `--radius-control`, `--space-2`, `--space-4` | Tile has 64px min height; close button has a 48×48 CSS px circular hit box; no elevation beyond drawer separation | Native button name is visible tile label or “Close menu” | axe `button-name`; assert tiles meet stated dimensions and close hit box is exactly 48×48 |
| hover | `--card-bg`, `--border-hover`, `--nbcfc-primary-text` | Tile hover uses existing `rgba(69,135,135,.08)` wash and teal text; close uses its existing neutral hover fill; hit box remains 48×48; label remains present | No ARIA change | Mouse hover each tile/close; assert tile wash, unchanged close hit box and same action works by keyboard/touch |
| active/pressed | `--card-bg`, `--nbcfc-primary-text`, `--border-hover` | Pressed tile gives immediate active feedback; no scale transform that shrinks the target; then toggles selected section. Close hit box remains 48×48 while pressed | `aria-expanded` updates only when activation commits; no ARIA change for close | Pointer down/up and Enter/Space; assert no content loss, close remains 48×48, and resulting `aria-expanded` |
| focus-visible | `--nbcfc-primary`, `--radius-control` or 50% for circular close | 2px ring, 3px offset; ring is outside target and does not shift layout; close hit box remains 48×48 | No ARIA change | Keyboard focus each tile/close; assert close remains 48×48 and computed outline contrast ≥3:1 against base/tile in both themes |
| disabled | `--text-secondary`, `--border-color` | No drawer action is disabled in this unit; never dim via opacity-only; close target remains 48×48 | No disabled/`aria-disabled` state on current controls | Assert all 5 tiles and close button are enabled; close hit box is 48×48 |
| loading | `--card-bg`, `--text-primary` | No tile action loads asynchronously; not emitted; preserve tile dimensions; close target remains 48×48 | No `aria-busy` on tile | Assert no drawer tile/button has `aria-busy` or loading label; close hit box is 48×48 |
| selected (toggle) | `--card-bg`, `--nbcfc-primary-text`, `--border-hover` | Expanded tile uses teal current indicator; only one tile may be selected; close hit box remains 48×48 | `aria-expanded="true"`; others `false`; `aria-controls` points to submenu region; close has no toggle state | Activate all five in sequence; assert exactly one true and matching submenu contents, then activate selected again and assert all false; assert close remains 48×48 |

### Desktop sticky header — public routes

**Scope.** This is a scroll-state contract for the existing shared `Header` on public routes. It changes no markup, dimensions, colours, labels, destinations, dropdown/search/theme interactions, or mobile drawer behaviour. Keep the current desktop composition: hamburger + logo, primary navigation, Search, `ThemeSwitcher`, Plan a Visit and Give. Use the existing `Header.jsx` state and `Header.css` selectors; do not add a second header or a new sticky wrapper.

**Responsive boundary (source-exact).** The desktop navigation is displayed at `min-width: 1024px`; below 1024px it is hidden and the approved mobile drawer remains in charge. The full composition, including Plan a Visit, is present only above 1180px because `.header__visit-btn` is hidden at `max-width: 1180px`; Give is hidden at `max-width: 640px`. Preserve those existing boundaries and omissions in this scroll-only unit. Therefore the guarantee that *all* listed desktop controls remain visible while scrolling applies at widths `≥1181px`; at 1024–1180 and ≤640 the current responsive omissions remain unchanged. Do not use this amendment to move the drawer breakpoint or repair the separately recorded 1024–1180 fit defect.

**Scroll and stacking contract.** The header remains in document flow and sticks to the viewport's top edge (`position: sticky; top: 0`), without changing its 68px desktop container height or the page's scroll position. Retain the current scroll-state threshold: `window.scrollY > 20` selects `.header--scrolled`; `window.scrollY ≤ 20` selects `.header--top`. Keep the header at its existing `z-index: 200`; its desktop mega menu remains `z-index: 300` and opens above the header/content, and the existing search overlay remains `z-index: 500` above both. Do not change child navigation, hover delay, Enter/Space activation, Escape handling, route links, search, theme, or CTA behaviour. The source's two header surface states remain authoritative: top uses `rgba(10,10,10,0.45)`, a `rgba(255,255,255,0.06)` bottom rule and 16px backdrop blur; scrolled uses `rgba(14,14,14,0.92)`, the existing 15%-teal bottom rule, 24px blur and `0 4px 32px rgba(0,0,0,0.35)` shadow. Existing `.light` overrides continue to apply; no new palette or elevation token is introduced here.

**Sticky-state rows.** Each row uses the five-field form `state → tokens/styles consumed → behaviour → ARIA → test`. ARIA on the banner/navigation and every child's semantics stay as authored in `Header.jsx`.

| State | Tokens/styles consumed | Behaviour | ARIA | Test |
|---|---|---|---|---|
| top / not scrolled (`scrollY ≤ 20`) | `.header`, `.header--top`, desktop `.header__container`; top surface declarations above; `z-index: 200` | Header stays in flow at the page top; the complete desktop composition stays visible at `≥1181px`; scroll position is not reserved twice | `<header role="banner">`; primary `<nav aria-label="Primary navigation">`; no new ARIA state | At `≥1181px`, load at scrollY 0; assert header top equals viewport top, 68px container height, hamburger, logo, primary nav, Search, theme switcher, Plan a Visit and Give are present and visible, and `header--top` is the sole scroll class |
| sticky / scrolling (`scrollY > 20`) | `position: sticky; top: 0; z-index: 200`; `.header--scrolled` surface declarations above | Header remains at viewport y=0 while document content scrolls beneath; only the existing surface treatment changes; no size jump or forced scroll reset | Same banner/nav semantics; no scroll announcement or `aria-live` | Scroll to 600px on a long public route; assert `scrollY` remains 600±1, header top is 0±1, height remains 68px, `header--scrolled` is present, and every control remains visible; repeat after scrolling back to 20px and assert top state |
| mega menu open while sticky | Header `z-index: 200`; `.header__mega` `z-index: 300`; existing `activeDropdown` state | Existing hover/click/keyboard opening and 120ms hover-close delay are unchanged; panel stays visible above the page while its trigger is in the pinned header | Existing trigger `aria-haspopup="true"` / `aria-expanded`; panel `role="menu"`; rows `role="menuitem"` | At `scrollY > 20`, open one menu by hover and one menu-only trigger by Enter; assert panel paints above page/header, remains reachable, Escape closes it, and route/link behaviour is unchanged |
| sticky unavailable / ancestor scroll container | Existing sticky declaration plus the root/body overflow constraint documented in §11.8; no new token | Not an accepted visual state: if an ancestor establishes the wrong scroll container, sticky fails rather than being silently treated as satisfied. Resolve the scroll-container cause in implementation without changing header geometry or mobile drawer | No ARIA change | The 600px scroll assertion above must fail the gate if header top tracks `-scrollY`; report the actual ancestor/computed overflow. §11.8 records `overflow-x: clip` as a candidate, not an approved implementation change |

**Verification boundary.** This subsection specifies acceptance only; no code is authorized by it and no browser test is claimed as run. The live build was previously measured with the header at `top: −600px` after a 600px scroll because `html`/`body` overflow creates a scroll container (§11.8). Thus the desired sticky result is not evidence of current shipped behaviour: implementation must pass the test above before it can be reported as working. The existing desktop navigation and drawer interaction contracts remain in force without modification.

**Open decision before implementation.** The parent must approve a site-wide fix for the `html`/`body` scroll-container cause (the existing §11.8 candidate is `overflow-x: clip`) after checking its overflow effects on all routes. This subsection does not declare that candidate implemented or safe; until the decision and sticky verification are complete, runtime sticky behaviour remains blocked.

### `/growth-track` hero — silent video-background amendment (restored 16 Nov 2026)

**Scope and source.** This is a background-media-only amendment to the existing Growth Track hero rendered by `src/pages/NextSteps/NextSteps.jsx` and styled by `src/pages/NextSteps/NextSteps.css`. The supplied source is H.264/AAC MP4, 1920×1080, 24fps, 8.92s, 14,529,371 bytes. The supplied sample-frame description is a real Growth Track welcome-table interaction, with a person on the right and the sign on the left. Replace only the photographic background layer currently supplied through `.hero-background`; retain its existing logo/watermark decoration, the hero's existing content/heading/subline/scroll hint, every route and destination, and the existing hero geometry. Do not rewrite or remove this system or unrelated amendments.

**Media deliverables and playback contract.** The optimized production video is `public/videos/growth-track-hero.mp4`: silent H.264 MP4, 1280×720, 24fps, 8.9167s, 491,631 bytes, no audio stream (SHA-256 `ce1d1f16c249a58187a6c9294d75bd7f4773577f227b8d1cdaea9642ade8eead`). Its matching still poster is `public/images/growth-track-hero-poster.jpg`, 1280×720, 43,593 bytes (SHA-256 `c666befbc20b0c7916f2448b3ea2dacfb1e173f1ce254edeeb2ccca990483be1`). Both are within the 1,500,000-byte video and 200,000-byte poster limits. The video is decorative, loops, and is never exposed as a playback control. On eligible clients only, playback is inline, autoplay, muted, looped and has no audio track (`muted`, `playsInline`, `loop`; no controls). The media element is hidden from assistive technology; the existing hero accessible name and all visible content remain unchanged. The poster is the initial painted background and the failure fallback. Do not ship or request the supplied audio track. The video layer sits inside `.hero-background`; the watermark pseudo-element is raised to `z-index: 1` so the existing logo decoration remains visible above the footage.

**Motion decision — route-scoped exception, re-authorized.** Thapza's direction of 16 Nov 2026 ("the video is not playing") reinstates the moving hero for `/growth-track` and supersedes the interim static-poster instruction from the same day. The exception remains scoped to this one silent welcome loop on this one route: no parallax, shimmer, fade, or entrance effect, no CSS easing on the video layer, no inheritance by any other route or surface. The hero's own content entrance animation stays off; only the supplied footage moves.

### `/growth-track` section rhythm — spacing amendment

**Scope.** Tune only section-block vertical spacing, the decorative logo separator between sections, and section-heading line-height in `src/pages/NextSteps/NextSteps.css`; remove four unnecessary separator instances in `src/pages/NextSteps/NextSteps.jsx`. Preserve all section order, content, routes, controls, card geometry, colours, existing theme treatments, and hero video policy.

**Measured starting point.** At a 1280px CSS viewport, all six content sections currently use 80px top and bottom padding. Five repeated logo separators are each 161px tall desktop and 116px at 375px. Section-header-to-content gaps are 40px except Your Journey at 48px. All six content containers are 1200px max-width at desktop; no horizontal overflow was measured at 375/768/1280.

**Decision and tokens.** Use only values on the existing 4px spacing base. Your Journey (`#your-journey`) and FAQs (`#faqs`) use 72px vertical padding at widths ≥768px and 56px below 768px. Locations, Why Complete, Step Detail, and Quick Links use 56px at ≥768px and 40px below 768px. Keep one logo divider only, immediately after Your Journey and before Locations; it is a deliberate boundary between the three-step journey and the practical information. Set that divider to 64px total height at ≥768px and 48px below 768px. The existing 1920×1080 (16:9) logo image uses the full divider height: 113.78×64px desktop / 85.33×48px mobile, centered and contained, with no distortion or overflow. Preserve the divider's outer height; this sizing supersedes the previous square image box that constrained the visible mark to 36px / 27px high. Remove the four other divider instances. Normalize the shared `.section-heading` line-height to 1.2; `.timeline-title` already uses 1.2 and remains unchanged. Do not change the 40px ordinary section-header/content gap or the Journey's explicit 48px gap.

**Measured consequence.** At the measured desktop dimensions, section-padding reduction saves 224px total; removing four 161px separators and reducing the retained one from 161px to 64px saves another 741px. The section stack is therefore 965px shorter by arithmetic, before any font-wrap or responsive effects. The five desktop content-to-content transition gaps change from 321px each to 192px, 112px, 128px, 128px, and 112px. The single 192px transition remains the intentional separator after the Journey. These are layout calculations, not visitor-study results; rendered mobile and desktop review must confirm the transition still reads clearly.

**State and verification contract.** The decorative mark is not interactive; preserve `aria-hidden="true"` and its existing image alt. Test all six sections at 375, 640, 768, 1024, 1280, and 1536px; confirm only the after-Journey separator remains, the exact padding rules apply at each side of 768px, the page has no horizontal overflow, headings do not clip or overlap, section order/copy/links are unchanged, and the largest section-boundary jump does not look visually disconnected in screenshot review. Repeat in dark and light theme. With reduced motion, no new motion may be introduced; preserve existing behavior. Text expansion (+30%) and browser text spacing override must not cause clipping or fixed-height expansion defects.

**Psychology application.** Cognitive grouping: retain one separator after the three-item Journey and before the five following sections, reducing decorative marks from five to one. Serial position: keep Journey first and Quick Links last; no section is reordered. No peak-end treatment applies because this page boundary is not a completed flow or success screen. The spacing ratios are measured above; visitor comprehension is not claimed without user testing.

**Network and LCP gate.** The media has no preload (`preload="none"`; no `<link rel="preload" as="video">`). Do not attach or request the video source until after the browser's LCP event; then defer the request to an idle callback when `requestIdleCallback` exists, or to the next animation frame when it does not. The idle callback carries no timeout — a busy main thread means no video this session, which is the correct outcome. The poster must render without waiting for the video. If LCP has not fired, no video request may appear in the network log. Playback rejection or any media error leaves the poster visible and does not trigger a retry loop.

**Eligibility, composition and contrast.** A client with `prefers-reduced-motion: reduce` or `navigator.connection.saveData === true` (where that API exists) stays on the static poster and never requests the video; both signals are watched live, so a later change to either drops the video back to the poster. If the data-saver signal is unavailable, it does not itself disable video. The source composition has two protected focal regions: the person on the right and the welcome sign on the left. The chosen centered cover crop uses `object-fit: cover; object-position: 50% 50%` (background `background-size: cover; background-position: 50% 50%`) at the tested widths; both regions remain visible in each inspected poster/frame. The measured hero boxes at 375×812, 768×900 and 1280×900 are 360×730.8, 753×810 and 1265×810 CSS px respectively. Contrast was measured in the built-in browser against the actual optimized poster and video. Method: capture complete viewport screenshots at each width with the background (poster, or video at `t=0.5, 2, 4, 6, 8s`) and existing overlays; capture a paired screenshot with only the foreground text's CSS colour/text fill set to transparent (geometry and background fixed). Analyze pixels within measured heading/subline bounding rectangles; pair only changed foreground pixels (`RGB L1 difference ≥18`) with corresponding backdrop pixels. Decode sRGB to linear luminance and calculate WCAG `(Llighter + .05)/(Ldarker + .05)`; for the subline use its actual `rgba(255,255,255,.78)` alpha-composited luminance. Each of the 18 width × media-state combinations provided 4,300–14,600 heading and 3,500–4,300 subline changed-pixel samples. The lowest sampled ratio was **6.84:1** for the white heading at 1280px / 8s; the lowest sampled subline ratio was **7.21:1** at 375px / 0.5s. Poster-only pairs measured 8.70:1 heading and 7.86:1 subline. These results pass normal-text WCAG AA for the measured samples only. **They are not a frame-by-frame or continuous-loop worst-case guarantee.** The existing content overlay is `linear-gradient(0deg, rgba(0,0,0,.8) 0%, rgba(0,0,0,.28) 48%, rgba(0,0,0,.02) 100%)`; the existing hero vignette in `.next-steps-hero::before` and the existing drop-shadows are unchanged.


**State rows.** A decorative background is not one of the interactive component types in `component-states.md`; its complete media lifecycle is specified here in the same five-field form. The rows are distinct even though the decorative media has no interactive ARIA state.

| State | Tokens consumed | Behaviour | ARIA | Test |
|---|---|---|---|---|
| poster / initial | Existing `.hero-background` surface, poster asset, existing hero overlays and logo layer | Paint poster immediately; no video source request; do not alter hero content or layout | Background `aria-hidden="true"`; existing hero section accessible name remains unchanged | Cold-load `/growth-track`; assert poster paints, no video request appears before LCP, and heading/subline are unchanged |
| eligible / deferred | Same background and overlays; optimized silent asset; `preload="none"` | Only after LCP, attach source after idle (or next animation frame if idle callback is unavailable); autoplay muted, inline, loop; never controls-enabled | `aria-hidden="true"`; no new live region or control | Capture LCP and network timestamps; assert the request starts after LCP, no preload hint exists, `muted`/`playsInline`/`loop` are true, controls are absent, audio track count is zero |
| playing | Existing background and overlays; optimized video | Video fills only the existing background box with cover; logo/watermark and hero content stay layered as before; both focal regions preserved | `aria-hidden="true"` | Inspect 375px, 768px and 1280px crops and representative frames; assert person and sign remain in frame and visible hero copy passes contrast test |
| loop boundary | Same as playing | Loop the 8.9167-second clip without a blank frame, sound, visible controls, route change or layout shift | `aria-hidden="true"` | Play through two loop boundaries; assert no audio output, no blank poster flash, no layout shift, no navigation or content change |
| reduced-motion or data-saver | Poster asset and existing overlays only | Static poster for either opt-out signal; do not attach or request video; the hero content stays available | `aria-hidden="true"`; no status announcement | Emulate reduced motion and separately stub `saveData=true`; assert static poster, zero video requests, unchanged hero text/layout |
| playback rejected / media error | Poster asset and existing overlays only | Keep poster visible; no retry loop and no broken or empty background | `aria-hidden="true"`; no error announcement for decorative media | Reject `play()` and separately return a media error; assert poster remains, no repeated request, no unhandled rejection |

**Focused G1 validation (15 checks).** Checks 1–14 inherit the unchanged root-system contract unless this amendment explicitly narrows the scope; check 5 and check 15 also gate the new photographic surface. This is a specification validation, not a claim that the optimized assets or browser tests already exist.

**Implementation acceptance gate.** Before release, run the six lifecycle tests in the table above; inspect the poster and video at 375px, 768px and 1280px; measure heading/subline contrast over the poster; verify +30% text expansion; record LCP and media-request timestamps; and assert the final video file is ≤1,500,000 bytes, exactly 1280×720 at 24fps, has no audio track and loops cleanly. Then decode every frame of the 8.9167-second video, apply the measured centered-cover crop at all three widths, composite the exact existing `.next-steps-hero::before` vignette and `.hero-content` gradient in their rendered positions, and compute WCAG contrast for all visible heading/subline glyph pixels. **Every frame/crop must maintain at least 4.5:1** for both text runs; if any fail, the video returns to the poster until the overlay or media treatment is changed and the complete scan passes. The five timestamp samples in §4 are not a substitute.

**Sampled contrast evidence recorded; temporal coverage remains an implementation gate.** Actual poster and video frames were compared against full-viewport rendered-hero captures; method, sample bounds, overlay settings and sampled minima are recorded above. The sampled minima pass AA, but they are not claimed as the minimum over every frame. The frame-wide decode scan is **not yet run** and is still required before release.


| # | Required check | Result | Evidence / exact closure |
|---:|---|---|---|
| 1 | Nine sections present; no unexplained N/A | PASS | Root `DESIGN.md` retains §1–§9 in contract order; this is an additive §4/§8 amendment. |
| 2 | Every hex has a semantic name and role | PASS | No new hex or colour token is introduced; the hero consumes existing overlays and semantic surfaces. |
| 3 | Nine neutral steps | PASS | Inherited root §2 neutral scale; amendment adds no neutral. |
| 4 | Both modes authored independently | PASS | Existing background/logo treatment and existing overlays are retained; video is imagery, not a theme palette or inversion. |
| 5 | Measured contrast for every text token | PASS | Paired rendered-browser samples across 18 width/media combinations (3 widths × poster + five sampled times) measured minimum heading contrast 6.84:1 and subline 7.21:1; poster-only pairs measured 8.70:1 and 7.86:1. Evidence is explicitly bounded to those samples and makes no full-loop claim; frame-wide temporal verification remains in the implementation acceptance gate. |
| 6 | Every type-scale row includes size, line-height, tracking, weight, use | PASS | Inherited root §3 table; this amendment introduces no type token or type row. |
| 7 | Body measure stated in ch | PASS | Inherited root §3 measures; no body-copy measure is changed. |
| 8 | Every component has complete state rows | PASS | This decorative background adds no interactive component. Its six lifecycle rows each specify tokens, behaviour, ARIA and a test; all five required fields are present. Existing interactive components inherit their §4 rows. |
| 9 | Spacing derives from one base unit | PASS | Inherited root §5 4px base; background adds no spacing value. |
| 10 | Radius ladder defined | PASS | Inherited root §5 ladder; hero geometry and radius are unchanged. |
| 11 | Named z-index ladder | PASS | Existing hero layers are retained; the video layer uses `z-index: 0` inside `.hero-background`, and the existing watermark pseudo-element is pinned to `z-index: 1` so the logo decoration stays above the footage. |
| 12 | Authored shadow strings, not framework defaults | PASS | No shadow is introduced or changed by this amendment. |
| 13 | §7 has at least 8 Do and 8 Don't, each Don't with consequence | PASS | Existing root §7 Do/Don't register is unchanged; the narrow anti-reference exception is scoped to the silent Growth Track background only. |
| 14 | Responsive collapsing strategy per component | PASS | §8 specifies the static-to-playing strategy, focal-region crop constraints and verification at mobile/tablet/desktop widths. |
| 15 | No ambiguous value / all required inputs resolved | PASS | §4 and §8 agree on centered cover (`50% 50%`) at the three inspected widths and on the LCP-then-idle request rule. Intermediate breakpoint checks and full temporal contrast coverage remain implementation acceptance requirements, not unresolved design values. |

**Focused design-system G1 verdict: PASS — 15/15.** Checks 5 and 15 pass for the bounded design specification: sampled contrast passes with no full-loop guarantee; temporal coverage and intermediate breakpoint checks remain mandatory implementation acceptance tests. §4 and §8 agree on the centered crop at the three inspected widths. The motion gate below is separate and is not cleared by this verdict.

**Specialist verdict — `web-design-system`, final validation.** PASS 15/15 for the specification. The specialist confirmed the bounded sampled-contrast evidence and its explicit temporal limitation, the matching centered crop at 375/768/1280, and the corrected internal ledger. This is design-spec validation; it does not claim implementation acceptance tests have run.

**Specialist verdict — `web-motion`.** PASS under the re-authorized route-scoped exception. Route-only scope, native 24fps/8.9167s playback, no added CSS motion, no controls or audio, clean loop, and static poster with no request on every opt-out and failure state. No duration class is assigned.


#### Unit-scoped fifteen-check validator

This validator applies the contract's fifteen checks to the mobile navigation unit and its inherited global tokens, without revalidating unrelated page components. Evidence sources: committed pre-amendment `DESIGN.md` (`git show HEAD:DESIGN.md`), `src/styles/variables.css`, `Header.jsx`/`Header.css`, `fonts.ts`, approved preview, `component-states.md`, plus commands recorded below. It is a design-spec validation; browser/axe tests in rows are implementation acceptance tests and are not claimed as executed.

| # | Required check | Result | Evidence |
|---:|---|---|---|
| 1 | Nine required sections, no unexplained N/A | PASS | All nine headings remain exactly once; original global sections retained. Existing system's mono rationale remains. |
| 2 | Every hex has semantic name and role | PASS | Drawer consumes named source tokens only; literals in this amendment are paired with token name/surface/role. Preview literals are explicitly not production tokens. |
| 3 | Nine neutral steps 50–950 | PASS | Inherited global §2 defines nine-step neutral scale and both-mode tokens; drawer adds no palette. |
| 4 | Both modes authored independently | PASS | Drawer surfaces/semantic colors specify dark and light tokens and states; no inversion/filter. |
| 5 | Measured contrast for every text role | PASS | Global `node scripts/contrast-audit.mjs`: **84 measurements, 0 failures**. Tile active text on `--card-bg` recalculated with WCAG sRGB: 7.06:1 dark and 5.46:1 light. Focus ring against drawer base/tile: 4.52/4.20 dark and 3.80/3.38 light. |
| 6 | Type rows include size, line-height, tracking, weight, use | PASS | Inherited §3 has all required columns per row; drawer creates no independent type scale. |
| 7 | Body measure stated in ch | PASS | Inherited §3 states 60ch and 66ch body measures; drawer labels wrap, with no separate prose measure. |
| 8 | Every component in this unit has full state row set | PASS | §4 has drawer five states, tile five, links five, toggle button seven; every row supplies tokens, behavior, ARIA, exact test. Site components outside the unit inherit existing contract. |
| 9 | Spacing derives from one base | PASS | Inherited §5 4px base; drawer spacing is 8px, 12px, 16px and 24px, all defined scale steps. |
| 10 | Radius ladder defined | PASS | Inherited §5: input 4px; control/card/modal 16px; pill 999px; circular icon controls 50%; assigned to drawer parts. |
| 11 | Z-index ladder named | PASS | Existing global named ladder retained; mobile layer aliases identify the existing drawer scrim/panel at 300/400, matching `Header.css`, without changing values. |
| 12 | Authored elevation strings, not framework defaults | PASS | Drawer explicitly assigns elevation 3 with authored dark/light shadow strings, inheriting §6; borders carry separation. |
| 13 | At least 8 Do and 8 Don't, with consequence | PASS | Existing §7 has 9 Do + 10 numbered Don't in the committed text, each Don't names consequence; drawer addenda also pair directives with consequences. |
| 14 | Responsive collapsing strategy per component | PASS | Inherited §8 nav→drawer `<1024`; amendment specifies tile layout/padding at 360, 375, 420, 421–1023 and unchanged desktop ≥1024. |
| 15 | No ambiguous values | PASS | Initial/collapsed state, toggle semantics, content/order, geometry, breakpoints, targets/gaps, exact 48×48 close hit box across states, scroll ownership, both-mode surfaces, contrast, scrim, elevation, z aliases, motion and desktop boundary stated. |

**Validator execution:** `node scripts/contrast-audit.mjs` exited 0, 84 measurements / 0 failures; independent WCAG calculation for active teal on tile surface = 7.06:1 dark / 5.46:1 light; section-heading assertion found §1–§9 exactly once; `git diff --check -- DESIGN.md` exited 0; `git diff --numstat -- DESIGN.md` shows an additive patch to the 5,686-line committed file, not a replacement. Browser render and axe are not claimed: component implementation was explicitly out of scope. **Unit G1 verdict: PASS — 15/15 specification checks.**

---

### `/growth-track` six-section landing-page rhythm amendment

**Scope and preservation.** This amendment governs the six existing content sections in `src/pages/NextSteps/NextSteps.jsx`, in this exact order: `Your Journey` (`#your-journey`), `Locations` (`#locations`), `Why Complete` (`#why`), `FAQs` (`#faqs`), `Step Detail` (`#step-detail`), and `Quick Links` (`#quick-links`). The hero is not one of these six sections. Preserve all copy, section order, assets, routes, link destinations, controls, grids and theme-specific styling except for the explicit spacing, divider and heading line-height decisions below. Do not add a colour token under this G1 gate. G1 specification validation is complete; implementation acceptance tests are still required.

**Single logo divider.** Keep exactly one existing decorative Growth Track logo separator, immediately after `Your Journey` and before `Locations`. Remove the four separator instances currently between Locations/Why Complete, Why Complete/FAQs, FAQs/Step Detail, and Step Detail/Quick Links. There is no separator before the first or after the last section. The retained divider is decorative (`aria-hidden="true"`) and keeps a fixed outer height of **64px at ≥768px** and **48px at <768px**. The existing 1920×1080 image (16:9) is centered and contained, with `height: 100%`, `aspect-ratio: 16 / 9`, `max-height: 100%`, and `max-width: 100%`; expected rendered image dimensions are **113.78×64px desktop** and **85.33×48px mobile** (subpixel browser rounding permitted). Never distort, crop, or overflow the divider. This replaces the previous square image box, whose contain fit rendered only 36px / 27px of image height. Do not alter the image asset or add a line, dot, or second mark.

**Heading line-height.** The shared `.section-heading` H2 uses `line-height: 1.2` at every viewport; it already does so in the original component rule. Keep heading font-size, family, weight, tracking, text, alignment and margins unchanged. Nested H3/card/FAQ/step title line-height remains unchanged: these levels were not part of the approved audit recommendation and changing them would exceed scope. The hero heading is outside this rule.

**Internal section rhythm.** The measured six content containers are each 1200px wide at desktop maximum. Retain the existing centered 1200px maximum-width container. Use the deterministic section padding and content-start gaps in §5: Journey and FAQs receive 72px top/bottom at ≥768px and 56px below 768px; Locations, Why Complete, Step Detail and Quick Links receive 56px top/bottom at ≥768px and 40px below 768px. Content padding is symmetric. Journey header-to-timeline gap is 48px; each of the other five section-header-to-first-content gaps is 40px, at every width. These are section rhythm values, not additions to or replacements for component-internal spacing.

**State rows — layout components.** These are static structural sections, not interactive widgets; no state beyond their rendered layout is applicable. Each row still supplies all five contract fields. The global theme tokens and all existing child-interaction state contracts remain authoritative.

| Component / state | Tokens consumed | Behaviour | ARIA | Test / acceptance |
|---|---|---|---|---|
| Your Journey section / default | Existing 1200px `.container`; §5 `--gt-rhythm-journey-desktop` / `--gt-rhythm-journey-mobile`; existing surface/theme rules | Symmetric vertical padding 72px at ≥768px, 56px below; existing 48px header-to-timeline gap; existing one-column timeline below 1024px, three columns at ≥1024px | Existing section `aria-labelledby="timeline-heading"`; no new role or live region | At each §8 viewport, assert computed padding and current 48px header/grid gap; assert grid columns match §8; zero horizontal overflow |
| Locations section / default | Existing 1200px `.container`; §5 `--gt-rhythm-standard-desktop` / `--gt-rhythm-standard-mobile`; existing surface/theme rules | Symmetric vertical padding 56px at ≥768px, 40px below; 40px section-header/content gap; location cards one column below 640px, two columns at ≥640px | Preserve existing section semantics; no new role or live region | Assert exact padding/gap and 1→2-column threshold at 375, 640, 768, 1024, 1280 and 1536px; no overflow |
| Why Complete section / default | Existing 1200px `.container`; standard rhythm tokens; existing surface/theme rules | Symmetric vertical padding 56px / 40px; existing 40px section-header/grid gap; why-card grid is 1 column below 480px, 2 columns at 480–899px, 3 columns at ≥900px | Preserve existing section semantics; cards remain non-interactive unless their current markup says otherwise | Assert exact rhythm and 1→2→3 columns at the relevant boundaries; no overflow |
| FAQs section / default | Existing 1200px `.container`; Journey/FAQ rhythm tokens; existing surface/theme rules | Symmetric vertical padding 72px / 56px; existing 40px section-header/accordion gap; accordion remains one column | Preserve existing FAQ button `aria-expanded` behavior and existing content semantics | Assert padding/gap, one-column accordion, all existing questions/answers and controls remain present |
| Step Detail section / default | Existing 1200px `.container`; standard rhythm tokens; existing surface/theme rules | Symmetric vertical padding 56px / 40px; existing 40px section-header/tabs gap; tab strip keeps its existing horizontal-scroll behavior where needed; detail panel stacks at ≤480px and is side-by-side above 480px | Preserve existing tablist/tab/tabpanel semantics and selected state | Assert exact rhythm, tab state and panel collapse at 480/481px; horizontal scrolling is confined to tabs, not page |
| Quick Links section / default | Existing 1200px `.container`; standard rhythm tokens; existing surface/theme rules | Symmetric vertical padding 56px / 40px; existing 40px section-header/grid gap; links grid is 1 column below 600px, 2 columns at 600–1023px, 3 columns at ≥1024px | Preserve native link semantics and accessible names | Assert exact rhythm, 1→2→3 columns at 600/1024px, all labels/destinations remain present, and no page overflow |
| Retained logo divider / default | Existing divider image and existing page surface; §5 divider-height and mark-height tokens | One centered, contained mark only after Journey; outer box remains 64px / 48px high; image height uses the full 64px / 48px and width follows its 16:9 source ratio (113.78px / 85.33px); other four former separators are absent | `aria-hidden="true"`; image remains `alt=""` | Assert exactly one `.section-logo-divider`, its previous sibling is `#your-journey`, its next sibling is `#locations`, divider height is 64px / 48px, image dimensions are 113.78×64px / 85.33×48px (within subpixel tolerance), and centered image fits the box. Capture/inspect screenshots at 1280px and 375px; these are required acceptance evidence, not tests claimed as run here. |

**Change boundary.** No visual render, browser test, accessibility run, or content check is claimed as performed by this spec amendment. The assertions above are implementation acceptance criteria. No deploy is authorized.

**Neutral-ramp scope.** Root §2 defines the nine-stop owner-approved neutral scale as a documentation mapping, not a runtime ramp. It introduces no runtime tokens or colors. This route refinement adds no neutral value.

**Route-scoped G1 check ledger (15 checks).**

| # | Required check | Result | Evidence / boundary |
|---:|---|---|---|
| 1 | Nine required sections, no unexplained N/A | PASS | Root §1–§9 remain in order; this is additive §4/§5/§8 route amendment. |
| 2 | Every hex has semantic name and role | PASS | No hex/color token introduced; existing surfaces retained. |
| 3 | Nine-step neutral ramp | PASS | Root §2 carries the nine-stop owner-approved neutral scale (50, 100, 200, 300, 500, 700, 800, 900, 950) as a documentation mapping; the ladder is documentation-only and introduces no CSS token or color. This route refinement adds no neutral value. |
| 4 | Both modes authored independently | PASS | Existing dark/light section treatment preserved; no inversion. |
| 5 | Measured contrast for every text token | PASS — inherited | No text color changes. Global measured contrast audit recorded in root §2; screenshot review remains required. |
| 6 | Type rows complete | PASS | Existing root §3 type scale retains size, line-height, tracking, weight and use; this amendment changes section heading line-height only to 1.2. |
| 7 | Body measure in ch | PASS — inherited | Root §3 retains its stated 60ch/66ch body measures; no body measure changed. |
| 8 | Complete component state rows | PASS — scoped | The seven §4 rows (six static section layouts and one decorative divider) each specify the applicable default state and all five fields: state, tokens, behavior, ARIA and test. They are not interactive widgets; FAQ buttons, tabs and links are unchanged and their existing child-interaction contracts are explicitly preserved. Reference checked: `component-states.md`. |
| 9 | Spacing derives from one base | PASS | §5 route values are multiples of the stated 4px base. |
| 10 | Radius ladder defined | PASS — inherited | Root §5 radius ladder unchanged; this amendment changes no radius. |
| 11 | Z-index ladder named | PASS — inherited | Existing named ladder unchanged; no new stacking layer. |
| 12 | Authored shadows | PASS — inherited | Existing §6 shadow strings unchanged; no new elevation. |
| 13 | At least 8 Do/Don't with consequences | PASS — inherited | Root §7's existing Do/Don't register is unchanged. |
| 14 | Responsive collapsing strategy | PASS — scoped | §8 specifies section rhythm and responsive child-grid behavior at 375/640/768/1024/1280/1536px. |
| 15 | No ambiguous values | PASS | §4/§5/§8 agree on six sections, one retained divider, four removed, 72/56 and 56/40 padding, 64/48 outer divider, 113.78×64 / 85.33×48 contained image, existing 40/48 content gaps and 1.2 shared H2 line-height. |

**G1 verdict: PASS — 15/15 for the `/growth-track` six-section rhythm specification.** The neutral inventory is source-backed and documentation-only; the 7 applicable structural rows are complete for this non-interaction layout amendment; existing interactive child contracts are preserved. Implementation, visual, browser, keyboard, text-expansion and axe acceptance tests remain unperformed and are not claimed.

**G1 delta verdict — divider image sizing only.** **PASS** for the documented size increase, scoped to changed constraints: outer divider height remains 64px at ≥768px / 48px below; existing 1920×1080 source uses full height and natural 16:9 ratio, so specified image dimensions are 113.78×64px / 85.33×48px; centered containment and the single-divider position remain; no color token or non-4px spacing value is added; §4/§5/§8 and the divider's five-field state row agree; acceptance requires 1280px and 375px screenshots. This is documentation/G1 validation only. The initial CSS attempt preserved the 120×120 intrinsic box and rendered only 64×64 / 48×48; it did not pass browser verification. Revised CSS now sets `height: 100%`, `aspect-ratio: 16 / 9`, `max-height: 100%`, and `max-width: 100%`. Browser measurements after the revision: 1280 viewport divider 64px high / image 113.77×63.98px; 375 viewport divider 48px high / image 85.33×47.98px; image centered and no horizontal overflow. Updated built-in-browser screenshots at 1280px and 375px are the required evidence. Contrast audit, full accessibility audit, text-expansion test and screen-reader pairings remain unrun.

### `/growth-track` “The Value” background image amendment

Replace the generic stock photo only in `#why` with locally re-hosted NBCFC congregation images sourced from public Facebook photo 1533404668812260 (original 3276×4095px, portrait 4:5). Keep the portrait WebP at `public/images/growth-track-value-nbcfc-v2.webp` (1200px wide since the 29 Nov re-encode, portrait 4:5 mobile source) and use a purpose-cropped 16:9 desktop derivative `public/images/growth-track-value-nbcfc-desktop-v2.webp` (2200×1237px, horizontal crop from original y=800 through y=2642). The desktop crop covers approximately 45% of the source height, retaining the worshippers and crowd while excluding excess ceiling and floor; use `background-position: center` and `background-size: cover` in both modes. At <768px use the original portrait derivative; at ≥768px use the 16:9 derivative. Preserve the existing section content, order and cards. Keep the existing dark-theme 0.85 black scrim. In light theme use a separately authored 0.78 black scrim so the unchanged white heading/eyebrow and translucent white cards retain the existing white-text treatment; avoid applying a pale overlay that removes text/background separation. These images are decorative CSS backgrounds, not content images requiring alt text. **Amended 29 Nov 2026:** both derivatives were re-encoded (portrait 1200px wide at 62, desktop 2200px at 68 — 39 KB and 109 KB, from 349 KB and 216 KB) and each now ships with a JPEG twin selected through `image-set()` after a plain `url()` fallback, so a browser that cannot decode WebP still paints the photograph. The superseded files are deleted; the `-v2` names exist because a replaced image must never keep its old name.

**Verification record.** On the successful production build, the OpenCode built-in browser rendered the section at 375px and 1280px in dark and light themes. Captured and visually inspected section-only screenshots: `growth-track-value-375-dark-final.png`, `growth-track-value-375-light-final.png`, `growth-track-value-1280-dark-final.png`, and `growth-track-value-1280-light-final.png` in `/private/var/folders/68/d0by2p597gb0vp_dty3dbtkr0000gn/T/artifacts/`. Confirmed computed styles select the portrait asset below 768px and the 16:9 crop at/above 768px in both themes; both local assets return HTTP 200 as `image/webp` (357,284 bytes portrait, 221,236 bytes desktop). Browser console error capture returned 0 entries on the tested page.

**Contrast remains uncertified.** Measure against the final browser composite, not raw source colors or the scrim alpha. For each of the four viewport/theme screenshots: use the browser’s rendered section screenshot (CSS-pixel scale), record foreground and immediately adjacent flat-background RGB samples from the center of fully covered glyph strokes (exclude glyph edges and anti-aliased boundary pixels), and record the card surface RGB immediately beside each text line. For translucent foregrounds, recover the effective foreground using the captured composite and the known CSS foreground alpha over the sampled background; do not assume white is opaque. Convert each final sRGB channel to linear-light (`c/12.92` if `c≤0.04045`, else `((c+0.055)/1.055)^2.4`), compute luminance `L=0.2126R+0.7152G+0.0722B`, then `(Llighter+0.05)/(Ldarker+0.05)`. Report minimum observed ratio for the eyebrow, heading, every card heading and description, both against image-backed regions and against each card surface; pass normal text only at ≥4.5:1 and large text only at ≥3:1. Sample each distinct image region under text, not just one convenient pixel. **Do not claim contrast compliance until this matrix is measured and passes.** Do not infer image-use rights from public availability; NBCFC permission remains unconfirmed and is required before production release.

## 5. Layout Principles

**Base spacing unit.** 4px. All spacing derives from this.

| Token | Value | Step | Use |
|---|---|---|---|
| `--space-1` | `4px` | 1 | Tight grouping |
| `--space-2` | `8px` | 2 | Icon-label gap, label-helper gap |
| `--space-3` | `12px` | 3 | Within input, between related chips |
| `--space-4` | `16px` | 4 | Inside a group |
| `--space-6` | `24px` | 6 | Between related items in a card |
| `--space-8` | `32px` | 8 | Between unrelated items in a section |
| `--space-12` | `48px` | 12 | Section padding mobile step-down |
| `--space-16` | `64px` | 16 | Section padding desktop step-down |
| `--space-24` | `96px` | 24 | Outer section padding desktop |

Section pledge: `padding: 6rem 1.5rem`, stepping to `4rem 1.25rem` at ≤768. This
is the `/new-building-project` section rhythm (§2), not the generic design-system
step — the pledge section sits between two sections that use it, so it uses it
too. One declaration, one number to remember.

**`/growth-track` six-section rhythm tokens — route-scoped, 4px-base steps.**
These tokens name the approved values for the six sections in the §4 amendment;
they do not replace the pledge or global section rhythm. The multiples are
explicit (`18×4`, `14×4`, `16×4`, `10×4`) so every value resolves to one size.
The route-local spacing custom properties are declared on `.next-steps-container`
in `NextSteps.css`; the names below are design-system labels, not global `:root`
variables that every site page may consume.

| Route-local design token | Value | Base-unit steps | Use |
|---|---:|---:|---|
| `--gt-rhythm-journey-desktop` | `72px` | `18 × 4px` | Journey section block padding at ≥768px |
| `--gt-rhythm-journey-mobile` | `56px` | `14 × 4px` | Journey section block padding below 768px |
| `--gt-rhythm-standard-desktop` | `56px` | `14 × 4px` | Locations, Why Complete, Step Detail, Quick Links block padding at ≥768px |
| `--gt-rhythm-standard-mobile` | `40px` | `10 × 4px` | Locations, Why Complete, Step Detail, Quick Links block padding below 768px |
| `--gt-divider-height-desktop` | `64px` | `16 × 4px` | Sole retained logo divider height at ≥768px |
| `--gt-divider-height-mobile` | `48px` | `12 × 4px` | Sole retained logo divider height below 768px |
| `--gt-section-content-gap` | `40px` | `10 × 4px` | Header-to-content gap in Locations, Why Complete, FAQs, Step Detail, Quick Links |
| `--gt-journey-content-gap` | `48px` | `12 × 4px` | Your Journey header-to-timeline gap |
| `--gt-divider-mark-desktop` | `64px` | `16 × 4px` | Image height in the sole retained divider at ≥768px; 16:9 source yields 113.78px automatic width |
| `--gt-divider-mark-mobile` | `48px` | `12 × 4px` | Image height in the sole retained divider at <768px; 16:9 source yields 85.33px automatic width |

| Radius step | Value | Components |
|---|---:|---|
| `--radius-input` | `4px` | Text inputs, textarea, select |
| `--radius-control` | `16px` | Buttons, tabs, links and other controls |
| `--radius-card` | `16px` | Content cards and panels |
| `--radius-modal` | `16px` | Modal and sheet panels |
| `--radius-pill` | `999px` | Non-control badges, labels and progress tracks |

**Named z-index ladder (Growth Track consumes existing layers only).** `base=0`
(normal content); `hero-media=1`; `hero-overlay=2`; `header=200`; `drawer-scrim=300`;
`drawer-panel=400`; `search-overlay=500`; `notification-overlay=10000`. A child
stacking context can scope the hero layer values; do not elevate section content
into the global overlay ladder. Arbitrary unnamed z-index values are not introduced
by this amendment.

Journey/FAQs use their larger named section token; the remaining sections use
the standard token. Do not stack separator margins on top of these fixed-height
divider boxes. The six section containers remain centered at `max-width: 1200px`;
the measured desktop maximum is 1200px. At widths below that maximum they fill
the available container width without exceeding the breakpoint edge padding in
this section's existing table.

**Grid.** 12 columns, 24px gutter desktop / 16px gutter mobile. Container `max-width: 1200px`; the pledge section on `/new-building-project` uses that page's `1100px` container per §2, because it is a section of that page and not a surface of its own. The console's two rail rows share a single width (§4) rather than sitting in 6/6 columns — aligned rows are the point.

**Edge padding per breakpoint.**

| Breakpoint | Padding-inline |
|---|---|
| ≤480 | 20px |
| 481–768 | 24px |
| 769–1024 | 32px |
| ≥1025 | 40px |

**Scope and authority.** Owner approved `src/styles/global.css`'s existing
`.container` padding as the general-route rule. The values in the table above
are retained only for pledge-specific layout/sections that explicitly own
their section padding; they do not override `.container` and are not a
site-wide edge-padding rule. General route behavior follows the cascade in
source: 12px at ≤480; 15px at 481–768 (the later `max-width: 768px` rule wins
at exactly 768); 30px at 769–1023; 40px at 1024–1439; and 60px at ≥1440 with
a 1400px large-desktop max-width. These resolved ranges include the overlapping
media-query precedence, rather than listing each selector's raw range
independently.
Do not “correct” either value family by applying it to the other scope.

**Radius ladder.**

The ladder is the contract. Revised in §13.12. Where the repo still diverges from
it, the divergence is listed **immediately below the control rule**, and in full
in §13.12 — not left to be discovered.

| Token | Value | Use |
|---|---|---|
| `--radius-input` | `4px` | Text inputs, textareas, selects — **the only token an input may use** |
| `--radius-control` | `16px` | **Every control** — buttons, CTAs, tabs, chips, tags, labelled links, clickable media |
| `--radius-card` | `16px` | Cards and panels |
| `--radius-modal` | `16px` | Modal and sheet panels |
| `--radius-pill` | `999px` | Containers, badges, eyebrows, labels, **progress tracks**, decorative marks — **no control uses it** |

There is deliberately **no `--radius-rail` token**. The barometer rail is a progress track,
not a control and not a card: `PledgeConsole.module.css` sets `.rail` to `--radius-pill`
with its fills at `border-radius: inherit`, and that is the role it belongs to. An earlier
draft carried a `--radius-rail: 16px` token that had **zero consumers** — a dead name that
invited an agent to repoint the rail and change the product. It is removed.

**Control radius rule** — testable, and asserted against the DOM rather than read
off the declarations.

A **control** is an interactive element that *paints a corner*: a `<button>`, an
`<a>`/`<Link>`, `[role="button"]`, `[role="menuitem"]`, `input[type="submit"|"button"]`,
or a `label` acting as a control — **and one that paints an edge in any way, in any
state**. An element with none of those paints nothing, so no radius is required of it
and it is out of scope.

**What counts as painting an edge.** Four kinds, and all four are in scope:

- **a fill** — `background-color` **or** `background-image` (a gradient fill counts; a
  probe that reads `backgroundColor` alone reads a gradient-filled control as
  unfilled and skips it before it ever measures a radius — that error hid three
  defects in §13.12 item 17);
- **a border** — any non-zero `border-width`;
- **an `outline`** — because `border-radius` shapes the outline as well as the box, an element
  whose *only* painted edge is its `:focus-visible` ring **is a control this predicate governs**:
  the requirement stated below — the radius lives on **the box**, never on the focus rule — applies
  to it. Being governed is not the same as being non-compliant. An element that declares no radius
  in *any* state satisfies the requirement vacuously, and that is the square-ring case decided
  below in this section: ring and box agree by construction because neither is rounded. What *is* a defect is a
  **ring whose radius disagrees with the box it rings**. (An earlier draft read "*still declares a
  radius a visitor sees*", which claimed the opposite and contradicted that clause. §13.12 item 20.)
- **a `box-shadow` spread ring** — `0 0 0 3px …`, the other way this site draws a focus
  ring. It is shaped by `border-radius` exactly as an outline is, and it was missing from
  the first version of this predicate: the stylesheets carry **87** rule-blocks declaring a
  `0 0 0 <n>` ring — **97** counted per comma-selector — **7** of them pairing it with
  `outline: none` and **2** declaring a real `outline` in the same rule. The unit, the population
  and the full derivation are in §13.12 item 18. `.ministry-card:focus-visible` is the canonical
  one. Two ways of drawing the same edge — both are in the predicate, or a rule scan over "the
  focus ring" is a scan over an undefined set. (It yields no live defect today; the hole was in
  this sentence, not in the CSS.) *(An earlier version of this bullet read 88 / 99 / 7 / **8**;
  the 8 was the count of ring rules declaring an `outline` property of any value, 7 of them
  `none`, not the count of two-channel rules, which was 1 at that revision and is 2 now. Item
  30(e)(13) records it.)*

**The ring case, decided.** `border-radius` is a property of the **box**, and a ring — outline
or shadow — is drawn around that box and inherits its rounding. So the ladder's requirement is
stated once and holds for all four kinds: **declare the radius on the box, never on a
`:focus-visible` rule.** Five rules on this site did otherwise — the two desktop timeline-nav
`<button>`s (`4px`), `.worship-album-card` (`14px`), `.visit__contact-link` (`2px`) and the
pledge pair `.note a, .giveLink` (`2px`, one rule naming two selectors) — each a transparent,
borderless element carrying a radius *on the focus rule* while its box had none. That is **five
rules describing six selectors**, all normalised onto the token with the radius deleted from the
focus rule, so the ring follows the box (full record in §13.12 item 18). An earlier draft
dismissed them with "an element with neither has no painted corner … setting one would change
nothing", which is simply **false**.

**The square-ring case, and why it is not an exemption.** An element whose only paint is a ring
that declares **no radius of its own** is a different case, and it is consistent: a square ring on
a square box has nothing to reconcile. `.events__card-cta`, `AdminPanel .linkBtn`,
`.worship-lyrics-close` and `.res-prayer__card-cta` are exactly
that — `<a>`/`<button>` at `background: none; border: none` whose `:focus-visible` rule declares an
outline and no radius, so ring and box already agree.

They are **not out of scope.** They paint an edge — the ring — so they are controls by the bullet
above, and the ladder governs them. What is true of them is that they **satisfy** the requirement:
it reads *the radius is on the box, or it is on the focus rule and should not be*, and neither half
is violated when no radius is declared anywhere. An earlier version of this paragraph said they were
*"out of scope by absence … the ladder has nothing to govern there"* while the outline bullet above
said they were governed — which is the round-6 error (*exemption by absence*)
re-appearing inside the section that fixed it. The same class cannot be governed in one clause and
ungoverned in another.

The distinction is **satisfied versus exempt**, and it is not cosmetic: a future edit that adds a
radius to one of these focus rules is a **defect this contract must catch**, which is only possible
if the element is in scope in the first place. A different class — an element that paints *nothing*
in any state, no fill, no border, no ring — is out of scope by kind, the way a `<div>` is, because
the predicate never reaches it; §13.12 item 10 keeps that class separate from these four.

The defect this predicate exists to catch is a
ring whose radius **disagrees** with the box it rings, and the test for it is mechanical — the
radius is on the box, or it is on the focus rule and should not be. Ten such selector entries —
nine distinct selectors, because `.groups__portal-tab-trigger` is listed under two names — are
enumerated and each classified in §13.12 item 10.

The test is the element and its painted box, **never the class name** — and the same
applies to *how* the element is addressed. `.pastor-social-row a` (§13.12 item 17) is a
bare `<a>` with no class of its own, styled by an ancestor-owned descendant selector;
it is a 34×34 icon-only control and takes `50%`. Every round of review that keyed on
class names missed it.

1. A control is **`16px`**.
2. A control takes **`50%`** instead when all three of these hold: it is
   **square** (|width − height| ≤ 1px), it has **no visible alphanumeric text**
   (glyphs — arrows, `×`, `‹`, `›`, stars, hamburger bars — are not text), and its
   **longer axis is ≤ 72px**. That is a circular icon button, and it is declared
   `50%`, never `999px`.
3. Out of scope, judged on their own terms: **text inputs, textareas and selects**
   take `--radius-input`; **brand marks** (`.header__logo`, `.drawer__brand`); and
   **containers, badges, eyebrows, labels, rails, progress tracks, scrollbar thumbs
   and child icon holders**, which keep `--radius-pill` or a value of their own.

   "Out of scope" in this step means out of the **shape assignment**: the ladder has no step for a
   brand mark, because its radius exists only to clip the shimmer sweep to a rounded frame
   (`.header__logo` 8px, `.drawer__brand` 12px) and is not control geometry. It does **not** mean
   out of the predicate. Both marks are `<a>`s that paint a `:focus-visible` ring, so the outline
   bullet above governs that ring like any other — and both satisfy it, because neither focus rule
   declares a radius, so ring and box agree by construction. The two clauses read as contradictory
   until this sentence existed: an element cannot be governed as a ring painter *and* out of scope
   without saying which scope. §13.12 item 10's first list is split along exactly this line, and for
   the same reason.

Several `__cta` rules are `<div>` containers with 4rem of padding, and several `-card`
rules are not cards. A declared `50%` on a box that is not square renders an
**ellipse** — that is not a circle, and it is a defect, not an exemption.

**"Paints a corner" is measured across every state, not just at rest.** A control
that has no fill until you hover it still has a corner, and that corner still has a
radius. `.header__nav-link` (8px), `.header__mega-item` (10px) and
`.events__calendar-dropdown-menu a` (8px) each carried a shape the ladder does not
have and each was invisible to an at-rest reading — the nav and mega items paint only
on `:hover`, the menuitem only inside an opened menu. All three are controls and are
now on the token. This is also why an earlier draft's "navigation links with no fill
or border" exemption was wrong: those links **do** paint a corner, on hover.

**Four things that look like violations and are not.** They are different, and
conflating them was an error in an earlier draft of this section.

- `.sbi__video-facade` **paints a corner** (its own `background: var(--sbi-dark)`), so
  it is a control by this rule — and its radius cannot be seen, because it is
  `position: absolute; inset: 0` inside `.sbi__video-frame`, which is `overflow: hidden`
  at 16px. The rounding the visitor sees belongs to the frame. It is a **measured
  exception**, reported as a flag and explained, not silently excluded.
- `.series-landing__media` **paints no corner of its own** — no background, no border;
  the artwork is a child `<img>`. The corner the visitor sees is
  `.series-landing__card`'s (24px, `overflow: hidden`), verified by measuring that the
  element's top corners are coincident with the card's. It is therefore **out of scope
  by the predicate**, not an exception to it.
- `.groups__faq-trigger` is the **third member of the parent-clipped class**: a `width: 100%`
  `<button>` at `background: none; border: none` whose only paint is a hover fill, flush inside
  `.groups__faq-item` (**12px**, `overflow: hidden`). Measured at 1280px it is inset exactly
  **1px** from its parent on all four sides (the parent's 1px border), so its corners coincide
  with the parent's curve and the rounding a visitor sees belongs to the parent. A radius on the
  child would be clipped away — the token would change nothing visible, which is the test that
  separates a flag from a fix. Flagged, not "fixed"; named in §13.12 item 10.
- `.groups__portal-tab-trigger` is the **fourth member of the same class**, under the same test
  and the same measurement: a `width: 100%` `<button>` whose only paint is a hover fill, flush
  inside `.groups__portal-tab` (`--radius-control`, `overflow: hidden`), inset exactly **1px** on
  all four sides at 1280px. Flagged, not "fixed"; named in §13.12 item 10.

**Divergences against this ladder, as measured.** The ladder is the contract; these
are the places the repo does not yet meet it. They are stated here, at the ladder,
rather than only in the audit record — a reader of §5 should not have to reach §13.12
to learn that inputs and cards are inconsistent. **This revision normalised controls
only.** Inputs and cards carry the same token by *intent* and do not yet by *fact*
across the tree; both are quantified below so the gap is known rather than assumed.

- **Inputs — 7 declarations on the token, 13 against it, by one re-runnable test.** The test is
  syntactic and stated so it can be re-run rather than argued: *the selector names a field
  element* — it matches `/(input|textarea|select)/i`. On that one test, **7 declarations write
  `var(--radius-input)`** (`AdminPanel`'s `.field`, `.search` and `.dangerRow` inputs,
  `LoginForm .input`, `PledgeForm .input`, and `Sermons`' `.sermons__search-input` /
  `.sermons__select`, which write `var(--radius-input, 4px)` — the same token, the same value,
  with a fallback), and **13 declare something else**: `12px` ×4 (`.prayer-modal__field input`,
  `.groups__input-group input`/`textarea`, `.heartbeat-conference__modal-row input`,
  `.series-survey-qblock textarea`), `8px` ×3 (`.website-feedback-fab__input`/`__textarea`,
  `.form-group input`/`select`/`textarea`, `.sbi__interest-input`), `14px` ×2
  (`.baptism__form-group input`/`textarea`, `.contact__form-input`/`-textarea`), `10px` ×2
  (`.giving__payment-amount-input`, `.xp-survey__textarea`), `999px` ×1 (`.groups__search-input`)
  and `0.75rem` ×1 (`.series-survey-password-form input`). **These 13 are members of the 416
  below, not a bucket of their own** — the partition counts declarations, and a declaration is in
  exactly one bucket. The test is deliberately blunt, and blunt is the point: it reads the
  selector string, and the *same* token is also consumed by two rules that are not fields at all
  (`LoginForm .notice`, `PledgeForm .errorBox`) — which is the clearest evidence that "is this a
  text field?" is a judgement and could not be a bucket. **Not normalised here**; it is a bounded
  unit of its own.
- **Everything else — 416 declarations, and this register is reproducible by declaration.** The
  earlier "**112 card, panel and sheet rules**" is **withdrawn**: its own breakdown summed to
  **119–123**, so nobody — including me — could re-derive it. The reason is that "is this a
  card?" is a judgement, and two runs made it differently. It is replaced by a definition any
  reader can re-run: **every `border-radius` declaration inside a rule body in `src/` that is not one
  of the five ladder tokens, is not `50%`, and is not `inherit`.** That yields **416**. The phrase
  *inside a rule body* is load-bearing and was missing from the first version of this sentence:
  without it the same words enumerate **417**, because `nbcfc.scss:21` declares
  `border-radius: 24px` inside `@mixin glass-morphism`, a mixin body no rule owns. It does ship —
  the `@include` at `:40` emits that value onto `.nbcfc-card` — and this register counts
  declarations in rule bodies, so it is outside the unit. Its ten largest values
  are `20px` ×60, `12px` ×52, `999px` ×49, `24px` ×37, `14px` ×33, `10px` ×20, `8px` ×17,
  `18px` ×15, `2px` ×11 and the literal `32px` ×10. A literal `16px` ×59 was this register's
  second-largest member until §13.12 item 23 moved all 59 onto the ladder tokens: the same value,
  now the right owner, so it has left the register. **With the 59 gone the tenth-largest is `32px`
  ×10 and `2px` ×11 is ninth** — the pair swapped when `16px` left, and the table at the end of
  §13.12 item 19 is what defines the order.
  Then shorthands and per-corner forms (`0 4px 4px 0` ×6,
  `0 0 12px 12px` ×3, `0 0 2px 2px` ×2, `1.5rem 1.5rem 0 0` ×2, and a tail of single-clause
  values); then **nine step-local variables** — `--gt-radius-sm` ×8, `--gt-radius-lg` ×6, `--gt-radius-md` ×5,
  `--gt-radius-xl` ×1, `--events-radius` ×4, `--giving-radius-lg` ×4, `--giving-radius-md` ×4,
  `--lego-radius` ×2, `--giving-radius-pill` ×1. An earlier draft named **six** step-local
  variables and omitted `--giving-radius-lg`, `--giving-radius-pill` and `--gt-radius-xl`; that
  list was a sample presented as a census, and it is corrected here. `.series-landing__card`
  (24px) and `.res-prayer__card` (32px) are ordinary members of the 416, not special cases;
  `.visit__expect-card` was 14px and is now on the card token, so it has left the register (that class is now `.visit__expect-row`, the survey entry `.visit__expect-survey`, §24). Every
  value in it is tabulated in §13.12 item 19.
  **Not normalised here** — the direction was controls.

**The whole population, so the parts sum.** Every `border-radius` declaration in `src/` —
**836**, counted over parsed rule bodies — falls in exactly one of **four** buckets, and the
bucket test reads the declaration itself, nothing else:

| Bucket | Count | The test |
|---|---|---|
| a ladder token | **307** | the value is `var(--radius-control)`, `-card`, `-modal`, `-pill` or `-input`, or the fallback spelling `var(--radius-input, 4px)` — 223 / 67 / 3 / 5 / 9 respectively |
| `50%` | **105** | the circles, correct by rule 2 |
| `inherit` | **8** | the barometer rail fills, which take the parent's rounding on purpose |
| everything else | **416** | the register above |

307 + 105 + 8 + 416 = **836**. There is **no input bucket**. The 13 off-ladder input
declarations named in the register are *members of the 416*, so nothing is double-counted and no
bucket boundary rests on a judgement. That was the fault of the previous revision, and it is
worth stating plainly rather than quietly repairing: that draft offered "**16** on an input
selector with an off-ladder value" as a bucket of its own *and* counted those same declarations
inside the register, so its parts could not sum — and the boundary that produced its 16 was a
judgement ("is this a text field?") wearing the word *mechanical*. A partition is mechanical only
if the test reads the declaration.

**The unit, and why a reader's total can differ from this one by one or two.** The number above is
a count of **declarations in parsed rule bodies**. A raw text scan of the same tree finds **838**
occurrences of `border-radius:` — two more — because one sits inside a comment
(`PledgeForm.module.css:137`, the comment documenting the fix in item 18) and one is in
`nbcfc.scss` at a point where a CSS parser cannot bind it to a rule body. Counting per
comma-selector instead of per declaration raises the figure again. Each is arithmetically right
for its unit, which is why every figure in this register names its unit. The previous revision
named no unit for its total and stated a bucket that could not exist; this one names both.

Neither divergence is an exemption and neither is hidden; the counts above are the counts. The
method that produced them, and the audit trail, are in §13.12.

**Where 16px comes from.** Measured live on elevationchurch.org, not eyeballed: 19 of 19 `MuiButton-contained` CTAs compute to `16px` (40px tall, 24px padding, 16px/700 label); their cards are `16px`; their media is `16px`. The only other values on that page are `4px` inside the third-party Osano cookie banner and `50%` on circular `MuiIconButton` / `MuiFab`. One value for controls, one for circular icons — that is the whole scale.

**Prior state, for the record.** Counted over the rules that paint a control, at 375px, the sweeps found **thirteen** distinct radii — `999px` ×77, `8px` ×61, `10px` ×38, `50%` ×27, `20px` ×21, `0px` ×20, `12px` ×18, `16px` ×16, `24px` ×13, `18px` ×9, `14px` ×6, `100px` ×5, `9999px` ×1 — eleven rectangular values where the reference has one. That `999px ×77` is a **pre-sweep control-rule count**; every one of those rules now resolves to `--radius-control`. It is not the same population as the `999px` declarations that survive: `--radius-pill` is consumed by **five** rules today (`.rail`, `.filterGroup`, `.badgeGreen`, `.badgeRed`, `.sermons__hero-scroll-bar`), and **49 literal `999px` declarations remain in the stylesheets, none of them on a control** — every one is an eyebrow, badge, label, pill, icon holder, decorative mark, scrollbar thumb, or the one `.groups__search-input` text field. Two populations, two numbers; conflating them is how an earlier draft stated a figure that could not be reproduced.

**Whitespace philosophy.** On Growth Track, the six section blocks use two deliberate weights: 72px desktop/56px mobile for the Journey and FAQs, 56px desktop/40px mobile for Locations, Why, Step Detail and Quick Links. One 64px desktop/48px mobile branded logo separator marks the transition after the three-step Journey; the other four repeat marks are omitted. The sections retain the existing 40px content-start gap (48px for Journey) and centred 1200px container. This changes the desktop vertical stack by a measured 965px using existing geometry; it is a rhythm refinement, not a claim of tested comprehension.

**z-ladder.**

The named values below are the design-level semantic ladder. The shared header
currently has source values 200/300/300/400/500 that collide with or exceed the
semantic `--z-toast`/`--z-modal` order. Owner direction is to **document the
collision without restacking** in this docs-only pass. No CSS order is changed;
the raw header stack remains a known site-wide implementation conflict and
must be considered by any route that opens those overlays. Do not silently
claim the current source is a reconciled total order.

| Layer | Value | Use |
|---|---|---|
| `--z-base` | `0` | All content |
| `--z-raise` | `10` | Sticky pledges on mobile; barometer overlay labels |
| `--z-modal` | `100` | Modal dialogs |
| `--z-toast` | `200` | Status banners |
| `--z-skip` | `1000` | Skip-to-content link (always on top, focusable first) |

**Mobile drawer layer aliases.** In the mobile drawer only, name the existing Header.css values without changing them: `--z-drawer-scrim: 300` (overlay above header) and `--z-drawer: 400` (panel above scrim). Search remains at its existing `500`; desktop mega-menu remains `300`. These scoped aliases are semantic names for existing numeric order and do not resolve or modify the documented shared-header/global layer collision.

**Header stack (shipped raw — recorded, not renamed).** `Header.css` places the
bar at `200`, the mega panel at `300`, the drawer scrim at `300` and the drawer
at `400`. The bar therefore collides with `--z-toast`, and the panel/scrim/drawer
sit above `--z-modal` (`100`). This is a pre-existing shared-header conflict,
outside this docs-only scope. It is recorded so the ladder is not read as a
reconciled total order. Correcting it changes stacking on every route and
requires separate authorization and verification.

---

## 6. Depth & Elevation

Border-vs-shadow policy: **borders carry separation by default; shadows carry elevation**. Cards use `border-radius: 16px` + `border: 1px solid var(--card-border)` + a soft shadow only when the card sits above content (over a hero image, for example). Forms use borders only. Barometer rails use shadows only when nested in a `raised` surface (over a hero), otherwise border-only.

| Tier | Shadow string (dark mode) | Use |
|---|---|---|
| 0 — flat | none | Cards on page background |
| 1 — raised | `0 1px 2px rgba(0,0,0,0.4)` | Inputs, raiseable cards |
| 2 — overlay | `0 8px 24px rgba(0,0,0,0.5)` | Popover, dropdowns |
| 3 — modal | `0 24px 48px rgba(0,0,0,0.6)` | Modal dialogs |
| 4 — toast | `0 32px 64px rgba(0,0,0,0.7)` | Status banners |

**Owner-approved light elevation rule.** Keep the same shadow geometry and
halve only each shadow color's alpha for light mode; retain offsets, blur and
spread exactly. For example, tier 1 is
`0 1px 2px rgba(0,0,0,0.2)`; tier 2 is
`0 8px 24px rgba(0,0,0,0.25)`; tier 3 is
`0 24px 48px rgba(0,0,0,0.3)`; tier 4 is
`0 32px 64px rgba(0,0,0,0.35)`. Tier 0 remains `none`. These are the exact
documentation strings derived from the existing dark strings and approved
rule. No CSS shadow token is added or modified in this pass.

**Overlay scrim**: `rgba(0,0,0,0.6)` dark, `rgba(255,255,255,0.4)` light. Used only behind modals.

**Flat by rule.** Barometer rails, pledge form, admin panel table, admin drawer. Any dense data surface is flat. A pledge success dialog uses tier 3.

---

## 7. Do's and Don'ts

**Do.**

1. Use the existing `--nbcfc-primary-dim` for any primary button background; never `--nbcfc-primary` direct (AA failure for white text).
2. Show numbers as `R` + `formatRand()`'s output, grouped per `en-ZA` (`R30 000`). The grouping separator is **U+00A0** (no-break space), not a comma — verified against the shipped formatter, and changed only in `formatRand`, because emails, the CSV export and the admin table all read the same function.
3. Animate barometer fills over 900ms with `cubic-bezier(0.16, 1, 0.3, 1)` and respect `prefers-reduced-motion`.
4. Carry the `last_updated_at` date from `CampaignSettings` and render it in `caption` size, UPPERCASE, in `--text-tertiary`.
5. On pledge success, send focus to the confirmation heading; do not return focus to the trigger.
6. Require consent before submission; if the consent box is unchecked, the submit button is `disabled` with `aria-disabled="true"` and `aria-describedby` pointing at the helper explaining why.
7. Render the pledge button as a sticky element on phones ≤480 so it stays a thumb's reach.
8. Store every total in cents, not Rands, in the database. Float drift is a real payment-correctness issue; cents with `Int` is the only correct choice.

**Don't.**

1. **Don't** open a "thank you" overlay that traps focus without an Escape path. Consequence: keyboard users are stuck and axe rule `focus-trap` fails.
2. **Don't** autoplay any success animation that lasts > 600ms. Consequence: violates `prefers-reduced-motion` and tanked a sermon page at /sermons in a prior session.
3. **Don't** hardcode the goal as `R2,000,000` anywhere in code. Always read from `CampaignSettings`. Consequence: every finance update requires code.
4. **Don't** show individual pledger names or amounts on the public page. Only the totals. Consequence: POPIA breach + a public donation list becomes a competitive status game.
5. **Don't** use the existing `--nbcfc-primary` (`#458787`) as text on `--bg-primary`. Measured: **4.52:1** on dark `#121212` (0.02 over the floor — fragile) and **3.80:1** on light `#f5f5f5`, which fails. The earlier 3.01:1 figure was not reproducible on either surface and is corrected here. For text use `--nbcfc-primary-text`; on primary fills use `--nbcfc-primary-dim` paired with `--nbcfc-on-primary`.
6. **Don't** paginate the admin list above 50 rows. Larger pages require a server-side query, not in-memory filtering; consequence: larger in-memory pages increase response/render work and make this presentation contract silently imply an unbounded client-side data load. Query-plan design itself is outside this design contract.
7. **Don't** ship a wiped pledges count anywhere public (e.g., "× pledges from × families"). Consequence: a sparse barometer in week one reads as failed-the-launched-not-the-project.
8. **Don't** add a third display face. `fonts.ts` loads Montserrat and Poppins and nothing else; a page that asks for another family is a defect, not a local choice. Two exceptions are sanctioned, each scoped to its own route: the SBI landing page (Soccer League College primary, Poppins secondary, `pages/SBI/SBI.css`) and the Kids page (Lego Thick as its display face, `pages/Kids/Kids.css`). Inter, Bebas Neue, Outfit, Oswald, Georgia, Arial and the system mono stack all sat in shipped stylesheets outside those two pages and have been removed. Consequence of a third face: transfer and layout cost, plus a page that no longer looks like NBCFC.
9. **Don't** ship a self-starting, infinite animation without a `@media (prefers-reduced-motion: reduce)` counter-rule on the same selector — WCAG 2.2 SC 2.2.2. It is checkable rather than a judgement: every `animation: … infinite` declaration in a **shipping** stylesheet must be matched by its selector inside a reduced-motion block; one-shot entrance animations are out of scope because they do not loop. **43 such declarations across 18 stylesheets** ship, and every one carries a counter-rule — verified by parsing the rule set, not by grep. A selector that is provably unreachable is **deleted, not guarded**: a guard on dead CSS is coverage that does not exist. Consequence: looping motion a user cannot stop, which is the thing 2.2.2 forbids.

    **The carve-out, measured rather than assumed.** A further **5** infinite declarations sit in `WorshipShowcase.css`, a stylesheet that **does not ship** — none of its 47 unique classes appears in any CSS file `next build` emits, because nothing imports the module. Those 5 cannot animate and are outside 2.2.2 entirely. They are left in place rather than deleted because removing a whole component is a content decision, not a hygiene sweep; see §13.12 item 24, which records all **six** unimported stylesheets found the same way (`Card`, `Connect`, `Dropdown`, `Modal`, `Experience`, `WorshipShowcase`) and the **141 KB** of rule text whose classes no markup can match.

---

## 8. Responsive Behaviour

**Breakpoints.** Each breakpoint exists because a specific trigger happens there.

| Width | Trigger | Behaviour |
|---|---|---|
| 360 | Floor — tightest real device | Layout holds; no horizontal scroll |
| 480 | Upper bound of "thumb reach only" | Two-column inputs become one-column |
| 640 | Header right group no longer fits | Header hides Give; container padding drops to 1rem (`0.75rem` at ≤375) |
| 768 | Barometer pair stops fitting | Pair stacks to one column |
| 1024 | Nav needs the room | Desktop nav shown |
| 1180 | Nav + all CTAs stop fitting | Header hides Plan a Visit; the nav is still shown (overflow defect at 1024–1180, §11.8) |
| 1280 | Container maximum | Caps at 1200px, centred; above this the design does not stretch |
| 1536 | Canvas ceiling | Content remains centred with `max-width: 1200px` |

**Collapsing strategy.**

**Root-contract coverage gap.** The strategies below describe only named,
source-backed instances. The site-wide mandatory component set in §4 does not
have an approved per-component responsive matrix here. Rows marked
**UNSPECIFIED — owner decision** cannot be completed from a shared CSS rule or
from the pledge/drawer examples without inventing behavior.

| Component / variant | Current source-backed behavior | G1 status / decision required |
|---|---|---|
| Button: primary / secondary / ghost / destructive, sm / md / lg | Pledge button sizes and one primary action are specified in §4; site-wide variant/size mappings are not. | **UNSPECIFIED** — approve each variant/size's wrap, stack, full-width and minimum-size behavior. |
| Link: inline / standalone | Drawer submenu links wrap; no site-wide responsive mapping for both link types. | **UNSPECIFIED** — decide line wrapping, truncation and target behavior by type. |
| Input | Pledge inputs full-width below 768px, two columns max above (§4). | Scoped only; approve global/form-specific breakpoints and prefix/suffix behavior. |
| Textarea | No complete state or resize policy. | **UNSPECIFIED** — approve resize, counter and narrow-width policy. |
| Select | No complete state/overflow or native-vs-custom responsive behavior. | **UNSPECIFIED** — owner decision required. |
| Checkbox / radio | Pledge consent checkbox only; no responsive policy for radio or grouped controls. | **UNSPECIFIED** — approve group wrapping and target spacing. |
| Switch | No complete component/responsive contract. | **UNSPECIFIED** — owner decision required. |
| Card | Pledge card source and drawer tiles are scoped; responsive strategy for generic/clickable/selected cards is absent. | **UNSPECIFIED** — approve card grid and card-to-list behavior by route family. |
| Badge | Existing semantic badge colors are recorded; no wrap/overflow policy for badge collections. | **UNSPECIFIED** — approve wrap vs truncation. |
| Alert | No global alert layout states or responsive policy. | **UNSPECIFIED** — owner decision required. |
| Tooltip | No complete interaction or narrow-screen alternative. | **UNSPECIFIED** — approve touch/keyboard fallback and placement. |
| Modal | Pledge modal is specified; no global width, height, scroll, or breakpoint mapping. | **UNSPECIFIED** — approve modal variants and mobile presentation. |
| Drawer | Mobile navigation drawer is specified below 1024px; pledge admin drawer has a scoped 360px/full-screen rule. | Scoped only; approve remaining drawer usages and common token mapping. |
| Tabs | No overflow/collapse strategy. | **UNSPECIFIED** — approve scroll, wrap, or select replacement per tab set. |
| Table | Admin table's narrow card-list/horizontal scroll behavior is specified; behavior for other data tables is not. | Scoped only; approve global table-to-card threshold and exceptions. |
| Pagination | No responsive layout/collapse strategy. | **UNSPECIFIED** — approve compact controls and truncation threshold. |
| Nav | Shared header desktop/drawer breakpoint at 1024px and drawer structure are specified. | Scoped only; approve other navs and their collapse threshold. |
| Breadcrumb | No wrap, truncation or collapse strategy. | **UNSPECIFIED** — owner decision required. |
| Avatar | No size ladder, overflow, or responsive behavior. | **UNSPECIFIED** — owner decision required. |
| Skeleton | No responsive geometry contract for mandatory generic component. | **UNSPECIFIED** — approve per-component sizing/matching rule. |
| Empty state | No content/layout responsive contract. | **UNSPECIFIED** — approve message/action stacking and illustration behavior. |

The existing breakpoints and pledge-only responsive rules following this table
remain intact. They do not turn an unspecified mandatory component into a
resolved state or a global rule.

- Nav `≥1024` → drawer/modal `<1024`.
- Header "Plan a Visit" hides `≤1180`; "Give" hides `≤640`. There is no single
  "Menu" trigger: the hamburger is always present and the drawer carries both
  CTAs.
- Barometer pair `≥768` side-by-side, `<768` stacked. The sticky CTA stands `≤480` only.
- Admin table `≥1024` full columns, `<1024` collapses Date / Name columns first into a card list with action buttons; status column last to go.
- Barometer pill labels always visible — never collapse to icons alone.

**Touch targets.** Minimum 44×44 CSS px. Adjacent targets minimum 8px gap. Single-thumb pledge button on mobile is exactly 56px tall so it sits dead-centre for a one-thumb pledge.

**Header density exception (recorded; §11.8 brings the bar into the colour scope).** The bar ships search, Give and Plan a Visit at `min-height: 38px`, and the hamburger at `40×40` — below the 44px floor but above WCAG 2.2 AA's 24×24. Nav links sit in a 4px flex gap, and their 0.9rem horizontal padding is inside the hit box, so adjacent hit boxes are 4px apart, not 8. The 44/8 floor governs page and pledge CTAs; the bar is dense chrome. These are pre-existing box values, unchanged by the colour pass; re-boxing them is a separate geometry pass with its own verification.

**Mobile drawer only — approved concept and global-token constraints.** At widths `<1024px`, the existing header uses the mobile drawer; the desktop navigation remains unchanged at `≥1024px`. At 375px the approved drawer uses five tiles in two equal columns, 8px gutters, 64px tile minimum height, and the fifth tile spans the row. The panel is right anchored, `width: min(360px, 100vw)`, `height: 100dvh`; the nav region owns vertical scrolling and horizontal overflow is clipped. Below 420px, drawer inline padding is 12px (375 concept); from 421px to 1023px use 16px inline padding and maintain the same grid. At 360px the two columns remain equal and labels wrap; no horizontal page or drawer scroll is permitted. A submenu appears in normal flow directly below the grid; the content panel grows and the nav scroller absorbs overflow. No second nested submenu scroller or “View all” truncation is used. **Do:** test the breakpoints and +30% strings before release. **Don't:** change the desktop nav breakpoint/layout; consequence: this mobile-only unit would alter the shared header on desktop routes.

**`/growth-track` section collapsing and measurement contract.** The route contains exactly six content sections and one separator, as named and ordered in §4. The only retained logo separator is after Your Journey; the four current separator instances after Locations, Why Complete, FAQs and Step Detail are removed. No logo separator is inserted elsewhere. Section padding is exactly Journey/FAQs `72px` top and bottom at `≥768px`, `56px` at `<768px`; Locations/Why Complete/Step Detail/Quick Links `56px` top and bottom at `≥768px`, `40px` at `<768px`. The divider's outer box remains `64px` high at `≥768px`, `48px` below; its existing 1920×1080 (16:9) image uses the available height and natural aspect ratio, giving 113.78×64px / 85.33×48px, centered and contained. Journey header-to-timeline is `48px`; all other section-header-to-content gaps are `40px`. Shared `.section-heading` H2 elements use line-height `1.2` without changing current font sizes or other type properties; nested H3 line-heights are not changed. These values resolve to §5's 4px base; they add no breakpoint or colour token.

**Responsive layout strategy for the six sections.** Section padding and divider height step only at 768px. The existing child-content collapse points are preserved (this amendment does not redesign grids): Locations cards 1 column `<640px`, 2 columns `≥640px`; Why cards 1 column `<480px`, 2 columns `480–899px`, 3 columns `≥900px`; Quick Links 1 column `<600px`, 2 columns `600–1023px`, 3 columns `≥1024px`; Your Journey timeline 1 column `<1024px`, 3 columns `≥1024px`; Step Detail panel stacks at `≤480px`, side-by-side `>480px`; its tab strip is the only section child permitted to scroll horizontally, and that scroll remains within the strip. FAQs remain one-column at all widths. At desktop widths 1280px and above, the centered container caps at 1200px. No labels or copy are truncated by this layout amendment; section headings and card copy wrap. The sole logo is contained and may not create horizontal overflow. Preserve both theme modes and all existing surfaces.

**Acceptance viewport matrix (specification, not completed visual testing).** Inspect 375, 640, 768, 1024, 1280 and 1536 CSS-pixel widths in both themes. At every width assert: six content sections in the specified order; one and only one divider directly between Journey and Locations; exact section padding, divider height and header/content gaps from §4; every `.section-heading` computed line-height is `1.2`; 1200px max centered content container; no horizontal page overflow; existing content, grid breakpoint behavior, control semantics and destinations unchanged. At 375px specifically assert mobile values, the centered divider image is 85.33×48px within its unchanged 48px outer box, and all single-column grid behavior where the preserved grid breakpoints require it; capture a 375px screenshot. At 640px assert Locations becomes 2-column while Quick Links remains 2-column; at 768px assert desktop section/divider dimensions and 2-column Why/Quick Links; at 1024px assert Journey becomes 3-column and Quick Links 3-column; at 1280/1536px assert container remains capped at 1200px and centered. At 1280px assert the centered divider image is 113.78×64px within its unchanged 64px outer box and capture a 1280px screenshot. Increase every visible string by 30% in a test fixture and verify headings/cards wrap without clipping, controls retain their current hit areas, and no page-level horizontal scroll appears. This amendment defines acceptance only; no browser, visual, accessibility, or expansion test is reported as run.

**Mobile drawer controls and spacing.** Primary touch targets are at least 44×44 CSS px, with at least 8px between adjacent targets. Tile buttons are at least 64px high; submenu rows, utility chips and social icon controls are at least 44px high/wide; the circular close button is exactly 48×48 CSS px; paired Plan a Visit / Give Online actions are 50px high and separated by 8px. The approved preview's 42px submenu rows, 34px utility pills and 36px social controls are raised to the established project minimum; the 40px close control is raised to 48×48 per the drawer's explicit target specification. Tile/icon label gap is the existing `--space-2` (8px), normalizing the preview's 10px to the global 4px-derived scale. Ensure 8px gaps between focusable controls so adjacent target bounds do not touch. At 320px browser zoom/reflow, controls wrap instead of shrinking below minimum.

**Do:** retain all labels and locations as visible text; keep touch targets at the above sizes. **Don't:** retain the preview's smaller utility/social targets or the 40px close control; consequence: the implementation would miss the specified 44px minimum or 48×48 close target, respectively.

**Drawer states and theme verification.** Drawer, tile, submenu and link rows are specified in §4 with both-mode semantic surfaces and measured text/focus contrast. Dark surface tokens are `--bg-primary #121212` and `--card-bg #1a1a1a`; light equivalents are `#f5f5f5` and `#fafafa`. Dark focus ring `--nbcfc-primary` measures 4.52:1 on drawer base / 4.20:1 on tile; light measures 3.80:1 / 3.38:1. Active text `--nbcfc-primary-text` measures 7.06:1 dark and 5.46:1 light on tile surfaces. The drawer uses §6's global modal scrim exactly: 60% black in dark mode / 40% white in light mode, and elevation 3. The pre-existing shared-header scrim declarations are not edited by this unit. `prefers-reduced-motion: reduce` removes enter/exit and decorative logo motion.

**Test matrix for this unit.** At 360, 375, 420, 421, 640, 768, 1023 and 1024 CSS px, test dark and light modes; at 375 verify exact concept grid anatomy. Assert at `<1024` drawer strategy and at `≥1024` unchanged desktop navigation; assert labels, hrefs, submenu order, action and utility destinations against `Header.jsx`; assert minimum target dimensions/gaps, no horizontal overflow, `+30%` expanded labels wrapping without clipping, modal Tab containment, Escape/scrim/close/link dismissal and focus restoration, body scroll lock, one-open-section behavior, current-page `aria-current`, and reduced motion. Accessibility gate: axe has no serious/critical findings; focus ring computed contrast meets the §4 3:1 pairs. This is a test plan for the design; no implementation or rendered-browser result is claimed by this amendment.

**Type.**

- Display steps are fluid (`clamp()`).
- Body `body-md` is fixed at 16px across breakpoints.
- The pledge section description (`body-lg`) is fixed 17px across breakpoints.
- Tabular numerals remain on numbers at all widths (no proportional digits).

**Images.**

**Growth Track hero — responsive media policy (background only).** At all widths, the still poster is the first paint and stays the permanent rendering for reduced-motion, data-saver, unsupported playback, rejected autoplay or media failure. Eligible clients attach the deferred muted inline loop only after LCP and idle, as specified in §4. Do not add video to shared layout or preload metadata. The 16:9 source is displayed as a centered cover background in the unchanged `.next-steps-hero` box. At inspected 375px, 768px and 1280px CSS viewport widths, `cover` + `50% 50%` keeps the person and welcome sign in frame; measured hero boxes and evidence are recorded in §4. Both regions are protected focal points — never crop one away to protect the other. These checks establish the crop at those widths only; verify intermediate breakpoints and +30% text expansion during implementation acceptance. Do not change the hero box, headings, copy, route or section layout. The supplied poster is 1280×720 and 43,593 bytes (within the 200KB ceiling); the video is 1280×720 at 24fps and 491,631 bytes (within the 1.5MB ceiling).

**Growth Track section rhythm — section boundary and spacing.** Retain only the logo mark after `#your-journey`; remove the separator after Locations, Why Complete, FAQs, and Step Detail. The section padding values and divider heights are exactly as specified in §4's `/growth-track` section rhythm amendment. The section sequence and content remain unchanged. At ≥768px, Journey and FAQs use 72px block padding and other sections 56px; below 768px, Journey and FAQs use 56px and other sections 40px. Divider outer height stays 64px desktop / 48px mobile; the existing 16:9 image uses the full corresponding height, rendering 113.78×64px at desktop and 85.33×48px mobile, centered and contained without crop or overflow. Shared section headings use line-height 1.2. Test 375/640/768/1024/1280/1536px, both themes, 320px reflow, +30% text expansion, and text-spacing override; include screenshots at 375px and 1280px to verify image dimensions and unchanged outer height. No horizontal scroll is permitted. This is a test requirement only; those screenshots and mobile implementation have not been run or verified here.

**Hero-media collapsing strategy and overflow.** There is no video control to collapse. At any viewport width, the media layer stays behind the unchanged content and is clipped by the existing hero overflow; there is no horizontal media scrolling. The chosen crop at 375px, 768px and 1280px is centered cover (`50% 50%`); those three inspected widths keep both protected focal regions visible. Verify intermediate widths and +30% text expansion during implementation acceptance. If a crop at an intermediate width cannot preserve both regions while maintaining copy contrast, keep that width on the static poster using the same centered crop until a safe art direction is measured. Never use an inaccessible or unreadable video frame to force playback. Hero text wraps according to its existing rules; do not truncate or replace it. Test the existing heading/subline with +30% text expansion to ensure the background amendment does not obscure or clip them. Section spacing, separator placement, and heading rhythm are defined in §4 and mirrored here.

- Pledge section hero image gets `sizes="(max-width: 768px) 100vw, 1200px"` and srcset `640/960/1200`.
- Section image is cropped centered; no art-direction changes per breakpoint.
- The pledge section has a fallback if the hero image is missing: a 24px-tall `--nbcfc-primary` rail pointing at the section heading, no actual image rendered.
- **`sizes` policy — the box, read from the rule set, never `100vw` by default.** `sizes` states the
  CSS box the image is painted into, and that number has to come from the stylesheet, not from the
  class name or from habit. A `fill` image inside an `inset: 0` full-bleed wrapper is `100vw`; a cover
  inside `min(100%, 220px)` is `220px`; a panel that is one column below 768 and half of a
  1200px-max grid above it is `(max-width: 767px) 100vw, 600px`. Getting this wrong is not a
  rounding error — it is the difference between 47 KB and 933 KB on the `/kids` hero.
- **Width ladders in use.** One ladder per box family, and no candidate is referenced until it has
  been requested and returned **HTTP 200**:
  - `src/lib/hero-image.js` → `HERO_WIDTHS = [480, 768, 1024, 1440, 1920]`, emitted by
    `cldHeroSrc`/`cldSrcSet`/`cldImage` for full-bleed and large-panel Cloudinary imagery.
  - `src/data/worshipCatalog.js` → `APPLE_COVER_WIDTHS = [220, 320, 480, 600]` for Apple Music
    artwork in grid cells, and `APPLE_THUMB_WIDTHS = [96, 160]` for the 48px mini-player and 40px
    command-palette thumbnails. 320 sits between 220 and 480 deliberately: a ~222px cell at 1× lands
    on 320 (36.5 KB) instead of skipping to 480 (86.9 KB).
  - Per-route card ladders where the box is known and smaller than the hero: `/kids` cards
    `[400, 640, 800]`, `/kids` contact split `[540, 800, 1200]`, `/kids` scripture panel
    `[600, 900, 1200]`. These are not general-purpose values; they are the boxes those three
    components actually draw, and a fourth caller should state its own.
- **Format and quality, one token deep.** The helpers emit `f_auto,q_auto:good`. This is a measured
  choice, not a default: on the `/kids` hero, `q_auto:best` returns the *source* format and stays
  JPEG at 233 KB (w_960) / 352 KB (w_1280), while `q_auto:good` returns 130 KB / 182 KB — WebP at the
  larger step, same picture. The custom loader in `cloudinary-loader.js` maps `quality={85}` to
  `q_auto:good`; `quality={92}` maps to `q_auto:best`. Use 85 unless a specific asset has been
  measured and needs more.
- **Eager versus lazy is a preload decision, not a style.** Next emits
  `<link rel="preload" as="image">` for every **eager** `<img>` and none for a `loading="lazy"` one,
  so every eager image is a request racing the LCP element on the same connection. An image above the
  fold that can be the LCP element stays eager — and only that image, plus `fetchPriority="high"` on
  it; everything below the fold is `loading="lazy"`. Measured on `/kids`: 8 image preloads before,
  5 after, with the hero unchanged at eager + `fetchPriority="high"`.

**Overflow policy.**

- Pledge barometer row never scrolls horizontally. If amounts push the row wider than the viewport, the rail shrinks proportionally and the amount stays readable.
- Admin panel table scrolls horizontally inside its container on `<768`; never breaks the page layout.
- Sticky pledge button on mobile has `safe-area-inset-bottom` respected.

**+30% string expansion.** The pledge form's first-name field holds 40 chars max. The copy "Pledge towards the new campus" is 32 characters and grows under localisation into Afrikaans — every container is tested with the longest realistic string before sign-off.

**Coverage limit.** That requirement is a pledge/drawer acceptance note, not
evidence that every mandatory component or every route survives +30% copy.
No site-wide expansion run is recorded; the responsive check remains blocked
until the owner defines representative content/locales and the full component
matrix is tested.

---

## 9. Agent Prompt Guide

### Quick reference (copy-pasteable)

The following compact block is the pledge/drawer quick reference; it is not a
complete site-wide 6–8-value brief because its source tokens have the gaps
called out in §2. The later longer block is retained as historical detailed
handoff material, not a second source of truth.

```text
primary fill:       --nbcfc-primary-dim / --nbcfc-on-primary (5.70:1)
text:               --text-primary; body 16px / 1.6
display/body:       Montserrat / Poppins via next/font
spacing base:       4px; related group 16px; card related 24px
radius:             input 4px; control/card/modal 16px; pill 999px
focus:              --nbcfc-primary, 2px / 3px offset; ≥3:1 both surfaces
container:          max 1200px; pledge host page max 1100px
nav:                drawer below 1024px; desktop navigation at ≥1024px
```

```
--nbcfc-primary:        #458787  hsl(180 31% 40%)   decorative
--nbcfc-primary-dim:    #3a6f6f  hsl(180 31% 33%)   AA text, button bg
--nbcfc-on-primary:     #ffffff  pair with primary-dim
--nbcfc-secondary:      #5d9c7e  received barometer
--nbcfc-text-secondary: rgba(255,255,255,0.7) dark / rgba(26,26,26,0.75) light

--font-display: var(--font-montserrat)
--font-body:    var(--font-poppins)
base spacing:   4px
radius input:   4px
radius control: 16px
radius card:    16px
radius modal:   16px
radius pill:    999px   (containers, badges and progress tracks — no control)

barometer fill: clamp(0, sum/goal, 1)
barometer anim: 900ms cubic-bezier(0.16, 1, 0.3, 1)
breakpoints:    360 / 480 / 768 / 1024 / 1280 / 1536

Mobile drawer: <1024px only; desktop nav unchanged at ≥1024px
Drawer grid:   2 equal columns at 375px; 8px gap; tile min-height 64px
Drawer links:  44px min target; 8px adjacent-target gap; labels wrap
Drawer close:  48×48px circular button; 2px focus ring / 3px offset
Drawer mode:   --bg-primary panel / --bg-secondary tile; one open submenu
Focus ring:    --nbcfc-primary 2px / 3px offset; ≥3:1 on base + tile in both modes
```

### Three worked prompts (for an agent that must reproduce one feature from this spec alone)

> Note (5 Dec 2026): the pledge section this prompt describes is currently **hidden** on `/new-building-project` — `PLEDGE_SECTION_VISIBLE = false` in `src/lib/pledge/visibility.ts`. The prompt is kept as the spec for reproducing the section; flip the switch to bring it back. `/pledge` is unaffected and still renders its own console.

**Prompt 1 — Build the pledge console on `/new-building-project`.**
"Render one console card inside `#pledge` on `/new-building-project`, on the host page's rhythm: section padding `6rem 1.5rem` (`4rem 1.25rem` at ≤768), container `max-width: 1100px`, a centred uppercase heading in `var(--font-display)` (Montserrat) at `clamp(2rem, 4vw, 3rem)` weight 700, and a centred 800px intro at `1.125rem` / `line-height: 1.8` in `--text-secondary`. The console is one `--card-bg` card, `16px` radius, `1px solid var(--border-color)`, in three bands: (1) a single figures readout — `Received` at `clamp(1.875rem, 4.5vw, 2.75rem)`, weight 800 in `--font-display` with tabular numerals, captioned `X% of goal`; (2) one rail on the `0 → goal` axis with a fixed label column, Received filled `--nbcfc-secondary-dim`, with a `Goal R2 000 000` axis caption beneath; (3) a foot carrying the received last-updated date in `--text-meta`. Fill width is `clamp(0, sum/goal, 1)` — capped at the goal line, never escaping the track; an over-target campaign reads `112% — over target` in `--nbcfc-warning-text`. Rails carry `aria-hidden`; every figure they encode is present as text above them. Read totals from `GET /api/pledge/public` with `Cache-Control: public, max-age=0, s-maxage=15, stale-while-revalidate=30`. Sticky bottom CTA only at ≤480. Honour `prefers-reduced-motion`."

**Prompt 2 — Add the Pledge modal trigger + form.**
"Add a sticky bottom button on mobile (`≤480`) and an inline button in the `#pledge` section on desktop. Both open a modal with `role="dialog" aria-modal="true"` and `aria-labelledby` pointing at the modal heading. Form has: Name, Surname, Email (email-typed, validated), Monthly amount (number, required, > 0), Total amount (number, required, > 0), Consent (required), honeypot (hidden). Submit button is disabled until reCAPTCHA v3 returns score ≥ 0.5. On success, fetch new totals and update the console without page reload. Server-side error → keep focus on the failed field with `aria-invalid` and `aria-describedby`."

**Prompt 3 — Build the admin received-figure update widget.**
"Add `/admin/pledge` route. Single-row table of `CampaignSettings`. Fields: `goal_amount_cents`, `received_amount_cents`, `received_updated_at`, `received_updated_by`. Number inputs use tabular numerals. Save updates the database via `PUT /api/admin/campaign` and sets `received_updated_at = NOW()`. Show the last-saved date in caption size, UPPERCASE, in `--text-tertiary`. No individual pledger data exposes here — a separate `/admin/pledge/ledger` route handles the pledge list."

### Iteration order

When the rendered feature feels wrong, change in this order:

1. **Spacing** — `--space-*` tokens. Off-by-one padding destroys rhythm before any visual fidelity.
2. **Colour** — token role before hex. If the role is wrong, the hex is correct but the meaning is wrong.
3. **Type** — clamp() val / line-height / tracking.
4. **Motion** — duration / easing / reduced-motion fallback last, because motion never saves a broken layout.

### Five most likely drift errors specific to this feature

1. **Hardcoding the goal.** A developer pastes `R2,000,000` into JSX instead of reading from `CampaignSettings`. Every finance update requires a code push.
2. **Storing money in a `Float` column.** Float drift on sums breaks barometers at scale. Use `Int` cents.
3. **Adding a third font for "the barometer number deserves something special".** It does not. Montserrat with tabular numerals is correct.
4. **Forgetting `aria-busy` on the barometer wrapper during fetch.** Screen-reader users don't know that an update is in flight.
5. **Showing "last updated by Thapza" on the Received barometer in production.** The barometer shows the date, never the operator. Operator name lives in the admin audit log, not on the public surface.

---

## 10. Seasonal Variant — removed

**Deleted.** The Christmas homepage — the seasonal hero art, the `.seasonal-scope`
wall, the seasonal header and drawer, the `--seasonal-*` palette, and
`src/components/SeasonalScope` — was removed from the repository on request. So
were its art (`public/images/hero-christmas/`, `public/logo-flame-mask.png`) and
its flags (`CHRISTMAS_HERO`, `SEASONAL_HOME` in `components/Hero/heroVariant.ts`,
which no longer exists).

`/` is now the mode-driven homepage on every visit and in every month: no scope
class is emitted, no seasonal rule matches, and the theme toggle changes the page
the way it does on every other route. `Hero.jsx` renders one hero, not two.

**§11 (Seasonal Homepage Surface) is deleted with it**, and the two numbers are
left as a gap so that every other `§10` / `§11` reference in this document keeps
pointing at its own subject. Where those references appear outside this stub, in
the audit logs and measurement tables further down, they are historical: they
record a surface that no longer ships. Do not follow them as instructions.

---

## 12. Sermons Archive & Sermon Detail

**Scope.** Two rendered routes and nothing else: `/sermons`
(`src/app/sermons/page.tsx` → `src/pages/Sermons/Sermons.jsx`) and
`/sermons/[id]` (`src/app/sermons/[id]/page.tsx` → a rewritten `SermonDetail`).
The shared header and footer are inherited untouched and gain no rule.

**What is removed on `/sermons`.** The grid's modal path (`SermonPlayerModal` and
its `onPlay` plumbing) is retired: cards become links and the detail page is the
player. `FeaturedGrid` — defined and never rendered — is deleted. The `.sermons__search-input`
rules stop being orphans because the toolbar reuses that class name.
`.sermons__spotlight*` (no JSX consumer) is deleted in the same pass. The hero,
the archive section and the "Join Us This Sunday" CTA section remain; no section
is added or removed.

**Hero scope is two text nodes inside one stat cell.** The number node `48+`
becomes the computed catalogue count; the label node `Sermons` is unchanged. The
second stat ("Weekly / New Content") is untouched. ~~No hero geometry, imagery,
type or colour changes in this pass.~~ **Superseded by §12.9** — the owner later
ordered the hero modernized; §12.9 is now the controlling contract for its frame,
type ramp, composition and palette.

**Route classification — archive, decided.** The owner's order ("do your order")
locks this: `/sermons` is the archive, not a shop window. Consequences: the
catalogue is browsable in full, every curated entry is addressable, filtering is
local and instant, and the newest sermon is a card position, not a wall that
hides the other twenty.

**Mode.** Both modes authored through the semantic tokens. No fixed palette
(**exception: the §12.9.5 hero palette — a declared, mode-invariant photographic
surface**), no seasonal scope, no `filter: invert`.

### 12.1 Content contract — one source of truth

`src/data/sermons.js` is canonical, ordered newest-first, and that order is never
recomputed from a network response.

| Layer | Rule |
|---|---|
| Curated base | Rendered on first paint in file order. Never filtered out, never re-dated, never dropped. It is the **only** source for this route. |
| YouTube feed | **Removed.** The route fetches nothing. The channel feed mixed Shorts, clips, midweek teaching and podcast uploads in with the Sunday services, and carried no verified speaker, no duration and unreliable publish dates, so unvetted titles rendered as sermons. `mergeFeed` and `FeedVideo` are deleted, so no code path can re-append feed items. |
| Weekday | **Not filtered.** Catalogue dates are *publish* dates, so a Sunday service uploaded the next day is dated Monday. Filtering by weekday would delete real sermons. |
| Duration | Rendered only when the catalogue carries one. Never `0:00`, never a guess. |
| Outbound links | Cards link to the in-site `/sermons/[id]` page. `Sermon.external` remains on the type as a documented shape, but nothing sets it. |
| Structured data | `VideoObject.uploadDate` comes from the newest curated entry as `${date}T10:00:00+02:00`. |
| Sitemap | One entry per curated id (`/sermons/${id}`), newest-first. |
| Hero stat | Number node is `${SUNDAY_SERMONS.length}`; label node `Sermons` is unchanged, so the cell reads `21` + `Sermons`. Second stat untouched. |
| Counts in copy | No count is hardcoded. Result count renders `${n} sermons` / `${n} of ${total} sermons`; the load-more label renders `Load ${Math.min(PAGE_SIZE, remaining)} more`. There is no "never exceeds N renders" claim. |

`PAGE_SIZE = 12`. Any filter change resets `visible` to `PAGE_SIZE`.

**Result-count region.** Directly above the grid: `<p class="sermons__result-count"
role="status" aria-live="polite" aria-atomic="true">`, `body-sm` 14px,
`--text-meta`, 16px below it to the grid. Copy from §12.1. It is the only live
region on the route — the search input carries no live attribute, so a keystroke
produces exactly one announcement.

### 12.2 Layout

| Element | Value |
|---|---|
| Archive section padding | `96px 0` desktop, `56px 0` at ≤768 (§1); no other breakpoint |
| Container | existing `.sermons__container`, `max-width: 1200px`, `padding-inline: 24px` — unchanged |
| Container deviation | §5's 20/24/32/40 ladder is **not** applied here: `.sermons__container` is shared with the hero on this route, so re-padding it would move the hero. Recorded deviation, measured consequence: 327px of usable width at 375, 312px at the 360 floor |
| Toolbar → grid | 32px ≥768, 24px <768 (§5 `--space-8` / `--space-6`) |
| Grid | `repeat(3,minmax(0,1fr))` ≥1024; `repeat(2,minmax(0,1fr))` 640–1023; `1fr` <640. Gap 24px ≥640, 16px <640 |
| Load-more row | 32px ≥768 / 24px <768 above |
| Detail section padding | `96px 0` desktop, `56px 0` at ≤768 |
| Detail content width | 960px max (player and title block share it) |
| Player | 16:9, radius 16px, no autoplay |
| Related grid | 3 / 2 / 1 columns at 1024 / 640, gap 24px / 16px |

**Toolbar responsive transitions.** Every transition lands on a house breakpoint.

| Width | Layout |
|---|---|
| ≥1024 | one row: `minmax(0,1fr) 220px 160px auto`, gap 12px |
| 768–1023 | two rows: search `grid-column: 1 / -1`; row two is `minmax(0,1fr) minmax(0,1fr) auto` — speaker, year, clear |
| 640–767 | search full width; speaker and year share one row as `minmax(0,1fr) minmax(0,1fr)`; clear full width beneath, only when active |
| <640 | search full width; speaker and year `minmax(0,1fr) minmax(0,1fr)`; clear full width when active. At 375 each select is `(327 − 12) / 2 = 157.5px` — no fixed widths, no overflow at the 360 floor |

Fixed widths exist only at ≥1024, where the container gives 1,200 − 48 = 1,152px
and `220 + 160 + 12 × 3 = 416px` leaves the search 736px. Below 1024 every
control is `minmax(0,1fr)`.

**Year select is conditional.** Every current entry is 2026, so a year filter
would render a single option. The select renders only when the catalogue spans
two or more distinct years; otherwise it is absent from the DOM, not disabled.

**Card.** One link, one tab stop, one accessible name.

- `<motion.div>` wrapper for entrance; `<Link className="sermons__card" href="/sermons/{id}">` inside it, carrying the existing card classes so the shell is unchanged.
- The inner `role="button"` / `tabIndex={0}` and `onPlay` are removed.
- Hover: `translateY(-4px)` — the shipped value, not −6px. Active: `translateY(-2px)`, 120ms.
- Thumbnail `alt=""`; the adjacent title is the link's accessible name.
- Thumbnail source `hqdefault` (480×360; measured 10,990 B and 12,127 B on two
  catalogue ids). The 4:3 letterbox bars are cropped by the existing
  `object-fit: cover`. `maxresdefault` stays on the detail page.
- Duration badge, date and title type are unchanged except the date colour.
- Every card is a curated Sunday message and routes in-site to `/sermons/[id]`.
  There is no external-card variant in use — the feed that produced them was
  removed (§12.1). `Sermon.external` and the `target="_blank"` branch survive on
  the type for shape, but nothing sets them.

**Section heading copy.** H2 is "Sermon Archive"; the subtitle is "Every Sunday
message we have preached, in one place." It previously read "Every message we
have published", which stopped being accurate the moment the feed was dropped —
the archive is now service messages only.

### 12.3 Component state rows

Format `state → tokens → behaviour → ARIA → test`. Tokens are semantic only; no
raw hex appears in a component.

| Component | State | Tokens | Behaviour | ARIA | Test |
|---|---|---|---|---|---|
| Search input | default | fill `--input-bg`; border 1px `--input-border-strong`; text `--text-primary`; placeholder `--text-secondary` | 44px tall; full remaining width; `padding: 0 16px` (§5 `--space-4`); no icon — the shipped `2.8rem` left inset is removed; native `type="search"` clear | visually hidden `<label for>`; no `aria-label` duplication | axe `label`; contrast computed |
| | hover | fill and border unchanged | no border change — the shipped `--border-hover` would drop the boundary to 2.2:1 | — | computed border ratio ≥3:1 |
| | focus-visible | +2px `--nbcfc-primary-text` outline, 3px offset | ring outside the border, no layout shift | — | keyboard Tab; computed outline colour |
| | with value | unchanged | native clear affordance shown | `aria-live` count announces the new total | type 3 chars, read status |
| | disabled | n/a | never rendered disabled | — | — |
| Speaker select | default | same fill/border/text as search | 44px tall; native `<select>` chrome | visible or visually hidden label "Filter by speaker" | axe `label` |
| | hover | unchanged border | no inversion | — | computed |
| | focus-visible | 2px `--nbcfc-primary-text` ring, 3px offset | — | — | keyboard |
| | open / selected | same tokens | options from catalogue, alphabetised; "All speakers" first | `aria-expanded` native | open + select |
| Year select | default, hover | identical to speaker | 44px tall; rendered only when ≥2 distinct years | label "Filter by year" | DOM absence at one year; axe when present |
| | focus-visible | 2px `--nbcfc-primary-text` ring, 3px offset | — | — | keyboard |
| Clear filters | default | text `--text-secondary`; transparent fill; no border | 44px min hit box; rendered only when a filter is applied | `button` with text "Clear filters" | axe `button-name`; DOM absence when clean |
| | hover | text `--text-primary`; underline | 2px underline offset | — | computed |
| | focus-visible | 2px `--nbcfc-primary-text` ring, 3px offset | — | — | keyboard |
| | active | unchanged | no transform | — | — |
| Load more | default | transparent fill; border 1.5px `--nbcfc-primary-text`; text `--nbcfc-primary-text`; radius 999px | 44px tall; label computed `Load N more` | `button`; text is the name | axe `button-name` |
| | hover | fill `--nbcfc-primary-tint` | background only, border unchanged | — | computed |
| | focus-visible | 2px `--nbcfc-primary-text` ring, 3px offset | — | — | keyboard |
| | active | unchanged | `translateY(0)` | — | — |
| | exhausted | — | element not rendered when `visible ≥ results` | — | DOM absence |
| Card (curated) | default | fill `--card-bg`; border 1px `--card-border`; shadow tier 0 (none) | 16px radius; whole card is the link | `<a href>`; accessible name = title text | axe `link-name` |
| | hover | border `--border-hover`; shadow tier 1 `0 1px 2px rgba(0,0,0,0.4)` dark / `0 1px 2px rgba(0,0,0,0.2)` light (§6 halves light alpha) | `translateY(-4px)`; thumbnail `scale(1.04)`; 250ms / 400ms ease | — | computed transform |
| | focus-visible | 2px `--nbcfc-primary-text` ring, 3px offset | ring on the link, not the wrapper | — | keyboard Tab ×N |
| | active | unchanged | `translateY(-2px)`, 120ms ease | — | pointer |
| | visited | unchanged | card colours are tokens, not link colours | — | computed |
| Card (external) | **unused** | — | branch retained for shape only; no catalogue entry sets `external` | — | `grep -c 'external: true' src/data/sermons.js` → 0 |
| Breadcrumb link | default | text `--text-secondary` | 14px; `nav[aria-label="Breadcrumb"]` → `ol > li` | `aria-current="page"` on the last item | axe `landmark`; heading/landmark order |
| | hover | underline | — | — | — |
| | focus-visible | 2px `--nbcfc-primary-text` ring, 3px offset | — | — | keyboard |
| Watch on YouTube | default | border 1.5px `--nbcfc-primary-text`; text `--nbcfc-primary-text`; transparent fill | 44px tall; radius 999px; `target="_blank"`; `rel="noopener noreferrer"` | name "Watch on YouTube" + visually hidden " (opens in a new tab)" | axe `link-name` |
| | hover | fill `--nbcfc-primary-tint` | — | — | — |
| | active | unchanged | `translateY(0)` | — | — |
| | visited | unchanged | token colour is not link colour | — | — |
| | focus-visible | 2px `--nbcfc-primary-text` ring, 3px offset | — | — | keyboard |
| All sermons link | default | text `--nbcfc-primary-text`; underline | inline text link, 44px hit box via padding | `<a href="/sermons">All sermons</a>` | axe |
| | hover | text `--nbcfc-primary-text`; underline thickens to 2px | — | — | — |
| | active | unchanged | no transform | — | — |
| | focus-visible | 2px `--nbcfc-primary-text` ring, 3px offset | — | — | keyboard |
| Empty state | zero results | fill `--bg-secondary`; border 1px dashed `--border-color`; radius 16px; padding 32px 16px; text `--text-secondary`; button = Clear filters row | centred block; message "No sermons match those filters." + Clear button; 16px apart | not live — the result-count region announces instead | filter to zero, read `role="status"` |
| Detail not found | — | — | `notFound()`; the app's existing 404 renders | — | request an unknown id |

### 12.4 Colour — both modes, measured

Ten existing rules change on `/sermons`, and each is a defect repair:

1. `.sermons__card-date` colour → `--nbcfc-primary-text` (was `--nbcfc-primary`, 4.20:1 on the card).
2. `.sermons__card:focus-visible` outline → `2px solid var(--nbcfc-primary-text)`, offset 3px (§2's offset; was `--nbcfc-primary`).
3. `.sermons__yt-link` colour and border → `--nbcfc-primary-text` (was `--nbcfc-primary` used as text: 4.52:1 dark, 0.02 over the floor, and 3.80:1 light, a fail — §7 Don't #5).
4. `.sermons__card` border → `var(--card-border)` (was `rgba(255,255,255,0.05)`, invisible in light mode).
5. `.sermons__card:hover` shadow → tier 1 only, border → `var(--border-hover)` (was `0 16px 40px rgba(0,0,0,0.25)`, not on the §6 ladder, plus `rgba(107,190,162,0.2)`).
6. `.light .sermons__card:hover` deleted — tokens cover both modes.
7. `.light .sermons__card { background:#fff; border-color:rgba(0,0,0,0.06) }` deleted — `#fff` is forbidden by §1/§2 and the card must ship `--card-bg #fafafa`, the surface every light ratio below is measured on.
8. `.sermons__search-input` rewritten: fill `--input-bg`, border `--input-border-strong`, text `--text-primary`, placeholder `--text-secondary`, `padding: 0 16px` (the shipped `padding-left: 2.8rem` reserved an icon the toolbar does not render), `:focus-visible` outline `2px var(--nbcfc-primary-text)` offset 3px. The shipped `:focus` box-shadow and `rgba(255,255,255,0.35)` placeholder go.
9. `.light .sermons__search-input` and its `::placeholder` override deleted — that block's `rgba(69,135,135,0.35)` border measures **1.50:1** on `#f5f5f5` and its `#f0f0f0` fill is not a token.
10. `.sermons__empty` rewritten: 2px dashed `rgba(107,190,162,0.25)` → 1px dashed `var(--border-color)`; padding 64px 16px → 32px 16px; `.light .sermons__empty` deleted (its `#f5f5f5` fill is not `--bg-secondary`).

| Pair | Dark | Light | Floor |
|---|---|---|---|
| Card date `--nbcfc-primary-text` on `--card-bg` | `#6fb0b0` on `#1a1a1a` = **7.06:1** | `#3a6f6f` on `#fafafa` = **5.46:1** | 4.5 |
| Card title `--text-primary` on `--card-bg` | 17.40:1 | 16.67:1 | 4.5 |
| Card meta `--text-meta` over `--card-bg` | 6.03:1 | 5.84:1 | 4.5 |
| Input text `--text-primary` on `--input-bg` | 15.33:1 | 13.95:1 | 4.5 |
| Placeholder `--text-secondary` on `--input-bg` | 8.25:1 | 6.77:1 | 4.5 |
| Input border `--input-border-strong` vs page | 3.21:1 | 3.94:1 | 3.0 (1.4.11) |
| Focus ring `--nbcfc-primary-text` vs page | 7.59:1 | 5.23:1 | 3.0 (2.4.11) |
| Breadcrumb / body `--text-secondary` vs page | 9.44:1 | 7.28:1 | 4.5 |
| Duration badge white on `rgba(0,0,0,0.75)` | ≥ **10.37:1** worst case (over a white frame) | same | 4.5 |
| "Watch on YouTube" / "Load more" text `--nbcfc-primary-text` vs page | 7.59:1 | 5.23:1 | 4.5 |

`--text-tertiary` is **not used for text on this surface**: light mode measures
4.41:1 on `--bg-primary`, under the 4.5 floor. The breadcrumb uses
`--text-secondary`.

**Recorded exceptions, unchanged.** Thumbnail letterbox background `#111` (never
visible once the image paints; it is an image placeholder, not a surface); the
play glyph and the 30%-black hover scrim (decorative, `aria-hidden`); the 52px
play circle fill `--nbcfc-primary` (decorative over photography, no text); the
`rgba(0,0,0,0.75)` duration-badge fill (decorative scrim under white text, 10.37:1
worst case). The
card hover shadow is now tier 1, so no border-plus-full-strength-shadow pairing
remains (§6).

### 12.5 Type and spacing

| Element | Token | Notes |
|---|---|---|
| Detail H1 | `display-xl` — `clamp(2rem, 4vw, 2.75rem)`, 1.1, −0.015em, **700** | §3 token, not a new clamp |
| Detail meta row | `body-sm` 14px, `--text-meta` | date in `<time dateTime>` |
| Breadcrumb | `body-sm` 14px, `--text-secondary` | — |
| Related H2 | `display-md` — `clamp(1.25rem, 2.6vw, 1.875rem)`, 1.2, 700 | §3 token |
| Section H2 | `display-md` | existing `.sermons__section-title` class |
| Body / empty-state text | `body-md` 16px | — |
| Card title | `0.95rem` (15.2px), 700 | **recorded exception**: existing shell, unchanged in this pass |
| Card meta | `0.8rem` (12.8px) | recorded exception |
| Card date | `0.75rem` (12px) = `caption` size | matches the §3 caption step |
| Duration badge | `0.72rem` (11.52px) | **recorded exception**: an image overlay, not body copy; 10.37:1 worst case; below the 12px caption step and flagged for the next type audit |

**Measure.** The detail page has no prose block, so no `ch` measure applies. The
player and title block cap at 960px (the grid's second row at 1280), and the H1
is allowed the full width — a sermon title is a label, not a paragraph.

**Spacing.** Gaps come from §5's ladder (4 / 8 / 12 / 16 / 24 / 32). The 96px
desktop section padding is §5 `--space-24` ("outer section padding desktop"); the
56px mobile padding is §1's page rhythm and is not a §5 token, so it is used only
for section padding. No 72px value anywhere (the earlier draft's 72/72 is removed).

### 12.6 Motion

| Element | Property | Duration | Easing | Reduced motion |
|---|---|---|---|---|
| Card entrance | `opacity 0→1`, `translateY(60px)→0` (`fadeInUp`) | 0.6s | `easeOut` | duration 0, `y` 0 |
| Card stagger | transition delay per child | 0.05s | linear | stagger 0 |
| Card hover | `transform`, `border-color`, `box-shadow` | 250ms | `ease` | transform removed; colour/shadow kept |
| Thumbnail hover | `transform: scale(1.04)` | 400ms | `ease` | `scale(1)` |
| Card active | `transform: translateY(-2px)` | 120ms | `ease` | transform removed |
| Load-more append | same `fadeInUp`, keyed by id | 0.6s | `easeOut` | duration 0 |

`useReducedMotion()` is read once in the grid and drives entrance and stagger;
the CSS `@media (prefers-reduced-motion: reduce)` block removes the thumbnail
scale, the hover/active transform, and shrinks transitions to colour and shadow
only. Detail-page H1 focus is instant — no animation, no programmatic scroll.

### 12.7 Metadata and structured data

`generateMetadata` for `/sermons/[id]`:

- `title`: `${title} • NBCFC`
- `description`: `${title} — ${speaker}, ${formattedDate}. Watch the full message from New Beginnings Christian Family Church.` **Draft copy, flagged for approval.**
- `alternates.canonical`: `https://www.nbcfc.co.za/sermons/${id}`
- `openGraph`: `type: 'video.other'`, title, description, `images: [maxresdefault]`, `videos: [{ url: 'https://www.youtube.com/watch?v=${id}' }]`
- `twitter`: `summary_large_image`, same image

JSON-LD: one `VideoObject` per detail page — `name`, `description`,
`thumbnailUrl` (maxresdefault), `embedUrl`, `uploadDate` from the curated date,
`mainEntityOfPage` = canonical, serialised through `serializeJsonLd`.

`/sermons` keeps its existing `VideoObject` with the date corrected to the newest
curated entry, and gains `alternates.canonical` plus OG title/image.

Title splitting for display: strip a trailing ` | <speaker>` only when the string
ends with that exact segment **and** what remains is non-empty. Only the final
segment is removed, so a two-pipe title keeps its middle segment.

**Detail-page focus.** The H1 carries `tabIndex={-1}` and receives focus after
client-side navigation from the archive, so keyboard and screen-reader users do
not remain on the card they clicked.

### 12.8 Verification log

Filled from the built output only. An empty cell is unverified, not passed.
Measured against `npx next start -p 3100` serving the production build; the
archive is `/sermons`, the detail route is `/sermons/nf6W6D6OoAM`.

| Check | Value | Method |
|---|---|---|
| Catalogue rendered / in data | **21 cards**, identical to `src/data/sermons.js`. The count no longer varies with network state, because the route fetches nothing | DOM count `.sermons__grid a` on the built route |
| No feed items render | `XL6zCKX9LF4` ("Revival Night\| NBCFC") and the Short "Money is a magnifier! #NBCFC #Money #Sermon" are **absent** — the strings do not appear in the built HTML | `grep -c` against the prerendered route |
| No feed request | `/api/youtube` is not called from `/sermons`; zero YouTube requests originate from the route | network log on the built route |
| Filters, load more, empty state | "faith" → 1 of 21, 1 card, Load more removed; clear → 21 sermons, 12 cards, 0 filters; Load 9 more → 21 cards, button gone; zero-result → "No sermons match those filters." + 2 clear buttons | click/input events on the built route |
| Unknown id | HTTP **404**, existing app 404 document | `GET /sermons/does-not-exist` |
| JSON-LD `uploadDate` | `2026-11-08T10:00:00+02:00` (newest catalogue date) | `.next/server/app/sermons/nf6W6D6OoAM.html` |
| Detail `<title>` / `og:title` | `Sunday Celebration • NBCFC` / `Sunday Celebration` | prerendered HTML |
| Card date contrast, both modes | **7.06:1** dark (`#6fb0b0` on `#1a1a1a`), **5.46:1** light (`#3a6f6f` on `#fafafa`) | computed style + WCAG formula |
| Detail text contrast, both modes | title 18.73:1 / 15.96:1; meta 6.20:1 / 5.76:1; breadcrumb 9.43:1 / 7.31:1; buttons 7.59:1 / 5.23:1 | same |
| Card thumbnail transfer | **not re-measured this pass**; earlier pass: `hqdefault` 10,990 B / 12,127 B vs `maxresdefault` 79,648 B / 117,139 B | `PerformanceResourceTiming.decodedBodySize` |
| Grid by width (375 / 640 / 768 / 1024 / 1280 / 1536) | columns **1 / 2 / 2 / 3 / 3 / 3**; gap 16 / 24 / 24 / 24 / 24 / 24; card 327×285 / 284×261 / 348×297 / 309×275 / 368×308 / 368×308; horizontal overflow **0** at every width | `chrome-devtools` viewport emulation + `getBoundingClientRect` |
| Toolbar by width | 2 rows ≤ 767 (search, then speaker), 1 row ≥ 1024; input 44px tall at every width | same |
| Screenshots | `docs/verification/sermons-review/`: `archive-1280/375`, `archive-grid-1280/375`, `detail-1280/375` | `chrome-devtools` — the built-in browser cannot set a viewport (fixed 953px window) |
| Player | 16:9 at every width: 327×184 → 592×333 → 720×405 → 960×540; shared overlay `display: none` on the detail page | same |
| Target size | **0** interactive elements under 24×24 CSS px on either route at any width | rect scan of `a[href]`, `button`, `input`, `select` |
| Keyboard walk | search → speaker → card, each with `2px solid rgb(111,176,176)` at 3px offset; detail H1 receives focus on arrival | `press_key` + `document.activeElement` |
| Reduced motion | card `transition: none`, `prefers-reduced-motion: reduce` matched | emulated media feature |
| Console errors | **0** at both routes. One warning remains: `<link rel=preload> as="video"` is unsupported by Chrome, so the hero preload is a no-op on every route (site-wide, pre-existing) | `list_console_messages` |
| `npm run build` | **exit 0**, 120/120 static pages, `/sermons` 2.58 kB / **155 kB** first load, `/sermons/[id]` 2.64 kB / 155 kB, 21 detail pages | build log |
| Lighthouse (mobile, navigation) | accessibility **100**, best-practices **100**, SEO **100**; performance category is not emitted by either Lighthouse integration available here | `lighthouse_audit`; report in `docs/verification/sermons-review/lighthouse/` |
| axe-core | **0 critical, 0 serious**; 1 moderate `region` (site furniture — feedback tab, back-to-top — sits outside a landmark) | axe-core injected into the built route |
| LCP / CLS / INP | CLS **0.00** both routes. LCP **0.94 s** archive (375 @ Slow 4G + 4× CPU), **2.40 s** detail (375 @ Slow 4G, no CPU throttle) and **5.34 s** detail with 4× CPU throttling — the 2.5 s row is met in the plain 4G run and missed in the harsher one. Warm cache; no cold-cache run. INP **not measured** | `PerformanceObserver` with buffered entries |

**Re-measured 29–30 November 2026.** The catalogue has grown since the table
above was taken on 2 November: it now holds **23 entries**, the newest being
`-KvF5q8Ck54` ("He will be called - Wonderful Counsellor", broadcast
2026-11-29). The row figures above — "21", "1 of 21", the 2026-11-08 JSON-LD
date and "21 detail pages" — are that earlier measurement and are left as
recorded rather than edited to look current. What was re-run on the new entry
this pass is recorded here:

| Check | Value |
|---|---|
| Catalogue in data / rendered | **23** in `src/data/sermons.js`; `/sermons` renders 12 cards, "Load 11 more", 23 sermons counted |
| Newest entry on top | `-KvF5q8Ck54` first card, dated Nov 29, 2026, duration 1:45:40 |
| Detail route | `GET /sermons/-KvF5q8Ck54` → **200**, title and poster present |
| JSON-LD `uploadDate` | `2026-11-29T10:00:00+02:00` |
| Homepage latest card | poster, `2026-11-29`, headline "He will be called - Wonderful Counsellor" |
| Console | **0** errors on `/sermons`, the new detail page and `/` |

**Repairs made because verification found them.**

1. `YouTubePlayer.css` was never imported by `YouTubePlayer.tsx`, so the detail
   page rendered an un-styled 300×150 iframe at every width. The stylesheet is
   now imported by the component; the player fills its 16:9 box.
2. `.sermons__video-loading` had no rule, so the dynamically imported player
   replaced a zero-height node and shifted the page. It now reserves the same
   16:9 box.
3. Breadcrumb links measured 42×21 and 62×21. `display: inline-flex;
   min-height: 24px` on `.sermons__breadcrumb a` brings them to the 24px floor
   without changing the line.
4. `layout.tsx` shipped a manual `<link rel="manifest" href="/manifest.json">`
   alongside the one `app/manifest.ts` emits. The redirect to
   `/manifest.webmanifest` failed in Chromium (`net::ERR_FAILED`, a console
   error on every route). The manual tag is removed; one manifest link remains.

**Known, not fixed here.** The fixed feedback tab overlaps the right edge of the
sermons grid at 375–1024 (site-wide furniture, pre-existing). The header's
`as="video"` preload is dead code in Chrome. Both are outside the sermons
contract and are reported, not silently repaired.

**Specialist verdict — G1 open.** The re-validation spawn for this pass failed
(`Insufficient account funds`), so no `web-design-system` verdict covers the four
repairs above. §12 therefore stands at its last PASS (four rounds, zero defects)
plus four unreviewed deltas. G1 is **not** signed.

### 12.9 Hero — modernized

Owner's order: *modernize the hero, do not change the image, make it responsive
for all devices, remove `class="sermons__hero-eyebrow"`.* §12's earlier "no hero
geometry, type or colour changes" is superseded for the frame, type ramp,
composition, palette and the dead rules listed below; the supersession is marked
at its old location in the §12 preamble. **The image is not touched**: same
Cloudinary URL, same `fill`, same `priority`, same `sizes="100vw"`, same
`filter` and `object-position`.

This section was validated by `web-design-system`, the G1 owner. Round 1:
**BLOCK, 11/15** — untokenised hero colour and `--nbcfc-primary` used as text
against its §2 "decorative, never text" role (checks 2, 15); the H1 accent
unmeasured and un-named (check 5); the type rows missing weight, tracking and
line-height (check 6); an off-ladder radius and a `caption` mislabel (checks 10,
15). All causes were repaired and re-checked: round 2 returned **PASS, 15/15**
with zero remaining defects. **G1 is signed.** Log: §12.9.6.

#### 12.9.1 Frame and rhythm — mobile-first

| Item | Rule | Why the old value failed |
|---|---|---|
| Frame height | `min-height: min(88vh, 52rem)` then `min-height: min(88svh, 52rem)` | `height: 90vh` + `min-height: 560px` + `max-height: 900px` locked the box: at 640×375 landscape the hero was forced to 560px against a 375px viewport, so the page opened on an unscrollable-into hero. `svh` keeps the box stable while the iOS URL bar moves; the `min()` cap replaces the separate `max-height`. |
| Frame growth | content-driven — no `height`, no `max-height` | a fixed height cannot fit the content of a 320px phone and a 1536px desktop at once |
| Vertical padding | `padding-block: clamp(1rem, 4vw, 2rem) clamp(2.5rem, 6vw, 5rem)` | the shipped `padding: 5rem 0 3.5rem` at ≤768 (and `4.5rem 0 2rem` at ≤375) reserved 80px at the top for a header that is `position: sticky` and already in flow |
| Inline padding | `padding-inline: 1.5rem`, `max-width: 1200px`, `margin-inline: auto` | the body used its own `0 1.75rem` and no max-width, so the hero text did not align with `.sermons__container`. The `clamp(1.25rem, 5vw, 1.5rem)` I first shipped resolved to **20px** below 480px and did *not* align (container 24px vs hero 20px); a fixed `1.5rem` matches it exactly. Measured: `24px` on both at 1280; the hero text column is now `width − 48` at every width (**272** at 320, **327** at 375, **312** at the 360 floor — the last two match §12.2's recorded usable widths of 327 / 312) |
| Alignment | `align-content: end` on the grid | replaced `justify-content: flex-end` on a column flex box, which is what let the ≤430 stats overflow the fold |
| Short viewport | `@media (max-height: 26rem)`: `min-height: min(74vh, 52rem)` / `min(74svh, 52rem)`, tighter padding, `clamp(1.6rem, 2.2vw + 1rem, 2.4rem)` H1 | the width ramp read a landscape phone's 640px width and set 40px type in a 375px-tall frame; 88svh of 375 still overran the fold once the header's 61px is added, so the frame drops to 74svh (measured: hero 271px at 640×360, all in view) |
| Breakpoints | base, ≥1280 (two-column split), `max-height: 26rem` (short), `prefers-reduced-motion` | the hero shipped four ad-hoc blocks (1024 / 768 / 560 / 430) that overrode one another; the house set is 375 / 640 / 768 / 1024 / 1280 / 1536, and the split waits for 1280 (§12.9.2) |

#### 12.9.2 Composition

- **Body**: one column, **left-aligned at every width.** The ≤767 centred variant
  is removed — it is the "centred hero" §1 rejects, and at 375 it produced a
  four-line centred subtitle inside 327px.
- **≥1280**: `grid-template-columns: minmax(0, 1fr) auto; align-items: end` — the
  stats sit in the right column, bottom-aligned with the subtitle. This is the
  asymmetry the composition was already reaching for ("Elevation-style"): content
  lower-left, a small instrument cluster lower-right. The split waits for **1280**,
  not 1024: at 1024 it left the text column 516px and broke the H1 into three
  lines (measured), so 1024–1279 renders single-column with the stats below the
  copy. Measured columns: `961px` single at 1024, `684px 420px` from 1280 up.
- **Stats**: `grid-template-columns: repeat(2, minmax(0, 1fr))`, `width: 420px;
  max-width: 100%` **at every width.** Two cells, never one, never four-across.
  The ≤430 vertical stack and the 768–1023 `width: 100%` stretch (which made the
  strip span the full 1200px row under the text) are deleted. It is `width` (not
  `max-width`) with a `100%` cap: it holds 420px in the ≥1280 right column and
  shrinks only when the viewport is narrower than the strip.
- **Glows**: sized in `clamp()` (`clamp(280px, 40vw, 500px)` and
  `clamp(220px, 32vw, 400px)`), so they scale instead of hanging 120px off a
  375px frame.
- **Scroll hint**: only `@media (min-width: 1280px) and (min-height: 48rem) and
  (hover: hover) and (pointer: fine)`; `display: none` otherwise. The query needs
  height *and* width *and* a fine pointer: at 1280×720 (720px < 768px) there is no
  room for it under the copy and it stays off; it appears at 1280×800. Its
  `bounce-hint` keyframes are stopped under `prefers-reduced-motion: reduce` — the
  shipped rule animated it unconditionally, which is WCAG 2.2.2.
- **`@media (max-height: 26rem)`**: landscape phones and split-screen. Width-based
  type ramps read the 640px width and set 40px headings in a 375px-tall frame; the
  frame drops to `min(74vh, 52rem)` / `min(74svh, 52rem)` with reduced padding and
  `clamp(1.6rem, 2.2vw + 1rem, 2.4rem)` H1. Listed in §12.9.1 as well because it
  is the block that delivers "content above the fold" on a rotated phone.
- **Legacy overrides deleted.** Two blocks at the tail of `Sermons.css` were
  silently defeating the new frame and are gone: `@media (max-width: 375px)` set
  `.sermons__hero { padding: 4.5rem 0 2rem }` plus H1/subtitle overrides, and
  `@media (max-height: 600px) and (orientation: landscape)` set
  `.sermons__hero { min-height: unset; height: auto; padding: 5rem 0 2.5rem }` —
  the `min-height: unset` was overriding §12.9.1's `74svh` and pushed the stats
  **83px below the fold** at 640×360. Both were found by walking the CSSOM at
  640×360, not by reading the stylesheet (a source grep returns only the intended
  rules; the offenders were the last two media blocks, missed by the first sweep).
  Removing them moved 640×360 from `padTop 80px / minH 0px / hero 352px` to
  `padTop 12.8px / minH 266.4px / hero 271px`, fully above the fold.
- **Removed nodes**: `.sermons__hero-eyebrow` (the pill) and
  `.sermons__hero-eyebrow-dot`. The chip restated the route the user is already
  on, wrapped to two lines inside its own pill at 375, and carried the only
  infinite `pulse-dot` animation in the section.
- **Removed dead CSS** (no JSX consumer on `/sermons`): `.sermons__hero-actions`,
  `.sermons__hero-btn`, `.sermons__hero-btn--primary`, `.sermons__hero-btn--ghost`,
  both `:hover` rules, `.sermons__hero-btn:focus-visible`,
  `.sermons__hero-btn-icon`, `@keyframes pulse-dot`, and every responsive override
  for those selectors.
- **Retired player-modal code deleted.** `SermonPlayerModal.jsx` had **no
  importer** (grep across `src/` returns only the file itself), yet its
  `.sermons__player-backdrop` carried `z-index: 9999` — dead CSS contradicting the
  §12 preamble, which retires the in-page modal in favour of the detail page. The
  component and its whole CSS block (`.sermons__player-backdrop / -modal / -close /
  -close-icon / -embed-wrap / -iframe / -title`, `@keyframes fadeInModal`, and the
  ≤430 overrides) are removed. `.sermons__player` — the detail page's
  `YouTubePlayer` wrapper — is a different selector and stays. Prerendered routes
  drop 120 → 119.

#### 12.9.3 Type

Every hero text node, complete — size, line-height, tracking, weight, colour
token, use. Colour tokens are the hero palette (§12.9.5); none is a raw hex.

| Element | Size | Line-height | Tracking | Weight | Colour token | Use |
|---|---|---|---|---|---|---|
| H1 | `clamp(1.75rem, 3.6vw + 1.1rem, 4.25rem)` | `1.08` | `−0.02em` | `800` | `--hero-text` (`#ffffff`) | page title; `text-wrap: balance` |
| H1 accent | inherits the H1 ramp | `1.08` | `−0.02em` | `800` | `--hero-accent` (`#6fb0b0`) | second line, `display: block` |
| Subtitle | `clamp(0.9375rem, 0.35vw + 0.85rem, 1.125rem)` | `1.6` | `0` | `400` | `--hero-text-secondary` (`rgba(255,255,255,0.72)`) | one-sentence summary; `max-width: 46ch`; `text-wrap: pretty` |
| Stat number | `clamp(1.25rem, 1.2vw + 1rem, 1.75rem)` | `1` | `0` | `800` | `--hero-accent` (`#6fb0b0`) | the catalogue count |
| Stat label | `0.6875rem` (11px) | `1.2` | `0.06em` | `500` | `--hero-text-meta` (`rgba(255,255,255,0.55)`) | caption under the count; uppercase; `white-space: nowrap` |

Measured sizes: H1 29.1px at 320 (3 lines), 31.1px at 375 (2 lines), 45.2px at
768, 54.5px at 1024, 63.7px at 1280, 68px capped from 1440 up. Subtitle 14.9px at
375, 18px at 1280. The ramp is `vw + rem`, so the size never collapses on a small
phone the way `6vw` alone did (22.5px at 375).

`0.6875rem` (11px) is **not** §3's `caption` token (`0.75rem` / 12px). It is a
bespoke size for the stat cell, chosen so `NEW CONTENT` stays on one line inside
its half of the 420px strip; the two must not be conflated.

Copy is unchanged. The h1's accessible name stays `Powerful Teaching Every Week`
(the accent span keeps its leading space, which JSX would otherwise collapse
against the block node).

#### 12.9.4 Verification — measured

**Owner's order:** modernize the hero, do not change the image, responsive at all
devices, remove `class="sermons__hero-eyebrow"`. Built against the production
bundle (`npx next start -p 3100`), swept with `chrome-devtools` `emulate` at 17
viewports, screenshots in `docs/verification/sermons-hero/`.

**Frame and fold.** `fold margin` is `hero.bottom − viewport.height`; **negative
means the whole hero sits above the fold.** `overflow` is
`documentElement.scrollWidth − clientWidth`.

| Viewport | Hero h | Fold margin | H1 | Stats | Hint | Overflow |
|---|---|---|---|---|---|---|
| 320×568 | 500 | −7 | 29.1px / 3 lines | 2 col | off | 0 |
| 360×740 | 651 | −28 | 30.6px / 2 lines | 2 col | off | 0 |
| 375×667 | 587 | −19 | 31.1px / 2 lines | 2 col | off | 0 |
| 375×812 | 715 | −36 | 31.1px / 2 lines | 2 col | off | 0 |
| 390×844 | 743 | −40 | 31.6px / 2 lines | 2 col | off | 0 |
| 412×915 | 805 | −49 | 32.4px / 2 lines | 2 col | off | 0 |
| 640×360 (landscape) | 267 | −32 | 30.1px / 2 lines | 2 col | off | 0 |
| 667×375 (landscape) | 278 | −28 | 30.7px / 2 lines | 2 col | off | 0 |
| 768×1024 | 832 | −123 | 45.2px / 2 lines | 2 col | off | 0 |
| 834×1112 | 832 | −211 | 47.6px / 2 lines | 2 col | off | 0 |
| 1024×768 | 676 | −23 | 54.5px / 2 lines | 2 col | off | 0 |
| 1280×720 | 634 | −17 | 63.7px / 2 lines | 2 col | off (< 48rem) | 0 |
| 1280×800 | 704 | −27 | 63.7px / 2 lines | 2 col | on, 11px clear | 0 |
| 1366×768 | 676 | −23 | 66.8px / 2 lines | 2 col | on, 16px clear | 0 |
| 1440×900 | 792 | −39 | 68px / 2 lines | 2 col | on, 15px clear | 0 |
| 1536×864 | 760 | −35 | 68px / 2 lines | 2 col | on, 17px clear | 0 |
| 1920×1080 | 832 | −179 | 68px / 2 lines | 2 col | on, 16px clear | 0 |

Horizontal overflow is **0 at all 17 viewports**; the strip is **2 columns at all
17**, and **0 of 34 stat cells clip** (`scrollWidth > clientWidth + 1`). Before
this pass, 640×360 put the stats 83px below the fold and reserved 80px at the top
(the deleted landscape override — §12.9.2).

**Contrast — sampled from rendered pixels**, not from the token. PNG captured at
1280×900 DPR 1, darkest 10% of each element's rect taken as the backdrop, declared
text colour composited over it, and cross-checked against the 99th percentile of
the rendered glyphs (the two agree to ≤0.1).

| Role | Token | Sampled backdrop | Ratio | Floor | Verdict |
|---|---|---|---|---|---|
| H1 | `--hero-text` `#ffffff` | `rgb(0,6,11)` | **20.4:1** | 3:1 (large) | pass |
| H1 accent | `--hero-accent` `#6fb0b0` | `rgb(0,4,8)` | **8.3:1** | 3:1 (large) | pass |
| Subtitle | `--hero-text-secondary` `rgba(255,255,255,0.72)` | `rgb(0,1,1)` | **10.5:1** | 4.5:1 | pass |
| Stat number | `--hero-accent` `#6fb0b0` | `rgb(14,16,18)` | **7.7:1** | 3:1 (28px / 800) | pass |
| Stat label | `--hero-text-meta` `rgba(255,255,255,0.55)` | `rgb(13,18,22)` | **6.2:1** | 4.5:1 (11px) | pass |

Every ratio is read against the *lighter* translucent stats-strip backdrop; the
raw gradient beneath is darker, so each figure is the conservative worst case.

**The accent changed colour, and it is stronger for it.** It shipped as
`--nbcfc-primary` `#458787`, which the G1 validator failed (check 15): §2 and §7
Don't #5 permit `#458787` **decorative only, never text**. It is now
`--hero-accent` `#6fb0b0` — the value §2 already uses for teal *text*. Measured
contrast rose **4.6 → 8.3:1** on the H1 accent and **4.6 → 7.7:1** on the stat
number. This is a deliberate, visible colour change inside the modernization
order, and the one delta to look for against pre-fix screenshots.

**Screenshots.** `hero-320.jpeg`, `hero-375.jpeg`, `hero-640x375.jpeg`,
`hero-1024.jpeg`, `hero-1280.jpeg`, `hero-1536.jpeg` in
`docs/verification/sermons-hero/`, plus `contrast-1280.png` (the contrast capture).

**Image untouched.** `naturalWidth 1920 × naturalHeight 1080` at 1280
(`currentSrc` `…/w_1920,q_80,dpr_auto/608538939_…jpg`), `filter: brightness(0.35)
saturate(1.2)`, `object-position: 50% 25%` — same Cloudinary URL, `fill`,
`priority` and `sizes="100vw"` as before this pass.

**Build.** `npm run build` exit 0, **119/119** pages, `/sermons` 2.55 kB / 155 kB
first load. Console: 0 errors (the site-wide `preload as="video"` warning only).

#### 12.9.5 Hero palette — mode-invariant photographic surface

The hero sits on a fixed photograph. The mode-aware `--text-*` tokens flip to
dark ink under `.light` and would vanish against the image, so this surface
declares its own palette **once** — the same reasoned exception §2 already grants
the homepage poster surface. It is the hero's answer to G1 check 2 ("every colour
has a semantic name and a role"), and it scopes the §12 preamble line "no fixed
palette" to everything **except** this declared block.

Originally declared on `.sermons__hero` in `Sermons.css`. No rule in the hero
block below that declaration uses a raw colour.

> **Moved by §13.** The block is now declared on every hero root in
> `src/styles/page-hero.css`. The family surface is wider than one route and was
> otherwise re-declaring these same numbers as un-named literals, which is the
> defect §12.9.5 exists to prevent. Values are unchanged except the two noted
> under the table. `/sermons` now consumes the shared block instead of owning a
> private copy.

| Token | Value | Role | Measured |
|---|---|---|---|
| `--hero-backing` | `#000` | the surface behind the photo; keeps the partial-opacity photo theme-invariant | n/a |
| `--hero-text` | `#ffffff` | H1 | 20.4:1 |
| `--hero-text-secondary` | `rgba(255,255,255,0.88)` | subtitle | 14.39:1 (§13.9) |
| `--hero-text-meta` | `rgba(255,255,255,0.55)` | stat label | 6.2:1 |
| `--hero-accent` | `#6fb0b0` | H1 accent line, stat number | 7.28–8.48:1 (§13.9) |
| `--hero-scroll-text` | `rgba(255,255,255,0.55)` | scroll-hint label (decorative, `aria-hidden`) | n/a |
| `--hero-scroll-bar` | `rgba(111,176,176,0.6)` | scroll-hint tick | n/a |
| `--hero-scrim-soft` | `rgba(0,0,0,0.2)` | gradient top stop | n/a |
| `--hero-scrim-mid` | `rgba(0,0,0,0.5)` | gradient mid stop | n/a |
| `--hero-scrim-strong` | `rgba(0,0,0,0.88)` | gradient bottom stop — the backdrop every ratio above is read against | n/a |
| `--hero-glow` | `rgba(69,135,135,0.18)` | decorative top-left glow | n/a |
| `--hero-glow-soft` | `rgba(69,135,135,0.14)` | decorative bottom-right glow | n/a |
| `--hero-rule` | `rgba(255,255,255,0.12)` | stats-strip border | 3:1 non-text |
| `--hero-cell-rule` | `rgba(255,255,255,0.1)` | divider between the two stat cells | 3:1 non-text |
| `--hero-glass` | `rgba(255,255,255,0.05)` | stats-strip fill | n/a |

**Two values were corrected when the block moved, so that one role reads one way:**

- `--hero-text-secondary` was recorded as `rgba(255,255,255,0.72)` at 10.5:1 and
  was consumed by nothing. Once §13 joined this hero to the family shell, the
  shipped subtitle became `.page-hero__subtitle` at `0.88`, measured **14.39:1**
  at 375. The token now carries the value that actually renders, and the family
  consumes it.
- `--hero-scroll-text` was recorded as `0.4`; the shipped declaration was
  `0.55`. The table now matches the code.

`--hero-backing` is new and is the one addition: the §13 black backing had no
name. Everything else in this table existed and was carried over unchanged.

The glows and scrim are `--nbcfc-primary`-family values used **decoratively** —
that token's §2 role. The accent is the *text* teal and is **mode-invariant**:
`--nbcfc-primary-text` (§2) is authored per mode (`#6fb0b0` dark / `#3a6f6f`
light) and must never be used as hero text — see §13.4. Radius uses
`--radius-card` (16px, §5 ladder), replacing the off-ladder `18px` the validator
flagged.

#### 12.9.6 Validation log — G1

| Round | Verdict | Findings |
|---|---|---|
| 1 | **BLOCK — 11/15** | Checks 2, 5, 6, 15 failed. Defects: `--nbcfc-primary` used as text; H1 accent unmeasured; type rows missing weight/tracking/line-height; undeclared hex and raw colours; ambiguous token value (`#6bbea2` fallback ≠ `#458787`); off-ladder 18px radius; `caption` mislabel; §12.2 ↔ §12.9.1 padding conflict; fixed palette vs §12 "no fixed palette". |
| 2 | **PASS — 15/15**, zero remaining defects | Every repair verified against source: accent `#6fb0b0` via `--hero-accent` (no `--nbcfc-primary`-as-text in the hero); 14 palette tokens = 14 declarations, raw colour only inside that block; §12.9.3 seven columns × five rows matching CSS to the digit; `padding-inline: 1.5rem` = container 24px; `--radius-card`; stats `width: 420px; max-width: 100%`; `SermonPlayerModal.jsx` deleted with zero `player-backdrop` / `player-modal` matches. Contrast re-derived independently and held (accent 8.24, stat number 7.72). |

**G1 is signed** on the round-2 PASS, for the Sermons hero as it stood before consolidation.

**Superseded by §13.** §12.9.5's palette block no longer lives on `.sermons__hero`; it was promoted to the shared family in `src/styles/page-hero.css` when that hero joined the shell, because §13's surface is wider and was re-declaring the same numbers as raw literals. §12.9.5 below is retained as the **record of the values and their first measurement**, with the promotion noted in place. §12.9's shell and type declarations are likewise superseded by §13.

What §12.9 still owns outright, because nothing else uses it: the **stats strip** (`--hero-glass`, `--hero-rule`, `--hero-cell-rule`), the two **decorative glows**, and the **scroll hint** (`--hero-scroll-text`, `--hero-scroll-bar`). Those tokens are still consumed only by `.sermons__hero*` rules.

---

## 13. Page Hero — the shared inner-page shell

**Status: implemented, visually verified, contrast measured on painted pixels across all 11 routes in both themes. G1 was BLOCKed at 13/15 in round 1 and the causes were fixed; the round-2 verdict is recorded in §13.10.**

### 13.1 The problem, measured

Every inner page had grown its own hero. Measured on the live build at 1280×900 before consolidation:

| Route | Hero class | Height | H1 | Typeface |
|---|---|---|---|---|
| `/easter` | `easter-hero` | 100% | 72px | Montserrat |
| `/nbcfc-cares` | `nbcfc-cares__hero` | 92% | 68px | Montserrat |
| `/about` | `about__hero` | **90%** | **77px** | Montserrat 800 |
| `/giving` | `giving__hero` | 90% | 64px | Montserrat |
| `/visit` | `visit__hero` | 90% | 72px | Montserrat |
| `/about/story` | `our-story__hero` | 90% | 72px | Montserrat |
| `/resources` | `res-hero` | 90% | 64px | Montserrat **900** |
| `/supernatural-bible-institute` | `sbi__hero` | 90% | 56px | Soccer League College |
| `/sermons` | `sermons__hero` | 88% | 64px | Montserrat |
| `/youth` | `youth-418__hero` | 88% | **144px** | Outfit |
| `/groups` | `groups__hero` | 86% | 77px | **Poppins** |
| `/baptism` | `baptism__hero` | 82% | 56px | Montserrat |
| `/new-building-project` | `building__hero` | 70% | 72px | **Oswald** |
| `/events` | `events__hero` | 69% | 64px | Montserrat |
| `/kids` | `kids-hero-section` | 59% | 88px | LegoThick |
| `/locations` | `locations__hero` | 54% | **32px** | Montserrat |
| `/contact` | `contact__hero` | **52%** | 58px | Montserrat |

Heights ran 47%–100%. Titles ran 32px–144px across six typefaces. `NewBuilding` set its title in all-caps Oswald; `Groups` in Poppins; `Resources` at weight 900 with `-0.03em` tracking.

They were also **three different idioms**, not one design with drift:

1. **Full-bleed photo stage, text bottom-left** — About, Giving, OurStory, Visit, SBI, Resources, Contact.
2. **Photo stage, divergent geometry** — Baptism, NewBuilding, Groups, Events, Sermons, NextSteps, Easter, Youth.
3. **No full-bleed photo** — nbcfc-cares (solid split), Groups (solid split), Pastors and Locations (typographic mastheads), Kids (LEGO theme).

Idiom 3 cannot inherit a shell that assumes a background photo. Converting it is a design decision, not a normalisation, so those routes are out of scope by construction and the reason is recorded per route in §13.7.

### 13.2 The shell — single source of truth

`src/styles/page-hero.css`, imported from `src/styles/global.css` immediately after `nbcfc.scss`. Class contract:

| Class | Role |
|---|---|
| `.page-hero` | the frame — height ladder, bottom-anchored flex, black backing |
| `.page-hero__bg` | absolute background container (`inset: 0`, `z-index: 1`) |
| `.page-hero__media` | the photo/video fill. `object-fit: cover`; **no** `object-position` |
| `.page-hero__overlay` | the scrim (`z-index: 2`) |
| `.page-hero__content` | the content row (`z-index: 3`) |
| `.page-hero__text` | `flex: 1 1 auto; min-width: 0` — the copy column |
| `.page-hero__title` | H1 |
| `.page-hero__accent` | the contrasting second line, `display: block` |
| `.page-hero__subtitle` | body copy |
| `.page-hero__cta` | the action group |

Frame, read off the shipped About hero — every value below is a copy, not an invention:

```css
.page-hero {
  position: relative;
  height: 90vh; height: 90dvh;
  min-height: 560px; max-height: 900px;
  display: flex; align-items: flex-end; justify-content: center;
  overflow: hidden;
  padding: 0 0 clamp(3rem, 8vw, 5rem);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
  box-sizing: border-box;
  background-color: var(--hero-backing);
}
```

#### 13.2.1 Palette

The hero is a photographic surface, so `--text-*` (§2) cannot be used on it:
those tokens flip to dark ink under `.light` and would vanish into the photo.
The surface declares its own palette — the same reasoned exception §2 grants the
homepage poster surface, and the same block §12.9.5 declared route-scoped. It is
declared here so one role has one value across all eleven routes.

| Token | Value | Role |
|---|---|---|
| `--hero-backing` | `#000` | the surface behind the photo; makes a partial-opacity photo theme-invariant |
| `--hero-text` | `#ffffff` | H1, and the content wrapper's inherited colour |
| `--hero-text-secondary` | `rgba(255,255,255,0.88)` | subtitle |
| `--hero-text-meta` | `rgba(255,255,255,0.55)` | stat label (`/sermons`) |
| `--hero-accent` | `#6fb0b0` | H1 accent line, stat number |
| `--hero-scrim-soft` / `-mid` / `-strong` | `rgba(0,0,0,0.08 / 0.30 / 0.68)` | the three-stop scrim — lightened on client direction, §13.11 |
| `--hero-scroll-text` / `-bar` | `rgba(255,255,255,0.55)` / `rgba(111,176,176,0.6)` | scroll hint (`/sermons`, decorative, `aria-hidden`) |
| `--hero-glow` / `-glow-soft` | `rgba(69,135,135,0.18 / 0.14)` | decorative glows (`/sermons`) |
| `--hero-rule` / `-cell-rule` / `-glass` | `rgba(255,255,255,0.12 / 0.1 / 0.05)` | stats-strip border, divider, fill (`/sermons`) |

Declared on `.page-hero, .about__hero, .giving__hero, .our-story__hero,
.visit__hero` — every hero root, including the four canonical heroes that are
older than the shell. No rule in `page-hero.css` uses a raw colour outside this
block. The full table with per-token contrast is §12.9.5.

**The accent is the one place this matters most.** `--nbcfc-primary-text` (§2) is
authored per mode — `#6fb0b0` dark, `#3a6f6f` light. Using it as hero text made
one hero's accent follow the theme while the surface did not, and dropped the
accent to **3.15:1** on `/sermons` and **3.63:1** on `/events` in light mode,
against a 3:1 large-text floor. `--hero-accent` is `#6fb0b0` in both modes, and
now measures **7.28–8.48:1** (§13.9).

### 13.3 Composition

| | 375 | 1280 |
|---|---|---|
| Height | `90dvh`, `min-height: 400px` | `90dvh`, 560–900px |
| Text anchor | centred, single column | `flex-end`, left |
| Content | `flex-direction: column; align-items: center; text-align: center` | `row`, `space-between`, `align-items: flex-end`, `text-align: left` |
| Bottom inset | `2.5rem` | `clamp(3rem, 8vw, 5rem)` |
| CTA | full width, centred | right-hand side, `flex-shrink: 0` |

The measured reflow ladder, and the reason the bottom inset is preserved at every step:

| Query | Height | `min-height` | `padding-block` |
|---|---|---|---|
| base | `90dvh` | 560px | `0 0 clamp(3rem,8vw,5rem)` |
| `≤768` | `80dvh` | 480px | `4.5rem clamp(2.25rem,6vw,3rem)` |
| `≤600` | `85dvh` | 460px | `4rem clamp(2rem,7vw,2.5rem)` |
| `≤430` | `88dvh` | 440px | `4rem 2.5rem` |
| `≤375` | `90dvh` | 400px | *(inherited)* |
| `max-height: 580px` + landscape | `auto` | `unset` | `5rem 3rem` |

Two defects were fixed in the reference while lifting it:

- **Bottom inset collapsed to 0 between 431px and 768px.** The reference set `padding: 4.5rem 0` at `≤768`, which zeroes the bottom inset — text sat flush against the hero edge. The shared ladder preserves a bottom inset at every step while reproducing the reference's exact values at 375 (`90dvh`, `min-height: 400px`, `4rem 0 2.5rem`) and 1280.
- **The `padding` shorthand zeroed the safe-area insets.** `padding-block`, not `padding`, is used in every reflow query so `env(safe-area-inset-*)` survives the cascade.

### 13.4 Type

**Family:** Montserrat 800, `letter-spacing: -0.02em`, `line-height: 1.1`, colour `var(--hero-text)`, `text-shadow: 0 4px 24px rgba(0,0,0,0.4)`. Subtitle Poppins 400, `line-height: 1.65`, colour `var(--hero-text-secondary)` (`rgba(255,255,255,0.88)`), `text-shadow: 0 2px 8px rgba(0,0,0,0.3)`, `max-width: 40rem`.

The `max-width` on the subtitle is a *measure*, not a box: heroes with no right-hand CTA (Contact, Sermons) would otherwise run a 1200px line of body copy.

**The accent line is `var(--hero-accent)`, never `var(--nbcfc-primary-text)`.** §2 authors that token per mode — `#6fb0b0` dark, `#3a6f6f` light — so using it as hero text made the accent follow the theme while the surface did not, and measured 3.15:1 on `/sermons`, 3.63:1 on `/events` and 3.47:1 on `/about` in light mode. The hero accent is `#6fb0b0` in both modes and measures 7.28–8.48:1 (§13.9). Three rules use it: `.page-hero__accent`, `.sermons__hero-stat-number` and `.about__title-accent` — and because all three read the same token, they can no longer disagree. The `/about` rule was the last one migrated, and it is the one that matters most: it sits on the reference hero the whole family is defined against.

**Title size is per headline.** The family default is About's clamp — `clamp(1.85rem, 6vw, 5rem)`. Three pre-existing canonical routes keep their own tuned clamps, because a photograph-driven clamp on a four-letter word reads sparse:

| Route | Title clamp | 1280 | 375 | Basis |
|---|---|---|---|---|
| `/about` + all converted routes | `clamp(1.85rem, 6vw, 5rem)` | 76.8px | 32px | family default |
| `/giving` | `clamp(2.25rem, 5vw, 4rem)` | 64px | 33.75px | tuned |
| `/visit` | `clamp(2.8rem, 6vw, 4.5rem)` | 72px | 37.5px | tuned |
| `/about/story` | `clamp(2.8rem, 6vw, 4.5rem)` | 72px | 44.8px | tuned |

**The mobile ramp is load-bearing.** A single clamp cannot match the reference: at 375px the base term resolves to 29.6px where the reference renders 32px, and at 430px 29.6px against 35.2px. The shared layer therefore carries the reference's own four steps, which reproduce it to the pixel:

| Query | Title | Subtitle |
|---|---|---|
| `≤768` | `clamp(1.75rem, 7vw, 3rem)` | `clamp(0.9rem, 2.5vw, 1.08rem)` |
| `≤600` | `clamp(1.6rem, 8.5vw, 2.5rem)` | — |
| `≤430` | `clamp(1.5rem, 9vw, 2.2rem)` | `0.875rem` |
| `≤375` | `clamp(1.42rem, 9.5vw, 2rem)` | — |

Measured result — converted routes now match the reference at every step:

| Width | `/about` | converted routes |
|---|---|---|
| 1280 | 77px | 77px |
| 768 | 48px | 48px |
| 430 | 35px | 35px |
| 375 | 32px | 32px |

### 13.5 Photo treatment

`object-fit: cover`, and the family band for `opacity` is **0.50–0.55**: About **0.50**, Our Story **0.52**, the other nine **0.55**. This is the post-§13.11 band; the pre-revision band was 0.35–0.40 (About 0.35, OurStory 0.38, the rest 0.40). The band and the scrim move together — see §13.11 for why neither is safe to change alone.

`object-position` is deliberately **not** set in the shared layer — framing is per-photo art direction and legitimately varies centre 10% (Visit) → centre 25% (About) → centre 30% (Giving, OurStory, Resources).

**Where the opacity lives matters.** A hero with both a poster and a video must put the opacity on a shared layer, never on each medium: set per-medium, the video falls to 0.40 as well and can no longer cover the poster, so both frames show through as a visible double exposure. `/resources` is the worked example — it was caught in exactly that state during verification and restructured to a single `.res-hero__layer` carrying the family opacity (now 0.55).

### 13.6 Theme invariance — the black backing

The photo is a partial-opacity layer, so it composites over whatever is behind it. Behind it is the hero element. Left transparent, that is the **page** background — `#f5f5f5` in light mode — and the hero washed out to near-white. About was affected too: the defect was latent in the reference, not introduced by consolidation.

The fix is `background-color: var(--hero-backing)` on the hero root, applied to `.page-hero` and to each pre-existing canonical hero (`.about__hero`, `.giving__hero`, `.our-story__hero`, `.visit__hero`). The token is declared with the rest of the palette in `page-hero.css` so the value has one owner. Dark-mode page background is `#121212`, so dark mode is visually unchanged; light mode now renders the photographic surface identically.

One other backing value existed and is gone: `.building__hero-bg` carried a raw navy `#0f172a` under its own 0.40 opacity. The photo is opaque and covers, so it was never visible — it is now `var(--hero-backing)`, which removes the only second backing value in the family.

### 13.7 Scope

**Converted — 7 routes** (Baptism, NewBuilding, Events, Contact, Sermons, Resources, New Believers). Each carries the shell classes, and its superseded declarations were removed from its own stylesheet so the shared layer is the only source.

**Already canonical — 4 routes** (About, Giving, Visit, OurStory). They were the reference and the reference's peers: they take the shared palette and backing, and keep their own shell geometry and tuned title clamps.

**Excluded — 15 route names across 11 rows**, with the reason stated per route. Three reasons, and they are kept apart because they call for different futures:

*Reason 1 — held back by the client's direction.* Photo heroes that could inherit the shell, excluded on instruction. These are not defects and are not candidates for conversion without a new instruction.

| Route | Hero class |
|---|---|
| `/supernatural-bible-institute` | `sbi__hero` — video surface (`/sbi-hero.mp4`) |
| `/kids` | `kids-hero-section` — LEGO-themed split |
| `/youth` | `youth-418__hero` — campaign masthead |
| `/nbcfc-cares` | `nbcfc-cares__hero` — solid two-column split |
| `/worship` | `worship-modern-hero` |

Growth Track (`/growth-track`, `/next-steps`) was converted to the shared `page-hero` shell, keeping only a route-scoped silent background loop. It is no longer held back.

*Reason 2 — no full-bleed photo stage to inherit.* Converting these would be a redesign, not a normalisation: there is nothing for the shell to be the shell *of*.

| Route | Hero class | What it actually is |
|---|---|---|
| `/groups`, `/small-groups` | `groups__hero` | solid two-column split with a poster |
| `/about/pastors` | `pastor-hero` | typographic masthead |
| `/locations` | `locations__hero` | typographic masthead |
| `/easter` | `easter-hero` | embedded YouTube frame, no photo |

*Reason 3 — bespoke campaign landings.* Purpose-built art direction and type; the shell would destroy the thing that makes them work.

| Route | Note |
|---|---|
| `/heartbeat-conference-promo`, `/promo`, `/resources/series/*`, `/survey` | own branded composition, own type, own CTA idiom |

A note on counting: an earlier revision said "9 routes" over a table that named 15, and described two reasons while its own last row was a third. The list was right and the arithmetic was not. Counting *rows* gives 11 because three rows state two or more routes; counting *route names* gives 15. This section now names both.

`/resources` and `/new-believers` were initially recorded as already canonical on a single-width measurement. That was wrong: both diverge sharply below 1024 — `/resources` fell to a 325px banner at 375px against the family's 731px, and `/new-believers` capped at 62% with a portrait `aspect-ratio: 3/4` frame. Both are photo heroes not held back by direction, so they are in scope and were converted.

### 13.8 Subordinate differences deliberately retained

These are documented, not overlooked:

- **Button skins stay per page.** Baptism's primary CTA is a teal fill; About's is white. The CTA *container* is unified (`gap: 1rem`, `flex-shrink: 0`, right-aligned at ≥768, full-width and centred below); the button appearance is not.
- **Three tuned title clamps** (§13.4) on the pre-existing canonical routes.
- **`Sermons` stats panel does not carry `page-hero__cta`.** It is a two-column grid and `page-hero__cta` sets `display: flex`; forcing it would be a source-order fight over a component that is not a CTA group.
- **The Sermons scroll hint stays absolutely positioned** and `aria-hidden`. The flex shell is safe because the hint is out of flow.

### 13.9 Verification log — measured

Every number below was read off the production build (`next build` + `next start`
on port 3100), not off the stylesheets.

**Geometry.** Eight of the eleven unified routes take the family default title
clamp; three keep their own, as §13.4 records.

| Width | Height | `align-items` | H1 (family default, 8 routes) | Subtitle | Subtitle measure | Backing |
|---|---|---|---|---|---|---|
| 1280 | 90% | `flex-end` | 76.8px / 800 / −1.536px | 19.2px | 640px | `#000` |
| 768 | 80% | `flex-end` | 48px / 800 / −0.96px | 17.28px | 640px | `#000` |
| 430 | 88% | `flex-end` | 35.2px / 800 / −0.704px | 14px | 640px | `#000` |
| 375 | 90% | `flex-end` | 32px / 800 / −0.64px | 14px | 640px | `#000` |

Per-route H1, measured live at both ends of the range:

| Route | 1280 | 375 | Basis |
|---|---|---|---|
| `/about` | 76.8px | 32px | family default |
| `/baptism` | 76.8px | 32px | family default |
| `/new-building-project` | 76.8px | 32px | family default |
| `/events` | 76.8px | 32px | family default |
| `/contact` | 76.8px | 32px | family default |
| `/sermons` | 76.8px | 32px | family default |
| `/resources` | 76.8px | 32px | family default |
| `/new-believers` | 76.8px | 32px | family default |
| `/giving` | 64px | **33.75px** | tuned (§13.4) |
| `/visit` | 72px | **37.5px** | tuned (§13.4) |
| `/about/story` | 72px | **44.8px** | tuned (§13.4) |

That last group is the reason this table is per-route rather than per-shell: an
earlier revision captioned a single "11 unified routes" table whose H1 column
was true for eight of them. Both numbers are correct; they describe different
sets.

**Contrast** — measured on painted pixels via `scripts/pixel-contrast.mjs`: the
page is screenshotted twice, once normally for the text geometry and once with
every glyph forced transparent, which yields a background plate. A rectangle
sampled on the plate under a text node is the true composited background for
that node — gradient, photograph and opacity included — with text-shadow
removed, so the reading is text-against-photo and not text-against-its-own
shadow.

All eleven routes, both ends of the range:

| Route | 1280 h1 (3:1) | 1280 sub (4.5:1) | 375 h1 (3:1) | 375 sub (4.5:1) |
|---|---|---|---|---|
| `/about` | 20.11 | 15.74 | 19.78 | 15.61 |
| `/giving` | 18.17 | 13.96 | 16.82 | 14.14 |
| `/visit` | 17.31 | 14.47 | 17.11 | 13.96 |
| `/about/story` | 19.27 | 15.33 | 18.71 | 15.38 |
| `/resources` | 17.02 | 15.10 | 18.92 | 15.39 |
| `/baptism` | 17.93 | 14.83 | 16.39 | 14.07 |
| `/new-building-project` | 19.71 | 15.49 | 18.71 | 15.25 |
| `/events` | 20.59 | 15.97 | 20.39 | 15.90 |
| `/contact` | 17.90 | 15.53 | 19.15 | 15.04 |
| `/sermons` | 18.93 | 15.57 | 17.23 | 14.39 |
| `/new-believers` | 18.52 | — | 19.68 | — |

Worst body-text pair across the set is **13.96:1** against a 4.5:1 floor — more
than three times the requirement. Nothing sampled failed.

> **This table describes the pre-revision tone.** The scrim was lightened and the
> photo opacity raised on client direction; §13.11 is the current measurement,
> and its floor is 5.35:1. The table above is retained as the record of the pass
> that shipped the consolidated shell, and its figures are not the current
> surface.

**The accent, both themes.** Three heroes carry an accent line — `/about`
("Christian Family Church"), `/sermons` ("*Every Week*") and `/events` ("at
NBCFC"). This is the row that caught a real defect twice: the accent was
`var(--nbcfc-primary-text)`, which §2 authors per mode, so it followed the theme
while the surface did not. `/sermons` and `/events` were migrated first;
`/about` — the reference hero itself — was still off-token until round 2 of G1
found it.

| Route | Width | Dark | Light | Floor | Verdict |
|---|---|---|---|---|---|
| `/about` | 1280 | 8.15 | 8.15 | 3 | PASS |
| `/about` | 375 | 8.01 | 8.01 | 3 | PASS |
| `/sermons` | 1280 | 7.83 | 7.83 | 3 | PASS |
| `/sermons` | 375 | 7.28 | 7.28 | 3 | PASS |
| `/events` | 1280 | 8.48 | 8.48 | 3 | PASS |
| `/events` | 375 | 8.39 | 8.39 | 3 | PASS |

Dark and light are identical to two decimals because both sides of the pair are
now mode-invariant: `--hero-accent` is `#6fb0b0` in both modes, and the backing,
photograph and scrim are too. Before the fixes the light-mode accent measured
**3.15:1** on `/sermons`, **3.63:1** on `/events` and **3.47:1 at 375 / 3.53:1 at
1280** on `/about` — all above the 3:1 floor, so none was a contrast failure, but
each made one glyph on a theme-invariant surface change with the theme. Plates:
`docs/verification/heroes/plate6about-accent-<theme>-<width>.png`.

**Light mode.** Page background `#f5f5f5` on every route with the hero backed by
`rgb(0,0,0)`; the photographic surface composites identically and does not wash
out. Checked by measurement on all eleven and visually on the eight that carry a
photo at 1280.

**Captures.** Four families are committed as evidence, all in
`docs/verification/heroes/`: `plate5-<route>-<width>.png` and
`plate5light-sermons|events-<width>.png` — background plates for the contrast
table in this section; `plate6about-accent-<theme>-<width>.png` — the both-theme
`/about` accent plates; and `lcp-<route>-<width>.png` — the post-LCP-work
rendered state at 1280 and 375.

The intermediate rounds are **not** committed: early plates (`plate2*`,
`plate3*`, `plate4*`), pre-consolidation frames (`before*`) and rendered-state
frames (`after*`, `afterv2*`, `final*`, `final2*`, `light*`, `lightv2*`,
`audit*`). They are roughly 90 MB of working captures; `.gitignore` carries the
reasoning. They were taken and read — they are simply not evidence this document
tables against, and unlike the `docs/verification/contrast/` plates no script
reproduces them, so the cited four families above are the only pixel evidence
that exists and are committed for that reason.

**Accessibility sweep.** All 32 routes run through `scripts/lh-a11y-batch.sh`.
The four routes the image fix touched (`/about`, `/giving`, `/visit`,
`/new-building-project`) were each re-run against the build that route actually
ships on, after that build — `/about` and `/new-building-project` on the final
rebuild, `/giving` and `/visit` on the one immediately preceding it, which those
two are unchanged by. All 32 JSONs score `accessibility: 1.0` with zero failing
audits.

#### 13.9.1 Performance budgets — measured, and failing

The church standard sets two budgets that override the global floor:
**first-load JS < 120 KB gzip** and **LCP < 2.5 s on throttled 4G**. Neither had
evidence in this repo before this pass: the accessibility sweep writes
`--only-categories=accessibility` JSON, which contains no LCP audit at all.
`scripts/lh-perf-batch.sh` was written to produce it, and
`docs/verification/lh-perf/<route>.json` is the result. Every number below is a
Lighthouse 13.6.0 mobile-preset run (simulated 4G: 150 ms RTT / 1.6 Mbps, 4×
CPU) against `next build` + `next start` — not a dev server.

**First-load JS.** Two metrics are reported, because they measure different
things and only one of them is the framework's own accounting:

- **Next's "First Load JS"** — the route chunk plus shared chunks, gzip, as
  printed by `next build`. Artifact: `docs/verification/perf/build-output.txt`.
  Shared baseline is **103 KB**.
- **Wire gzip of the document's initial `<script src>` set** — every chunk the
  browser actually downloads before the route is interactive, gzipped from the
  built files on disk. Artifact: `docs/verification/perf/js-budget.csv`,
  produced by `scripts/js-budget.mjs`.

The second is the number the budget is really about, and it is **54.6–59.5 KB**
higher than the first, because Next's figure does not count every chunk the app
router emits. Reporting only the framework number would flatter the site.

| Route | Next First Load JS | Wire gzip | vs 120 KB |
|---|---|---|---|
| `/baptism` | 108 KB | 167.5 KB | **BREACH** |
| `/new-believers` | 111 KB | 167.5 KB | **BREACH** |
| `/about` | 144 KB | 203.2 KB | **BREACH** |
| `/contact` | 145 KB | 203.9 KB | **BREACH** |
| `/giving` | 146 KB | 204.7 KB | **BREACH** |
| `/visit` | 150 KB | 209.0 KB | **BREACH** |
| `/about/story` | 152 KB | 206.8 KB | **BREACH** |
| `/new-building-project` | 152 KB | 207.3 KB | **BREACH** |
| `/sermons` | 154 KB | 209.3 KB | **BREACH** |
| `/resources` | 159 KB | 213.6 KB | **BREACH** |
| `/events` | 163 KB | 218.5 KB | **BREACH** |

By the framework metric **9 of 11** breach 120 KB; by the wire metric **11 of
11** do. Two routes pass the framework metric at 108 and 111 KB and still ship
167.5 KB over the wire, which is exactly why both columns are published. Under
either metric the church budget is breached and G3's looser 170 KB ceiling is
also breached on the wire.

This pass added **zero JavaScript** — it is stylesheet consolidation plus image
URL rewrites. The JS breach is pre-existing and is not attributable to the hero
work. Reducing it means changing what the routes ship (framer-motion, chart and
player bundles), which is a separate decision and a separate risk.

**LCP.** Measured twice: before any image work, and after one fix pass.

The first run found all 11 routes failing, worst `/about` at **22.689 s** against
a 2.5 s budget. The cause was delivery, not design: hero photographs shipped as
raw Cloudinary delivery URLs with no transform segment, so a phone downloaded the
upload at full size. `/about` requested a single **3667 KB** image; the page
total was 4323 KB. Observed (unthrottled) LCP on that route was 770 ms, which
proves the markup and render path were sound — only the bytes were wrong.

The fix was one pass, delivered through `src/lib/hero-image.js`: transform
parameters (`f_auto,q_auto:good,c_limit,w_*`), a responsive `srcSet`, `sizes`,
`fetchpriority="high"` and `decoding="async"` on every hero that had none.
Cloudinary returns the same asset at **258 KB** for `w_1920` and **24 KB** for
`w_480`, a 14× reduction at the top of the ladder. Squarespace-hosted
`/new-building-project` moved to `format=1500w` — measured from the origin, no
parameter returns 499,290 B and `format=1600w` returns the same 499,290 B,
inert, while `format=1500w` returns 192,890 B. The helper returns an
already-transformed URL untouched, so Baptism, New Believers and Sermons are
provably unmodified.

| Route | LCP before | LCP after | Change | Budget |
|---|---|---|---|---|
| `/about` | 22.689 s | **4.172 s** | −82% | **FAIL** |
| `/visit` | 11.663 s | **9.250 s** | −21% | **FAIL** |
| `/giving` | 7.006 s | **4.450 s** | −36% | **FAIL** |
| `/new-building-project` | 6.059 s | **5.151 s** | −15% | **FAIL** |
| `/resources` | 5.636 s | 5.636 s | not re-run | **FAIL** |
| `/new-believers` | 5.088 s | 5.088 s | not re-run | **FAIL** |
| `/events` | 5.032 s | 5.032 s | not re-run | **FAIL** |
| `/about/story` | 4.685 s | 4.685 s | not re-run | **FAIL** |
| `/contact` | 4.279 s | 4.279 s | not re-run | **FAIL** |
| `/baptism` | 4.024 s | 4.024 s | not re-run | **FAIL** |
| `/sermons` | 3.421 s | 3.421 s | not re-run | **FAIL** |
| **verdict** | 0/11 pass | **0/11 pass** | worst −82% | — |

**The budget is still breached on every route. That is the finding, not an
omission.** G3 allows one fix attempt for LCP and then requires the actual
number to be reported; this is that number.

The seven rows marked "not re-run" carry the pre-fix measurement in both
columns, because their LCP elements are provably untouched by `hero-image.js`
(already-transformed Cloudinary URLs, a YouTube thumbnail, or the MP4). Their
values are correctly attributed but the "before" arm is not independently
re-measurable: `lh-perf-batch.sh` skips a route whose JSON already exists, and
only re-run routes were re-measured.

**What the residual is.** After the fix the LCP subpart breakdown changed shape
completely: the breakdown insight reports `elementRenderDelay` of **110.9 ms** on
`/about`, **15.4 ms** on `/giving`, **35.8 ms** on `/visit` and **25.2 ms** on
`/new-building-project`, so the image paints almost the moment it arrives. (Those
are observed-trace subparts; they are not the same clock as the simulated LCP in
the table, which is why they are quoted separately rather than subtracted from
it. Every figure is read from the `lcp-breakdown-insight` audit in the route's own
JSON in `docs/verification/lh-perf/`.) The remaining term is simulated transfer
time, and the hero request is no longer the reason. On `/about` the hero is
**46 KB at priority High, requested at t≈41 ms**. The contention is the rest of
the document: **10 font files** and **16 script requests** fetched at the same
moment, against a 1.6 Mbps simulated link with 4× CPU throttle. The leanest
route in the set, `/sermons` at 202 KB of images, floors at **3.421 s**. That is
the practical ceiling of this architecture, and closing the last 0.9 s means a
font-diet and a JS-diet decision, not another image tweak.

**Two defects found and deliberately not fixed in this pass**, because they are
not LCP-blocking and widening the pass risks the rest of the page:

- `/visit` transfers **588 KB of local JPEGs that are not the hero**:
  `experience-survey-bg.jpg` (299 KB, `Visit.css:618`) and
  `livestream-thumb.jpg` (289 KB, `LiveStreamPlayer.css:49`). Both are CSS
  `background-image`s on always-rendered elements, so a closed survey modal
  still downloads its backdrop.
- `/resources` requests **1979 KB of MP4 with `preload="auto"`** alongside a
  185 KB poster, and it competes with LCP directly.

**CLS is 0.0000 on every route** in both runs, well inside the 0.1 budget.

**Reported honestly.** Lighthouse a11y 100 is *not* evidence of contrast
compliance where the background is a photograph — axe reports those checks
`incomplete`, not `pass`. The contrast tables above are the evidence for
contrast; the sweep is the evidence for the rest of the a11y tree. They are
separate claims and are not merged, and `/kids` is the standing proof that the
two can disagree: it scores 100/100 with ten measured contrast failures.

Also reported honestly: the `0.35`–`0.40` photo-opacity band, the type ramp and
the exclusion list are all measured. The three tuned title clamps are **retained
on the designer's judgement that per-headline sizing is craft, not drift** —
they are a documented difference, not a verified equivalence, and §13.2.1 now
declares them that way.

**G1 verdict: recorded in §13.10.**

### 13.10 Validation log — G1

Validator: `web-design-system` (G1 owner). Scope: §13 and the surfaces it
declares, plus the sections it consumes (§2, §3, §5, §6, §8), the constraint
that governs the build (church standard: first-load JS < 120 KB gzip, LCP <
2.5 s throttled 4G), and the §12.9 supersession §13 asserts. Twelve of fifteen
is not a pass.

**Round 1 — BLOCK, 13/15.** Checks 2 and 15 fail. Every geometry and type claim
in §13.3, §13.4, §13.5, §13.6 and §13.9 re-measured against the production
build and held to the digit; both failures are in the new family surface's
*colour bookkeeping*, and both are repaired by promoting declarations that
already exist elsewhere in this document, not by redesigning anything.

| # | Check | Result | The number |
|---|---|---|---|
| 1 | Nine sections present, none `N/A` without a reason | PASS | §1–§9 all present (lines 11, 32, 163, 207, 302, 366, 386, 414, 467). Zero occurrences of `N/A` in the document. §3's "Mono: none required" is a stated one-line reason |
| 2 | Every hex has a semantic name and a role | **FAIL** | The family surface's palette is undeclared — see below |
| 3 | Neutral scale has 9 steps | PASS | §2 declares "9-step"; 11 named neutral tokens (7 non-text + 4 text roles) carried in both modes |
| 4 | Both modes fully authored | PASS | §2 authors both modes; the photographic surface's invariance is a stated, reasoned exception (§13.6). *But see check 15 — one consumed token is mode-aware inside that surface* |
| 5 | Contrast written for every text token, measured | PASS | §2 measures every text token (17.40/16.67, 9.00/6.84, 5.32/4.44, 6.03/5.46). §13 consumes `--nbcfc-primary-text`, which §2 measures. §13.9's surface log omits the accent row — recorded as a gap below, not as a token gap |
| 6 | Type scale: size, line-height, tracking, weight, use per row | PASS | §3's 9 rows carry all five columns. §13.4 re-measured live: 1280 → 76.8px/800/−1.536px; 768 → 48px/−0.96px; 430 → 35.2px/−0.704px; 375 → 32px/−0.64px; subtitle 19.2/17.28/14/14px. Matches §13.4 and §13.9 to the digit |
| 7 | Body measure stated in `ch` | PASS | §3: 60ch / 66ch. §13.4's hero subtitle measure is stated in rem (40rem) and measured 640px in §13.9 and live |
| 8 | Every §4 component has a state row set | PASS | §4's four components each carry `state → tokens → behaviour → ARIA → test`. §13 introduces no component — a class shell over the pages' own CTAs (§13.8) — so no new row set is due |
| 9 | Spacing derives from one stated base unit | PASS | §5: 4px |
| 10 | Radius ladder defined | PASS | §5 ladder: input 4 / control 16 / card 16 / modal 16 / pill 999 (containers and progress tracks only — no `--radius-rail`, a zero-consumer token, removed). A control is the predicate in §5, which admits **four paint kinds** — a fill (`background-color` *or* `background-image`), a border, an `outline`, and a `box-shadow` spread ring. **What the census actually measured:** the DOM walk ran twice per route — **at rest and after the mount pass** — at **both** 375 and 1280, force-revealing every `whileInView` element, and clicking every `button` carrying `role="tab"`, `aria-selected`, `aria-haspopup` or `aria-expanded` (which mounts the drawer and every accordion): **1,792 control instances across 40 routes × {375,1280}** (423 + 928 + 441), **4 flags**, 0 probe failures. **What it did not measure, and therefore what is claimed by other means:** the walk tests computed style, so an element with no fill and no border is *skipped* before its radius is read — a focus ring is invisible to it, and hover is one state it never enters. Those are covered by rule-level scans, not by the census: every selector ending in a bare `a`/`button`/`label`/`summary` that paints, every selector that gains a fill on `:hover`, and every rule declaring an `outline` or a `0 0 0 <n>px` ring (§13.12 items 17 and 18). The five focus-ring controls in item 18 were proved by **hand**, element by element, forcing their `visibility: hidden` ancestors visible and reading `border-radius` with the ring applied — a measurement, not a census, and labelled as one here rather than folded into the total. Inline `style` attributes are **inside** the sample, because the probe reads computed style. §5 carries the input and card divergences at the ladder itself. §13.12 |
| 11 | Z-index ladder named | PASS | §5: base 0 / raise 10 / modal 100 / toast 200 / skip 1000, plus the recorded raw header stack |
| 12 | Shadow strings authored, not framework defaults | PASS | §6 tiers 0–4, all authored. §13.4's two text-shadows are authored strings |
| 13 | §7 has 8+ Do and 8+ Don't, each Don't with a consequence | PASS | 9 Do + 9 Don't = 18 items |
| 14 | §8 states collapsing strategy per component | PASS | §8 lists nav→drawer <1024, header CTAs, barometer (single readout; no pair to stack), admin table→cards <1024; §13.3 adds the shell's own ladder |
| 15 | No value readable two ways | **FAIL** | Four instances — see below |

**Check 2 — FAIL. The family surface is the third photographic surface in this
document and the only one without a declared palette.** §10.3 declared
`--seasonal-*`; §12.9.5 declared fourteen `--hero-*` tokens scoped to
`.sermons__hero`. §13 — eleven routes, the widest surface in the system —
declares roles in §13.2's class table and colours nowhere. The values ship as
un-named literals in `page-hero.css`: title `#fff`, subtitle
`rgba(255,255,255,0.88)`, scrim `rgba(0,0,0,0.2 / 0.5 / 0.88)`, backing `#000`
(named only descriptively as "the black backing"). Three of those five are
*already named* — `--hero-scrim-soft / -mid / -strong` are those exact stops in
§12.9.5 — but that block is route-scoped, so the family re-declares the same
numbers as literals while the named originals stay local to `/sermons`. §12.9
round 1 was BLOCKed for precisely this ("untokenised hero colour", checks 2 and
15), and its round-2 PASS criterion was explicit: *14 palette tokens = 14
declarations, raw colour only inside that block*. The family surface does not
meet the standard this document already set for itself. Remedy is promotion,
not invention: lift §12.9.5's block to the family and let `/sermons` consume it.

**Check 15 — FAIL, on four independent values.** Determinism is the whole of
G1: a value readable two ways is a defect.

1. **The family accent resolves two ways, proven on the built page.**
   §13.2's `.page-hero__accent` is `color: var(--nbcfc-primary-text)`, which §2
   authors per mode (`#6fb0b0` dark / `#3a6f6f` light). §12.9.5 assigns the
   *same role* — "H1 accent line" — to `--hero-accent` and declares its value
   `#6fb0b0` **mode-invariant**; §12.9.6 asserts that block "is unaffected and
   still owns that surface's colour". Measured on the production build
   (`/sermons`, 375×812): dark `rgb(111,176,176)`, light `rgb(58,111,111)`.
   §12.9.6 is false in light mode. It is worse than a stale sentence: in one
   hero, one declared token paints two colours — the H1 accent follows the
   theme while `.sermons__hero-stat-number`, the token's *other* declared
   consumer, stays `rgb(111,176,176)` in both. And §13.6 declares the surface
   theme-invariant, which holds for the backing and the scrim and silently
   fails here. Sibling class `.sermons__hero-title-accent` on the same span has
   no rule in any stylesheet, so nothing mediates this.
2. **§12.9.5's `--hero-text-secondary` is dead and its recorded ratio describes
   a value the page no longer renders.** §12.9.5 declares
   `rgba(255,255,255,0.72)` for the subtitle at **10.5:1**. After §13 the
   Sermons subtitle is `.page-hero__subtitle` at §13.4's
   `rgba(255,255,255,0.88)`, measured **14.39:1** at 375. `--hero-text` and
   `--hero-text-secondary` are declared in `Sermons.css` and consumed by
   nothing in `src/`. §12.9.5's table and §13.4's prose give one role two
   values and two ratios.
3. **§13.7 says "Excluded — 9 routes" over a table that names 15.** Parsed from
   the table itself: `/supernatural-bible-institute`, `/kids`, `/youth`,
   `/growth-track`, `/next-steps`, `/nbcfc-cares`, `/worship`, `/groups`,
   `/small-groups`, `/about/pastors`, `/locations`, `/easter`,
   `/heartbeat-conference-promo`, `/promo`, `/resources/series/*` — 15 names in
   11 rows. The same paragraph's "two distinct reasons, never mixed" is
   contradicted by its own last row ("bespoke campaign landings with their own
   art direction and type"), a third reason. The exclusion *list* is correct and
   user-directed; the count over it is not, and the count is what a future
   reader will quote.
4. **§13.9's first table is captioned "11 unified routes" and its H1 column is
   true for 8 of them.** Live at 375: `/about` 32px and all 7 converted routes
   32px, but `/giving` 33.75px, `/visit` 37.5px, `/about/story` 44.8px — exactly
   §13.4's 34 / 38 / 45px. Both numbers are in §13, four tables apart.

**Constraint — the church budget, reported separately from the fifteen.**
Neither arm is covered by a G1 check, so neither is counted above.

- **First-load JS: breached, pre-existing, not a §13 regression.** Measured on
  the production build as the gzip-on-the-wire sum of each route's initial
  `<script src>` chunks: `/events` 219.4 KB, `/` 214.8, `/resources` 214.5,
  `/sermons` 210.2, `/visit` 209.5, `/new-building-project` 208.1,
  `/about/story` 207.6, `/giving` 205.1, `/contact` 204.7, `/about` 203.6,
  `/new-believers` 168.3, `/baptism` 168.2 — against the 120 KB church budget.
  This consolidation adds **zero JS** (a CSS `@import`): `page-hero.css` is
  305 lines, 9,824 B raw / **3,152 B gzip**, shared and cached across all
  eleven routes. The repo already records `/` at 159 KB against the same budget
  (`docs/verification/coh-marquee/STUDY.md`), so the ceiling was blown before
  this pass. Recorded, not attributed here.
- **LCP < 2.5 s throttled 4G: not performed.** The per-route Lighthouse JSONs
  in `docs/verification/lh/` are `--only-categories=accessibility` — verified:
  `categories` contains `accessibility` only, in all 32 files, and no
  `largest-contentful-paint` audit exists in any of them. A manual
  `PerformanceObserver({ type: 'largest-contentful-paint', buffered: true })`
  probe against the running server returned cache-contaminated numbers
  (244 / 432 / 4064 ms on `/resources`, `/sermons`, `/about`) and is not a
  measurement. **The LCP arm of the budget has no evidence in the repo.**

**What the evidence does support, checked item by item.** §13.3's reflow ladder
and §13.4's clamps match `page-hero.css` line for line; the reference's
collapsed bottom inset at 431–768 px is real (`About.css` @≤768 `padding: 4.5rem
0`, @≤600 `4rem 0` — bottom zero in both) and the shared ladder restores it.
§13.5's opacity lives on the shared layer and only there (`Resources.jsx` 370,
`.res-hero__layer { opacity: .4 }`; neither `.res-hero__img` nor
`.res-hero__video` carries one). §13.6's backing is present on all five
selectors (`#000` at About 203, Giving 367, OurStory 35, Visit 128, Resources
1770) and measured `rgb(0,0,0)` on all 11 unified routes. §13.7's classification
is exact: 7 converted routes carry `page-hero`, 4 canonical routes do not and
keep their own clamps, `/groups` is off the shell (375: own bg `rgb(11,23,22)`,
97.5% tall). §13.9's geometry table is fully corroborated at 1280 / 768 / 430 /
375. The parity claim is real: `/sermons` 375 re-measured independently as
h1 17.23:1, subtitle 14.39:1 — §13.9's recorded figures to two decimals. The
a11y sweep is supported: 32/32 JSONs score 1.0 with zero failing audits, and
the 11 changed routes were re-run at 13:11–13:13 against a 13:10 build. §13.9's
honesty caveat is correct and the contrast row is genuinely the only contrast
evidence. `Resources.css` at HEAD does record `~3.54:1 … under the 4.5:1 AA
floor for 17.6px text`, so §13.9's citation of that history is accurate.

**Also reported, not counted.** §13.9's contrast table covers 4 of the 11
unified routes (the four the `plate2*` final run captured); the other seven
share the shell and the identical scrim but were not individually logged.
§13.9 cites no capture filenames at all, so its tables cannot be traced to
`docs/verification/heroes/` from the document alone — §12.9.4 did list its
screenshots. §13.1's "before" table and §13.7's historical `/resources` 325px /
`/new-believers` 62% figures cannot be re-measured against the current build
(the superseded CSS is gone); 14 `before_*` captures exist but were not
pixel-analysed for this pass. These are gaps in the evidence trail, not defects
in the surface.

**Verdict: BLOCK — 13 of 15.** Failed checks: **2** (the family surface's
palette is declared nowhere — promote §12.9.5's block to the family) and **15**
(four values readable two ways: the accent's two owners, measured 7.28:1 dark /
3.15:1 light on one route and 3.63:1 on the other, 0.15 above the large-text
floor and absent from §13.9; `--hero-text-secondary`; "9 routes" over 15 names;
"11 unified routes" over three tuned clamps). Neither failure is geometric and
neither requires a redesign. G1 is **not signed**.

**Round 2 — BLOCK, 14/15.**

Every round-1 repair was re-measured on the shipped surface, not read off the
prose. Method, so the numbers below can be re-run: palette declarations counted
across `src/`; colour re-derived on painted pixels with
`scripts/pixel-contrast.mjs` against plates captured in this session (all glyphs
and text-shadows forced transparent, dpr 1, the repo's own sampler); geometry
read live against `next build` + `next start` on port 3100 (build id
`szRB5AIQZiOAobKnCShYY`, 13:56:42) at 375×812 and 1280×900; the Lighthouse JSONs
parsed directly; image and font bytes fetched from the origin.

**Section ledger.** §1 Visual Theme (11), §2 Colour (32), §3 Typography (163),
§4 Components (207), §5 Layout (302), §6 Depth (366), §7 Do's and Don'ts (386),
§8 Responsive (414), §9 Agent Prompt Guide (467) — all nine present, none `N/A`.

| # | Check | Result | The number |
|---|---|---|---|
| 1 | Nine sections present, none `N/A` without a reason | PASS | §1–§9 at lines 11/32/163/207/302/366/386/414/467. `grep -c 'N/A'` returns 1, and it is the round-1 validator row itself. §3's "Mono: none required" is the stated one-line reason |
| 2 | Every hex has a semantic name and a role | **PASS** | See below — the palette is declared once, on every hero root, and consumed by name |
| 3 | Neutral scale has 9 steps | PASS | §2 "9-step", 11 named neutral tokens carried in both modes (§2 lines 49–62) |
| 4 | Both modes fully authored | PASS | §2 authors both columns; the photographic surface is a declared, reasoned exception (§13.2.1, §13.6). Live: hero backing `rgb(0,0,0)` and `--hero-text-secondary` = `#ffffffe0` in **both** themes on all 11 roots |
| 5 | Contrast written for every text token, measured | PASS | §2: 17.40/16.67, 9.00/6.84, 5.32/4.44, 6.03/5.46. §12.9.5 measures every `--hero-*` text token (0.88 → 14.39:1, 0.55 → 6.2:1, accent → 7.28–8.48:1). §13.9's four accent rows re-derived this session and held to the digit |
| 6 | Type scale: size, line-height, tracking, weight, use per row | PASS | §3's 9 rows carry all five columns. §13.4 live at 1280/768/430/375: 76.8px/800/−1.536px · 48px/−0.96px · 35.2px/−0.704px · 32px/−0.64px |
| 7 | Body measure stated in `ch` | PASS | §3: 60ch / 66ch. §13.4's hero measure is in rem (40rem) and resolves live to `max-width: 640px` on `.page-hero__subtitle` |
| 8 | Every §4 component has a state row set | PASS | §4's four declared components — Button, PledgeConsole, PledgeForm, AdminPanel — each carry `state → tokens → behaviour → ARIA → test`. §13 introduces no component: a class shell over the pages' own CTAs (§13.8). Scoped to §4's own set, as in round 1 |
| 9 | Spacing derives from one stated base unit | PASS | §5: 4px; 9 steps, 4px → 96px |
| 10 | Radius ladder defined | PASS | §5 ladder: input 4 / control 16 / card 16 / modal 16 / pill 999 (containers and progress tracks only — no `--radius-rail`, a zero-consumer token, removed). A control is the predicate in §5, which admits **four paint kinds** — a fill (`background-color` *or* `background-image`), a border, an `outline`, and a `box-shadow` spread ring. **What the census actually measured:** the DOM walk ran twice per route — **at rest and after the mount pass** — at **both** 375 and 1280, force-revealing every `whileInView` element, and clicking every `button` carrying `role="tab"`, `aria-selected`, `aria-haspopup` or `aria-expanded` (which mounts the drawer and every accordion): **1,792 control instances across 40 routes × {375,1280}** (423 + 928 + 441), **4 flags**, 0 probe failures. **What it did not measure, and therefore what is claimed by other means:** the walk tests computed style, so an element with no fill and no border is *skipped* before its radius is read — a focus ring is invisible to it, and hover is one state it never enters. Those are covered by rule-level scans, not by the census: every selector ending in a bare `a`/`button`/`label`/`summary` that paints, every selector that gains a fill on `:hover`, and every rule declaring an `outline` or a `0 0 0 <n>px` ring (§13.12 items 17 and 18). The five focus-ring controls in item 18 were proved by **hand**, element by element, forcing their `visibility: hidden` ancestors visible and reading `border-radius` with the ring applied — a measurement, not a census, and labelled as one here rather than folded into the total. Inline `style` attributes are **inside** the sample, because the probe reads computed style. §5 carries the input and card divergences at the ladder itself. §13.12 |
| 11 | Z-index ladder named | PASS | §5: base 0 / raise 10 / modal 100 / toast 200 / skip 1000, plus the recorded raw header stack |
| 12 | Shadow strings authored, not framework defaults | PASS | §6 tiers 0–4 all authored strings. §13.4's two text-shadows are authored strings, recorded in §13.4 and declared as a carve-out in the block's own comment |
| 13 | §7 has 8+ Do and 8+ Don't, each Don't with a consequence | PASS | 9 Do + 9 Don't = 18 items, every Don't naming its consequence |
| 14 | §8 states collapsing strategy per component | PASS | nav → drawer <1024; header CTAs ≤1180 / ≤640; barometer (single readout; no pair to stack); admin table → cards <1024; §13.3 adds the shell's own ladder |
| 15 | No value readable two ways | **FAIL** | One surviving instance — the `/about` H1 accent. See below |

**Check 2 — PASS. This is the round-1 defect that was actually closed.**

- `--hero-*` is declared in exactly **one** file: `src/styles/page-hero.css`
  lines 77–91 — the 15 tokens, once each. No other stylesheet, module or route
  declares any of them.
- The block is declared on `.page-hero, .about__hero, .giving__hero,
  .our-story__hero, .visit__hero` (lines 72–76), so the four canonical heroes
  that are older than the shell inherit the same names. Live: `--hero-accent`
  resolves to `#6fb0b0` on **all 11** hero roots, including `/about` and
  `/giving`, whose roots carry no `.page-hero` class.
- The canonical heroes' title and subtitle colours are tokenised: About.css
  291/304, Giving.css 416/423, Visit.css 197/204, OurStory.css 113/120. The last
  raw second-backing value is gone — `.building__hero-bg` is
  `var(--hero-backing)` (NewBuilding.css:18) — and `.page-hero__content`'s raw
  `#fff` is `var(--hero-text)` (page-hero.css:168).
- `--hero-text-secondary` carries the shipped `0.88` and is consumed
  (page-hero.css:79 → :213). Live on `/sermons`: token `#ffffffe0`, subtitle
  `rgba(255, 255, 255, 0.88)`. The dead-token defect is closed.
- The only literals outside the block are the two `text-shadow` strings, which
  §6 owns, which §13.4 records, and which the block's comment declares in place.

**Check 15 — FAIL, on one instance. The reference hero still paints its accent
two ways.**

- `.about__title-accent` (`About.css:295`) is `color: var(--nbcfc-primary-text)`,
  which §2 authors per mode (`#6fb0b0` dark / `#3a6f6f` light).
- Measured live on the running build at 375×812 and 1280×900:
  **dark `rgb(111,176,176)`, light `rgb(58,111,111)`** — on a surface §13.2.1 and
  §13.6 declare theme-invariant, where the sibling `.about__title` stays
  `rgb(255,255,255)`, `.about__subtitle` stays `rgba(255,255,255,0.88)` and the
  hero backing stays `rgb(0,0,0)` in both themes.
- Re-derived on painted pixels with `scripts/pixel-contrast.mjs` (plates captured
  this session, glyphs transparent): on `/about` the accent measures **8.02:1
  @375 / 8.15:1 @1280 in dark** and **3.47:1 @375 / 3.53:1 @1280 in light**
  against an identical background (`#0b0a09` / `#070707`). The light value clears
  the 3:1 large-text floor, so this is a determinism failure rather than a
  contrast failure — but it is the same mechanism round 1 measured at 3.15:1 on
  `/sermons`, and it sits on the route the whole family is defined against.
- Two prose claims are falsified by the shipped page: §13.4's "**Two rules use
  it**: `.page-hero__accent` and `.sermons__hero-stat-number`" — there are three
  accent rules and the third is off-token; and §13.9's "**Two heroes carry an
  accent line** — `/sermons` … and `/events`" — `/about` carries one
  ("Christian Family Church") and its accent row appears in no table.
- The repair is one declaration — `.about__title-accent { color:
  var(--hero-accent); }` — followed by a re-measure. Nothing else on `/about`
  changes, and the other ten routes are clear: `/events` and `/sermons` use
  `.page-hero__accent` (live `rgb(111,176,176)` in both themes), the other two
  canonical heroes put no accent glyph in the hero, and `/about/story`'s
  `--accent` uses are in body sections and on the white primary button, which
  OurStory.css:160 already documents as deliberately non-themed.

**Round-1 failures, re-checked one by one.**

| Round-1 finding | Now | Evidence |
|---|---|---|
| 1 — palette undeclared (check 2) | **PASS** | One declaration site, 15 tokens, all five hero roots; canonical colours tokenised |
| 2 — accent readable two ways (15.1) | **PASS for the shell, FAIL on `/about`** | `.page-hero__accent` is `var(--hero-accent)` (:205) and measures `rgb(111,176,176)` in both themes; `.about__title-accent` was not migrated |
| 3 — dead `--hero-text-secondary` (15.2) | **PASS** | 0.88 at :79, consumed at :213 |
| 4 — "9 routes" over a table naming 15 (15.3) | **PASS, one reading note** | 11 rows ✓ and 15 literal route names ✓; row 11 also names the `/resources/series/*` pattern, so a reader counting comma-separated entries reaches 16. `page-hero.css`'s parallel exclusion list independently enumerates the same 15 names |
| 5 — "11 unified routes" over three tuned clamps (15.4) | **PASS** | §13.9 now reads "Eight of the eleven … three keep their own", and the per-route table states 8 + 3 = 11. Live at 375: 32px on the eight; `/giving` 33.75, `/visit` 37.5, `/about/story` 44.8px |

**Constraint — the church standard, reported separately from the fifteen.**
`references/church.md:108–111` states it verbatim: LCP < 2.5 s on throttled 4G,
first-load JS < 120 KB gzip, and notes it is stricter than parent G3's 170 KB
route ceiling.

- **LCP: the failure is stated accurately.** All 11 values in §13.9.1's "after"
  column match `docs/verification/lh-perf/*.json` to the digit — `/about` 4.6245,
  `/visit` 9.2504, `/new-building-project` 6.0869, `/resources` 5.6361,
  `/new-believers` 5.0880, `/events` 5.0318, `/about/story` 4.6854, `/contact`
  4.2792, `/giving` 4.4500, `/baptism` 4.0239, `/sermons` 3.4211 s. CLS 0.0000 on
  every route. The runs are Lighthouse 13.6.0 with `formFactor: mobile`,
  `throttlingMethod: simulate`, `rttMs: 150`, `throughputKbps: 1638.4`,
  `cpuSlowdownMultiplier: 4` — the config the section states — against
  `next build` + `next start`, not a dev server. `0/11 pass` is the finding and
  it is not concealed.
- **But §13.9.1 states the cause wrongly for one route.** "`/new-building-project`
  … moved to `format=1600w` (488 KB → 188 KB)" is not supported. Fetched from the
  origin this session: without the parameter **499,290 B**; with `format=1600w`
  **499,290 B** — byte-identical; `format=1500w` / `1400w` / `1200w` return
  **192,890 B** (188 KB) and `format=1000w` **91,942 B**. The 188 KB figure
  belongs to ≤1500w, so the shipped `format=1600w` is inert and the hero still
  transfers 488 KB at priority High — which the post-fix JSON shows, and which is
  *why* the route reports ±0%. The section's own table and its own cause sentence
  therefore disagree about the same route; `NewBuilding.jsx:32` repeats the claim
  in a comment.
- **One further sub-measurement is not reproducible.** "`renderDelay` fell to
  60–178 ms on the three routes that improved": the LCP breakdown on those routes
  reports `elementRenderDelay` 39 ms (`/about`), 15 ms (`/giving`), 36 ms
  (`/visit`) and 36 ms (`/new-building-project`). Likewise "the remaining term is
  `loadDuration`" holds for `/about` (2023 ms), `/giving` (1061 ms) and `/visit`
  (1790 ms) but not for `/new-building-project`, where `loadDuration` is 100 ms
  against a 6.087 s simulated LCP — the shape of a 488 KB download, not of the
  188 KB the section claims.
- **First-load JS: the breach is correct, the metric is not the one on record and
  I could not reproduce it.** §13.9.1's table (108–163 KB, "shared baseline
  103 KB", "from the build output") has no artifact in the repo: `build-output.txt`
  is the 28 September build and reports the pages-router figures. I did not
  rebuild. The reproducible equivalent — the gzip sum of each route's initial
  `<script src>` chunks off the 13:56 build — reproduces **round 1's** numbers to
  ~1 KB: `/baptism` 167.9, `/new-believers` 168.0, `/about` 203.7, `/contact`
  204.4, `/giving` 205.2, `/about/story` 207.3, `/new-building-project` 207.8,
  `/visit` 209.6, `/sermons` 209.9, `/resources` 214.2, `/events` 219.0 KB. Both
  metrics breach 120 KB and both sit under G3's 170 KB, so the verdict on the
  budget is the same either way — but the number in §13.9.1 is a different metric
  from the one round 1 recorded, and its provenance is unverifiable. Flagged, not
  counted as a check.
- **Not performed.** The pre-fix LCP run for the four re-run routes (`/about`
  22.689, `/visit` 11.663, `/giving` 7.006, `/new-building-project` 6.059 s) was
  overwritten: `lh-perf-batch.sh` skips a route whose JSON already exists, and
  only the four deleted files were re-run. The seven routes marked "not re-run"
  carry their pre-fix value in the "after" cell; their LCP elements are provably
  untouched by `hero-image.js` (already-transformed Cloudinary URLs, a YouTube
  thumbnail, or the MP4), so the values are not wrong — but the "before" arm of
  the table is not re-measurable, the gap round 1 recorded for §13.1 and §13.7.
- **§13.9's accessibility sentence is imprecise.** "the eleven changed routes are
  re-run after the final build": four are (`/about` 13:58:51, `/giving` 13:59:02,
  `/new-building-project` 13:59:13, `/visit` 13:59:25 — exactly the four the
  image fix touched); the other seven were last captured 13:46:42–13:48:16
  against the pre-13:56 build. The substance holds: 32/32 JSONs score
  `accessibility` 1.0 with zero failing audits (re-parsed this session), and the
  seven routes are ones the diff between the two builds does not touch.
- **`--hero-parallax` remains.** The rename cleared `--hero-logo` and
  `--hero-photo` (zero matches), but `NextSteps.css:523,567` still consume
  `--hero-parallax`, set inline by `NextSteps.jsx:178`. It is not a family token
  and cannot collide with the palette block, so it is a namespace residual rather
  than a defect — recorded for the next pass.

**Verdict: BLOCK — 14 of 15.** Failed check: **15**. The `/about` H1 accent
resolves two ways on a surface §13.6 declares theme-invariant — `#6fb0b0`
(8.02–8.15:1) in dark, `#3a6f6f` (3.47–3.53:1) in light — which also falsifies
§13.4's "two rules use it" and §13.9's "two heroes carry an accent line". Check
**2** now passes: the palette is declared once, on every hero root, and consumed
by name. One declaration closes the check-15 failure. Separately, §13.9.1's
`/new-building-project` cause claim is unsupported (`format=1600w` returns
499,290 B, identical to the untransformed asset) and its "renderDelay fell to
60–178 ms" is not reproducible from the JSONs it cites; the budget failures
themselves are stated accurately. G1 is **not signed**.

**Round 3 — BLOCK, 14/15.**

Every number below was re-measured on the shipped surface, not read off the prose.
Method, so it can be re-run: the `/about` accent was re-derived on painted pixels
with `scripts/pixel-contrast.mjs` against plates captured this session (every glyph
and text-shadow forced transparent, dpr 1) at 1280×900 and 375×812 in **both**
themes, with node geometry read live from the build served on port 3100
(`BUILD_ID TFphJhRcs0N66FcqlXBWC`, rebuilt 14:17; `next-server` started 14:17).
Palette declarations were counted across `src/`. The LCP and JS artifacts were
parsed directly (`docs/verification/lh-perf/*.json`,
`docs/verification/perf/build-output.txt`, `docs/verification/perf/js-budget.csv`);
`scripts/js-budget.mjs` was re-run against the live server; the Squarespace widths
were re-fetched from the origin.

**Section ledger.** §1 Visual Theme (11), §2 Colour (32), §3 Typography (163),
§4 Components (207), §5 Layout (302), §6 Depth (366), §7 Do's and Don'ts (386),
§8 Responsive (414), §9 Agent Prompt Guide (467) — all nine present, none `N/A`.
The three `N/A` strings are the validator's own check rows.

**Token inventory, re-counted.** Neutral steps **9** (both modes); surfaces per
mode **3**; borders **2**; text roles **3**; semantic **4**
(`success / warning / danger / info`, each with a surface variant); focus ring
**1**; elevation **0–4**; radius steps **5** (4 / 999 / 16 / 16 / 16); spacing
steps **9** from the 4px base; z-layers **5** named, plus the recorded raw header
stack; hero palette **15** `--hero-*` tokens, declared once
(`page-hero.css:77–91`). State row sets: §4's four components each carry
`state → tokens → behaviour → ARIA → test`; §13 declares no component of its own
(a class shell over the pages' own CTAs, §13.8), so no new set is due.

| # | Check | Result | The number |
|---|---|---|---|
| 1 | Nine sections present, none `N/A` without a reason | PASS | §1–§9 at 11/32/163/207/302/366/386/414/467; three `N/A` strings, all the validator's own rows |
| 2 | Every hex has a semantic name and a role | PASS | `--hero-*` declared once, 15 tokens at `page-hero.css:77–91`, on all five hero roots (`:72–76`); §13.2.1's table matches the block token-for-token; no rule in the file uses a raw colour outside it — only the two authored `text-shadow` strings remain |
| 3 | Neutral scale has 9 steps | PASS | §2 "9-step"; 11 named neutral tokens carried in both modes |
| 4 | Both modes fully authored | PASS | §2 authors both columns; the photographic surface is a declared exception (§13.2.1, §13.6). Live: `/about` hero backing `rgb(0,0,0)` and accent `rgb(111,176,176)` under **both** `dark` and `light` |
| 5 | Contrast written for every text token, measured | PASS | §2: 17.40/16.67, 9.00/6.84, 5.32/4.44, 6.03/5.46; §12.9.5 measures every `--hero-*` text token; §13.9's three accent rows re-derived this round |
| 6 | Type scale: size, line-height, tracking, weight, use per row | PASS | §3's 9 rows carry all five columns. §13.4 live at 1280/768/430/375: 76.8px/800/−1.536px · 48px/−0.96px · 35.2px/−0.704px · 32px/−0.64px |
| 7 | Body measure stated in `ch` | PASS | §3: 60ch / 66ch. §13.4's hero measure is 40rem, resolving live to `max-width: 640px` on `.page-hero__subtitle` |
| 8 | Every §4 component has a state row set | PASS | §4's four declared components each carry all five fields; §13 introduces none |
| 9 | Spacing derives from one stated base unit | PASS | §5: 4px; 9 steps, 4px → 96px |
| 10 | Radius ladder defined | PASS | §5 ladder: input 4 / control 16 / card 16 / modal 16 / pill 999 (containers and progress tracks only — no `--radius-rail`, a zero-consumer token, removed). A control is the predicate in §5, which admits **four paint kinds** — a fill (`background-color` *or* `background-image`), a border, an `outline`, and a `box-shadow` spread ring. **What the census actually measured:** the DOM walk ran twice per route — **at rest and after the mount pass** — at **both** 375 and 1280, force-revealing every `whileInView` element, and clicking every `button` carrying `role="tab"`, `aria-selected`, `aria-haspopup` or `aria-expanded` (which mounts the drawer and every accordion): **1,792 control instances across 40 routes × {375,1280}** (423 + 928 + 441), **4 flags**, 0 probe failures. **What it did not measure, and therefore what is claimed by other means:** the walk tests computed style, so an element with no fill and no border is *skipped* before its radius is read — a focus ring is invisible to it, and hover is one state it never enters. Those are covered by rule-level scans, not by the census: every selector ending in a bare `a`/`button`/`label`/`summary` that paints, every selector that gains a fill on `:hover`, and every rule declaring an `outline` or a `0 0 0 <n>px` ring (§13.12 items 17 and 18). The five focus-ring controls in item 18 were proved by **hand**, element by element, forcing their `visibility: hidden` ancestors visible and reading `border-radius` with the ring applied — a measurement, not a census, and labelled as one here rather than folded into the total. Inline `style` attributes are **inside** the sample, because the probe reads computed style. §5 carries the input and card divergences at the ladder itself. §13.12 |
| 11 | Z-index ladder named | PASS | §5: base 0 / raise 10 / modal 100 / toast 200 / skip 1000, plus the recorded raw header stack |
| 12 | Shadow strings authored, not framework defaults | PASS | §6 tiers 0–4 all authored strings; §13.4's two `text-shadow`s are authored strings |
| 13 | §7 has 8+ Do and 8+ Don't, each Don't with a consequence | PASS | 9 Do + 9 Don't = 18 items |
| 14 | §8 states collapsing strategy per component | PASS | nav → drawer <1024; header CTAs ≤1180 / ≤640; barometer (single readout; no pair to stack); admin table → cards <1024; §13.3 adds the shell's own ladder |
| 15 | No value readable two ways | **FAIL** | One instance — §13.9.1's `/about` breakdown. See below |

**The round-2 check-15 defect is closed — verified on painted pixels, both themes.**
`.about__title-accent` (`About.css:301–304`) is now `color: var(--hero-accent)`, and
`--hero-accent` is `#6fb0b0` mode-invariant (`page-hero.css:81`). Live on port 3100,
dark **and** light: `rgb(111,176,176)`, opacity 1, hero backing `rgb(0,0,0)`.
Re-derived with the repo's own sampler against plates captured this session:

| Width | Dark | Light | Plate |
|---|---|---|---|
| 1280 | **8.15** | **8.15** | `plate6about-accent-dark-1280.png` / `plate6about-accent-light-1280.png` |
| 375 | **8.01** | **8.01** | `plate6about-accent-dark-375.png` / `plate6about-accent-light-375.png` |

Both themes are identical to two decimals on identical backgrounds (`#070707` at
1280, `#0b0a09` at 375) — the pre-fix light arm read `3.47 / 3.53` on the same
plates. `--hero-accent` has exactly **three** consumers —
`.page-hero__accent` (`page-hero.css:205`), `.sermons__hero-stat-number`
(`Sermons.css:117`) and `.about__title-accent` (`About.css:302`) — and the three
accents the family renders (`/about` "Christian Family Church", `/sermons`
" Every Week", `/events` "at NBCFC") all resolve through it. §13.4's "three rules
use it" and §13.9's "three heroes carry an accent line" are both now true.

A scan of the ten route stylesheets that carry hero rules plus `page-hero.css` and
`NewBelievers.css` finds **zero** hero-scoped rules setting a text colour to
`--nbcfc-primary-text`. Every remaining occurrence of that token in those files
resolves to a non-hero selector — About's section title, timeline nav, vision,
values and contact blocks; Giving's body cards; Visit's CTA and section blocks;
OurStory's pillar and mission blocks; Baptism's verse and service-detail icons;
Events' filter, card and calendar controls; Sermons' search/card/load-more
controls; Resources' card notes; New Believers' section eyebrows and icon wraps;
and in `nbcfc.scss` the Kids and Contact **body** sections, the Contact hero being
`.contact__hero-img` only. The one raw second-backing value is gone:
`.building__hero-bg` is `var(--hero-backing)` (`NewBuilding.css:18`), and
`.page-hero__content`'s raw `#fff` is `var(--hero-text)`.

**Check 15 — FAIL, on one instance. §13.9.1 now describes `/about` with two
different measurement runs.**

- §13.9.1's LCP table gives `/about` "after" = **4.172 s**. That is the 14:17-build
  run: `docs/verification/lh-perf/about.json` (`fetchTime` 2026-11-11T12:18:07Z,
  i.e. 14:18:07 SAST) reports `largest-contentful-paint` **4171.51 ms**.
- §13.9.1's residual paragraph gives `/about` `elementRenderDelay` = **39 ms**.
  That figure is not in that artifact. The same run reports **110.869 ms**
  (TTFB 20.121, resource-load delay 20.272, resource-load duration 41.376,
  element render delay 110.869). 39 ms was the *previous* run's value — the one
  round 2 recorded, since overwritten.
- So §13.9.1's own account of `/about`'s post-fix state is half run A (the table)
  and half run B (the residual). The route's breakdown is readable two ways, and
  the "39 ms" claim is not supported by the only `/about` LCP artifact in the repo.
- The other two quoted subparts hold: `/giving` **15 ms** (`giving.json` 15.425)
  and `/visit` **36 ms** (`visit.json` 35.829). The round-2 renderDelay finding is
  therefore fixed for two routes and not for the third — the reference route.
- Fix: re-read the three `lcp-breakdown-insight` subparts off the current
  `about.json` and quote **111 ms**, or re-run `/about` and use one run throughout
  §13.9.1. Nothing else there moves: the "46 KB at priority High" hero measures
  46,371 B at `networkRequestTime` 41.0 ms, the 10 font files and 16 script
  requests are in the same run, and the non-hero defects disclosed below reproduce
  (202 KB of `/sermons` images; `/visit` 588 KB of non-hero JPEGs; `/resources`
  1979 KB of MP4 beside a 185 KB poster).

**Round-2 findings re-checked one by one.**

| Round-2 finding | Now | Evidence |
|---|---|---|
| 1 — `/about` accent readable two ways (check 15) | **PASS** | `About.css:302` is `var(--hero-accent)`; 8.15 / 8.01, identical dark and light, re-derived this session |
| 2 — Squarespace `format=1600w` inert ("moved to format=1600w, 488 KB → 188 KB") | **PASS** | Re-fetched from the origin: no parameter **499,290 B**; `format=1600w` **499,290 B**; `format=1500w` / `1400w` / `1200w` **192,890 B**; `format=1000w` **91,942 B**. `NewBuilding.jsx:28–29` ships `format=1500w`, and §13.9.1 and the code comment now state those bytes |
| 3 — renderDelay "fell to 60–178 ms" not reproducible | **PART** | `/giving` 15 ms and `/visit` 36 ms now match their JSONs; `/about`'s 39 ms does **not** (110.869) — the check-15 instance |
| 4 — first-load JS metric unverifiable | **PASS** | Both metrics now carry artifacts: 108–163 KB / 9-of-11 from `build-output.txt`, 167.5–218.5 KB / 11-of-11 from `js-budget.csv`. `js-budget.mjs` re-run against the live server reproduces the CSV exactly |
| 5 — §13.9's a11y sentence imprecise | **PART** | The sentence now names the four re-run routes and the seven against the preceding build, and 32/32 JSONs still score `accessibility` 1.0 with zero failing audits — but it says the four were re-run "after the final build", and the final build is the 14:17 rebuild while the four a11y runs are 13:58:46–13:59:20 against the 13:56 build. Right substance, stale build reference by one rebuild |

**Constraint — the church standard, reported separately from the fifteen.**
`references/church.md:108–111`: LCP < 2.5 s on throttled 4G, first-load JS
< 120 KB gzip; both stricter than G3's 170 KB.

- **LCP: the failure is stated accurately.** All 11 "after" values in §13.9.1 match
  `docs/verification/lh-perf/*.json` to the digit — `/about` 4.1715, `/visit`
  9.2504, `/giving` 4.4500, `/new-building-project` 5.1509, `/resources` 5.6361,
  `/new-believers` 5.0880, `/events` 5.0318, `/about/story` 4.6854, `/contact`
  4.2792, `/baptism` 4.0239, `/sermons` 3.4211 s; CLS 0.0000 on every route,
  Lighthouse 13.6.0 mobile-preset. `0/11 pass` is the finding and it is not
  concealed. The residual cause sentence is accurate in substance (10 fonts, 16
  scripts, a 46 KB priority-High hero at 41.0 ms), with the one stale
  `elementRenderDelay` sub-figure named under check 15.
- **First-load JS: the dual-metric block is supported by the artifacts it cites.**
  `build-output.txt`'s app-router table prints 108–163 KB with "First Load JS
  shared by all" = **103 kB** (line 329), exactly as §13.9.1 states, and
  `scripts/js-budget.mjs` re-run this session against port 3100 reproduces
  `js-budget.csv` byte-for-byte (`/baptism` 167.5 … `/events` 218.5 KB), the
  round-2 wire figures within ~1 KB. Both metrics breach 120 KB (9/11 and 11/11);
  this pass added zero JavaScript. One prose overstatement: §13.9.1 says the wire
  number "is 60–70 KB higher" than the framework number; across the eleven rows
  the gap measures **54.6–59.5 KB**.
- **`--hero-parallax` remains.** `NextSteps.css:523,567` still consume it, set
  inline by `NextSteps.jsx:178`. It is not a family token and cannot collide with
  the palette block. Recorded; not claimed fixed.

**Verdict: BLOCK — 14 of 15.** Failed check: **15**. The round-2 colour defect is
closed: the `/about` accent now resolves to one value in both themes (8.15 @1280,
8.01 @375, re-derived on painted pixels). What blocks is §13.9.1's own log — it
reports `/about`'s post-fix state with figures from two different runs, so the
route's breakdown reads two ways and the "39 ms" figure is unsupported by the only
`/about` LCP artifact in the repo. One number closes it. G1 is **not signed**.

**Round 4 — PASS, 15/15.**

Three documentation corrections since round 3, all in §13.9 / §13.9.1; no code, markup
or stylesheet changed, so every geometric, colour and byte figure carries the round-3
re-derivation unless stated. What was re-read this round: the eleven
`docs/verification/lh-perf/*.json` LCP metrics and `lcp-breakdown-insight` breakdowns,
`docs/verification/perf/js-budget.csv` and `build-output.txt`, all 32
`docs/verification/lh/*.json`, and the run/build timestamps against `.next/BUILD_ID`
(14:17) and the preceding build's leftover artifact (13:56).

**Section ledger.** §1 Visual Theme (11), §2 Colour (32), §3 Typography (163),
§4 Components (207), §5 Layout (302), §6 Depth (366), §7 Do's and Don'ts (386),
§8 Responsive (414), §9 Agent Prompt Guide (467) — all nine present, none `N/A`. The
`N/A` strings still standing are rows in this log only.

**Token inventory, re-counted.** Neutral steps **9** (both modes); surfaces per mode
**3**; borders **2**; text roles **3**; semantic text roles **4**
(`--nbcfc-primary-text`, `--nbcfc-success-text`, `--nbcfc-warning-text`,
`--nbcfc-danger-text`, surface variants via `--nbcfc-{x}-tint`) — the contract's
"info" slot is not separately named; the fourth text role is `--nbcfc-primary-text`.
Focus ring **1**; elevation **0–4**; radius steps **5** (4 / 999 / 16 / 16 / 16);
spacing steps **9** from the 4px base; z-layers **5** named plus the recorded raw header
stack; hero palette **15** `--hero-*` tokens, declared once at `page-hero.css:77–91` on
the five hero roots (`:72–76`). State row sets: §4's four components each carry
`state → tokens → behaviour → ARIA → test`; §13 declares no component of its own (§13.8).

| # | Check | Result | The number |
|---|---|---|---|
| 1 | Nine sections present, none `N/A` without a reason | PASS | §1–§9 at 11/32/163/207/302/366/386/414/467; every `N/A` string is a row in this log |
| 2 | Every hex has a semantic name and a role | PASS | `--hero-*` declared once, 15 tokens at `page-hero.css:77–91`, on all five hero roots (`:72–76`); §13.2.1 matches the block token-for-token; §12.9.5's table now carries the shipped `0.88` / 14.39:1 |
| 3 | Neutral scale has 9 steps | PASS | §2 "9-step"; 11 named neutral tokens carried in both modes |
| 4 | Both modes fully authored | PASS | §2 authors both columns; the photographic surface is a declared exception (§13.2.1, §13.6) |
| 5 | Contrast written for every text token, measured | PASS | §2: 17.40/16.67, 9.00/6.84, 5.32/4.44, 6.03/5.46; §12.9.5 measures every `--hero-*` text token; §13.9's accent rows 7.28–8.48:1 |
| 6 | Type scale: size, line-height, tracking, weight, use per row | PASS | §3's 9 rows carry all five columns; §13.4 live 76.8px/800/−1.536px · 48px · 35.2px · 32px |
| 7 | Body measure stated in `ch` | PASS | §3: 60ch / 66ch; §13.4's 40rem resolves live to `max-width: 640px` |
| 8 | Every §4 component has a state row set | PASS | §4's four declared components each carry all five fields; §13 adds none |
| 9 | Spacing derives from one stated base unit | PASS | §5: 4px; 9 steps, 4px → 96px |
| 10 | Radius ladder defined | PASS | §5 ladder: input 4 / control 16 / card 16 / modal 16 / pill 999 (containers and progress tracks only — no `--radius-rail`, a zero-consumer token, removed). A control is the predicate in §5, which admits **four paint kinds** — a fill (`background-color` *or* `background-image`), a border, an `outline`, and a `box-shadow` spread ring. **What the census actually measured:** the DOM walk ran twice per route — **at rest and after the mount pass** — at **both** 375 and 1280, force-revealing every `whileInView` element, and clicking every `button` carrying `role="tab"`, `aria-selected`, `aria-haspopup` or `aria-expanded` (which mounts the drawer and every accordion): **1,792 control instances across 40 routes × {375,1280}** (423 + 928 + 441), **4 flags**, 0 probe failures. **What it did not measure, and therefore what is claimed by other means:** the walk tests computed style, so an element with no fill and no border is *skipped* before its radius is read — a focus ring is invisible to it, and hover is one state it never enters. Those are covered by rule-level scans, not by the census: every selector ending in a bare `a`/`button`/`label`/`summary` that paints, every selector that gains a fill on `:hover`, and every rule declaring an `outline` or a `0 0 0 <n>px` ring (§13.12 items 17 and 18). The five focus-ring controls in item 18 were proved by **hand**, element by element, forcing their `visibility: hidden` ancestors visible and reading `border-radius` with the ring applied — a measurement, not a census, and labelled as one here rather than folded into the total. Inline `style` attributes are **inside** the sample, because the probe reads computed style. §5 carries the input and card divergences at the ladder itself. §13.12 |
| 11 | Z-index ladder named | PASS | §5: base 0 / raise 10 / modal 100 / toast 200 / skip 1000, plus the recorded raw header stack |
| 12 | Shadow strings authored, not framework defaults | PASS | §6 tiers 0–4 all authored strings; §13.4's two `text-shadow`s authored |
| 13 | §7 has 8+ Do and 8+ Don't, each Don't with a consequence | PASS | 9 Do + 9 Don't = 18 items |
| 14 | §8 states collapsing strategy per component | PASS | nav → drawer <1024; header CTAs ≤1180 / ≤640; barometer (single readout; no pair to stack); admin table → cards <1024; §13.3 adds the shell's own ladder |
| 15 | No value readable two ways | **PASS** | The round-3 instance is closed — §13.9.1's `/about` table row and its breakdown now come from one run. See below |

**Check 15 — PASS. The round-3 failure is closed: §13.9.1's `/about` reads from a single
run, and the two clocks are named.**

| Route | §13.9.1 LCP row | route JSON `largest-contentful-paint` | §13.9.1 renderDelay | route JSON `element render delay` | `fetchTime` |
|---|---|---|---|---|---|
| `/about` | 4.172 s | 4171.5129 ms | 110.9 ms | 110.869 | 2026-11-11T12:18:07.900Z |
| `/giving` | 4.450 s | 4449.978 ms | 15.4 ms | 15.425 | 2026-11-11T11:58:09.145Z |
| `/visit` | 9.250 s | 9250.423 ms | 35.8 ms | 35.829 | 2026-11-11T11:58:21.038Z |
| `/new-building-project` | 5.151 s | 5150.912 ms | 25.2 ms | 25.164 | 2026-11-11T12:18:21.684Z |

Each route's table row and its breakdown are the same file. `/about`'s 4.172 s and
110.9 ms are both `about.json` (12:18:07.900Z): the two-run split round 3 measured
("39 ms" in the table's run, 110.869 in the breakdown's run) is gone, and the string
`39 ms` survives only in this log's historical rounds. The residual paragraph now states
the clock rule — observed-trace subparts, read from each route's own JSON, never
subtracted from the simulated table — and quotes 110.9 / 15.4 / 35.8 / 25.2 ms.

Re-verified inside the same `/about` run: the hero at priority High is **46,371 B** at
`networkRequestTime` 41.02 ms, alongside **10** font files and **16** script requests —
the residual cause is accurately stated. The non-hero defects reproduce: `/sermons`
**202.4 KB** of images, `/visit` **589 KB** of non-hero JPEGs (299.5 + 289.5),
`/resources` **1979.4 KB** MP4 beside a **185.3 KB** poster.

**The other two round-3 findings.**

- **JS gap.** Recomputed per route from `js-budget.csv`
  (`wire_gzip_initial_js_kb − next_first_load_js_kb`): minimum **54.6 KB** (`/resources`
  213.6 − 159), maximum **59.5 KB** (`/baptism` 167.5 − 108). §13.9.1's "54.6–59.5 KB"
  holds; "60–70 KB" now lives only in this log's round-3 row. The framework column
  re-reads `build-output.txt` (app-router table, "First Load JS shared by all" **103 kB**,
  line 329; `/about` 144, `/events` 163 — all 11 rows match; 9 of 11 breach).
- **Accessibility sentence.** The sentence names the four image-fix routes and the build
  each shipped on, and the JSONs match it. All **32** `docs/verification/lh/*.json` score
  `accessibility` **1.0** with **zero** audits at `score === 0`. Runs: `/about`
  12:35:03.229Z and `/new-building-project` 12:35:15.175Z (14:35 SAST, after the 14:17
  final rebuild — `.next/BUILD_ID` mtime 14:17); `/giving` 11:58:57.654Z and `/visit`
  11:59:20.157Z (13:58 / 13:59 SAST, after the preceding build — evidenced by
  `.next/next-minimal-server.js.nft 2.json` mtime 13:56). Description matches timestamps.

**Constraint — the church standard, reported separately from the fifteen.**
`references/church.md:108–111`: LCP < 2.5 s on throttled 4G, first-load JS < 120 KB gzip.
Both are breached and both are stated with measured numbers and a named residual cause.

- **LCP 0/11.** All eleven "after" values match `lh-perf/*.json` to three decimals —
  `/about` 4.172, `/visit` 9.250, `/giving` 4.450, `/new-building-project` 5.151,
  `/resources` 5.636, `/new-believers` 5.088, `/events` 5.032, `/about/story` 4.685,
  `/contact` 4.279, `/baptism` 4.024, `/sermons` 3.421 s — CLS 0.0000 on every route,
  Lighthouse 13.6.0 mobile-preset against `next build` + `next start`. The residual cause
  is accurate (10 fonts, 16 scripts, a 46 KB priority-High hero at 41.0 ms); `/sermons`
  floors at 3.421 s, 0.9 s over budget. G3's one fix attempt is spent and the number is
  reported — a reported finding, not a documentation defect.
- **JS 11/11 on the wire.** 167.5–218.5 KB against 120 KB, zero bytes added by this pass;
  stated as pre-existing and not attributable to the hero work. §13.9.1 correctly reports
  both metrics rather than only the framework number.
- **`--hero-parallax`.** `NextSteps.css:523,567`, set inline by `NextSteps.jsx:178`.
  Recorded residual, not claimed fixed.

**Not performed this round.** `pixel-contrast.mjs` and `js-budget.mjs` were not re-run —
no code changed since round 3's re-derivation, and the CSV's own values were re-read and
match. The Squarespace origin bytes were not re-fetched; `NewBuilding.jsx:29` still ships
`format=1500w`, which §13.9.1 and the code comment both state. The pre-fix LCP arm
(22.689 / 11.663 / 7.006 / 6.059 s) remains not independently re-measurable, as §13.9.1
discloses.

**Verdict: PASS — 15 of 15.** Check 15 passes. The last value that read two ways —
§13.9.1's `/about` breakdown, drawn from two runs in round 3 — now comes from one file
(`about.json`, 12:18:07.900Z) for both its table row (4.172 s) and its renderDelay
(110.9 ms), and §13.9.1 names the observed-trace clock that produces it. The accent is
mode-invariant (8.15 @1280, 8.01 @375, round-3 re-derivation, unchanged since no code
moved); the JS gap is 54.6–59.5 KB; the a11y sentence matches its run timestamps. The
church budgets remain breached and are stated with their numbers — per G3 a reported
finding, not a documentation defect. **G1 is signed.**

### 13.11 Tone revision — heroes lightened

**Direction.** *"all heroes you have done the dark colour on images is too dark make
it a bit lighter."* The photographic surface was reading as near-black rather than
as a photograph. Two levers own that tone, and neither is safe to move alone: the
**scrim** and the per-photo **opacity**.

**What changed.**

| Layer | Before | After | Owner |
|---|---|---|---|
| scrim `soft / mid / strong` | `0.20 / 0.50 / 0.88` | `0.08 / 0.30 / 0.68` | `--hero-scrim-*` in `page-hero.css` |
| photo `opacity` | `0.35–0.40` | `0.50–0.55` | per-photo (11 places) |

Giving's second stop — the `120deg` brand tint — is retained unchanged; it is
decorative colour, not tone.

**The arithmetic, so it is not a mood.** The photo sits over `--hero-backing`
(`#000`), so the light that survives to the reader is
`photoOpacity × (1 − scrim)`:

| | Before | After | Ratio |
|---|---|---|---|
| scrim bottom (behind the text block) | 0.40 × 0.12 = **4.8%** | 0.55 × 0.32 = **17.6%** | **3.7×** |
| scrim top (the open part of the frame) | 0.40 × 0.80 = **32.0%** | 0.55 × 0.92 = **50.6%** | **1.6×** |

The frame opens up 1.6× and the text zone lifts 3.7×. The asymmetry is the point:
the previous stack crushed the region the type sits on hardest, which is why the
heroes read as black slabs rather than as photographs with type over them.

**One owner for the scrim.** `0.2 / 0.5 / 0.88` was written literally in five
places — `page-hero.css` plus the four canonical overlays (`.about__hero-overlay`,
`.our-story__hero-overlay`, `.visit__hero-overlay`, and Giving's stacked gradient).
All five now read `var(--hero-scrim-soft|mid|strong)`, so scrim strength has exactly
one declaration site. Giving keeps its second gradient layer (the brand tint); only
its tone layer was tokenised. This is the same defect class §13.10 round 1 failed on
(check 2, palette with no single owner) closed for a second value.

**A defect found while inventorying, and fixed.** `NewBelievers.css`'s
`@media (prefers-reduced-motion: reduce)` block hard-coded the loaded hero at
`opacity: 0.9` — a value left over from when that photo sat at 0.9, never updated
when the hero moved to the family band. Under `reduce`, the photo rendered **2.25×
brighter** than for every other reader. It now carries the family value. Verified
live on the shipped build: `.newbelievers--loaded .newbelievers__hero-img` resolves
to `0.55` both with `prefers-reduced-motion: reduce` and with `no-preference`.

**A method correction, reported rather than quietly fixed.** The first pass of this
revision sampled node rectangles collected at *element* level. Four plates read
exactly **1:1** — `about__hero-cta` and `our-story__hero-buttons`, both widths. That
was an artifact of the node, not a contrast failure: both are flex **containers**
that render no glyphs at all, they inherit `--hero-text` (`#fff`), and each holds a
**white-filled** primary button. Sampling the container's box with white ink
measured the white button fill against itself. Re-collected with text-node
`Range.getClientRects()` — the exact glyph box, so the label is measured against the
fill it actually sits on — and the same plates measure **5.70:1**. All 24 plates were
then re-measured on the glyph method, so the set is one method end to end and
comparable row to row.

**Results — 24 plates, 138 text nodes, zero failures.** Worst ratio per plate, on
painted pixels, text-shadow forced off:

| Route | 1280 | 375 | Binding node |
|---|---|---|---|
| `/about` | 5.70 | 5.70 | `about__hero-btn--primary` (4.5) |
| `/about/story` | 5.70 | 5.70 | `our-story__hero-btn--primary` (4.5) |
| `/baptism` | 5.70 | 5.70 | `baptism__hero-btn--primary` (4.5) |
| `/giving` | 5.70 | 5.70 | `giving__hero-btn--primary` (4.5) |
| `/visit` | 5.70 | 5.70 | `visit__cta--secondary` (4.5) |
| `/new-building-project` | 5.70 | 5.70 | `building__btn--primary` (4.5) |
| `/sermons` | 5.76 | **5.35** | `page-hero__accent` (3.0) |
| `/events` | 8.42 | 8.35 | `page-hero__accent` (3.0) |
| `/contact` | 12.62 | 12.73 | `page-hero__title` (3.0) |
| `/resources` | 13.50 | 14.22 | `page-hero__subtitle` (4.5) |
| `/new-believers` | 15.18 | 13.44 | `page-hero__subtitle` (4.5) |

The figures in brackets are each node's own threshold. **The global floor is
5.35:1**; the binding constraint in the family is the button pairs at **5.70:1
against a 4.5:1 floor — 1.27× headroom**, and those are solid-fill pairs that no
scrim change can move. Every other node is a photograph-backed reading.

**Theme invariance, now proven on pixels rather than on computed colour.** The
theme-invariant claim in §13.6 previously rested on every hero text node resolving
to an identical `color` in both modes; identical *computed* colour does not prove
identical *painted* surface. Plates were therefore captured in both themes on the
same build and differenced:

- `/about` — the hero band **y100–799 is 0.00% differing pixels**. Only the header
  strip (y0–99) and the strip below the hero (y800–899) differ; those are chrome and
  differ identically on every route.
- `/events` — identical except **x648–1204 at y700–799**, which is exactly the
  `events__hero-meta-chip` box: the one node whose colour is deliberately not
  theme-invariant (dark ink in light mode). §13.6's single stated exception is
  confirmed to the pixel.
- `/resources` — differs across the frame, but this is the autoplay `<video>`, not
  the theme: its y150–650 mean is **61.0 dark vs 61.1 light**, out of 255. Two
  captures of a playing video are two different frames. Mean equality to a tenth of
  a unit is the evidence that the theme is not moving it.
- `prefers-reduced-motion` was *not* what caused any of the above; the default
  capture state is `no-preference`.

**The `/new-believers` hero line.** On direction, a sub-heading was added under the
H1: *"You prayed the salvation prayer. Let us help you take the next steps in your
walk with Jesus."* — drafted, not supplied, and **flagged for approval**. Every
clause is the page's own copy rather than a new claim: *"if you prayed the salvation
prayer"* is the form section's wording, and the offer to help is the intro card's
("we would love to connect with you, pray for you, and help you grow").

It is emitted as an **`<h2>`**, per the direction's wording ("create the H2 wording
under H1"), styled with the family `page-hero__subtitle` class. The other ten heroes
use a `<p>` in that slot. This single divergence is deliberate and recorded here;
offered to the client to align either way, and it is a one-line change in
`NewBelievers.jsx` if the family form is preferred.

**Re-verified on this build.** `tsc --noEmit` 0 errors; `next build` exit 0;
accessibility sweep re-run over the eleven unified routes — **11/11 score 100 with
zero failing audits**. The reduced-motion value was read live, not inferred. Nothing
in this revision touches a route held back by direction (§13.7), and the home hero's
eyebrow — the one hero pill deliberately retained — is unchanged.

**Captures.** Committed, in `docs/verification/heroes/`: `tone-about-1280.png` and
`tone-about-375.png` — the revision's rendered state, which pairs against the
already-committed pre-revision `lcp-about-1280.png` / `lcp-about-375.png` to make the
before/after readable; `tone-new-believers-1280.png` / `tone-new-believers-375.png` —
the new H2 in place at both widths; and `tone-sermons-1280.png` /
`tone-sermons-375.png` — the family's tightest contrast floor. The remaining sixteen
`tone-*` frames are scratch and gitignored with the rest of the intermediates.

**Method, for re-running.** Node rectangles for the contrast table are collected as
text-node bounds — `Range.selectNodeContents(textNode).getClientRects()` unioned —
and each node's `color`/`fontSize`/`fontWeight` read off its parent element; this is
the step that fixes the container-vs-glyph error described above and must not be
replaced by `getBoundingClientRect()` on the element. Plates are captured with every
glyph and text-shadow forced transparent
(`color: transparent; -webkit-text-fill-color: transparent; text-shadow: none`,
applied to `*` and both pseudo-elements), then measured with the committed
`scripts/pixel-contrast.mjs`, which needs `need: 100` in the node JSON to print every
ratio rather than only the violations. Theme is set by writing `nbcfc-theme` to
`localStorage` and applying the `light`/`dark` class to `<html>` before navigating,
matching `src/lib/theme-init.ts`.

### 13.12 Control radius unified at 16px, and the fixed side tab

**The direction was two problems, not one.** "Every button the same radius, matching
Elevation" and "buttons are not responsive on a small screen, look at this image."
The first was real. The second was misattributed: the button in the image was
correct, and something else was covering it. Both are fixed, differently.

**1. The reference, measured rather than eyeballed.** elevationchurch.org was loaded
and every button-ish element inspected. `MuiButton-contained` — 19 of 19 — computes
to **`16px`**, 40px tall, 24px padding, 16px/700 label. Cards: `16px`. Media: `16px`.
The only other values anywhere on the page are `4px` inside the third-party Osano
consent banner and `50%` on circular `MuiIconButton` / `MuiFab`. They have no pill
shape at all. One value for controls, one for circular icons.

**2. What we had.** Thirteen distinct radii on real controls, across 20–26 routes at
375px:

| | | | |
|---|---|---|---|
| `999px` ×77 | `8px` ×61 | `10px` ×38 | `50%` ×27 |
| `20px` ×21 | `0px` ×20 | `12px` ×18 | `16px` ×16 |
| `24px` ×13 | `18px` ×9 | `14px` ×6 | `100px` ×5 |
| `9999px` ×1 | | | |

Eleven rectangular values where the reference has one. (The `--radius-pill` consumer
count and the hard-coded `999px` count that followed this list in an earlier draft were
wrong and are corrected in item 14.)

**3. The revision.** `--radius-control: 16px` added to `variables.css`, and every
control rule repointed to it so one value has one owner — rather than hundreds of local
re-declarations left dead beside a token (the CSS carried **217** `var(--radius-control)`
declarations at that revision, and carries **223** at HEAD — see item 18).
`--radius-pill` survives for containers, badges and progress tracks only
and is now used by no control. The testable rule is stated in §5.

**4. Two bugs in my own sweep, both silent.** Recording them because both produced a
plausible-looking partial result:

- The selector matcher used a `(?![\w-])` lookahead, which refuses to match a class
  inside its own BEM modifier — `.about__hero-btn` never matched inside
  `.about__hero-btn--primary`. 96 controls were silently skipped by a regex that
  looked correct.
- `999px`, `9999px` and `100px` were in the "already a circle, skip" list. On a box
  wider than it is tall, `999px` **is a pill** — the exact shape the pass exists to
  remove. Treating those as circles is why the first run changed only 30 rules.

Neither was visible from the sweep's own report. Both were found by asking the DOM
which rule actually supplied each non-compliant radius (`el.matches(rule.selectorText)`
over every declaration with a `border-radius`), which is the only reliable way to find
a cascade override.

**5. Three classes of straggler the token sweep could not see**, each fixed by hand:

- **Controls with no radius declared at all** — a `border-radius` rewrite cannot fix a
  missing declaration. `.faq-item__trigger`, `.events__card-image-wrap`,
  `.events__news-thumbnail`, `.latest-sermon-card__media`, `.newbelievers__video-facade`,
  `.giving__confession-trigger`, `.youth-418__btn`, `.youth-418__social-btn`,
  `.youth-418__gallery-btn` had none, so they rendered square.
- **Media-query overrides.** `.social-btn` is `var(--radius-control)` at its base rule
  and was `14px` again inside a media query. `.quick-link` likewise at ≤480px, twice.
  A base-rule rewrite does not reach these.
- **A grouped selector.** `.why-card, .testimonial-card, .quick-link { border-radius:
  var(--gt-radius-sm) }` — one rule, three selectors, one of which is a control. The
  control was split out into its own rule rather than dragging two cards with it.

**6. A declared `50%` that was not a circle.** `.events__calendar-dropdown-btn` is a
40×40 circular icon at ≥768px, but ≤767px it becomes `width: 100%` with a text label.
`50%` on 177×40 renders an **ellipse**. The lenient reading of "declared `50%` is
exempt" would have kept it. It is now `16px` in the stretched variant, circle only
where it is actually square. This is why §5 rule 2 tests geometry, not the declaration.

**7. The small-screen break in the screenshot — what it actually was.** The home hero
CTA measures **320×42 inside a 360px viewport**, 20px side margins, single line,
no clipping. Across 20 routes at 375px: **zero text clipping, zero undersized
targets** — no control below 24×24, so WCAG 2.2 target size passes; the only elements
past the viewport are `.ministry-card` and `.step-detail-tab`, both horizontal scroll
rails working as designed; `docScrollWidth` 360 < 375, so nothing overflows. The
buttons were never the responsive defect.

`.website-feedback-fab` was. `position: fixed; right: 0; top: 50%` put a 40×96 overlay
in the vertical middle of **every** page. Measured at 375px it covered the home hero
CTA's right cap — 20×36px, **5% of the button**, which is why the pill read as cut off
— and **9%** of the `/about/pastors` "Founders" switcher.

**8. Moving it was not sufficient — this is the part worth remembering.** Moved to the
bottom-right and stacked above `.back-to-top`, it still covered controls, because at
375px the *taller* heroes put their CTAs at y=646..742 in an 812px viewport — precisely
the tab's new band: `/about` 8%, `/about/story` 8–9%, `/visit` 9%, `/giving` 5% and
12%, `/new-building-project` 8%. A fixed overlay in a 360px viewport collides with
something wherever it sits; the placement only decides *what*.

So the tab **reveals on scroll** (`REVEAL_AT = 380` in `WebsiteFeedbackFab.jsx`), the
same device `.back-to-top` already used at 280. At rest it is `visibility: hidden` +
`opacity: 0` + `pointer-events: none`, which also keeps it out of the tab order — a
control nobody can see must not be focusable, and that is verified below.

**9. Verification, measured on this build.**

- **Radius contract asserted, not enumerated.** *square (|w−h| ≤ 1) + no alphanumeric
  label + ≤72px ⇒ `50%`; everything else ⇒ `16px`*. Superseded figures below; the
  corrected census is in item 16. The original run: **886 control instances across 36
  routes × {375, 1280}: 2 flagged** (155 circle, 731 at 16px). Re-run in the OpenCode
  built-in browser at its 1000×700 viewport over 14 routes: **217 control instances**,
  **0 violations** (a control count that happens to share its digits with the
  `var(--radius-control)` declaration count — different populations, both real).
  That 36-route list was **not** every route, and the census could not see inline
  styling or pre-reveal motion elements — item 16 corrects both.
- **The one flag was a control whose corner cannot paint, and it is not a defect.** `.sbi__video-facade`
  is a full-bleed click target (`position: absolute; inset: 0`) inside `.sbi__video-frame`,
  which is 16px with `overflow: hidden`. The rounding the visitor sees belongs to the
  frame and clips this element, so a radius on it would be invisible. A check that reads
  only the element's own computed value cannot see the parent's clip. Named here rather
  than fixed, and explained in the rule itself. An earlier draft named
  `.series-landing__media` as a second member of this class; it is not one — it paints no
  corner of its own, so it is out of scope by the predicate, not an exception to it (item 16).
- **Occlusion at rest: 0 controls covered, on all 26 routes at 375px.** Under scroll
  the tab is still a fixed overlay and the honest number is not zero: at 1400px of
  scroll it touches `latest-sermon-card__media` on `/` (2%), `visit__expect-card--action`
  (6%; now `.visit__expect-survey`, §24), `giving__card-btn` (7%) and `giving__banking-copy` (34%). Nothing at rest, and
  no hero CTA at any scroll offset the hero is on screen for.
- **Keyboard and hit-testing.** Hidden: not focusable, and `elementFromPoint` at the
  tab's own centre resolves to `about__hero-cta` — the CTA underneath is clickable.
  Revealed: focusable, top of the hit test. The two fixed controls do not overlap — tab
  `646..742`, back-to-top `754..794`, gap 12px.
- **Accessibility: 1.00 on all six routes tested** in the built-in browser
  (`/`, `/events`, `/youth`, `/giving`, `/worship`, `/groups`), best-practices 1.00.
  `/events` carries one pre-existing SEO failure, `link-text` — the calendar buttons
  with no `aria-label` already on the unfixed register, not introduced here.
- **Console errors: 0** across 10 routes, scrolled through. `tsc --noEmit` 0 errors.
  `next lint` 0 errors (96 warnings, all pre-existing). `next build` exit 0.

**10. Deliberate exemptions, and separately the ring-only population.** The first list is untouched,
but it holds two kinds and collapsing them was the round-10 error: one kind is **out of the
predicate**, the other is **inside the predicate and exempt from the shape steps only**.

**(a) Not controls — out of the predicate entirely.** `PledgeConsole .rail`,
`AdminPanel .filterGroup`, `.badgeGreen`, `.badgeRed`, `.timeline-step-icon` (a `<div>`
badge), `.sermons__hero-scroll-bar` — containers and badges, which keep `--radius-pill`
(`.timeline-step-icon` reaches that value through a literal `999px !important` rather
than the token; value right, owner wrong, and it is a `<div>` either way).
`.website-feedback-fab__star` is a 44×44 glyph button and therefore takes `50%` like
every other square icon button; the rule has no carve-outs. It is named here to close the
question, not as an exemption.

**(b) Controls whose box shape is the brand mark's — `.header__logo` (8px) and `.drawer__brand`
(12px).** Both are `<a>`s. Both declare `border-radius` and, in their `:focus-visible` rule, an
`outline` — `.drawer__brand` shares one rule with the drawer's other four controls
(`Header.css:2100–2107`), `.header__logo` has its own (`Header.css:132–135`). §5's outline bullet
therefore puts them **inside** the predicate, and an earlier draft of this item listing them under
"not controls" was a contradiction, not a shorthand: an element cannot be exempt as a non-control
*and* governed as a ring painter. The resolution is the one §5 rule 3 now states in full — the ladder
does not assign them a shape step, because the radius exists only to clip the shimmer sweep to a
rounded frame; and the ring clause **is** satisfied, because neither focus rule declares a radius.
The 8 against the 12 is not a divergence needing a single value: each is the clip frame for its own
sweep, and neither is a ladder step. If one frame value is wanted across both marks that is a
content decision, not a gate item — it changes a shimmer clip, not control geometry.

**Correction:** an earlier draft of this list also carried `.header__nav-link`,
`.header__nav-trigger` and `.header__mega-item` as "navigation links, not buttons", and
that was **wrong** — they are `<a>`s that paint a fill on `:hover`, so they are controls
and they are on the token (§13.12 item 17). The heading of this item reads "deliberate
exemptions"; that entry was not one.

Ten selector entries also declare **no radius at all**, and each is correct — but for **four
different reasons**, and collapsing them was the mistake an earlier draft made. All ten are
transparent with no border:

- **Three of the ten listings — two distinct elements — are parent-clipped** —
  `.groups__faq-trigger` and `.groups__portal-tab-trigger` (listed here and again as
  `Groups .groups__portal-tab-trigger`, so the pair occupies three listings). Each is a
  `width: 100%` `<button>` whose only paint is a hover fill, flush inside a rounded clipping
  parent (`.groups__faq-item` 12px, `.groups__portal-tab` `--radius-control`, both
  `overflow: hidden`), measured this round as inset exactly 1px on all sides. Flagged, not fixed —
  a token on either would be clipped away. Full measurement in §5.
- **Four are the square-ring case** — `.events__card-cta`, `AdminPanel .linkBtn`,
  `.worship-lyrics-close` and `.res-prayer__card-cta`. Each is transparent with no border, and each
  has a `:focus-visible` rule that declares an outline and **no radius**, so the ring is square on a
  square box: internally consistent, and **in scope but satisfied by construction** — not *exempt*.
  §5 decides this case explicitly, and the wording is the decision: because these elements are
  governed, a radius later added to one of these focus rules is a defect this contract catches. An
  earlier draft of this bullet said *out of scope by absence*, which contradicted §5's outline bullet
  and is corrected.
  `.worship-lyrics-close` and `.res-prayer__card-cta` were each in the group below in an earlier
  round and each was given an authored ring — `.worship-lyrics-close` for **consistency, not
  conformance**, and `.res-prayer__card-cta` because a standalone control also has to clear
  SC 2.5.8's 24×24 floor and its box was doing that on `min-height` alone with no authored
  indicator. **An earlier draft of this bullet overstated the `.worship-lyrics-close` reason:** it said
  the user-agent ring "sits at ~1.05:1 on the dark lyrics panel", which is wrong. Chrome's default
  ring there computes to `rgb(0, 95, 204)`, which measures **3.20:1** against the dark panel
  (`#0b0f19`) and **5.49:1** against the light one (`#f5f5f5`) — so it passed SC 1.4.11 in both
  themes. The 1.05:1 figure is the number for a *white* ring on the *light* panel, my own finding
  from the same round, misattributed to the UA ring. What the authored ring buys is that the
  indicator is **deterministic and brand-owned** rather than a platform accent colour that differs
  between browsers and OSes, at 3px instead of Chrome's default: **4.62:1** dark and **3.80:1**
  light. Neither of the two declares a radius, so both land here rather than needing a ladder value.
  Three of the four (`.events__card-cta`, `AdminPanel .linkBtn`, `.res-prayer__card-cta`) set
  `outline` only in the focus state; `.worship-lyrics-close` is the same shape.
- **Two author no edge at all in any state** — `.modal__close-button` and `.sbi__lightbox-close`.
  Each is `background: none; border: none` with no hover fill and no focus rule of its own.
  `.sbi__lightbox-close` also matches the broad `.sbi a:focus-visible` / `.sbi button:focus-visible`
  / `.sbi summary:focus-visible` ring rule (`SBI.css:97–99`), which also declares no radius — so ring
  and box agree there too.
- **`.header__nav-trigger`** — one listing, and the element is shared: `Header.jsx:391` puts both
  `.header__nav-link` and `.header__nav-trigger` on a single `<button>`, and the control radius
  arrives through `.header__nav-link`'s base rule (`border-radius: var(--radius-control)`,
  `Header.css:234`). The `.header__nav-trigger` rule declares no radius, which is what puts it in
  this list. **An earlier version of this bullet described that rule wrongly** — it said the rule
  "is only the 2px `::after` underline bar, a pseudo-element and out of scope". The rule is not a
  pseudo-element: it declares `border: none; background: transparent; cursor: pointer; font:
  inherit; text-align: left`, and the same selector carries a `:hover` fill (`:300`) and a
  `:focus-visible` outline (`:327`). It is the **`::after` bar** that is the pseudo-element, and
  the only `border-radius` anywhere under this selector is that bar's 2px. The classification is
  unchanged — no radius on the element from this class, one from its other class — but the reason
  had to be the real one.

**Correction — two entries left this list, and the count with them.** `.kids-faq-trigger` and
`.heartbeat-conference__modal-close` were on the list above until this round's orphan-rule audit
(item 24) established that neither selector exists any more: both rules were deleted, and only a
comment naming them remains in the stylesheet (`Kids.css:1352`, `HeartbeatConferencePromo.css:821`).
A selector that declares nothing cannot appear in an enumeration of selectors that declare nothing
*but* a missing radius. The list is ten entries across nine distinct selectors, not twelve, and §5's
cross-reference to it reads ten to match. This is the defect class the round-10 G1 pass caught: the
deletions and the enumeration were made in different passes, and the enumeration was not re-read
against the tree — the same rule this item's own note 6 states for the register.

**The correct reason is not "a radius cannot paint on them"** — that reasoning is what hid the
focus-ring cases in item 18. The defect this contract exists to catch is a **ring whose radius
disagrees with the box it rings**: the radius is on the box, or it is on a focus rule and should
not be. Five rules did the latter and all five are fixed in item 18. These ten do not.

**Where the ring-only population actually lives, and a correction to my own scan.** The ten
above are what a class-keyed scan finds. A ring can also arrive from a **broad element selector** —
`.sbi a:focus-visible`, `.sbi button:focus-visible`, `.sbi summary:focus-visible`, `.footer__link:focus-visible`
— reaching elements no class-keyed scan would enumerate, and each of those is the same square-ring
case, governed by the same clause. Chasing this, my scan for this round reported
`.promo-conference__btn--primary`, `--outline` and `--ghost` as controls that paint a fill and
declare no radius — which would have been a real ladder violation. **It was wrong, and the error is
instructive:** those elements carry `.promo-conference__btn` as well, and *that* rule declares
`var(--radius-control)`. The scan keyed on the modifier class while the element carried the base
class — precisely the error item 17 names, reproduced in the act of looking for its consequences.
The census, which keys on the element and reads computed style, had it right all along at 0
violations.

**11. Flagged for the client, not decided.** `.website-feedback-fab` is a *Resources*
shortcut duplicating the header nav, and on a 360px-wide viewport it is a permanent
2.5% overlay that still brushes content under scroll (see 9). Keeping it visible on
phones cost 5–12% of five hero CTAs; hiding it below 768px would remove the last of it.
Scroll-reveal is what was done. And `.website-feedback-fab__input` / `__textarea`
declare `8px` against `--radius-input: 4px` — a real divergence from §5, left alone
because the direction was controls, and offered as a one-line fix.

**12. `/survey` is an orphan whose styling never existed.** It is not in the sitemap and
nothing links to it. It was also outside the earlier 36-route list, so it contributed
nothing to those numbers; the corrected census measures it, and its submit button is one
of the four flags. Every class on it is a Tailwind utility and
`/survey` renders **no utility rules at all**, so it is raw UA chrome end to end:
the submit button computes to **58×21, `border-radius: 0px`, `background: rgb(239, 239,
239)`, `padding: 1px 6px`, Arial** — a default browser button. 58×21 also fails WCAG
2.2 target size (2.5.8) at 24×24, and its textarea is a raw UA textarea.

**Root cause, and why it was not fixed here.** `tailwindcss@^4` and
`@tailwindcss/postcss@^4` are installed, but `src/styles/global.css` opens with the
**v3** directives `@tailwind base; @tailwind components; @tailwind utilities;`. Under
the v4 plugin those are inert: grepping the built CSS for `.rounded-xl`, `.bg-amber-600`,
`.px-6` or `.flex` returns **nothing**. No utility class anywhere on the site has ever
emitted a rule. The cost is concentrated on three pages that lean on utilities —
`/survey` (totally), `/privacy-policy` (11 utility tokens) and `/disclaimer` (9) — the
latter two survive because they also carry real `.nbcfc-card` / `.nbcfc-heading` /
`.nbcfc-text` classes.

The fix is one line — v4 wants `@import "tailwindcss";`, or `@import
"tailwindcss/theme.css" layer(theme)` plus `@import "tailwindcss/utilities.css"
layer(utilities)` to bring back utilities *without* preflight. It is **not** in this
branch, deliberately: turning it on either enables a global preflight across a
hand-styled site or restores utilities on three pages at once, and either needs its own
375/1280 verification pass. It is also not a pure win — `rounded-xl` is 12px, off this
scale. `/survey` should probably be redirected or deleted rather than restyled, since
the styled `SeriesDiscussionsSurvey` component already exists.

**13. One measurement artefact worth knowing about.** Chasing the last violations, a
navigation to `/pledge` (a 307 to the campaign page) reported nine old radii — the
header at `8px`, `.building__btn` at `999px`, the fab tab at `10px`. That looked like an
entirely unswept CSS surface. It was not. The 307 drops the query string, so the landing
document was fetched at a URL the browser had cached from a **previous build**, and it
loaded that build's stylesheets: `/pledge` resolved `b4862ff…`, `88dd2ea…`, `cdd947f…`
while the same URL navigated directly resolved `024de0c…`, `592171f4…`, `effb2fd8…`.
Four checks settle it — the on-disk built CSS has `var(--radius-control)` for every one
of those selectors; the same URL navigated directly is clean; cache-busted is clean; a
hard reload is clean. A redirect that drops your cache-buster will silently show you an
old build.

**14. The G1 review found a real miss, and the check was void in one place.** The design-system
owner returned **BLOCK** on this artifact, on three grounds, and all three were corrected rather
than argued.

The substantive one: **`.res-player__yt` was still `999px`.** It is a labelled `<a>` with a fill,
a border and `padding: 0.55rem 1.1rem` — unambiguously a control — and it is the *Watch on
YouTube* link that mounts only after `.res-player__facade` is clicked on `/resources`. The
sweep as it then stood (**886 instances, at-rest, 36 routes**) is a census of controls
**resident at first paint**, so an element that does not exist until a
click is invisible to it, and my static pass had missed it because its class name contains no token
from my `btn|button|cta|trigger|tab|pill|chip` filter list. Both the element and the filter were the
bug. `.res-player__yt` is now `var(--radius-control)`. Re-ran the static scans two other ways — every
rule whose name reads like a control and that paints a fill or border (`2px` `::after` underlines,
4 `__cta` `<div>` containers, `.quick-link__icon`, `.groups__church-center-open` already on-token),
and every rule that carries `cursor: pointer` with a fill and an off-token radius (**0**) — plus
every painted `text-decoration: none` rule, which returns **3**, all card containers
(`.events__card`, `.kids-contact-card`, `.promo-conference__guide-card`). `.res-player__yt` was the
last one.

The second ground was that **§5 read two ways against the CSS** — rule 2 said "carries no
alphanumeric label", which is a claim about *text content* on an element whose own box never
contains text, and rule 3 left inputs in the ambiguous middle between "control" and "non-control"
depending on which sentence you read first. Rewritten against a defined predicate: a control is an
interactive element that **paints a corner** (fill or border present, else out of scope entirely),
rule 2 is stated as three conjunctions over **geometry — square `|w−h| ≤ 1`, no visible alphanumeric
text, longer axis ≤ 72px**, and inputs/textarea/select are named explicitly as out of scope on rule
3 rather than left to inference. The rule now also says outright that the test is **the element and
its painted box, never the class name**, because that is precisely how `.res-player__yt` survived.
(The "fill or border" clause in this sentence was itself too narrow and is **superseded in item 19**:
the predicate now admits **four** paint kinds — a fill, a border, an `outline`, and a `box-shadow`
spread ring.)

The third ground was that validator **row 10 was aspirational**: it asserted the live number as
though it covered the whole surface, when it covers the at-rest surface only. Row 10 now states the
sample boundary and names the click-mounted exceptions and the static complement that covers them
(the same edit is applied to all four copies of the row).

Two numbers in the earlier text were also wrong and are now corrected: `--radius-pill` was said to
have "six" consumers when it has **five** (`.rail`, `.filterGroup`, `.badgeGreen`, `.badgeRed`,
`.sermons__hero-scroll-bar`), and the sentence after the prior-state table read the 77
pre-sweep *control-rule* count as though it were a count of hard-coded declarations. They are two
different populations. The measured figures are **77 control rules** declaring `999px` before the
sweep (all now on the token) and **49 literal `999px` declarations** surviving after it, none of them
on a control. The prior-state list was a rule-match count from a parser with a known bug; it should
never have been stated as a declaration count.

**15. The second G1 round found two more, both in §5 itself.** Re-review returned **BLOCK**
again, on neither of the six items it had asked for — those were all verified closed. It blocked
on two things the first round had not looked at, and both were real.

**(a) A ladder row naming a component that does not have that value.** §5 listed
`--radius-rail | 16px | Barometer rails`. The barometer rail is `--radius-pill`
(`PledgeConsole.module.css` `.rail`, fills at `border-radius: inherit`), and three other
statements inside the same section said so. One role, two values, in the section that owns the
ladder. Worse, `--radius-rail` had **zero consumers** — a token whose *name* was the trap: an
agent following the ladder would repoint `.rail` and change the product. Resolved by deletion.
The token is gone, the row is gone, and §5 now says explicitly that there is no `--radius-rail`
and why, so the absence is a decision rather than an omission. §1's narrative line and the
compact token dump both said "16px on barometer rails" and are corrected to "on controls and
cards".

**(b) §5 promised a divergence list it did not contain.** The section opened with "where the
repo still diverges from it, the divergence is listed at the end of this section rather than
hidden" — and the end of the section held whitespace philosophy, the z-ladder and a header-stack
note. The input and card divergences existed only in item 11, in §13.12. A reader of §5 learned
that inputs take `4px` and would not learn that `.website-feedback-fab__input` renders `8px` and
`.groups__search-input` renders `999px`. The register is now **in §5, below the control rule**,
with both divergences and their counts, and the opening sentence points at where it actually is.

Both grounds were consequences of the same habit: asserting a section is complete because its
positive claims are true, without asking what it says about the places it does not meet. The
ladder is now 5 rows for 5 roles and the only components named in it are ones whose values were
read from the CSS.

**16. The third G1 round found five real controls and two blind spots in the census itself.**
Re-review blocked again, and again on things the previous rounds had not looked at. It was
right on every count, and one of the findings invalidated the census that rounds 1 and 2 had
both leaned on.

**The five real defects.** `/giving/cancel` and `/giving/return` each carry two `<Link>`
elements with a fill or a border and an **inline** `style={{ borderRadius: '0.5rem' }}` —
8px, on a live control, on two routes that were never in the sweep. And `/visit`'s
`.visit__expect-card--action` — the survey entry `<button>` — was **14px**, inherited from
`.visit__expect-card`. All five are now on the token (the base card carries `--radius-card`,
the `--action` variant re-states `--radius-control` for intent). (Both `visit__expect-card`
classes were later replaced by `.visit__expect-survey`; see §24.) `/visit` went from 14 to 16
controls in the census once it was measured properly, which is the point of the next
paragraph.

**Blind spot 1 — the route list, not inline styles.** The heading of this bullet in an earlier
draft said "inline `style` attributes", and that was the wrong diagnosis. The census walks the
DOM and reads **computed** style, so an inline `style={{ borderRadius }}` is measured exactly
like a stylesheet declaration. The two giving `<Link>`s were missed for a simpler reason:
`/giving/cancel` and `/giving/return` were **not in the route list**. What *is* true is that the
complement method described in item 9 — enumerating `border-radius` declarations out of
`document.styleSheets` — cannot see an inline style, so the two halves of the stated coverage had
a hole between them: the census never visited the routes, and the rule scan could not have seen
the declarations if it had. Both are now closed — the routes are in the list, and the census
reads computed style.

**Blind spot 2 — pre-reveal motion elements, and this is the serious one.** The census skipped
any element computing to `opacity: 0`. That is the *initial* state of every framer-motion
`whileInView` element, and this site uses **130 of them across 21 files**. Every animated
control below the fold was therefore invisible at rest. `.visit__expect-card--action` was one
of them. (Now `.visit__expect-survey`, §24.) The census now **force-reveals first** — scroll the whole document, let the reveals
fire (`once: true` keeps them), scroll back — and skips only `display: none` /
`visibility: hidden`. Mid-reveal elements are counted and reported rather than dropped.

**What the corrected census said, and how it changed again in the next round.** At the end of
this round it stood at **40 routes × {375, 1280} = 944 control instances, 6 flags** — two
"parent-clipped false positives" at each width and the `/survey` orphan at each width. Round 4
(item 17) then removed one of those flag classes by tightening the predicate, added five
controls this round had not reached, and found that one batch of this census had been run at a
single width while the total was quoted as two. **The final figures are in item 18: 1,792
instances, 4 flags.** Every route in `src/app` is in the 40 except `/admin` and `/admin/pledge`
(auth-gated) and the two `[id]` routes (no fixture id) — excluded explicitly, not by omission.
The route list also gained four routes the very first run never visited:
`/giving/cancel`, `/giving/return`, `/resources/series/the-key-to-a-victorious-life` and
`/admin/login`. **The earlier "every app route is in the 36" claim was false** — it was 36 of
44.

**One of those six flags was a misclassification, and it is worth the correction.**
`/resources/series/the-key-to-a-victorious-life` has `.series-landing__media`, a labelled `<a>`
which this round called a second member of the parent-clipped class alongside
`.sbi__video-facade`. It is not. `.series-landing__media` has **no background and no border of
its own** — the artwork is a child `<img>` — so it paints no corner and is **out of scope by the
predicate**, not an exception to the rule. What they share is only that a rounded ancestor clips
them; what separates them is that the facade *does* paint a corner and therefore *is* a control
whose radius is invisible. Collapsing the two was the error. The geometric measurement stands
either way — flush inside `.series-landing__card` (24px, `overflow: hidden`), its corners
coincide with the card's, both top corners at 375px and the top-left at 1280px. Its interior
edges are square by design in a flush card layout; giving it a radius would round edges the
design means to be straight.

**Two counts corrected in §5.** The input register said `8px` ×4; the measurable truth depends
on the unit — **3 rules / 6 field selectors**. And the card register listed four values as
though it were the census: it is **112 card, panel and sheet rules**, of which **15 declare a
literal `16px`** — the right value with the wrong owner, which is precisely what a token exists
to prevent. Both corrected at the ladder, not here. (**The 112 was itself wrong**: its own
breakdown summed to 119–123, and it is **withdrawn** as irreproducible in item 19, replaced there
by a definition whose test reads the declaration and yields **416**.)

**The pattern across all three rounds.** Round 1 was a control the sweep could not see *by
class name*. Round 2 was a ladder row naming a component that did not have that value. Round 3
was five controls the sweep could not see *at all* — inline-styled and pre-reveal — plus a
register that was a sample wearing a census's clothes. Each round the code was mostly right and
the *statement about it* was wrong. That is the failure this section exists to catch.

**17. The fourth G1 round found the shape of the gap rather than one more instance.** Re-review
blocked a fourth time, and this round was different: its finding was not a single element but the
*mechanism* that had hidden every previous one. Four rounds, four different ways an element can
be invisible to a scan that keys on class names at rest:

| Round | The miss | Why the method could not reach it |
|---|---|---|
| 1 | `.res-player__yt` | Its class name contains no token from the control-word filter |
| 2 | the `--radius-rail` ladder row | A *statement* about the code, in the section that owns the contract |
| 3 | the four inline-styled giving `<Link>`s, `.visit__expect-card--action` (now `.visit__expect-survey`, §24) | Inline `style` attributes; pre-reveal `whileInView` opacity 0 |
| 4 | `.pastor-social-row a`, `.header__nav-link`, `.header__mega-item`, `.events__calendar-dropdown-menu a` | Styled by an **ancestor-owned descendant selector**, mounted after a click, and painting **only on hover** |

**The element.** `.pastor-social-row a` is a bare `<a>` with no class of its own — the selector is
`.pastor-social-row a` — 34×34, icon-only (lucide glyphs, the name carried by `aria-label`), with a
gradient fill and `border-radius: 9px`. By rule 2 it is a circular icon button and takes `50%`.
It is now `50%`. It sits behind the founders tab on `/about/pastors`, and **Founders is not
the default tab**, which is why the at-rest route sweep saw **0** social anchors and exactly
**one** painted circle on that route — the 40×40 `.header__hamburger`, not a social anchor.
After the tab is mounted the route carries **6** circles: that hamburger plus **5** social
anchors (3 for Dr Nicky, 2 for Ps Lillian), all five measuring 34×34 at `50%`. The block
renders 5 anchors, not 6; an earlier draft said six, which counted an anchor that does not
exist.

**The predicate was wrong, and this is the substantive correction.** §5 said a control *paints a
corner*. Measured only at rest, that sentence is false for three elements that paint a corner
**on hover**: `.header__nav-link` (`8px`, `:hover { background: rgba(255,255,255,0.06) }`),
`.header__mega-item` (`10px`, `role="menuitem"`) and `.events__calendar-dropdown-menu a` (`8px`,
`role="menuitem"`, and it only exists while the calendar menu is open). §5 now says the test is
measured **across every state**, and the earlier "navigation links with no fill or border"
exemption is gone — it was not a judgement call, it was wrong. All three are on the token; the
menu panel itself went `12px` → `--radius-card`.

**The third census blind spot: gradient-only fills.** The probe tested
`backgroundColor !== 'rgba(0, 0, 0, 0)'` and nothing else. An element filled by
`background: var(--grad-brand-fill)` — as `.pastor-social-row a` is — computes to
`rgba(0,0,0,0)` and was read as *no fill*, so the probe skipped it before it could measure a
radius. Three of the four defects in this round were gradient-filled. The probe now also tests
`background-image !== 'none'`.

**The complement, re-keyed — and this is what should have been done from round 1.** Instead of
scanning class names for control-ish words, two rule-level scans were run:
every rule whose selector **ends in a bare element selector** (`a`, `button`, `label`, `summary`)
that also paints, and every selector that **gains a fill on `:hover`**. The first returns **5
rules**, 3 already correct. The second returns **11 hover-filled selectors whose base radius is
off-token** — of which **2 are real controls** (the header pair above) and the other 9 are
`<div>`s, cards, a glass panel, and two `::-webkit-scrollbar-thumb` pseudo-elements. Keying on the
*element type in the JSX* and on the *states of a rule* reaches all four of this round's defects;
keying on class names at rest reaches none of them. That is the shape of the gap, and it is why
four rounds happened.

**A number fell for a reason that was not a fix.** The flag count dropped from 6 to 4 between
rounds, and only two of those four flags were ever real. `.series-landing__media` stopped being
flagged because the predicate tightened, not because anything about the element changed. A count
that improves because the definition moved is a result about the definition. Both facts are stated
here rather than only the better-looking number.

**An error in my own final census, caught before it was published.** The census was run in
batches; **batch A was executed at 375px only**, and then summed into a total described as being
over `{375, 1280}`. Re-running the missing half returned **214** where the single-width run had
returned 95. The total published at this point was **943 instances across 40 routes × {375, 1280}:
214 + 504 + 225, with 4 flags**. Every batch, every route, both widths, force-revealed, zero probe
failures. The wrong total was 824; it would have understated the sample by 12%. **Item 18 then
widened the mount pass from three selectors to `button[aria-expanded]` as well, which nearly
doubled the sample — the figure to use is item 18's 1,792.**

**Verified counts at that revision** (217 `var(--radius-control)` declarations; item 18 carries
the current **223**). `var(--radius-pill)` has exactly **5** consumers, checked by rule rather than by
grep: `PledgeConsole .rail`, `AdminPanel .filterGroup`, `.badgeGreen`, `.badgeRed`,
`.sermons__hero-scroll-bar` — none of them a control.

**18. The fifth G1 round reopened what the predicate admits — a different axis from the first
four.** Rounds 1–4 each widened *where to look*: class name → element type → mount → state.
This round widened *what counts as a painted corner*, and it started by falsifying a sentence in
§5 that had been there from the beginning:

> *"An element with neither [fill nor border] has no painted corner, so no radius is required of
> it and it is out of scope; **setting one would change nothing**."*

That sentence is false, and five rules prove it. `border-radius` shapes an **outline** as well as
a box, so an element whose only painted edge is its `:focus-visible` ring **is a control the ladder
governs** — the radius belongs on the box, and the ring follows it. Five rules drew it the other
way, with the radius on the focus rule instead:

| Rule | Was | Element |
|---|---|---|
| `.about-timeline-nav__link:focus-visible` | `4px` | `<button>`, desktop only (`min-width: 1300px`) |
| `.visit-timeline-nav__link:focus-visible` | `4px` | `<button>`, desktop only (`min-width: 1600px`) |
| `.worship-album-card:focus-visible` | `14px` | `<button>`, `background: transparent; border: none` |
| `.visit__contact-link:focus-visible` | `2px` | `<a href="mailto:…">` |
| `.note a:focus-visible, .giveLink:focus-visible` | `2px` | `<a>`s in the pledge form (Pledge is currently hidden) |

The first four were named by the reviewer; the **fifth was found by my own scan**, not theirs —
a rule declaring a radius in a focus state returns exactly **one** rule on this site, and it is
that one. Each of the five declared a radius on a *transparent, borderless* element. None is a
`div` or a decorative mark: every one is interactive.

**The rule now, and why it is stated the way it is.** §5 admits four paint kinds — a fill
(`background-color` **or** `background-image`; a probe that reads `backgroundColor` alone reads a
gradient fill as unfilled), a border, **an outline**, and **a `box-shadow` spread ring**, the last
added in item 19 because it is the other way this site draws a focus ring and `border-radius` shapes
it too.
Having admitted the ring, the fix is not to give it its own value: it is to put the
ladder value on the **box** and delete the `:focus-visible` radius override, because the ring
follows the box automatically. That removes the whole class of defect rather than the five
instances — a **ring that disagrees with the box it rings** is the thing that was wrong. All five
now declare `var(--radius-control)` on the element and nothing on the focus rule.

**The complement for this axis, run in both directions — and the figures here are post-fix.**
Every rule that declares an `outline` **property**: **144** (127 of them a visible outline, 17 only
`outline: none`). Of those, **4 also declare a border-radius** — and **none** of the four is a focus
rule. All four pair the radius with `outline: none`, so they draw no ring at all: they are **inputs**
— `.prayer-modal__field input` `12px`, `.baptism__form-group input`/`textarea` `14px`,
`.sbi__interest-input` `8px`, `.contact__form-input`/`-textarea` `14px` — where the radius is on the
box, so an outline (when one is drawn) follows it, and all four sit in the input register at §5. A
scan for **any** `:focus`/`:focus-visible` rule declaring a radius now returns **zero**. The
population this axis can reach is closed. (*144 and 127, not 143 and 126: one outline-only focus rule
was added after this round closed — `.worship-lyrics-close:focus-visible`, at 3px `--nbcfc-primary`
(4.62:1 dark / 3.80:1 light). It replaced reliance on the browser default, which measured 3.20:1
dark and 5.49:1 light and therefore also passed — this was a consistency change, not a repair, and
the bullet in item 10 that claimed the default was "~1.05:1" is corrected there. It declares no
radius and is the square-ring case, so it
adds a rule and changes no bucket below. The count is restated rather than left at the older figure.)

*Pre-fix, for the record:* those two figures read **5** and **one** when this round opened — the
pledge pair was the fifth rule, and the only one of the five that was a focus rule. The fix moved
both numbers. A figure that improves because a defect was removed says so, or it becomes another
count that looks complete.

**The complement for the kind this round added.** The predicate had to admit the `box-shadow` spread
ring alongside the outline, so it was measured the same way: **87** rule-blocks in
`src/**/*.{css,scss}` declare a `box-shadow` containing `0 0 0 <n>` — **97** counted per
comma-selector — **7** pairing it with `outline: none`, and **2** declaring a real `outline` in the
same rule. Add the **2** inline `<style>`-template rules in
`src/app/kids-church-survey/page.jsx` (three comma-selectors) and the whole tree reads **89 / 100 /
7 / 2**. Definition, so the numbers can be reproduced rather than believed: comments stripped,
at-rules (`@media`, `@supports`, `@layer`, `@container`) recursed into, one count per rule body
that declares the ring. (Round 9 caught this sentence still unit-free while item 20 claimed the unit
had been named "in both places"; item 22 records it.)

The **2** are `.back-to-top:focus-visible`, added by this unit, and
`.groups__btn-premium:focus-visible`, which dates from `7bc3734` (2026-10-28) and **is the single
two-channel rule the census counted at `39f72e1`** — so it is pre-existing, not this unit's, and an
earlier draft of this paragraph said "both added in this unit" and was wrong about half of its own
subject. A third selector, `.ministries-nav__btn:focus-visible`, is two-channel at
*selector* level — its ring is in a `:hover, :focus-visible` block and its outline in a separate
`:focus-visible` block — so a same-rule count gives 2 where a same-selector count gives 3. Both are
stated because "how many rules draw two channels" and "how many controls have two channels" are
different questions and the earlier sentence answered neither.

*(This paragraph previously read **88** / **99** / **7** / **8**. The 88 and 99 were right for a
different population than the one the sentence claimed to measure: they are the 86 / 96 CSS figures
at `39f72e1` plus the two inline JSX rules. The **8** was not a count of two-channel rules at all —
it was the number of ring rules declaring an `outline` property *of any value*, i.e. the 7 `none`
plus 1 real one. The number of genuinely two-channel rules at that revision was **1**. The figure is
restated here at the current revision with its unit and its population, and the misreading is named
rather than silently repaired, because "N declare both" and "N declare an outline, 7 of them
`none`" look identical in a summary and mean opposite things.)*

The 7 sit on inputs and cards that already carry a radius — `.ministry-card:focus-visible` paints no
corner of its own and takes `.ministry-card`'s, which is exactly why its ring follows the box. This
kind produced **no live defect**: the hole was in §5's sentence, not in the CSS. Said plainly rather
than implied,
because a predicate that admits a kind is only as good as the scan run over it.

**Counts pinned at this revision.** `var(--radius-control)` appears **223** times in the stylesheets;
`var(--radius-card)` **67**; `var(--radius-input)` **7** written exactly, plus **2** written
`var(--radius-input, 4px)` — same token, same value, a fallback — so **9** declarations in total;
`var(--radius-pill)` **5**; `var(--radius-modal)` **3**. `var(--radius-pill)` has exactly **5**
consumers, checked by rule rather than by grep: `PledgeConsole .rail`, `AdminPanel .filterGroup`,
`.badgeGreen`, `.badgeRed`, `.sermons__hero-scroll-bar` — none of them a control.

**Four more statements this round found wrong, all now corrected.**

- The census **does** cover the events calendar popover — the census's mount pass clicks
  `button[aria-haspopup]`, and the panel measures **180×141 at 16px** with its items **166×42 at
  16px** live. Row 10 had listed it as outside the sample.
- The census **does** see inline `style` declarations, because it reads **computed** style. Item
  16 had called inline styles a blind spot; the real reason the two giving `<Link>`s were missed
  was that `/giving/cancel` and `/giving/return` were **not in the route list**. That is now
  stated correctly in item 16, and it matters because "the probe cannot see inline styles" would
  have been a limitation that never existed, written into the record as if it were.
- Item 10 still carried the exemption this revision deleted — `.header__nav-link`,
  `.header__nav-trigger`, `.header__mega-item` as "navigation links, not buttons" — and it also
  gave the wrong *reason* for the twelve radius-less interactive selectors ("a radius cannot paint
  on them"). Item 10 is corrected on both counts, and it now says outright that its own heading is
  misleading for that entry, because the entry was not a deliberate exemption.
- Item 17's `/about/pastors` figure was wrong: the founders block renders **5** social anchors,
  not 6, and because **Founders is not the default tab** the at-rest route shows **0** anchors and
  exactly **one** painted circle — the 40×40 header hamburger. Measured at both widths.

**The census, re-run with a wider mount — the figure to use.** Round 5 also widened the mount
pass. It now clicks **every `button`** carrying `role="tab"`, `aria-selected`, `aria-haspopup`
**or `aria-expanded`**; the last of those opens the drawer and **every accordion on the page**,
which the previous three-selector mount never did. The sample nearly doubled:

| Batch | Routes | Old mount | New mount |
|---|---|---|---|
| A | `/`, `/about`, `/about/pastors`, `/about/story`, `/admin/login`, `/baptism`, `/contact`, `/disclaimer`, `/easter`, `/events` | 214 | **423** |
| B+C | 20 further routes | 504 | **928** |
| D | the final 10 routes | 225 | **441** |
| **Total** | **40 routes × {375, 1280}** | 943 | **1,792** |

**1,792 control instances, 4 flags** — `.sbi__video-facade` at each width and the `/survey`
button at each width. Zero probe failures; every batch run at both widths and the total is their
sum (423 + 928 + 441).

That is a **coverage increase, not a correction**: 943 was arithmetically right for the method
that produced it. But the method was narrower than the number implied — a reader takes "943
controls" as *all the controls* — so both passes are recorded here rather than the smaller one
quietly replaced by the larger. The failure mode of a census is not a wrong sum; it is a sum that
looks complete.

The mount is now **button-only**, deliberately. It previously clicked `[aria-selected]`, which
also matches `<a>` elements, and clicking a navigating anchor destroys the execution context
mid-run — an earlier single-call sweep died with "Execution context was destroyed, most likely
because of a navigation", which is exactly that. Anchors are still measured in the at-rest pass;
only the mount pass is button-only, because clicking a link is not a way to mount a control, it
is a way to leave the page.

**What five rounds actually says.** The code was nearly right every time; the *statement about the
code* was wrong every time. Round 1: a control invisible by class name. Round 2: a ladder row
naming a component that did not hold that value. Round 3: five controls unreachable because of
where the sweep looked, plus a four-item sample presented as a census. Round 4: a control styled
by an ancestor-owned descendant selector, mounted on a click, painting only on hover. Round 5: a
predicate that admitted two of the three ways a box can paint an edge. The through-line is not
carelessness with code — it is a habit of asserting a section is complete because its positive
claims are true, without asking what it implicitly excludes. That is the failure mode this
document exists to catch, and the fix each time has been to make the *rule* explicit rather than
to add the instance.

**19. The sixth G1 round blocked on a statement again — and this time on the one sentence that
had been doing the exempting.** All six items were in the document, not the code; the reviewer's
own words were *"this round the code is right and three statements about it are not."* Six rounds,
six axes:

| Round | The axis |
|---|---|
| 1 | a control invisible by **class name** (`.res-player__yt`, no control word in the selector) |
| 2 | a **ladder row** naming a component that did not hold that value (`--radius-rail`) |
| 3 | controls unreachable by the **method** (inline style, pre-reveal, route list) + a four-item sample called a census |
| 4 | an ancestor-owned selector, a **click mount**, a **hover-only** paint |
| 5 | what counts as a **painted corner** (the outline) |
| 6 | **exemption by absence** — scope fixed in one clause, then silently re-decided by *"no declaration exists"* in another |

**The sentence that was doing it.** Item 10 read *"no radius is declared on them in any state, so the
ladder has nothing to govern"* — and it was used to exempt **twelve** selectors at once, including
two that turn out to be parent-clipped and two that turn out to be the square-ring case. That is the
same move as the clause §5 deleted in item 18 (*"setting one would change nothing"*), wearing a new
costume: a *rule* is replaced by an *observation about the code*, and the observation is quieter than
the rule it replaces. The remedy, as always, is to decide the case in the rule:

- **§5 now admits four paint kinds**, and the fourth is the `box-shadow` spread ring (`0 0 0 3px …`) —
  the way this site draws most of its focus rings. **87** rule-blocks in the stylesheets each declare
  one (**97** counted per comma-selector, so the unit is named), **7** pair it with `outline: none`,
  and **2** declare a real `outline` as well. *(The figure here read 88 / 99 / 7 / **8** until item
  30; see 30(e)(13) — the 8 counted rules declaring an `outline` of any value, not two-channel
  rules.)* It produced **no live defect**: the hole was the sentence.
  `.ministry-card:focus-visible` is the canonical example.
- **The square-ring case is decided, not exempted.** A ring that declares **no radius of its own**
  agrees with its box by construction, and a square ring on a square box has nothing to reconcile.
  `.events__card-cta` and `AdminPanel .linkBtn` are that case: their `:focus-visible` rule sets a `2px`
  outline and no radius. The reviewer offered two remedies — decide the case in the rule, or put the
  token on those two boxes and register the others. **I took the first**, because the defect the
  contract exists to catch is a ring whose radius *disagrees* with the box it rings, and that test is
  mechanical: the radius is on the box, or it is on the focus rule and should not be. Five rules did
  the latter (item 18); these two do not.
- **The two groups triggers are the third and fourth members of the parent-clipped class**, and this
  one was measured rather than argued: at 1280px each is inset exactly **1px** from its parent on all
  four sides — `.groups__faq-item` (**12px**, `overflow: hidden`) and `.groups__portal-tab`
  (`--radius-control`, `overflow: hidden`) — so its corners coincide with the parent's curve and a
  token on the child would be clipped away. Flagged, and §5's non-violation list is now **four bullets
  naming four elements** (it was two).
- **§5 said "Four such elements exist"** while item 18's table listed **five** rules. Five it is —
  four naming one element each and a fifth naming two (`.note a`, `.giveLink`), so *five rules
  describing six selectors*. The two not named in §5 were the pledge pair, found by my own scan and
  not the reviewer's.
- **The complement in item 18 was pre-fix and is now restated.** Rules declaring an `outline`
  property: **144** (127 visible, 17 `outline: none` only — a looser pattern that matched
  non-property occurrences gave 145, and the unit is the reason; the newest of the 144 is the
  focus ring added to `.worship-lyrics-close` after this round, which declares no radius). Of those,
  **4 declare a radius** and **none** is a focus rule; the pre-fix figures were **5** and **one**. A
  scan for a focus-state radius returns **zero**. `var(--radius-control)` is pinned at **223**.
- **The card register is re-derived so its parts sum.** The old *"112 card, panel and sheet rules"*
  summed to **119–123** and is **withdrawn** — "is this a card?" is a judgement, and two runs made it
  differently, which is exactly why it could not be reproduced. It is replaced by a definition whose
  test reads the declaration: every `border-radius` declaration that is not a ladder token, is not
  `50%`, and is not `inherit` — **416**, counting declarations **inside a rule body** — the phrase that makes the
   definition reproduce, since without it the same words give **417** (`nbcfc.scss:21` declares a
   24px radius inside `@mixin glass-morphism`, whose `@include` at `:40` does emit that value onto
   `.nbcfc-card`; a mixin body is outside this unit, and §5 says so). The whole population is **836** and partitions without
  remainder into **four** buckets: **307** ladder tokens + **105** circles + **8** `inherit` + **416**
  residual. The previous revision's bucket "*16 on an input selector with an off-ladder value*" is
  **deleted**: it double-counted the 13 input declarations that are already members of the 416, and
  the boundary that produced it was a judgement. The earlier draft named **six** step-local variables
  and omitted `--giving-radius-lg`, `--giving-radius-pill` and `--gt-radius-xl`; it is **nine**.
- **Row 10 stopped claiming more than the census did.** It said the contract was "measured across every
  state". It was not: the DOM walk tests computed style, so an element with no fill and no border is
  **skipped before its radius is read** — a focus ring is invisible to it, and hover is a state it
  never enters. Row 10 now states what it measured (twice per route, at rest and post-mount, both
  widths, force-revealed, every button clicked) and what is claimed by *other* means (the rule-level
  scans; the five focus rings proved by hand, element by element, and labelled a measurement rather
  than a census).

**The register in full — every value in the 416, and its count.** Listed so the claim is checkable
rather than summarised: the ten largest, the shorthands, and the tail.

```
ladder tokens   223  var(--radius-control)    67  var(--radius-card)
                  7  var(--radius-input)       5  var(--radius-pill)
                  3  var(--radius-modal)       2  var(--radius-input, 4px)     = 307
50%              105
inherit            8
residual register (51 distinct values)                                          = 416
   60  20px          52  12px          49  999px          37  24px
   33  14px          20  10px          17  8px           15  18px
   11  2px           10  32px           8  4px
    8  6px            8  var(--gt-radius-sm)
    6  0 4px 4px 0    6  var(--gt-radius-lg)    5  var(--gt-radius-md)
    4  0              4  100px          4  22px          4  99px
    4  var(--events-radius)   4  var(--giving-radius-lg)   4  var(--giving-radius-md)
    3  0 0 12px 12px  3  26px           3  50px
    2  0 0 2px 2px    2  1.5rem 1.5rem 0 0   2  19px    2  1px    2  1rem
    2  25px           2  28px           2  30px           2  var(--lego-radius)
    1  0 0 12px 0     1  0 0 14px 14px  1  0 8px 8px 0    1  0.75rem
    1  0.875rem       1  12px 0 0 0     1  1rem 1rem 0 0  1  21px
    1  24px 24px 0 0  1  2rem 2rem 0 0  1  60px           1  clamp(14px, 4vw, 19px)
    1  var(--giving-radius-pill)   1  var(--gt-radius-md) var(--gt-radius-md) 0 0
    1  var(--gt-radius-xl)         1  var(--sbi-radius, 16px)
```

307 + 105 + 8 + 416 = **836**. Reproduce it by parsing `src/**/*.{css,scss}`, taking every
`border-radius` declaration inside a rule body, and testing each value against those four buckets —
the residual bucket being "none of the other three". A raw text scan returns **838** (one match
inside a comment at `PledgeForm.module.css:137`, one in `nbcfc.scss` that a CSS parser cannot bind
to a rule body); counting per comma-selector returns more again. The unit is declarable, so it is
declared.

**A mistake of my own, made while looking for this round's consequences — and it is the axis
reproduced.** Hunting for other ring-only controls I scanned for `:focus` rules that declare an
outline, then asked whether the selected element declares a radius anywhere. That reported
`.promo-conference__btn--primary`, `--outline` and `--ghost` as controls that **paint a fill and
declare no radius** — which would have been a real ladder violation, on a route the census visits.
It was false. Those elements carry `.promo-conference__btn` as well, and *that* rule declares
`var(--radius-control)`. My scan keyed on the modifier class; the element carries the base class.
That is, verbatim, the error item 17 was written to record — reproduced by me while checking whether
item 17 was right. The census, which keys on the element and reads computed style, had 0 violations
there all along. It is in §5 as a worked example rather than a footnote, because the next person to
run this scan will make it too.

**What six rounds says.** The code was nearly right every time. The *statements about it* were wrong
every time — and each round's statement was narrower than the surface it was read as covering. A
verbatim count is not a census; a rule is not a predicate; "no declaration exists" is not a decision.
The fix each round has been the same: replace the observation with a rule, and make the rule cover
the *kind*, not the instance.

**20. The seventh G1 round blocked a third time — and on the same error, one level up.** Round 6's
fix was itself a new instance of round 6's fault. The reviewer's words: *"resolution #5 was itself a
new instance of the same error — 'is this a text field?' is a judgement dressed as 'mechanical'."*
That is the whole finding. Rounds 1–6 were each a different axis in *where to look*; this one is an
axis in *how a count is defined*, and it took the round-6 remedy (replace the observation with a
rule) and applied it to a bucket boundary without noticing that the boundary was still an
observation. Seven rounds, seven axes:

| Round | The axis |
|---|---|
| 1 | a control invisible by **class name** |
| 2 | a **ladder row** naming a component that did not hold that value |
| 3 | controls unreachable by the **method**, and a four-item sample called a census |
| 4 | an ancestor-owned selector, a **click mount**, a **hover-only** paint |
| 5 | what counts as a **painted corner** (the outline) |
| 6 | **exemption by absence** |
| 7 | **the exclusion boundary** — how a bucket is defined, and what unit a number is in |

**Finding 1 — the population did not reproduce, and the reason was a bucket that could not exist.**
§5 offered "*16 on an input selector with an off-ladder value*" as a bucket of its own while also
counting those declarations inside the register, so the parts could not sum; and the boundary that
produced the 16 was a judgement ("is this a text field?") presented as mechanical. The reviewer
measured 838 as 248 / 114 / 13 / 463; I measured 837 as 248 / 106 / 8 / 475. **Both are arithmetically
right for their own unit** — and the reviewer's breakdown is quoted here completed, because the
first version of this sentence printed four of its five parts (248 + 13 + 463 = 724, not 838) and
thereby committed the same "parts that do not sum" defect it was describing. The missing member is
**114** = 106 `50%` + 8 `inherit`, the bucket the reviewer folded into a single class. Which is the
tell that the definition — not the arithmetic — was wrong. The
partition is now **four buckets whose test reads the declaration**: **307** ladder tokens
(223 `--radius-control`, 67 `--radius-card`, 7 `--radius-input`, 5 `--radius-pill`, 3 `--radius-modal`,
2 `var(--radius-input, 4px)`) + **105** `50%` + **8** `inherit` + **416** residual = **836**. There is
**no input bucket**; the 13 off-ladder input declarations are members of the 416 and are named as a
list, not subtracted as a class. The full value list of the 416 is at the end of item 19.

**Finding 2 — a claim that contradicted a claim in its own section.** §5's `outline` bullet said
an element whose only painted edge is its ring "*still declares a radius a visitor sees*", while the
square-ring clause **then said** such an element declares **no** radius and **was** out of scope by
absence. Both
were written this round. Reworded: such an element **is a control the ladder governs**, and the
requirement is about *where the radius lives* — on the box — not about a ring carrying one.

**This fix was itself only half-applied, and round 8 caught it.** The bullet was reworded and the
clause below it was not, so the document spent a round asserting both that these elements *are*
governed and that they are *out of scope*. Item 21 records it: the same axis, one section apart
from the sentence that fixed it.

**Finding 3 — a cross-reference to a table that did not exist.** §5 pointed at "§13.12 item 19" for
"the full value table"; item 19 had no table. The table is now at the end of item 19, and §5 says so.

**Finding 4 — "grew from two to four" described three bullets.** The non-violation list had grown to
four *elements* in three *bullets*. It is now genuinely **four bullets naming four elements** — the
two groups triggers, which measure as two different parents (12px and `--radius-control`), are
separate bullets — and item 19 says "four bullets naming four elements" rather than a number that
counts the wrong thing.

**Finding 5 — a figure whose unit was unstated.** "*88 rules* declare a `0 0 0 <n>px` ring". It is
**88 rule-blocks**, **99** if counted per comma-selector; the **7** pairing it with `outline: none`
and the **8** declaring an outline as well reproduce under both of my parsers. *(Not reproduced since.
Item 30's third pass re-measured the tree at `39f72e1` — the revision this paragraph describes — and
got **86 / 96 / 7 / 1** for `src/**/*.{css,scss}`, or **88 / 99 / 7 / 1** once the two inline
`<style>`-template rules in `kids-church-survey/page.jsx` are counted: so the block and selector
figures were CSS+JSX all along, which the sentence does not say. The **8** does not reproduce under
any parser, and the two sentences above already half-admit it — the next line records that the
reviewer marked **7/8 NOT VERIFIED**. 8 is the number of ring rules declaring an `outline` property
of *any* value (7 `none` + 1 real); the two-channel count was 1. §5 and item 19 now carry the
definitional figures, and 30(e)(13) records the correction.)* This paragraph
originally claimed the unit was "now named in both places". **That was false, and round 9 caught
it.** The figure occurred in three places, and the fix renamed it in two: §5 and item 19 were
corrected while item 18's copy — the very sentence quoted above — was left unit-free, so the
completeness claim described a two-thirds fix. Naming a unit in the places you happen to look is
the same error as counting a population with a boundary you happen to have chosen; item 22 records
it. The reviewer marked the 7/8 NOT VERIFIED because their parser and mine joined
shorthand `box-shadow` lists differently; naming the unit is the fix, and it is the same fix as
Finding 1 — **a count without a unit is not a count.**

**Finding 6 — the input figures themselves were right, and are now shown to be.** The reviewer read
the input bullet as 7-vs-9; it is **7 on the token and 13 against it**, and both numbers reproduce
under **one syntactic test** — *the selector matches `/(input|textarea|select)/i`* — which is
re-runnable and reads the source, not a judgement. The decisive detail is that the *same* token is
consumed by two rules that are not fields at all (`LoginForm .notice`, `PledgeForm .errorBox`):
that is the proof that "is this a text field?" could never have been a bucket, and it is now stated
in §5 as the reason the bucket was deleted rather than repaired.

**Finding 7 — the last one or two declarations, named.** The reviewer's total was 838 against my 837.
Chased to the byte: a raw text scan of the tree finds **839** occurrences of `border-radius:` — one
sits inside a comment (`PledgeForm.module.css:137`, the comment documenting item 18's fix) and one is
in `nbcfc.scss` at a point a CSS parser cannot bind to a rule body. So 837, 838 and 839 are each
right for a stated unit, and every figure in this record now names its unit. Nothing was rounded
away; the discrepancy was real and it was a unit, not a defect.

**What seven rounds says, and what closes the pattern.** Six rounds fixed *where the check looks*.
The seventh fixed *how the result is counted*, and the hook was that the previous fix had formalised
the look while leaving the count informal. The pattern is closed only if both halves are formal: a
bucket's test must read the artifact (the declaration, not a guess about the element), and every
number must name its unit. §5 now does both, and the four-bucket partition is asserted against the
declarations themselves, so a reader can re-derive 837 without my notes.

**21. The eighth G1 round blocked on the prose again — and twice on this document's own contradiction.**
Round 7 fixed the exclusion boundary. Round 8 found that three statements *about* the fixed numbers did
not survive contact with them. Notably, none of the three was a code claim; all three were sentences,
and two of them were contradicted **within this same file** by text that was already correct. Eight
rounds, eight axes:

| Round | The axis |
|---|---|
| 1–7 | as item 19 and item 20 record |
| 8 | **the prose describing a count, a scope and a unit** — where the correct answer was already in the document |

**Finding 1 — a false ranking, refuted by this document's own table.** §5's register said the 475's
ten largest values ended "`18px` ×15 and `32px` ×10". `32px` occurs **10** times; `2px` occurs **11**
and is therefore the tenth-largest, with `32px` eleventh. The register table at the end of item 19
already ordered `2px` above `32px`, so §5's prose and §5's own table disagreed and **the table was
right**. Corrected to `2px` ×11, with `32px` ×10 moved into the following clause. The lesson is the one
this record keeps relearning in a new costume: when a sentence and a count disagree, the sentence is
the thing that is wrong, and here the count was sitting two thousand lines below it.

**Finding 2 — the round-6 axis, one section from the sentence that fixed it.** §5's `outline` bullet
was reworded in round 7 to say an element whose only paint is its ring **is a control this predicate
governs**, satisfying the requirement vacuously. The square-ring clause in the same section then still
said those same elements were **out of scope by absence**, "the same way a `<div>` is out of scope by
kind … the ladder has nothing to govern there". Both sentences were in the document at HEAD. That is
`exemption by absence` — round 6's exact axis — reproduced inside the section written to close it.
Resolved in one direction only: they are **in scope and satisfied by construction**, never exempt. A
future edit that adds a radius to one of those focus rules is a defect this contract must catch, and it
can only catch it if the element was in scope to begin with. The genuinely out-of-scope class — an
element that paints nothing in any state, no fill, no border, no ring — is kept separate, and item 10's
heading now distinguishes them instead of calling both "not controls".

**Finding 3 — the one bucket whose definition the round rewrote was the one whose unit was left
unstated.** The register was redefined as "**every `border-radius` declaration in `src/` that is not one
of the five ladder tokens, is not `50%`, and is not `inherit`** … That yields **475**." Read literally
that enumerates **476**: `nbcfc.scss:21` declares `border-radius: 24px` inside `@mixin glass-morphism`,
whose `@include` at `:40` emits the value onto `.nbcfc-card`. It is a real shipped radius, and it is not
inside a rule body, so the partition's definition (which says "counted over parsed rule bodies") excludes
it and this one did not. *Inside a rule body* is now in **all three places the definition appears** — §5's
sentence, item 19's definition, and item 19's re-run instruction — with the reason stated alongside.
(Round 9 checked this claim instead of taking it on trust: an earlier version of this sentence read
"in both places", which is the same unverifiable-numeral defect that blocked in Finding 5 of this
item. Item 22 records it.) This is
round 7's fifth rule — *name the unit of every count* — failing on the very definition that rule was
written for.

**Finding 4 (minor) — a stale pointer.** The rewritten bullet said the square-ring clause was "twelve
lines down". The offset was unverifiable — the clause does not sit twelve lines below the bullet — and
**round 9 caught the same defect reintroduced as "eight paragraphs above"** in the bullet itself, which
is item 22's finding 2. Both are now anchored on text rather than on a count: the clause is described
as *the paragraph headed "**The square-ring case, and why it is not an exemption**"*, which cannot rot
when lines shift. An earlier draft of this section repeated the same class of error.

**A mistake of my own, found while answering the G3 reviewer — and it is Finding 1's error in a
measurement.** The `.worship-lyrics-close` ring was justified in three places (this file twice, and a
comment in `WorshipModern.css`) with the claim that the browser's default focus ring "sits at ~1.05:1 on
the dark lyrics panel" and was therefore invisible. It is not. Chrome's default ring computes to
`rgb(0, 95, 204)` — **3.20:1** against the dark panel and **5.49:1** against the light one, so it passed
SC 1.4.11 in both themes. **1.05:1 was my own light-mode finding** — a white ring on the `#f5f5f5` light
panel is **1.09:1** — misattributed to the dark UA ring. The authored ring is therefore recorded as a
**consistency** change, not a repair: it makes the indicator deterministic and brand-owned rather than a
platform accent colour, at 3px instead of the default, measuring **4.62:1** dark and **3.80:1** light.
The distinction matters because a severity claim rests on it, and the correct figure was one grep away.

**What eight rounds says.** Rounds 1–6 fixed *where* the check looked; round 7 fixed *how the result was
counted*; round 8 fixed *what the document says about its own results* — and each of round 8's four
findings had the correct answer already written somewhere in this file. That is the pattern to name:
the failure mode is not ignorance, it is **a document that has stopped agreeing with itself**. The
mechanical defence is the one item 19's fifth rule states, applied to prose as well as to buckets: a
claim must be re-derivable from a stated unit, and where two statements of the same fact disagree, one
of them is wrong and it is not safe to assume which.

**22. The ninth G1 round blocked on the same axis, and every finding was a self-contradiction.** The
round-8 fixes were verified sound — all four reproduce, and the reviewer re-derived the full partition
(837 = 248 + 106 + 8 + 475), the 52-value residual table (summing to 475), the ten largest values, the
144/127 outline split, the 88/99 rings, the 7-vs-13 input register, and the five radius-carrying
outline rules — none of them needed changing. What blocked was again **what the document says about
itself**, and again three of the four findings were contradicted by another sentence in this file:

| Finding | The sentence | What contradicts it |
|---|---|---|
| 1 | item 18: "**88** rules declare a `0 0 0 <n>px` ring" | item 20 calls that exact sentence the defect and then claims the unit is "named in **both** places" — it appeared in three, and this was the untouched one |
| 2 | §5: "the outline bullet **eight paragraphs above**" | it is two paragraphs above; the number was newly written by the commit that *deleted* a wrong offset 25 lines earlier |
| 3 | item 10: correct "for **three** different reasons" | it then gives **four** labelled reasons (parent-clipped, square-ring, paints-nothing, shares-its-element) |
| 4 | item 20: "the square-ring clause **says** … is out of scope by absence" | §5 says "They are **not out of scope.**" — a historical statement written in the live tense |

Plus a quotation that did not sum: item 20 printed the reviewer's breakdown as `838 / 248 / 13 / 463`,
which is 724. The missing **114** is the bucket they folded together; completed in place, and the
sentence now says out loud that its first version committed the very defect it describes.

**What the axis has become.** Rounds 6 through 9 have all blocked on a variant of one failure: a
claim and the thing it claims about, both in this file, not agreeing. Round 9 adds the sharpest case
yet — *item 20 quoted the defective sentence, diagnosed it, and declared it fixed while leaving it
fixed only elsewhere.* So rule 6 is amended with its third clause below, and one structural lesson is
recorded: **a fix that names its locations by description ("both places") cannot be checked, only
believed.** Name the locations, or the count of them, or both.

**Round 10's verdict was PASS — and it caught one overclaim outside this document.** Every finding
above verified against the tree, and the reviewer re-derived the whole register independently. It also
named the closest surviving instance of the axis so it would not be buried: item 22's own list at
`**the 88/99 rings**` states the figure with no unit. That is a figure-*label* inside an enumeration
rather than a unit-free count assertion, and no sentence contradicts it, so it does not meet the
BLOCK bar — left as written, recorded here. The overclaim was in the *commit message* for this round:
"Every numeric offset in this record is now anchored on text, not on a line count that rots." That is
false as a blanket. It is true of the two pointers this round converted, which is exactly what the
paragraph above claims and no more; four other phrases in items 21–22 do cite offsets or counts that
are *true* but are not text anchors ("two thousand lines below it", "twelve lines below the bullet", "25 lines
earlier", "two paragraphs above"). A commit message cannot be edited once pushed, and a blanket claim
that does not survive contact with its own file is the defect this record exists to catch — so it is
corrected here, in the artifact that persists, with the scope stated precisely.

**Method, for re-running.** Selectors that *are* controls are matched by exact
selector text, never by line number — every hand-edit in this revision was preceded by
a line-number-targeted attempt that landed in the wrong block after an earlier insert
shifted the file. To find a cascade override, enumerate `border-radius` declarations
from `document.styleSheets` and call `el.matches(rule.selectorText)` per element; a
computed value tells you nothing about which rule produced it. When a probe returns
`[]` or all-zero counts, assume the probe threw or was mis-parsed before concluding the
CSS is clean — several here did. Returning `JSON.stringify(...)` from the page and then
`JSON.parse`-ing the fenced block yields a *string*, not an object, and every field reads
`undefined` into a default of 0, which looks exactly like a pass.

**The six things that must be true of any future run of this check**, each of which was
learned by getting it wrong here:

1. **Key on the element, not the class.** Walk the JSX for `<a>`, `<button>`, `<Link>`,
   `[role="button"]`, `[role="menuitem"]` and `label` **regardless of `className`**, resolve
   each to every rule that matches it including **descendant and `:hover` selectors**, and
   test the resolved radius. A class-name scan misses `__btn--primary` (BEM lookahead),
   `.pastor-social-row a` (no class at all) and anything styled only through an ancestor.
   And **a modifier is not an element**: `.promo-conference__btn--primary` declares no radius
   because the element also carries `.promo-conference__btn`, which declares the token —
   a scan keyed on the modifier reports a violation that does not exist (§13.12 item 19).
2. **Measure across states, across mounts, and across paint kinds.** At rest is one state:
   force every `whileInView` to fire, click every button, read inline `style` attributes
   (which the DOM walk *does* see — computed style includes them). And a painted corner is a
   fill, **or** a border, **or** an `outline`, **or** a `box-shadow` spread ring — `border-radius`
   shapes an outline and a ring alike, so a control whose only painted edge is its focus ring is a
   control the ladder governs, and the radius is declared on **the box** so the ring follows it
   (§13.12 items 18, 19 and 20).
3. **State the sample, and check the arithmetic of the sample.** Name the routes, both
   widths, what was force-revealed and what was clicked, and what is *outside* the sample by
   construction. Then verify the total is the sum of runs that were actually performed —
   batch A here was run at one width and summed into a two-width total, which is how a
   credible-looking census understated itself by 12%.
4. **Run the complement in both directions, and key it on the element type.** Rule scan:
   every rule that styles an interactive element by type (`a`, `button`, `label`, `summary`,
   `[role="menuitem"]`) regardless of class, every rule that gains a fill or an outline in a
   state, and every rule that declares a radius in a `:focus` state. Element scan: the DOM
   walk above. The two must be run over the same route list or the hole between them is
   invisible.
5. **Name the unit of every count, and make the bucket test read the artifact.** A figure
   without a unit is not a count: 836 parses as *declarations in rule bodies*, 838 as *raw text
   matches* (two sit in comments and SCSS the parser cannot bind), and more as *comma-selectors* —
   all right, none comparable. And a partition is mechanical only when the test reads the
   declaration itself. "Is this a text field?" is a judgement about an element and cannot be a
   bucket; "the value is not a ladder token, not `50%`, and not `inherit`" can, because it reads
   what is written. Seven rounds turned on this twice — once when a *rule* was replaced by an
   observation, and once when a *bucket* was.
6. **Re-read every sentence that states a number, against the number — and when two statements
   of the same fact disagree, treat that as a defect, not a drafting choice.** This is round 8's
   lesson, and it is rule 5's own rule applied to prose. Its four findings all had the correct
   answer already written somewhere in this document: the ten-largest list contradicted the table
   at the end of item 19 (`2px` ×11 vs `32px` ×10); the `outline` bullet said *governed* while the
   square-ring clause said *out of scope*; the register's definition omitted the phrase that made
   its own unit reproduce; and the ring claim misattributed a ratio from another theme. A document
   this size does not fail by being wrong once — it fails by **stopping agreeing with itself**, and
   every one of those four was two greps away. So: after any edit to a count, a scope or a ratio,
   grep the rest of the document for the same fact and reconcile it in the same pass.
   **Round 9 added the third clause, and it is the one that cost the most:** *grep for the sentence,
   not for the fact.* Round 8's finding-5 fix said the unit was "named in both places" — an
   unfalsifiable description — while the figure stood in three, and the untouched one was the
   sentence the fix itself quoted. So never claim a fix as a count of places unless the places are
   named, and search the literal figure (`88`, `836`) rather than the fact you believe is fixed: the
   three survivors of round 9's fixes were all found by grepping the number, not the reasoning. A
   second corollary, learned the same round: **quote a figure's parts, not just its total.** A
   quoted breakdown of `838 / 248 / 13 / 463` looks like corroboration and sums to 724.

**23. The tenth round moved the 59 literals onto the ladder, and the register was re-derived.**

This is the first entry in this section that changes the **tree** rather than the prose about it.
It was authorised on one sentence — *"16px on buttons, cards and media; `50%` only on circular
icons"* — and closes the half of that scope every earlier sweep left open: the register still
carried **a literal `16px` ×59** — the right value with the wrong owner — because they sat on rules
the *control* sweep never classified.

**What changed, and why no pixel moved.**

- **All 59 literal `16px` declarations moved onto ladder tokens**: **58** onto `var(--radius-card)`,
  **1** (`.kids__modal`) onto `var(--radius-modal)`. Both tokens compute to the same `16px`
  (`variables.css`), so **no rendered corner changes** — the value is identical and only its owner
  changes. Each was classed by the §5 **control definition**, not by its name: none of the 59
  selectors is itself an `<a>`/`<button>`/`[role="button"]`, so none may take `--radius-control`; all
  are surfaces. The two `series-card__image-wrapper` rules were checked against their JSX rather than
  assumed: in `Connect.jsx` the wrapper is a `<div>` inside `.series-card__link` (the *link* paints the
  edge), and in `OverflowingLove.jsx` it is a bare `<div>`. Both are surfaces, both take `-card`.
- **The `50%` bucket fell by one for an unrelated reason** — the orphan `.sermons__spinner` rule was
  deleted in the companion reduced-motion commit (it rendered nothing and carried a `border-radius:
  50%`). That is the whole of the `50%` delta, and it is named here so it is not mistaken for a
  classification decision.

**The re-derived register** (declarations in parsed rule bodies, §5's method; the `@mixin
glass-morphism` radius at `nbcfc.scss:21` stays outside the unit):

| bucket | was | is |
|---|---|---|
| ladder token | 248 (223 / 9 / 2 / 5 / 9) | **307** (223 / **67** / **3** / 5 / 9) |
| `50%` | 106 | **105** |
| `inherit` | 8 | **8** |
| everything else | 475 | **416** |
| **total** | **837** | **836** |

307 + 105 + 8 + 416 = **836**. A raw text scan falls to **838**. The residual's distinct-value count
falls **52 → 51**, and its ten largest become `20px` ×60, `12px` ×52, `999px` ×49, `24px` ×37,
`14px` ×33, `10px` ×20, `8px` ×17, `18px` ×15, `2px` ×11 and `32px` ×10: **the tenth-largest swapped
from `2px` to `32px`** when `16px` left, and §5's prose now says so rather than leaving the old pair.

**Figures in items 17–20 that were true in their own round and are now superseded.** Item 19's
register table, its `= 475` and its `= 837`; item 19's re-derivation bullet (`475`, `476`, `837`,
`248`, `106`); item 20's present-tense restatement; item 17's *yields `475`*; and the pinned
`var(--radius-card)` **9** and `var(--radius-modal)` **2**. Each is corrected **in place**. The
value a reader re-derives today is **836 = 307 + 105 + 8 + 416**, and that is the only register figure
in this file that describes the tree as it stands.

**What is deliberately *not* rewritten.** The round-8 and round-9 **narratives** — the reviewer's
`838 / 248 / 114 / 13 / 463`, my `837 = 248 + 106 + 8 + 475`, Finding 7's `837, 838 and 839`, and
Finding 1's quotation of the old sentence — are left exactly as written. They record what a specific
round measured at the time; rewriting them would falsify the history this section exists to keep, and
the whole axis this record defends is *a claim agreeing with its artifact* — which a dated quotation
of a past artifact does.

**One thing this revision did not do, stated as the argument it is.** It did not re-run the browser
census. The 59 selectors were re-derived statically from the rule set and their markup, and the two
tokens hold the same value, so **no rendered control can differ** — but that is reasoning, not a
measurement, and it is recorded as reasoning. If a later round re-runs the census, it is re-running it
to confirm a prediction, not to discover an unknown.

**24. The orphan rules were deleted, and measuring them exposed a much larger legacy layer.**

Item 23 moved the radius register. This entry removes the rules that register kept counting, and — in
the act of checking them — found that the orphan problem is an order of magnitude bigger than the
handful of selectors any earlier round had named.

**What changed in the tree.** Five rules whose selectors match **no element** were deleted rather
than guarded, together with the three keyframes only they used:

| deleted | file | evidence |
|---|---|---|
| `.status-today` + `statusPulse` | `NextSteps.css` | 0 JSX/TSX references, repo-wide |
| `.location-card__pin` + `pinBounce` | `NextSteps.css` | 0 references |
| `.worship-modern-hero-icon` + `worship-pulse` | `WorshipModern.css` | 0 references |
| `.kids-faq-trigger` | `Kids.css` | 0 references — the whole `.kids-faq-*` block is unreferenced |
| `.heartbeat-conference__modal-close` | `HeartbeatConferencePromo.css` | modal is live, but renders no close button |

Two of these (`.status-today`, `.location-card__pin`) had been **deliberately left guarded** in an
earlier round, with the reasoning written into the file: *"left in the guard on purpose, so a later
revision that renders them is covered rather than silently unguarded — but they are not
coverage."* That is the pattern rule §7 #10 forbids. Forward-defence is not a substitute for a live
repair when the repair is free, and it is what let the count read as though the file were fully
covered. They are deleted now, and the guard names only selectors that can run. Net: that file's
infinite-animation count falls **6 → 4**, and the repo's **51 → 48**.

**What the measurement then found, which is the part that matters.** Checking those five rules meant
answering "does any element carry this class?" mechanically across all 71 stylesheets. The answer:

- **141.2 KB of rule text — 16.3% of all CSS in `src/` — sits in rules whose every class selector has
  zero references** in any non-CSS file. The largest single offenders are `PromoConference.css`
  (189 of 230 rules, 35 KB), the global `nbcfc.scss` (138 of 194 rules, **21 KB — this file ships on
  every route**), `NextSteps.css` (111 of 604), `Worship.css` (79 of 91 — a stale stylesheet still
  imported by `Worship.jsx`) and `HeartbeatConferencePromo.css` (41 of 114).
- **Six stylesheets ship nothing at all**, because no module imports them. Measured against the build
  rather than by reading imports: for each stylesheet, take the classes *unique* to it and ask whether
  any appears in any CSS file `next build` emits. Zero of them do, for `Card.css`, `Connect.css`,
  `Experience.css`, `Dropdown.css`, `Modal.css` and `WorshipShowcase.css`.

**Why the test is safe rather than plausible.** A class name can only reach the DOM as a literal in
the source, a template literal, a `classList` call, or inline HTML. All four were enumerated before
any rule was deleted: `classList` is used exactly four times (`dark`, `light`, `drawer-open`,
`scrolled-to` — all string literals, all found); `dangerouslySetInnerHTML` carries JSON-LD and one
inline `<style>` block, never a class; CSS-modules reach elements through `styles.<name>`, which the
search sees. Nine template-literal class constructions exist (`lego-btn--${size}` and eight like it)
and every class they can produce was pre-marked live. **The test is deliberately conservative: it
treats a class as live if the name appears anywhere, including the QC `*.md` checklists, so the 141
KB is a floor and not an estimate.**

**What was *not* done, and why it is a separate unit.** The 141 KB is not deleted here. It is a
mechanical change but a large one, and this session could not open a browser — so a diff that size
cannot carry the screenshot row G3 requires, and shipping it on reasoning alone is the failure mode
this section exists to prevent. It belongs on its own branch, with a rendered before/after DOM class
census as its evidence, and it is recorded here so the next round starts from the measurement instead
of rediscovering it. What *was* done is the five-rule subset that needs no rendered check, because
each deleted selector provably matches nothing.

**25. Three missing focus rings, a mobile overlay removed, and the security pass on the money route.**

Three separate open items, grouped because they were closed in one pass and each is small enough that
a separate section would be longer than the change.

**a. Focus indicators — three controls had none, and the fourth already did.**

The audit list had five candidates. Checking each against the rule set rather than trusting the list:
**two were false positives.** `.wop-zoom__btn:focus-visible` already existed in
`WeekOfPrayerPage.css` (`outline: 3px solid var(--nbcfc-primary, #458787); outline-offset: 3px`), so
both `/week-of-prayer` Zoom anchors were already authored. Three genuinely had nothing:

| control | file | ring added |
|---|---|---|
| `.header__logo` (the home `<Link>`) | `Header.css` | `2px solid var(--nbcfc-primary, #458787)`, offset `2px` |
| `.back-to-top` | `BackToTop.css` | `#458787` at offset `3px` — **re-authored in item 28**, because a single authored colour could not clear SC 1.4.11 over `/kids`' full-bleed bands |
| `.res-prayer__card-cta` | `WeekOfPrayerSection.css` | `2px solid var(--nbcfc-primary, #458787)`, offset `3px` |

The declarations are copied from the control's own siblings, not chosen. `.header__logo` was the one
header control without a ring while `nav-link`, `nav-trigger`, `search`, `give`, `visit` and
`hamburger` all had one — same colour, same `2px` offset, so the header still reads as one system. The
offset is `3px` where the house convention is `3px` (51 uses) and `2px` where the sibling set uses
`2px` (46 uses).

**The ring colour, measured rather than assumed, because the first draft of this paragraph got it
wrong.** `--nbcfc-primary` resolves to **`#458787`**, and it is **not** re-pointed by dark mode — dark
mode changes `--bg-primary` and `--card-bg`, not the brand teal. So the ring is one colour and the
surface under it is what varies:

| surface | `#458787` ring |
|---|---|
| white | 4.14:1 |
| light page `#f5f5f5` | 3.80:1 |
| light card `#fafafa` | 3.97:1 |
| dark card `#1a1a1a` | 4.20:1 |
| dark page `#121212` | 4.52:1 |

Every one clears the **3:1** floor of SC 1.4.11. Two caveats were found by checking rather than
reasoning:

- **The fallback was `#6bbea2`, and the G1 pass ruled it a fix rather than a recorded hazard — so it
  is fixed.** The declaration this round copied from the house pattern was
  `var(--nbcfc-primary, #6bbea2)`; `#6bbea2` measures **2.21:1** on white, under the floor. It is
  inert only because `--nbcfc-primary` is defined at `:root` (`variables.css:6`) and therefore always
  resolves — but an unreachable value that is wrong is still wrong, and "unreachable today" is not a
  property the next edit inherits. All **25** declarations in the tree that carried it — 21 in
  `Header.css`, 2 in `Sermons.css`, and one each in `WeekOfPrayerSection.css` and `BackToTop.css` —
  now carry the token's real value, `var(--nbcfc-primary, #458787)`. Re-derived:
  `#458787` on white is **4.143:1**, above the 3:1 floor, so the fallback and the token can no longer
  disagree. The hex is gone as a **`var()` fallback**: `grep -r '#6bbea2' src` returns nothing.
  It is **not** gone from the tree, and an earlier draft of this bullet implied it was. The colour
  survives in **22** declarations as the alpha tint `rgba(107, 190, 162, α)` — 19 in `Header.css`,
  2 in `nbcfc.scss`, 1 in `Sermons.css` — so the grep is literally true and misleading at once:
  it searches one spelling of a colour the tree still paints. Those 22 are separators, hover fills
  and hairline borders, and they are **not** `--nbcfc-primary` (`rgb(69, 135, 135)`) at reduced
  alpha — they are a second, lighter, un-tokenised teal. Recorded, not tokenised, and §2 now carries
  the count with the reason.
- **Three scopes re-point the variable, and each was checked separately.** `/` re-points it to
  `--seasonal-oxblood` (`#8a3a3a`, **4.93:1** on the seasonal wall) on `.header--seasonal` and
  `.drawer--seasonal`; `/easter` re-points it to `#0d9488` (**5.33:1** on its `#050816` page,
  **3.74:1** on white). `.header__logo` is inside `.header--seasonal` on `/`, so it inherits oxblood
  and passes. `.back-to-top` is a **sibling of `SeasonalScope`, not a child** — verified in
  `layout.tsx`, where `<BackToTop />` sits after `</SeasonalScope>` — so it never inherits the
  seasonal value and keeps the `#458787` numbers in the table above (that is its brand channel; its
  outer channel is the browser's adaptive ring, item 28). `.res-prayer__card-cta` renders
  only on `/week-of-prayer`, which re-points nothing.

`.res-prayer__card-cta` also moved **24px → 28px** on `min-height`. It is a standalone control, so SC
2.5.8 requires ≥ 24×24; it rendered 97×19 with `padding: 0` and **no automated audit flagged it** —
Lighthouse scored `/week-of-prayer` 1.00. 24 is the floor exactly, which leaves nothing for a larger
user font and nothing for the ring to sit in.

**b. The fixed side tab is gone below 768px.**

`.website-feedback-fab` is a vertical `writing-mode: vertical-rl` "Resources" link pinned to the
bottom-right of every page (`layout.tsx`). Its feedback panel and form are dead CSS — 28 of its 35
rules have zero markup — so what ships is the link.

It is now `display: none` under `@media (max-width: 767px)`. `display: none` and not `opacity: 0`:
the link leaves the tab order and the accessibility tree, so nothing invisible stays focusable or
announced. No destination is lost — "Resources" is a primary nav item in every phone layout.

The `<=640px` and `<=480px` blocks that repositioned it, shrank its label to `0.62rem`, and lifted it
above the campaign sticky bar are **deleted, not left standing**, because hiding the element below 768
makes every one of them unreachable. Verified in the built CSS: `<=640`/`<=480` blocks touching the
FAB count **0**; `@media (max-width:767px){.website-feedback-fab{display:none}` is present. The shared
`--pledge-sticky-h` token those rules used is still consumed by `.back-to-top`, so it stays defined —
checked in the built CSS rather than assumed.

**c. The security pass — three findings on the money route, two fixed, one named as open.**

`references/security-pass.md` run against `/api/payfast/notify`, the one route that touches money.

- **[Medium] Payer PII was written to the server log.** The handler `console.log`ged the **entire raw
  ITN body** — the payer's first and last name, email, cell number and amount — on every POST. §13
  forbids PII in logs, full stop. It now logs an **allowlist of five PayFast identifiers** (`m_payment_id`,
  `pf_payment_id`, `payment_status`, `amount_gross`, `item_name`), each truncated to 64 chars, and
  nothing else. The list is an allowlist rather than a denylist on purpose: a field added to the ITN
  later cannot start leaking because nobody revisited this file. **Verified by POSTing a body
  containing a real name, email and cell number and grepping the server log: 0 occurrences of every
  one of the seven PII strings.** The only line written was the identifiers, prefixed `unverified`.
- **[Low] Body size unbounded.** Now capped at 16 KB (a real ITN is ~1 KB), checked against the
  declared `content-length` *and* against the bytes actually read, so the header cannot be used to
  skip the check. Responses carry `Cache-Control: no-store`; non-POST methods return `405` with
  `Allow: POST`.
- **[Low] `X-Powered-By: Next.js` on every response.** Framework disclosure for no benefit. Cleared
  with `poweredByHeader: false`; verified absent on `/`, `/giving`, `/worship`, `/kids` and `/admin`.
- **[Low, defence in depth] No `Cross-Origin-Opener-Policy`.** Added `same-origin`. Decided against
  the app, not in the abstract: `window.open` appears nowhere in `src/`, and giving is a same-tab form
  POST to `payment.payfast.io`, which a top-level navigation is unaffected by. **COEP is deliberately
  *not* set** — `require-corp` would block every subresource whose origin cannot opt in, which here is
  Cloudinary images, YouTube thumbnails and embeds, iTunes preview audio and the Streamworks iframe.
  Isolation is not worth a broken page.

**The open finding, stated as open.** §6 requires webhook verification — signature checked against the
raw body *before* parsing, a timestamp window, and a store of processed `pf_payment_id`s to reject
replays. **None of the three is implemented, and this revision did not invent one.** The scheme cannot
be written correctly from what this repository knows: it needs PayFast's ITN signing algorithm and the
merchant passphrase, and neither is in the tree. A signature check with the wrong field order or the
wrong encoding would either fail closed on real notifications or pass forged ones — and it would *look
like a control* while doing it. So the route stays **inert**: it acknowledges and records identifiers,
and takes no action. That property is now written into the file as a rule, with the instruction that
this route must not be given a side effect — no email, no write, no fulfilment — until §6 is
satisfied. It is handed to `web-security` for the G4 verdict rather than self-certified here.

**Not done, and why.** The screenshot rows and the screen-reader rows remain `VERIFICATION: UNAVAILABLE`
— the verification browser did not come up this session. Nothing above claims a rendered check that
was not run. What *was* run: `next build` exit 0, `tsc --noEmit` 0 errors, `next lint` 0 errors, 71/71
stylesheets brace-balanced, and every header verified against the running production server on the
wire.

**26. Responsive image delivery on the two heaviest routes.**

*Trigger.* The LCP measurements taken in the previous session, on the church device profile:
`/kids` 9.47 s, `/growth-track` 5.57 s, `/worship` 4.57 s, `/week-of-prayer` 4.39 s — against the
church budget of 2.5 s. This item attacks the two largest inputs to that number that are provable
without a browser: the bytes each image pulls, and how many of them compete with the LCP element.

*The mechanism, established before anything was changed.* Next.js emits a
`<link rel="preload" as="image">` for every **eager** `<img>` and none for a `loading="lazy"` one.
Read straight out of the prerendered HTML: `/kids` carried **8** image preloads (2 header logos plus
6 content images), `/worship` 4, `/giving` 3. Every eager image is therefore a request the browser
starts in parallel with the LCP image, on the same throttled connection.

*What was actually being downloaded.* Measured with a browser `Accept` header
(`image/avif,image/webp,*/*`), not assumed:

| route | asset | rendered box | before | after |
|---|---|---|---|---|
| `/kids` | hero `IMG_9982` | `max-width: 500px` | **932,880 B** (2048×1365 upload) | 47,087 B @480 · 93,966 B @768 |
| `/kids` | Family Room | 4:3 card | 417,690 B | 17,034 B |
| `/kids` | Nursery Room | 4:3 card | 125,285 B | 9,522 B |
| `/kids` | dedication photo | 540 px | 278,938 B | 133,530 B @1080 |
| `/kids` | scripture panel | 600 px | 308,963 B | 63,444 B @768 |
| `/worship` | featured cover | `min(100%, 220px)` | 107,492 B | 8,782 B @220 (1×) · 19,364 B @480 (2×) |
| `/worship` | hero | `100vw` | 551,094 @1920 · 1,094,770 @2560 | 238,224 · 512,688 |
| `/worship` | grid cover ×9 | ≥220 px cell | 128,128 B (600×600bb) | 16,721 @220 · 36,495 @320 |

*Two root causes, both a single token.*

1. **`q_auto:best` returns the source format.** On the `/kids` hero it holds JPEG where
   `q_auto:good` returns WebP — 233 KB vs 130 KB at w_960 and 352 KB vs 182 KB at w_1280, same
   picture. The house helper `src/lib/hero-image.js` already emits `f_auto,q_auto:good`; the routes
   in trouble were exactly the ones that bypassed it.
2. **`sizes` that over-ask.** `/worship`'s hero declared `(max-width: 1536px) 1920px, 2560px` for a
   full-bleed image, with `quality={92}` — which the custom Cloudinary loader maps to `q_auto:best`.
   At a 1440 px viewport that is a 551 KB request; at 2560, 1.07 MB. It is now `sizes="100vw"` and
   `quality={85}`, which maps to `q_auto:good` — the same quality `/giving`'s hero has always shipped.

*How it was fixed — one mechanism, not seven.* The existing house helper
(`cldHeroSrc`/`cldSrcSet`/`cldImage`) that the correct routes already used, plus a new
`artworkSrcSet` in `src/data/worshipCatalog.js` for Apple Music artwork, whose `WxHbb.jpg` URL
segment is rewritten per width: `APPLE_COVER_WIDTHS = [220, 320, 480, 600]` and
`APPLE_THUMB_WIDTHS = [96, 160]`. Every derivative was requested and confirmed **HTTP 200** before
being referenced, so no candidate in any srcset can 404. Where an image may be either Apple or
Cloudinary — the catalog grid, once the featured release goes live and joins it — one resolver,
`coverSet(url, widths)`, picks whichever helper accepts the URL, because each returns `undefined`
for the other's family.

*One number worth naming, because it was read rather than assumed.* `sizes="220px"` on the featured
cover is correct only because `.worship-featured-release__art` is `min(100%, 220px)` — and at ≥720 px
`width: 100%` inside a `minmax(160px, 220px)` grid column, which still resolves to 220 px. Confirmed
in the rule set, not inferred from the class name.

*And one figure that was quoted wrongly here.* The cover's `src` carries `w_440` (17,400 B), and an
earlier version of the table above presented that as the delivered size. It is not a ladder step:
`APPLE_COVER_WIDTHS` is `[220, 320, 480, 600]`, so 440 exists only as the non-`srcset` fallback — the
value a browser that ignores `srcset` would fetch. Every browser that honours it selects **220** at
1× (8,782 B) or **480** at 2× (19,364 B). The delivered figures are the ones in the table; 440 is a
floor, not a result.

*Verified on the wire.* `/kids` **8 → 5** image preloads, with the hero carrying `imageSrcSet` +
`sizes` and the three content images now `loading="lazy"`; `/worship` all 9 covers carry a srcset and
are lazy; `/giving`'s two decorative payment marks are lazy. `next build` exit 0, `tsc --noEmit` 0
errors, `next lint` **0 errors and 54 `no-img-element` warnings — identical to HEAD**, established by
linting a scratch worktree at `6b00a92` rather than by trusting the count; 71/71 stylesheets
brace-balanced; class-set invariant unchanged at 3222; 0 runtime errors in the server log.

*Deliberately not changed, and why.*

- **The two `KidsFloatingPromo` cutouts stay `eager` and srcset-less.** Measured and decided, not
  overlooked: `.kids-floating-promo` is `position: fixed`, at most 220 px wide, and both poses are
  preloaded on purpose so the 4.8-second crossfade does not flash. The element is smaller than the
  hero, so it is not the LCP candidate and its eagerness does not displace one.
- **The 141 KB dead-CSS prune** (item 24) remains open.
- **85 raw Cloudinary delivery URLs remain** across a further 24 files — `src/data/events.js` alone
  holds 24, then `SBI`, `Visit`, `Groups`, `OurStory`, `Pastors`, `Easter` and the legacy
  `src/pages/*` set. Each fetches the uploaded size. Named as the next unit: fixing them means
  choosing a rendered box width per image, and this session measured only the two routes above.
- **The LCP *number* is not claimed.** The verification browser did not connect, so no before/after
  LCP measurement was possible. The preload counts and the byte figures above are measured; the
  resulting LCP figure is not. Screenshot and screen-reader rows remain `VERIFICATION: UNAVAILABLE`.

*The font lever, partly taken.* When this was measured, every route preloaded **10 woff2 faces
totalling 143.8 KB** — Montserrat 300–900, Poppins 300–900, Inter 400–700 and Bebas 400, declared in
`src/app/lib/fonts.ts`. Inter and Bebas Neue were there for two component stylesheets and are now
removed with them, as was Outfit (declared on `/youth`). The build that ships this note preloads
**8 woff2 faces on every route**, all Montserrat or Poppins — measured on `/`, `/kids` and
`/supernatural-bible-institute` with `link[rel=preload][as=font]`. The two page-scoped faces are not
preloaded in the root layout: Soccer League College is fetched by the SBI stylesheet and Lego Thick by
the Kids stylesheet, on those routes only.
The remaining question is per-weight trimming. Parsing family↔weight pairs out of the rule bodies
showed four declared weights that are never requested alongside their family: Montserrat 300 and 400,
Poppins 900, plus Inter 500 (now moot). Removing those from the declaration removes their files and
their preloads. Not done here — it changes type rendering on every route and deserves its own
measurement pass, since a weight that is only ever *inherited* (no explicit `font-weight` rule) would
still be needed.

**27. The G4 verdict on the money route: BLOCK — and the block is a deploy, not a defect.**

`references/security-pass.md` run end to end against `/api/payfast/notify` by `web-security`, whose
verdict owns this gate. **It returned BLOCK.** The reason is worth stating precisely, because it is
not a code defect in the tree:

**[High — the block] The revision serving production still logs the full raw ITN body.** The fix has
been in the tree since `6b00a92`, but it is on `fix/open-items` and production is running `master` at
`b7b790e`. Confirmed by reading `master` directly:
`git show master:src/app/api/payfast/notify/route.ts` → line 15 is
`console.log('[PayFast Notify]', new Date().toISOString(), body);` — the whole body, on every POST.
The body is the payer's first name, last name, email address and cell number. Corroborated on the
wire: `POST https://nbcfc.co.za/api/payfast/notify` → `307` with
`cache-control: public, max-age=0, must-revalidate`, against the corrected route's `405` +
`Allow: POST` + `no-store`. **Until this is deployed, every live donor's PII is written to Vercel
logs.** Deployment is Thapza's (G5); authorization was requested.

*Fixed from the same pass — all Low except the barrier, all in code this session authored:*

- **[Low] The 16 KB cap was measured in UTF-16 code units, after the whole body was buffered.** A
  body of 32,000 bytes of 4-byte UTF-8 has a `String.length` of 16,000 and *passed* the old check —
  it was accepted and logged. The comment claimed "real bytes", which was false: the same defect
  class as a wrong number, in prose. The body is now read through `readCappedText`, which counts
  **`value.byteLength` while streaming and cancels the reader the moment the cap is passed**, so the
  cap is on bytes and an oversized POST is never fully buffered. Re-measured: a true
  `Transfer-Encoding: chunked` request of 32,000 bytes of 4-byte UTF-8 is
  `rejected: body exceeded 16384 bytes`, while a legitimate ~80-byte chunked body still returns 200
  and is logged.
- **[Low] `JSON.stringify` does not escape U+0085, U+2028 or U+2029**, so a field value could split a
  log line. Escaped explicitly. Re-measured with `m_payment_id=A<U+2028>B<TAB>C<NUL>`:
  `{"m_payment_id":"A\\u2028B\tC\u0000"}`.
- **[Low] `item_name` was the one allowlisted field whose value the payer controls**, so
  `item_name=someone@example.com` was a route for a payer's own PII into our log. Dropped from
  `LOGGABLE_FIELDS`; nothing consumed it. The allowlist is now four PayFast identifiers and the
  amount — nothing a payer chooses.
- **[Medium] §6 is enforced by a flag now, not by a paragraph.** `NOTIFY_ACTIONS_ENABLED` is `false`
  and typed `boolean` so the branch stays reachable to `tsc` and ESLint. The route's single seam,
  `applyNotification()`, **throws** — so enabling the flag without first implementing the signature
  check, the timestamp window and the replay store produces a loud failure instead of a route that
  half-works and looks like it verifies things. A comment cannot stop the next commit; this can.
- **[Medium] `notify_url` pointed at the apex, which 307-redirects to `www`.** Payment notifications
  depended on PayFast choosing to follow a redirect on a POST, and `Giving.jsx` and the project's own
  `docs/yoco-giving-integration.md:78` named *different* hosts. The form now sends
  `https://www.nbcfc.co.za/api/payfast/notify`, matching the dashboard. `return_url` and
  `cancel_url` deliberately stay on the apex: they are browser GET navigations made by the payer, and
  a redirect costs them one hop — unlike the ITN, which no human is watching.

*Verified after the fixes, against the running production build:* all seven PII strings
(`name_first`, `name_last`, `email_address`, `cell_number`, and the actual name, email and cell
posted) appear **0 times** in the log; `item_name` 0 times; the only line written carries the four
identifiers prefixed `unverified`; `GET`/`HEAD`/`PUT`/`DELETE` → `405` with `Allow: POST` and
`Cache-Control: no-store`; `OPTIONS` → `204` with no `Access-Control-Allow-Origin`; `next build` exit
0, `tsc --noEmit` 0 errors, `next lint` 0 errors.

*Named and not fixed.* No rate limit on an unauthenticated POST (finding 7, Low — an edge/WAF
concern, not a route concern, and the log line is bounded at 4 fields × 64 chars). `TRACE` returns
`500` with a stack trace in `next dev`, because `new NextRequest` rejects the method before the
handler runs; not addressable inside an App Router route. §13's third bullet (Sentry `beforeSend`) is
N/A — there is no Sentry dependency, which is exactly why the allowlist in this file is the only
scrubbing layer on this route and why dropping `item_name` mattered more than its severity suggests.

*Still UNVERIFIED, and named as such:* whether real payer PII is currently **retained** in Vercel
logs (the code path and the deployed revision are proven from the repository; nobody POSTed a canary
to production); whether PayFast follows a 307 on an ITN POST; whether production returns a stack
trace on `TRACE`.

**28. The G3 pass: one ring re-authored on arithmetic, `/kids` gated on motion, and two wrong
figures corrected.**

`references/a11y-22.md` run as a gate by `web-a11y` against the four changed surfaces. It returned
**BLOCK** on one item, and the block was correct.

**a. `.back-to-top`'s authored ring was a regression, and it is arithmetic rather than taste.**
Item 25 gave this control an authored `#458787` ring where it had previously had none — meaning the
browser's adaptive `outline: auto` had been doing the work. Measured on the three full-bleed bands
`/kids` puts under this control's fixed bottom-right corner:

| band | colour | `#458787` ring | floor |
|---|---|---|---|
| `.kids-hero-section` | `#E63946` | **1.006:1** | 3:1 (SC 1.4.11) |
| `.kids-age-section` | `#3A86FF` | **1.190:1** | 3:1 |
| `.kids-safety-section` | `#FFBE0B` | **2.490:1** | 3:1 |

The fix cannot be a different authored colour, and that is provable rather than a judgement. The
outermost band of a ring is the only one adjacent to the page, so it alone carries the contrast
requirement — and this control's page is either near-black (`--bg-primary` dark, `#121212`,
L 0.006), near-white (`#f5f5f5`, L 0.913), or one of those bands. To clear the red band a colour
needs L ≤ 0.034 or L ≥ 0.706; to clear the yellow band it needs L ≤ 0.160; to clear the dark page it
needs L ≥ 0.118. **The three sets do not intersect**, so no single outermost colour works:

*(A wrong number was written here first, in the very commit that set out to correct wrong numbers,
so it is recorded rather than quietly replaced. This paragraph read `L ≤ 0.084` for the red band.
0.084 is the quotient `(L(#E63946) + 0.05) / 3` **before** the `− 0.05` that solves for the ring's
own luminance; the bound is 0.033971. The distinction is not academic — a ring at L 0.084 measures
**1.880:1** against `#E63946`, so the stated bound admitted colours that fail the band it was
supposed to clear. The other three bounds re-derive exactly (0.705743, 0.160370, 0.118146), and the
conclusion is unchanged: the corrected pair is L ≤ 0.034 **and** L ≥ 0.118, which is empty just as
L ≤ 0.084 and L ≥ 0.118 was. Both `web-design-system` and `web-a11y` caught this independently.)*

| candidate | vs dark page | vs red band | vs blue band | vs yellow band |
|---|---|---|---|---|
| `#ffffff` (L 1.0) | 18.734 ✓ | 4.168 ✓ | 3.480 ✓ | **1.664 ✗** |
| `#0d0d0d` (L 0.004) | **1.037 ✗** | 4.663 ✓ | 5.584 ✓ | 11.682 ✓ |

The rule is therefore **two channels**: the outer one is the browser's adaptive `outline: auto` —
the state this control had before item 25, and the only thing that can adapt to a background a
stylesheet cannot know — and the brand colour stays as the inner channel, where its neighbour *is*
known. It sits outside the control's 2px white border and measures **4.143:1** against it; drawn
flush it would measure **1.376:1** against the button's own `--nbcfc-primary-dim` fill, which is why
`outline-offset` remains and the ring is not drawn against its own fill. Item 25's brand-ownership
intent survives as the inner channel; its claim that one authored colour could be the whole
indicator does not, and the measurement above is why.

**b. `/kids` animated with no `prefers-reduced-motion` gate at all.** Nineteen `whileInView`
reveals sharing one module-level variants object, a hero `scale` animation, and two decorative float
blocks on `repeat: Infinity` — an indefinite loop with no end state, which is precisely what the
media query exists to stop. Nothing in `src/` referenced `useReducedMotion()` or `MotionConfig` on
this route.

Fixed with the **house pattern, not a new one**: `WhatsHappening.jsx` and `PledgeSection.tsx` both
gate on `useReducedMotion()`, so `/kids` does too. The shared variants object is now built per
render from `useReducedMotion()` — same identifier, so all nineteen call sites are untouched and the
reduced branch makes the hidden state *be* the visible state rather than animating to it. The hero
`scale` and both infinite floats are gated explicitly. `KidsScriptureSplit.jsx` renders on this
route with two reveals of its own and is gated the same way.

**c. Two figures corrected in place, both of them wrong surfaces or wrong widths.**

- The `.res-prayer__card-cta` ring comment quoted the card as `--card-bg` — `#fafafa` light,
  `#1a1a1a` dark — and 3.97:1 / 4.20:1 from that. The shipped rule is `background: #ffffff` in
  **both** themes (the base rule and the `.light` override declare the same value), so the real
  figure is **4.143:1**. The comment now says so; the ring declaration is unchanged apart from its
  fallback (below).
- The `#6bbea2` fallback: item 25 recorded it as a latent hazard. The G1 pass ruled it a fix, and it
  is one — all **25** declarations now carry `var(--nbcfc-primary, #458787)`, the token's real value,
  so fallback and token cannot disagree. Corrected in item 25's narrative above, not only here.

**d. The rows that were not run, named rather than rounded up.** The verification browser is
disconnected, so screenshots at 375 and 1280, the keyboard-only walkthrough, axe, Lighthouse, zoom
and reflow, and the LCP/INP/CLS numbers are all `VERIFICATION: UNAVAILABLE`. What the pass *did*
establish by reading the rule set and the built CSS: all seven ring colours re-derive exactly and
clear 3:1; `.res-prayer__card-cta` renders **97×28** (SC 2.5.8 met, with the ring clear of the clip
edge); item 26's `loading="lazy"` changed nothing a11y-relevant and no `alt` was added or removed;
the `/kids` hero stayed eager with `fetchPriority="high"` and the `/worship` hero and featured cover
stayed eager.

**e. Reported and not fixed — findings a human owns.** The pass returned five more, none of them a
block: `.search-palette__input` and `.worship-cmd-input` declare `outline: none` and rely on a
border change alone; nine `/worship` grid controls carry `${title} cover art` as the accessible name
on an image inside a button, which pollutes the name; form placeholders measure 2.181–2.674:1,
which is permitted for placeholder text but poor; a `role="tablist"` container has no `tabpanel`;
and the two cross-cutting items already named — the 141 KB dead-CSS prune (item 24) and the 85 raw
Cloudinary URLs in 24 files (item 26). Each is real, each is outside the four gates this unit was
scoped to close, and none of them is a claim of conformance.

**29. A shipped stylesheet that does not compile: `nbcfc.scss` is being served as raw SCSS, and
`/disclaimer` and `/privacy-policy` are drawing their card, heading and body rules from it.**

Found while resolving §2's unnamed tokens — the attempt to trace `#6b7280` ended at
`.nbcfc-text{color:$nbcfc-gray}` in the **built** stylesheet, which is not valid CSS. That is not a
documentation defect, and it is not this unit's work: `global.css` was last touched at `141096b` and
`nbcfc.scss` at `b457760`, and `master` carries the same import. It is live in production today.

**The mechanism, observed rather than inferred.** `src/styles/global.css:9` imports the file —
`@import './nbcfc.scss';` — and the *importing* file is `.css`. `sass` is installed
(`^1.93.2`, `node_modules/sass` present), but nothing hands this file to it: the import resolves
through the CSS loader chain, so SCSS passes straight to the minifier. Two behaviours follow, and
both were read off the output rather than reasoned about:

- an **unknown at-rule inside a rule body removes the whole rule** — `@include` appears **0** times
  in the built CSS, and every rule whose body opened with one is absent too;
- an **invalid value drops only that declaration** — the surrounding declarations survive.

**What ships.** The sheet is ~45 KB in both environments and carries a **940-byte** segment of raw
SCSS: three `@mixin` definitions (`glass-morphism`, `gradient-bg`, `hover-lift`) and **9** raw
constructs (`$nbcfc-primary` ×4, `$nbcfc-secondary` ×1, `$nbcfc-gray` ×1, plus the three mixin
heads). The built filename is a content hash that changes on every build, so it is identified by
its two stable properties instead — it is the sheet that carries `.nbcfc-text`, and it is the one
`/_next/static/css/<hash>.css` reference on `/disclaimer` that contains a `$`. Per selector,
measured against it:

| selector | source | shipped | rendered on |
|---|---|---|---|
| `.nbcfc-card` | `@include glass-morphism; @include hover-lift; padding: 2rem; margin: 1rem 0;` | **absent — no rule at all** | `/disclaimer`, `/privacy-policy` |
| `.nbcfc-heading` | family, `font-weight: 700`, `color: $nbcfc-primary`, three `@include` media blocks | **absent — no rule at all** | `/disclaimer`, `/privacy-policy` |
| `.nbcfc-text` | `color: $nbcfc-gray; font-family: Poppins; font-weight: 400; line-height: 1.6` | colour **dropped** as invalid; the rest ships | `/disclaimer`, `/privacy-policy` |
| `.nbcfc-button` | `@include gradient-bg; @include flex-center; …`; `:hover { box-shadow: rgba($nbcfc-primary,.3) }` | gradient and flex-centring **gone**; hover shadow **dropped**, `transform` survives | none — not in any built page |
| `.nbcfc-hero` | `@include flex-center; background: … darken($nbcfc-primary,20%) …` | flex and both backgrounds **dropped** | none — 0 consumers |

**Confirmed in production, not only locally.** `https://www.nbcfc.co.za/_next/static/css/b3c9007d8d522938.css`
is **45,443 B** and carries **6** occurrences of `$nbcfc-gray` / `$nbcfc-primary` /
`$nbcfc-secondary`. The defect is on the deployed `master`, on the two routes that carry the site's
legal copy.

**Why the heading is not visibly broken, which is the part worth writing down.** On `/disclaimer`
the `<h1 class="nbcfc-heading …">` still gets Montserrat at 700 — from a *different* sheet's
element rule, `h1,h2,h3,h4,h5,h6 { font-family: var(--font-montserrat), "Montserrat", sans-serif;
font-weight: 700 }`. So the family and the weight survive by coincidence of an element selector, and
what is actually lost is the brand-teal colour and all three responsive size steps. This is exactly
why "the page looks fine" is not evidence: the rule is gone and something else is covering for it.
`.nbcfc-card` has no such cover — it ships **nothing**: no padding, no margin, no glass background,
no radius, on two content routes.

**Not fixed here, and the reason is the rule this document already applies.** Any fix activates the
four mixins and five dropped declarations at once, across at least two live routes — a rendered
before/after change, which is the screenshot row G3 requires and which this session cannot run
(browser disconnected, §13.12 item 28d). The same reasoning that held item 24's 141 KB prune holds
this: shipping it on reasoning alone is the failure mode this section exists to prevent. What *was*
done is the one adjacent change with provably zero rendering effect — the dead `--nbcfc-gray` token
in §2, removed after confirming it had no `var()` consumer anywhere.

**The residual bytes are not a performance finding.** 940 B of a 45 KB sheet. Named so it is not
mistaken for one; the cost here is unapplied style, not weight.

**30. The verification rounds on this branch: G1 passed, then blocked on attribution; G3 blocked once
and the block was correct; and a number I had written in the ring arithmetic was wrong.**

Both specialists were re-run on `fdfe325` against the tree, not the prose.

**a. `web-design-system` — PASS, 15/15.** The verdict was first returned on `fdfe325`; because the
artefact changed afterwards, it was re-taken against `0bbc74f` and **that second signature supersedes
the first** — a PASS is a statement about a specific document at a specific revision, and this
document did not hold still. The re-run returned PASS with findings, and they are applied here: a
false statement I had introduced while writing the previous commit (e)(11), a `color-mix` bucket
count (d), the frozen `N/A` count (e)(3), the `.contact__spinner` entry (e)(9), the dead
`--events-brand-text` (e)(12), and the ring census (e)(13). The round-10 blocker is genuinely closed
and was verified by
selector rather than by reading: all nine distinct selectors in item 10 exist in the stylesheets,
**none** declares a `border-radius` on the element in any rule, and the two entries that left the list
survive only as comments at exactly the cited lines (`Kids.css:1352`,
`HeartbeatConferencePromo.css:821`). The only radius hits under those names are a *descendant*
(`.events__card-cta--calendar .events__calendar-dropdown-btn`) and a *pseudo-element*
(`.header__nav-trigger::after`) — neither a control's box. Independently re-derived and matched: the
`variables.css:21` declaration and 15 uses of `--nbcfc-light` (7 colour + 1 token + 3 `color-mix` + 1
`border-color` + 3 gradient stops — the first figure returned here was `4 color-mix`, which folded a
plain border into that bucket; corrected in §2 and below in (d)); the 22 `rgba(107, 190, 162, α)` declarations (19 / 2 / 1); the 25 old
`var(--nbcfc-primary, #6bbea2)` declarations by file; the three width ladders; the loader's
`85 → q_auto:good` / `92 → q_auto:best` mapping; `/kids` at 5 preloads; and item 29 end to end
including production's `b3c9007d8d522938.css` at 45,443 B with its 6 `$` occurrences.

**b. `web-a11y` — BLOCK, on one item, and it was right. `/kids` was still animating under
`prefers-reduced-motion`, in a component the previous pass never opened.**
`KidsFloatingPromo.jsx` renders on this route (`KidsPage.tsx:523`) and its container is a
self-starting entrance — `opacity 0→1`, a 16px travel, a `0.96→1` scale, 450ms, 400ms delay — with no
gate at all. Nothing covered for it: `MotionConfigContext`'s default is `reducedMotion: "never"` and
**no `MotionConfig` exists anywhere in `src/`**. The component was not even unaware of the media
query — it already checked it imperatively for its pose rotation — it simply never applied it to the
entrance. Travel and scale are the two properties the media query exists to suppress, so the claim in
item 28b ("`/kids` animated with no `prefers-reduced-motion` gate at all" → fixed) was **not yet
true when it was written**, and a row that does not hold cannot be signed.

Fixed with the house pattern: `useReducedMotion()`, gating `initial` / `animate` / `transition` on the
container. The hook was chosen over a second `matchMedia` and the reason is worth recording, because
it is the difference between a gate and a flash — `useReducedMotion()` calls
`initPrefersReducedMotion()` *before* its own `useState` reads the value, so it resolves synchronously
on the first client render and there is no frame of animated state to correct afterwards. Under
`reduce`, the mounted state is the resting state. The pose rotation's existing `matchMedia` check is left alone because it works and this change is
scoped to the blocker. **An earlier version of this sentence said it "is reactive where the hook is
not", and that is backwards** — `web-a11y` caught it. The effect reads `mq.matches` **once** and
registers no `change` listener, so it is not reactive either; and the `TODO` I cited lives in the
*hook's* source and says the hook does not automatically update. Neither responds to a mid-session
change, so the honest reason is "leave working code alone", not a reactivity claim.

The pass confirmed the gate is now complete on this route: 19/19 `whileInView` call sites share the
per-render `fadeIn`, the hero `scale` is gated, both `repeat: Infinity` floats are gated,
`KidsScriptureSplit`'s two reveals are gated, and `KidsAmbientLego`'s five CSS drifts are covered by
`@media (prefers-reduced-motion: reduce)` with `animation: none !important`.

**c. A wrong number I had written, caught twice.** Both specialists returned the same finding
independently: item 28a stated the red band's requirement as `L ≤ 0.084`, and the correct bound is
**0.033971**. 0.084 is `(L(#E63946) + 0.05) / 3` — the quotient *before* the `− 0.05` that solves for
the ring's own luminance. The direction matters: a ring at L 0.084 measures **1.880:1** against
`#E63946`, so the stated bound admitted colours that fail the band it was meant to clear. Corrected in
both the §28a paragraph and the `BackToTop.css` comment, with the derivation recorded rather than the
figure silently swapped. The other three bounds re-derive exactly and the conclusion is unchanged —
`L ≤ 0.034 ∧ L ≥ 0.118` is empty just as `L ≤ 0.084 ∧ L ≥ 0.118` was. This is the class the document
itself rules a fix rather than an annotation: *an unreachable value that is wrong is still wrong*.

**d. Three more count and description corrections, all of them mine.** §2 said "the four consuming
files" for `--nbcfc-light`; there are **five** (`NewBelievers` 4, `Hero` 2, `Giving` 7, `Groups` 1,
`Events` 1), and `Hero.css`'s two uses are gradient hairlines, which the same paragraph counts in
their own bucket. §2's `color-mix` bucket counted four where there are three, folding a plain
`border-color` into it. And §2 quoted **2.00:1 on `#f5f5f5`** for *both* unscoped `.giving__*` hover
states — which was wrong twice over, and the second error is the larger one: nothing puts either of
them on the page background, and one of the two **does not exist**. Written up in (e)(11). Item 10's
four bucket labels summed to nine while the head of the list read ten, because bucket (a) counted
*elements* where the head counts *listings*; the bullet now says so ("three of the ten listings — two
distinct elements"), and ten listings across nine elements reconciles. And item 10's
`.header__nav-trigger` entry gave the wrong reason for a correct classification: the
`.header__nav-trigger` rule is **not** "only the 2px `::after` underline bar" — it declares `border:
none; background: transparent; cursor: pointer; font: inherit; text-align: left`, and the selector
carries a `:hover` fill (`:300`) and a `:focus-visible` outline (`:327`). The pseudo-element is the
`::after` bar, inside a rule that draws nothing else. The classification stands
(`Header.jsx:391` puts both classes on one `<button>`; the radius arrives via `.header__nav-link:234`).

**e. Reported and not fixed.** Eight, none blocking. (1) **§4 against the contract** — `§4`
declares four components (Button, PledgeConsole, PledgeForm, AdminPanel) while
`references/design-contract.md` asks for a 22-item minimum set; absent from the whole document are
link, select, radio, switch, card, alert, tooltip, tabs, pagination, nav, breadcrumb, avatar, skeleton,
empty state and the destructive button variant. Check 8 as worded passes because it scopes to §4's own
set; the section-level requirement does not. Pre-existing. (2) **Item 25's `3px` (51 uses) / `2px` (46
uses)** name no unit; by the nearest available unit the tree reads 58 and 53, and both stated figures
sit exactly 7 below the focus-visible counts, so a narrower population exists that the record does not
define. (3) **Check 1's log counts are frozen, and any sentence that quotes one moves it** —
`grep -c 'N/A'` returns **10** at `fdfe325`, **12** at `0bbc74f`, and **13** at this commit; the
increments are not findings, they are the sentences that quote the number, this one included. The
check therefore cannot be verified by a count at all, only by its rule: every live `N/A` carries a
stated reason, and the dated rows are snapshots of the count at the moment each round closed (1 and
3 in the round-1 and round-7 logs). A metric that changes when you describe it is not a metric; the
check itself still holds. (4) **A latent trap for the ring fix**: `Home.css:1662` is
`.seasonal-scope.seasonal-scope ~ .back-to-top:focus-visible { outline: 2px solid var(--seasonal-focus) }`
— specificity (0,4,0), which on `/` would override `outline: 2px auto` and restore exactly the
single-authored-outer-ring defect §28a removed. Inert today only because `SEASONAL_HOME = false`
(`heroVariant.ts:27`) means the class is never emitted. Named so that flipping that flag is not a
silent regression; not changed, because the seasonal surface cannot be rendered this session.
(5) `WeekOfPrayerSection.css:285` inverts `.res-prayer__card` to `column-reverse` at ≤680px, changing
visual order against DOM order (SC 2.4.3) — byte-identical at `HEAD^`, the media panel holds no
focusable content, and the practical impact is nil. (6) **A systemic no-JS visibility risk, pre-existing and now larger.** Most of these motion gates
declare an `initial` state that is invisible, and the server cannot evaluate a media query —
`useReducedMotion()` returns `null` there, which the library's own source says outright
(`reduced-motion/state.mjs`: *"Returns `null` server-side"*) — so the HTML ships
`style="opacity:0; transform: …"` and the element depends on hydration to become visible. Measured on
the built routes rather than counted by hand: **4** such elements on `/` and **29** on `/kids`.

*The breakdown was wrong when first written, and it is the stated reason for not fixing this
differently, so it is corrected rather than quietly narrowed.* The 29 are: **24 from `KidsPage`** — 4
`.kids-section-header`, 10 classless motion wrappers, 1 `.kids-times-card`, 6 `.kids-safety-item`
(the safety section is **one** call site rendered six times by `.map()`, not six call sites), 1
`.kids-dedication-inner`, 2 `.kids-contact-split__panel` — plus **2** `KidsScriptureSplit` panels, the
hero, the promo container and one promo pose. The first draft read *"the 19 reveals, the hero, both
floats, and the promo"*, which sums to 23 and is wrong twice over: **the two floats declare no
`initial` at all** and ship with no `style` attribute, so "every one of these motion gates" was false;
and one of the 29 is a false positive for the phenomenon — the inactive promo pose ships
`opacity:0; z-index:1` by design, as half of its crossfade, and does not change at hydration.

Item 28b's fix removed the *motion* under `reduce` — that part is verified — but a reduce-preference
visitor still sees these elements appear at hydration rather than arrive static, and with JavaScript
unavailable they never appear. The pattern is house-wide and predates this branch
(`WhatsHappening.jsx`, `PledgeSection.tsx`, `Sermons.jsx` all use it), so the fix is a site-wide
decision — `initial={false}` plus CSS-driven entrances, or a `MotionConfig` — not a per-component
edit, and it would change the motion language the whole site speaks. Named rather than patched.
(7) **The pose crossfade's `transition` is ungated**, inert only because `active` cannot change under
`reduce` — a future state change that bypasses the interval would fire an 0.85s crossfade. (8)
**`Header.css`'s finite entrance animations** (`overlayIn`, `paletteIn`, `resultIn`, `drawerIn`,
`drawerBrandIn`, `linkSlideIn`) have no reduce guard; the two blocks at `:2109`/`:2122` cover only the
drawer brand and the logo shimmer. They are interaction-triggered rather than unconditional, but
doctrine 23 is unmet for them. (9) **`.contact__spinner` gets `animation: none !important` under
`reduce`** (`nbcfc.scss:1945–1949`). Read on its own that looks like suppressing a loading indicator
rather than replacing it — **but the file refutes it three lines above, which is what an earlier draft
of this finding missed.** `nbcfc.scss:1941–1944` records that the button *"also renders the word
'Sending…' next to it (ContactPage.tsx:230), so the state is still conveyed when the rotation stops"*,
and that checks out: the spinner's only consumer is `src/app/contact/ContactPage.tsx:227` inside the
`isSubmitting` branch, and `<button disabled={isSubmitting}>` carries the literal text `Sending…` at
`:230`. So the state survives the rotation stopping, and this is not a defect. *(The first version of
this entry also said "on a route `/kids` loads but does not render" — unparseable, and the route is
irrelevant: `/kids` and `/` render zero spinners; `/contact` is the only route that renders one.)*
(10) **`/week-of-prayer`'s three `autoPlay muted loop`
decorative videos have no pause mechanism**, which arguably leaves SC 2.2.2 (Pause, Stop, Hide —
Level A) unmet; `tabIndex={-1}` and `aria-hidden` address focus, not motion. Findings 7–10 are all
outside the changed set and none of them is a claim about this unit.

(11) **A dead rule was cited as a live consumer, and given a surface it could not sit on.** §2's new
paragraph named `.giving__impact-report-link:hover` as one of two unscoped `--nbcfc-light` consumers
and measured it at **1.997:1 on `--bg-primary` `#f5f5f5`**. The class has **zero** consumers: it
appears twice in the whole tree, both inside `Giving.css` (`:587`, `:593`), and the markup died in
`da402f8` (*"children survey brand font heading, giving page gradient sweep + remove impact
section"*), which deleted `IMPACT_AREAS` and its section from `Giving.jsx` and left the rules behind
— `grep -c IMPACT_AREAS src/pages/Giving/Giving.jsx` is 0. So the paragraph invented a finding about
paint that does not exist, and got its surface wrong while doing it: anything inside that section
could only have sat on `.giving__section--impact`, which is `background: var(--card-bg)`
(`Giving.css:561`) — `#fafafa` in light mode, **2.086:1**, not 1.997:1. Two errors in one sentence,
and the second is the one that matters, because it is the wrong-surface class item 28c had just
corrected: a figure is only as good as the surface it is measured against, and a rule that paints
nothing has no surface at all. §2 now records the pair as what they are — one **orphan rule** (item
24's class: a selector that is provably unreachable is deleted, not guarded) and **one live finding**
(`.giving__card-btn:hover`, three call sites at `Giving.jsx:250, 261, 270`, of which the first also
carries `--primary` and overrides the hover colour to `#fff` at `:747`, so **two** of the three
actually reach `--nbcfc-light`; each is a direct child of `.giving__card`, so the card background is
the right surface and **2.086:1** the right figure for those two). The
pass caught this on its second read, after passing the same paragraph on the first — which is the
argument for re-running a gate on a book that has changed, not for trusting the earlier signature.

(12) **`--events-brand-text` is declared twice and read by nothing.** `Events.css:32` sets it to
`var(--nbcfc-light)` and `:39` re-points it at `var(--nbcfc-primary-dim)` for light mode; `grep -rn
'var(--events-brand-text' src` returns **0**. Two declarations, one variable, no paint — and the
comments above them explain, correctly, why a *readable* counterpart to `#458787` is needed. It is a
dead declaration of the same kind as `--nbcfc-gray` (§2) and the five orphan rules (item 24), and it
is recorded rather than deleted for the same reason: this unit is not the orphan sweep, and a
variable with no consumer is a content decision about a token somebody may have been about to use.

(13) **§5's ring census did not reproduce, and the third figure was a misreading rather than a
stale count.** The rule said: **88** rule-blocks declare a `0 0 0 <n>px` ring, **99** per
comma-selector, **7** pairing it with `outline: none`, **8** declaring an `outline` as well. Measured
three ways:

| population | blocks | comma-selectors | `outline: none` | real `outline` |
|---|---|---|---|---|
| `src/**/*.{css,scss}` at `HEAD` | **87** | **97** | **7** | **2** |
| plus the 2 inline `<style>` rules in `kids-church-survey/page.jsx` | **89** | **100** | **7** | **2** |
| same CSS scan at `39f72e1`, the revision the sentence describes | 86 | 96 | 7 | 1 |
| that revision plus its 2 inline JSX rules | **88** | **99** | **7** | **1** |

So 88 / 99 were right for a population the sentence did not name — CSS **plus** two rules living in
a `.jsx` template literal, which is why "the stylesheets carry" could not be made to yield them. And
**8 does not reproduce under any parser**: it is the number of ring rules declaring an `outline`
property *of any value* (7 `none` + 1 real), not the number of two-channel rules, which was **1** at
`39f72e1` and is **2** now — `.back-to-top:focus-visible`, which this unit added, and
`.groups__btn-premium:focus-visible`, which is the same rule that was the 1 at `39f72e1` (`7bc3734`,
2026-10-28). A third selector, `.ministries-nav__btn:focus-visible`, is
two-channel across two rules rather than within one, so a same-rule count reads 2 where a
same-selector count reads 3.

This is a hard one to write down charitably, so it is not: the sentence says "**N** declare both an
outline and a ring", and N was computed as "7 declare `outline: none`, so 8 declare an outline". The
two readings are opposites and the arithmetic that produced 8 is exactly the arithmetic that
disproves the claim. The document had already fenced this figure — item 20 records the reviewer
marking 7/8 NOT VERIFIED — and still restated it verbatim in two later sections, which is how a
number survives a correction: not by being defended, but by being copied. Corrected in three live
places (§5's bullet, item 18's paragraph, item 19's bullet) and bracketed in item 20 without
rewriting its words, with the unit and the population now stated where the figures are.

**f. The one measurement to take when the browser returns.** The whole two-channel fix rests on
`outline-style: auto` painting a page-adaptive ring. That is the pre-item-25 platform behaviour and
Chromium's auto ring is background-aware, so the reasoning is sound — but the *rendered* contrast of
that ring on `#E63946`, `#3A86FF` and `#FFBE0B`, and whether every engine honours an author-declared
`outline-style: auto`, cannot be established from source. That single measurement is the first thing
the next pass with a browser should take.

**g. The third pass found citations, not figures — and that is a different failure mode worth naming.**
The document was re-signed at `0731304` and came back **BLOCK 14/15**. Check 15 (no value ambiguous
enough to be read two ways) failed on its finding 1 — the surface word dropped from a ratio, which is
precisely the ambiguity class; the other three failed the principle this unit applies throughout, that
a figure stated about the current tree must be true, rather than a numbered check. What
is notable is what the four had in
common: **none of them was an arithmetic error.** Every ratio, count and bound in the new material
re-derived exactly — the reviewer reproduced all four rows of (13)'s census with its own parser, and
confirmed the `2.086:1` surface and the specificity reasoning behind the two-of-three call sites. The
errors were **attribution**: a figure carrying the wrong surface label, a rule dated to the wrong
commit, a line number left behind by an insertion, a source range off by one.

1. §2 said `--nbcfc-primary-text` measures 5.23:1 "at rest" for these controls. 5.23:1 is that colour
   on the **page**; the controls sit on `.giving__card` (`--card-bg` `#fafafa`) where it is **5.46:1**.
   Dropping the surface word while keeping the state word turned a labelled page figure into an
   unlabelled claim about the card — false, in the paragraph whose whole job is killing wrong-surface
   figures. Now "5.46:1 at rest **on the card**", with the page figure named as the one that is not
   the surface here.
2. "both two-channel rings added in this unit" — `.groups__btn-premium:focus-visible` is from
   `7bc3734` (2026-10-28), byte-identical since, and is precisely the "1" that (13) counts at
   `39f72e1`. Only `.back-to-top:focus-visible` is this unit's. A sentence that measured the right
   number and misattributed half of it.
3. `variables.css:15` for `--nbcfc-light` — stale since `fdfe325` inserted the six-line
   `--nbcfc-gray`-removal comment at 14–20 and pushed the declaration to **`:21`**. The document cites
   current lines elsewhere (`--nbcfc-primary` at `:6`), so this was stale rather than differently
   numbered. Fixed in both places.
4. `nbcfc.scss:1944–1948` / `1941–1943` — the reduce block is **1945–1949** and its comment
   **1941–1944**; the pair was internally consistent and wrong together, which is how a two-line
   citation error survives a read.

The lesson is not "check the numbers", because the numbers were checked and held. It is that **a
citation is a claim**, and a claim about *where* or *by whom* is as falsifiable as a claim about *how
much* — and less likely to be re-derived, because it looks like scaffolding rather than content. The
one that matters most is (1): the surface a ratio was measured against is not a detail of the ratio,
it *is* the ratio's meaning, and this document has now had to correct the same class three times
(28c, 30(e)(11), 30(g)(1)).

**h. Unrun, and named rather than rounded up.** axe (critical + serious), Lighthouse accessibility,
the keyboard-only walkthrough, zoom 200/400% and reflow at 320px, the screen reader (VoiceOver +
Safari — the required pairing, not VoiceOver in Chromium), screenshots at 375 and 1280, and
LCP/INP/CLS: all `VERIFICATION: UNAVAILABLE`.

**i. The signature, and where a self-recording document must stop.** The verdict on the revision this
paragraph follows is **PASS, 15/15** at `563bca9` — the fourth whole-document verdict in this series
(PASS `fdfe325`, PASS `0bbc74f`, BLOCK `0731304`, PASS `563bca9`). A signature attests an immutable
object: `git show 563bca9:DESIGN.md` is that text, permanently, and this paragraph is not part of it.
Nothing embedded in a document can attest that document's final state — a further pass recorded inside
the text only moves the boundary outwards — so the attestation of this text lives where it can be
checked rather than read: in the commit that carries it, whose message states the delta mechanically
(`git diff --numstat 563bca9..HEAD -- DESIGN.md`) instead of describing it. This paragraph therefore
makes no claim about its own coverage, which is the only form that needs no sixth pass to close.

---

## 14. `/pledge` — the campaign page

**Status: built and verified locally. Not deployed. Four bands, all figures server-rendered, no unverified row claimed below.**

### 14.1 What it is, and what it is not

`/pledge` is the campaign's own page, carved out of the pledge section on
`/new-building-project`. That section answers "how is the campaign going?" and
opens a modal form that cannot name a project. This page answers the second
question the section created — *which part of the building does my pledge
belong to?* — and it is the only surface where a pledge carries a project.

It is not a second campaign. There is one goal, one console component and one
`/api/pledge` endpoint; this page reads the same `Pledge` table and writes
through the same validated route.

| Band | What it carries | Why here |
|---|---|---|
| 1. Hero | `.page-hero` shell, carrying a **rendered surface** instead of a photograph — the building's own timber-slat wall at dusk, in brand teal (§14.2.1) | Same shell as the other 11 photo heroes (§13.2), so the page cannot drift into its own geometry; the surface is the one thing the shell's photo stage does not assume |
| 2. What it builds | One frame: three photographed panels — name, amount, the church's reason — and the campaign total beneath them, then the form | The campaign is one thing, so it is one frame with three windows, not three cards. The form is where the intent is recorded — splitting it from the figures by a scroll was the thing being fixed |
| 3. Campaign | `PledgeConsole`, unchanged, on the campaign total | One barometer component site-wide. A second implementation would eventually disagree with the first |
| 4. Giving | SnapScan, PayFast, bank transfer — duplicated from `/giving`, reference `Name + Vision 27` (the owner's wording, plus sign included) | A pledge is intent; a gift moves the number. The page must be able to take both |

### 14.2.1 The hero is a surface, not a photograph

The hero carries no image. It is three stacked gradients, a slat rhythm and a
grain layer, all in `PledgePage.css`. Nothing is downloaded for it and there is
no preload.

**Why the photograph went.** The building this page raises money for does not
exist yet, so every candidate frame is one of two things: a render of a
building nobody has commissioned, or a soft phone snap of a wall. The snap was
shipped and measured — 1638 × 2048, so not short of pixels, but shallow focus,
a motion-blurred arm across the right third, a hard shadow slicing the letters
and a blurred head in the bottom corner. In a full-bleed hero at 0.70 opacity
that reads as atmosphere; the moment the same frame was reused at 349px in the
campaign block it read as mush. A stock church photograph is worse, not better:
it would say *this is our campus* about a building that is not theirs.

**What replaced it.** The material. Both interiors this campaign already pays
for — the coffee shop and the guest experience centre — are dressed in the same
warm vertical timber slat wall. The hero is that wall at dusk, rendered in
`--nbcfc-primary`'s teal instead of timber: a 15px slat rhythm lit from a
radial wash at the top, masked so the rhythm dissolves as the light falls, a
second tighter pool of light low and right so the field is not symmetrical, and
a grain layer at 0.20 over `mix-blend-mode: overlay`.

The grain is load-bearing, not decoration. A 1400px-wide teal gradient on an
8-bit display bands into rings, and the bands land exactly behind the headline.
Without it the surface is visibly stepped in the shot.

**Measured contrast** (sampled from the rendered surface with the text hidden,
worst pixel in each text box against `#fff`):

| Width | Element | Size | Worst pixel | Mean | Floor | Result |
|---|---|---|---|---|---|---|
| 375 | h1 | 32px | 15.09:1 | 18.73:1 | 3:1 | PASS |
| 375 | subtitle | 14px | 16.61:1 | 19.45:1 | 4.5:1 | PASS |
| 375 | ghost CTA | 15px | 20.13:1 | 20.29:1 | 4.5:1 | PASS |
| 1280 | h1 | 76.8px | 15.99:1 | 19.62:1 | 3:1 | PASS |
| 1280 | subtitle | 19.2px | 19.84:1 | 20.20:1 | 4.5:1 | PASS |
| 1280 | ghost CTA | 15px | 19.84:1 | 20.19:1 | 4.5:1 | PASS |

axe returns those three nodes as *incomplete*, not as violations, because it
cannot resolve a background gradient (`#pledge-hero-title`,
`.page-hero__subtitle`, `.pledge-btn--ghost`). The table is the substitute
evidence, and it is the measurement axe would have taken if it could.

The surface is theme-invariant, as every hero on this site is (§13.6): white
type on a dark wall in both modes, and the measurements above hold in both.

**The scrim was retuned with it.** The old `.pledge-hero .pledge-hero__overlay`
was built to fight a photograph of white lettering on a grey wall — 0.85 black
at 52% of the height. Against a surface that already falls to `#06100f` at the
foot that was doing the same job twice and killing the texture, so it is now
0 → 0.06 → 0.46 → 0.62 → 0.66. The text contrast above is measured on that
combination, not on the surface alone.

**Deleted.** `pledge-hero-wide-{960,1280,1638}.webp`,
`pledge-hero-tall-{480,720,900,1200}.webp` and `pledge-hero-tall-720.jpg` —
280 KB, nine files, no longer referenced anywhere. The two `<link rel="preload">`
links went with them, and the LCP element on this route is now the headline.

### 14.2 The figures, and why the first line is not the document's

The church's "2027 Vision" document itemises three amounts. It lists the East
Rand Campus Church under its own heading with **no figure at all**, and states a
campaign total of R2 500 000. The owner's answer settles both:

1. **East Rand Campus Church and the "Church Renovation" are one thing, not
   two.** The document gives them separate headings; the owner does not.
2. **The remaining R400 000 belongs to that same thing.**
3. So the campus carries the two added together, **R1 450 000**, and the three
   lines add to the stated total exactly.

| Line | Amount |
|---|---|
| East Rand Campus Church (R1 050 000 + R400 000) | **R1 450 000** |
| Coffee Shop | R670 000 |
| Guest Experience Center | R380 000 |
| **Campaign total** | **R2 500 000** |

`UNALLOCATED_CENTS` is therefore **zero** and nothing renders for it. It stays
derived rather than deleted, so if a figure ever moves the difference appears by
itself instead of a bar quietly reaching its total on parts that do not add up.

**The figure moved twice, in both directions, and that is worth recording
rather than tidying away.** First it was R1 450 000; then an instruction to
"make East Rand Campus Church its original figure, leave R2 500 000 as it is"
was read as R1 050 000, which left the three lines R400 000 short of the total
and forced a decision about whether to print the difference. That version was
built with a "Trusting God for R400 000" line, the line was removed on the
owner's instruction, and the figure was then corrected to R1 450 000 — the
reading that was meant all along. The arithmetic now reconciles and nothing has
to be explained away. The lesson is the one this file keeps relearning: the
document is an internal accounting artefact, and only the owner knows which of
its lines are the same thing.

**Names are not the document's labels.** The document says "Church Renovation"
and "Coffee Shop Renovation". The owner's instruction is to use the short names
and drop "Renovation" from the page: *East Rand Campus Church*, *Coffee Shop*,
*Guest Experience Center*. The accounting labels live in this document, not on
the page. Spelling is the owner's choice of "Center".

The document also answers "why" for two of the three: *Family, community,
relationships* for the coffee shop, and *Souls … because they matter to God and
we want to do everything we can to get them back to church* for the guest
experience. Those are the church's words on the lines. The campus line carries
no such sentence, and the owner's instruction is to leave it that way rather than
invent one.

Consequence for the barometer: the console's `goalCents` is
`CAMPAIGN_TOTAL_CENTS = 250_000_000` in code, and `CampaignSettings.goalCents`
reads the same figure in production. The code value is what the page reads, so an
edit to that setting cannot silently shrink the campaign's own scale underneath
its stated targets.

**The section itself: one frame, three windows.** "The 1st section must be
one, it must not separate." Three separately bordered boxes read as three
campaigns sharing a page, and the form underneath asked the giver to choose
between them — which is the separation, put into a question. The form stopped
asking for a project, so the page collects one thing.

The first shape was a price list: one `--card-bg` panel, three lines divided by
hairlines, the total under a double rule. It was measured and shipped to the
owner, who then supplied a photograph for each project. So the section became
what it should have been from the start: **a photographic triptych.** Three
panels inside one border, the photographs run flush to the frame and divided by
the same hairline as everything else, the type sits beneath each photograph, and
the campaign total spans the full width under a double rule. One object with
three windows in it. The alternative — three image cards in a grid, gaps between
them, each with its own border and radius — is the pattern this page exists to
avoid, and it is what "one thing, not three" was about.

Layout: `1fr` at phone, `repeat(3, minmax(0, 1fr))` from 768px. The breakpoint is
768 rather than the 900 used by the giving rails because three stacked 16:10
photographs put the block at **1 792px** on a portrait tablet — two screens
before a single figure was read. At 768 the block is **558px**; at 1280, **640px**.

No hover state and no shadow: nothing in the triptych is clickable, and a card
that lifts under the cursor promises an action that does not exist.

**Two crops per photograph, and the aspect is declared in CSS.** Each image
ships as a square for the triptych and a 16:10 for phones, at 400 and 800 pixels
wide — twelve files, **284 KB on disk in total**, of which a desktop first view
loads three (≈ 44 KB) and a phone loads three at 400w (≈ 24 KB). The frame's
`aspect-ratio` is set in CSS rather than read from the file so the space is
reserved before a lazy image arrives; measured CLS after the photographs were
added is **0.0315**, unchanged from before them (it is the Montserrat swap, not
the images).

The crops are editorial decisions, recorded:

| Project | Square (≥768) | Phone (16:10) |
|---|---|---|
| East Rand Campus Church | the whole sign, N through C, wall and shadow centred | N, B and C complete, cut in the gap before F |
| Coffee Shop | the counter, plants and the round hanging sign | the full room, ceiling to counter foot |
| Guest Experience Center | the lounge square: living wall behind the sofa, cafe tables, the counter inside the left edge of the glass | the same room, wider, with the terrace and lawn at the right and the counter column kept in frame |

A letter sliced in half reads as a mistake, so the phone crop of the campus
stops in the gap between C and F rather than through F: that was the one crop
that needed a second pass after looking at it at 375.

**Amendment, 29 November 2026 — the Guest Experience Center photograph was
replaced.** The owner supplied a new render (1600×900, WhatsApp 16.18.07) of the
finished lounge: black-framed glazing, a green living wall, cafe seating and the
coffee counter. It supersedes the earlier tent-and-banner shot, which described
a temporary structure rather than the room the money builds. The set ships under
a new prefix, `pledge-card-guest-experience-v3`, at the same two crops, two
widths and two formats — eight files, **436 KB** WebP and JPEG together, 64 KB
for the 800px square WebP a desktop actually loads. The `-v2` files are deleted, not
overwritten: a replaced image that keeps its name is a replaced image nobody
sees. Alt text was rewritten to describe the new room rather than the old one;
the old wording describes a tent that is no longer in the picture and would have
been a false description read aloud. Nothing else on the card changed — same
name, amount, reason, order, frame and `aspect-ratio`. Measured after the swap:
image decoded at both widths (375 takes `wide-800.webp`, 1280 takes
`square-800.webp`), zero failed requests, axe 0 serious or critical, console
clean.

**The header image is the same photograph as the hero.** The owner supplied
`IMG_5313.jpg` for the campus card and the page's hero already uses it. The two
crops do not look alike — the hero is a wide band with the F cut by the frame,
the card is a square of the whole sign — but it is one photograph used twice on
one page, which is recorded here rather than forgotten. If the owner supplies a
second campus image, the hero should take it and the card keep this one.

**Correction, recorded rather than quietly fixed.** An earlier draft of this
section said the database setting read R2 000 000 and needed raising. That was
wrong about production: the live row has always been R2 500 000, and the
R2 000 000 on screen during review came from this machine's test database, which
had drifted. The test database now matches production at R2 500 000. Nothing on
the live site needed removing.


### 14.3 Reuse, and the two things deliberately not built

- **`PledgeConsole`** — shared, not forked, and it already animates its rail by
  width (not `scaleX`, which flattens the pill radius at low percentages) and
  honours `prefers-reduced-motion`. **Amended 29 November 2026:** the axis
  caption under the rails lost its leading `R0` on the owner's instruction. It
  labelled a starting point that needs no reading — the rails visibly begin at
  the track's left edge — and it sat under the label column like a stray
  figure. Only `Goal R2 500 000` remains, right-aligned to the rail's end, so
  the one label there belongs to the one thing it names. Nothing else in the
  console moved: same figures, same two rails, same percentages, same foot.
- **`PledgeForm`** — used unchanged. It takes `onTotals` and nothing else. An
  earlier pass gave it an optional project selector; that is gone with the
  selector's reason for existing. One form, one validation path, one rate limit.
- **No modal.** A card opening a dialog would have needed a second copy of the
  focus trap, scroll lock and Escape handling already in `PledgeSection`, and
  two modal implementations drift.
- **No question asking the giver to pick a part.** The campaign is one thing;
  a pledge counts towards the whole of it. The three amounts say what the money
  buys, and the only figure that moves is the campaign's own.
- **No per-project progress on this block.** It was built, measured and
  removed. Three rails under three targets implied three races, and with the
  form no longer collecting a project there is nothing to allocate a pledge to
  — a rail would sit at R0 for ever and read as failure.
- **No segmented scope band under the barometer.** It was built, then removed
  in the same pass as the cards: it restated section 2's three amounts and its
  total a second time, and its whole job was to show how the total *divides* —
  the one idea this page is arguing against. Section 3 is now the barometer and
  nothing else: received against the full R2 500 000 target, which is what the
  brief asked for.

### 14.4 Colour, type, motion — all tokens, no literals outside the photograph

Surfaces are `--card-bg` with a 1px `--border-color` hairline and
`--radius-card`. Nothing here is glass, gradient, shadowed or bento. Figures are
Montserrat with `font-variant-numeric: tabular-nums`, so the digits inside each
amount sit on the same grid as the total beneath them — three panels of unequal
width at 768 all read as prices rather than as paragraphs.

Two measurement-driven corrections worth recording:

1. **Empty rails were invisible.** The console used `--bg-tertiary` (#0a0a0a) for
   the empty track, which is *darker* than the card it sat on (#1a1a1a); at 0%
   the bar read as a hairline. It now uses `--input-bg`, the token already tuned
   to sit one visible step off a card in both themes.
2. **The selected project option failed contrast in light mode.**
   `--nbcfc-primary-text` on `--nbcfc-primary-tint` measured 3.9:1 — under AA for
   the 11–13px labels it was applied to. It was first fixed by moving selection
   onto border, tint, radio and weight; the selector has since been removed
   altogether, so the failure is gone with the component. Recorded because the
   token pair remains a trap for anything else that tints and then re-colours its
   label.

The one place `--nbcfc-primary-text` still carries text on this page is the
campaign total, where it sits on `--card-bg`: **7.06:1** dark (#6fb0b0 on
#1a1a1a) and **5.46:1** light (#3a6f6f on #fafafa). Both clear the 4.5:1 body
floor, so the figure is legible at any size.

Motion: 0.18s on hover states, `transform` and `background-color` only, all
cancelled under `prefers-reduced-motion`. The 0.7s card-fill transition went with
the per-project rails. The console's own rail animation is unchanged and still
animates width rather than `scaleX`.

### 14.5 Per-project progress needs a column, and degrades without it

`Pledge.project String?` plus `@@index([project, deletedAt])`, migration
`20261126120000_add_pledge_project`. Nullable on purpose: every pledge taken
before this page existed has no project, and backfilling it with a guess would
be inventing a fact.

**Nothing writes it now.** The form stopped asking for a project, so the column
is inert: a null on every new row, kept because dropping a column from a live
table buys nothing and the migration is already on production. The public API
still accepts and allowlist-checks a project if one is ever sent — the New
Building section's form could send one tomorrow without a migration — but the
campaign page sends none, and the totals query therefore reports everything as
one campaign.

An admin Project column was built, tested and **reverted** in the same pass that
made this change. It was correct when the form collected a project; with the
form no longer collecting one it would have printed "Not specified" on every
pledge for ever, and its edit dropdown would have let the office invent an
allocation the giver never made. Production holds one pledge and it names no
project, so nothing was lost. The code is in `4726fe3` if per-project tracking
returns.

`totals.ts` wraps the `groupBy` in a try/catch. On a database without the
column it reports R0 per project and logs `[pledge] per-project totals
unavailable` instead of returning 500. The migration has been applied to
production by hand (`psql -f`, column present, index present, existing rows
untouched); the guard stays because the code must survive the next additive
column the same way.

### 14.6 Performance — three measured causes, all fixed

| Cause | Before | After |
|---|---|---|
| `force-dynamic` + DB round trip before the first byte | TTFB **1.30s** (vs 7ms for every cached route) | `revalidate = 60`, TTFB **3ms** |
| Hero served as one 1500w URL on every device | 193 KB on a phone, LCP 3.7s | Width tiers whose descriptors state delivered pixels; phone fetched 54 KB |
| Hero was a landscape render cropped into a portrait phone frame | half the photograph off-frame; same file for a 375px phone and a 1440px desk | two art-directed crops, local WebP; phone fetches **9–25 KB**, desk **26–61 KB** |

The `force-dynamic` line was the larger error and it bought nothing: the page
already re-fetches its own totals on mount and every 30s while visible, so a
per-request render was paying 1.3s of LCP to make a figure that was about to be
corrected marginally fresher. A minute of staleness is honest for a barometer;
the first paint still carries real server-rendered figures, so there is no
R0 flash.

### 14.6.1 The photograph, and why it is two files

The owner supplied the page's own image on 26 November 2026: the NBCFC signage
on the lit corner of the building, shot portrait at 1638×2048. It replaces the
campaign render that stood in as a placeholder.

It cannot be one file. The shell is a **0.52** frame on a 375px phone and a
**1.58–1.78** band on a desktop, and `object-fit: cover` on a 0.80 master would
cut a desktop band through the middle of the vertical N-B-C-F-C, leaving two and
a half letters — the only thing the photograph says, lost. So the browser gets
two crops and a media query:

| Crop | Geometry | Source region | Serves | Files (WebP) |
|---|---|---|---|---|
| **wide** | 1.78:1 | y 200–1120 of the master — N, B, C at full scale, F cut by the frame edge | `min-width: 1024px` | 960w 11.5 KB · 1280w 26 KB · 1638w 61 KB |
| **tall** | 3:4 | the full sign, 6% of the width trimmed | everything below 1024px | 480w 9 KB · 720w 16 KB · 900w 25 KB · 1200w 53 KB |

The F cut by the frame edge is deliberate: a partial letter reads as a crop. A
sign clipped symmetrically top and bottom reads as a photograph that did not
fit. The wide crop starts at y 200 rather than y 0 so the frame edge passes
through the letterform, not through empty wall above the N.

The master is 1638px wide, so 1638 is the ceiling. There is no 2x file beyond
it and none is invented: on a 1440px screen at DPR 1 the 1638 file is already a
0.88 downscale, and on Retina the browser takes the 1638 file and upscales. The
photograph is grain-heavy 35mm with motion blur at the edges; a synthetic 2x
would cost bytes and buy nothing visible.

One JPEG exists — `tall-720.jpg` — only as the `<img src>` for a browser that
reports no WebP support. Nothing modern fetches it. The whole set is 280 KB on
disk for every device, against 193 KB for the single file it replaced.

Two preloads carry the same srcsets and `sizes` as the two `<source>` elements,
each with the `media` query it serves, so the browser fetches the crop it will
render and never both. A single unqualified preload would download the wrong
crop on every device that is not the one it was written for.

**Opacity and scrim, both page-scoped.** The hero family runs 0.50–0.55 opacity
and a three-stop bottom scrim. That band was set on photographs of scenes with
bright skies; this one is a grey wall with white lettering, and at 0.55 the sign
dissolved into the backing. This page runs **0.70** and pays for it with a
five-stop scrim that holds the top two-fifths almost clear and drops to 0.85 by
52% of the height. 52% is not a guess: the headline's top edge measures at
53–54% of the hero at every width from 375 to 1440, so the drop has to have
happened by then. The letters read above the type and disappear behind it
instead of fighting it.

Contrast was measured, not assumed: with the hero text hidden, the brightest 1%
of the pixels under the headline and under the subtitle were sampled from the
rendered page at 375, 768, 1024, 1280 and 1440.

| Width | Headline background | White on it | Subtitle background | White on it |
|---|---|---|---|---|
| 375 | L 0.0251 | **13.98:1** | L 0.0044 | 19.30:1 |
| 768 | L 0.0081 | **18.08:1** | L 0.0027 | 19.94:1 |
| 1024 | L 0.0405 | **11.60:1** | L 0.0033 | 19.71:1 |
| 1280 | L 0.0250 | **13.99:1** | L 0.0031 | 19.79:1 |
| 1440 | L 0.0340 | **12.50:1** | L 0.0031 | 19.79:1 |

Worst case 11.60:1 against a 4.5:1 floor. The subtitle is `--hero-text-secondary`
(0.88 white), which composited on those backgrounds still clears 14:1.

**Measured, both instruments, on the local production build:**

| Row | Instrumented CDP¹ | Lighthouse mobile (simulate)² |
|---|---|---|
| FCP | 0.86s | 1.1s |
| **LCP** | **1.49s** | **3.1s** |
| LCP element | the hero `<img>` (`tall-900.webp`, 25 KB) | — |
| CLS | 0.032³ | 0 |
| TBT | — | 10ms |
| Performance score | — | **94** |
| Accessibility | — | **100** |
| Best practices | — | **100** |
| Total transfer | — | 446 KiB |

¹ 412×823, DPR 1.75, 4× CPU throttle, 1.6 Mbps down / 750 kbps up, 150ms RTT.
² `lighthouse --form-factor=mobile --throttling-method=simulate`.
³ The one shift is the hero content block at 1454ms, when the Montserrat
swap changes the headline's line breaks and the bottom-anchored block reflows.
It is 0.032 against a 0.1 budget and it is the font, not the photograph: with
the image hidden the shift still measures the same.

The two LCP numbers disagree and both are reported. The instrumented run
watches the actual paint; Lantern models it from a trace and is the harsher of
the two. The photograph changed the instrumented number from 2.17s to **1.49s**
and Lighthouse's from 3.2s to 3.1s, and **LCP is still not a clean pass under
Lighthouse's model** — 3.1s against the 2.5s budget — so it is not claimed as
one. Shrinking the hero further will not close that gap: at 25 KB it is no
longer the weight, and the remaining simulated cost is the CSS/JS/font chain
every route on this site pays. The 3.7s LCP recorded on `/` before this page
existed is the same ceiling.

Route JS: **6.95 kB** page, **115 kB** first load against the 120 kB church
budget.

### 14.6.2 The form under enlarged text — a real overflow, and its cause

Reported from a phone: every field in `PledgeForm` hung over the right edge of
its card. It does not reproduce at default text size in Chrome, at any width
from 320 to 1440, which is why it shipped. It reproduces the moment the text
size is enlarged, and it was reproduced here by setting the root font to 28px
and 32px — Android and iOS accessibility scaling at roughly 175% and 200%.

| Root font | Viewport | Card | Input | Input past the card's edge |
|---|---|---|---|---|
| 16px | 375 | 327 | 285 | none |
| 28px | 375 | 291 | 310 | **55px** |
| 32px | 375 | 279 | 352 | **114px** |
| 32px | 320 | 224 | 352 | **169px** |

Two causes, both in `PledgeForm.module.css`, both fixed:

1. **`.input` had no `width`, and flex items carry `min-width: auto`.** An
   `<input>` has an intrinsic width from its `size` attribute — about 20
   characters, so ~310px at 16px type and ~352px at 32px. Under `min-width:
   auto` a flex item refuses to shrink below that. At normal text size the card
   is comfortably wider than 310px, so the input filled it and nothing showed.
   At enlarged text the card narrowed and the input did not. Fixed with
   `width: 100%; min-width: 0` on `.input`, and `min-width: 0` on `.wrap`,
   `.form`, `.field` and `.row2 > *` so no ancestor holds the width open.
2. **`.input` and `.submitBtn` had fixed `height`.** 44px and 56px clip the type
   once the line box outgrows them. Both are `min-height` now, with
   `line-height: 1.25` on the input so the box is still exactly 44px at the
   default 16px root — the field rhythm at normal size is byte-for-byte what it
   was.

One more, found while fixing: the card's `padding: clamp(1.25rem, 3vw, 2rem)`
was rem-floored, so at 200% text it became 40px a side and ate half a 320px
screen. Padding is space, not type, so it is now `clamp(20px, 3vw, 32px)` —
identical numbers at the default root (20px at 375, 32px at 1280), no growth
with text size.

Measured after the fix, worst case at 320px and 200% text: the input's right
edge sits **21px inside** the card's, its height grows to 62px rather than
clipping, and the document does not scroll sideways. At default text size every
measurement from §14.6 is unchanged.

### 14.6.3 The pledge term — 3, 6 or 12 months, and a total that is arithmetic

The form asked for two amounts: `Monthly pledge (R)` and `Total pledge (R)`, both
typed, both required, and nothing checked that the second was the first times
anything. A pledger who typed R1 000 and R3 000 meant three months; the page
recorded R1 000 and R3 000 and left the office to infer it. The owner's
instruction was to let the pledger choose the term. The correction that follows
from it is that the total stops being an input.

**The control.** One `fieldset` / `legend` ("Pledge over"), three radios —
3, 6, 12 months — defaulting to 12, the campaign's own span. Native radio
inputs, visually hidden but focusable, with the painted pill drawn by the
adjacent `<span>`: `:checked + span` and `:focus-visible + span` carry every
state, because `:has()` is not available on the older phones this site still
receives. Height 48px, radius `--radius-control`, selected fill
`--nbcfc-primary-dim` with `--nbcfc-on-primary` text — the same pair as the
submit button, so the selected pill and the action it leads to measure alike.
Arrow keys move the selection; the group is announced from its legend.

**The total.** A read-only block under the group: label, figure, and the
sentence that explains it — `R12 000` / "R1 000 a month for 12 months." Before
an amount is typed it reads an em dash and "Enter a monthly amount to see your
total." The figure is `monthly × term` computed in the component and printed
with the same `formatRand` as every other amount on the page.

**The server does not trust it.** `POST /api/pledge` accepts `months`, rejects
anything that is not 3, 6 or 12 (`400`, `field: "months"`), and derives
`totalCents = monthlyCents × months` itself. A `totalCents` in the request body
is accepted and **ignored** — verified by sending `totalCents: 1` with
`monthlyCents: 100000, months: 3` and reading `300000` back from the database.
Monthly is capped at R100 000; one extra zero cannot reach the public figure.
The duplicate window now includes the term, so the same amount over 3 months and
over 6 months are two different pledges, not a double-tap.

**Storage.** `pledges.months INTEGER NULL` (migration
`20261129080000_add_pledge_months`). Nullable on purpose: every pledge taken
before the selector existed has a hand-typed total and no term, and there is
nothing truthful to backfill. The admin ledger prints `12 mo`, or `—` where the
term was never recorded, and the CSV export carries the column.

**The row under text scaling.** Three across at every width from 360px up
(85px per pill at 360, 90px at 375, 103px at 414, 323px at 1280). Below 360px
they stack full width — two-plus-one reads as a hierarchy that is not there.
Under 200% text the rem floor forces one per row above 360px too, which is the
correct outcome: a 50px track clipped "months" to "montl" in the first build of
this row, and the fix was `repeat(auto-fit, minmax(min(100%, 5rem), 1fr))` with
`white-space: nowrap` and 14px labels, measured at 320 / 360 / 375 / 414 / 768 /
1280 in both text sizes: zero clipped labels, zero horizontal overflow.

### 14.7 Accessibility — what was run, and what was not

| Check | Result |
|---|---|
| axe (critical + serious) | **0** at 375 and 1280, dark and light |
| Keyboard walkthrough | **22** in-page stops, every interactive element reachable, every one paints a visible ring |
| Visible focus | `outline: 2px solid var(--nbcfc-primary)`, offset 3px, on every control |
| Target size (2.5.8) | No sub-24px target except the consent sentence's inline `visit our Giving page` link, which the inline exception covers |
| Link names | Three identical card links would read as three identical entries in a screen-reader link list; each now carries the project name in a `.visually-hidden` span |
| Form labels | None missing — every input has a `<label>`; the project fieldset is a real `fieldset`/`legend` of radios |

**Screen readers: NOT RUN.** No loopback audio device, no Windows host and no
Android device in this environment. The accessibility tree was inspected through
CDP as substitute evidence, which is not a substitute for a screen-reader pass
and is not recorded as one.

### 14.8 The entry point, and the one place copy was added

Nothing linked to `/pledge` but the sitemap. A page nothing links to is reachable
only by search engine. `PledgeSection` now carries one quiet secondary link
beneath **Make a pledge** — *"See the full campaign →"* — so the campaign page is
reachable from the campaign. On phones, where the sticky bar replaces the in-flow
button, the row is kept and the primary button hidden, so the link does not
disappear on the device most givers use.

The label read *"Pledge to a specific project →"* while the form asked which
project. Once it stopped asking, the words promised a choice the page no longer
offers, so the label changed with the page.

**These five words are drafted copy and need the church's approval.**

### 14.9 The homepage pop-up — a dialog, not a banner

The owner asked for a pop-up on the homepage carrying people to `/pledge`. It
lives in `src/components/Pledge/VisionPopup.tsx` and is mounted from
`src/app/page.tsx` — the route file, not the layout — so it can only ever render
on `/`. Verified: no dialog after 9.5s on `/about/story` or on `/pledge`.

**It is a dialog with rules, not an interstitial.**

| Rule | Implementation | Measured |
|---|---|---|
| Never competes with the hero | Fires 8s after load, or on a scroll past 60% of the first screen, whichever first | dialog absent at 1.5s |
| Every visit | No storage of any kind — no cookie, no `sessionStorage`, no day cap | present again on a reload |
| No bytes for visitors who never see it | The component returns `null` until open; the image is not in the DOM | **0** requests for `vision-popup.jpg` before open, 1 after |
| Escape closes | `keydown` handler | closed, `body` overflow and padding restored |
| Backdrop closes | `mousedown` on the overlay, `event.target === currentTarget`, so a drag that ends outside does not | — |
| Keyboard cannot leave | Tab cycles the panel's focusables; first/last wrap | 8 consecutive Tabs, all inside |
| Focus lands somewhere sane | The panel itself, `tabIndex={-1}` — not the close button | `document.activeElement` is the dialog, `outline-style: none` |
| Focus returns | The element holding focus at fire time | restored |
| The page does not jump | Scrollbar width measured and paid back as `body` padding-right | CLS **0** at 375 and 1280, open and after close |

The first build focused the close button, which painted a full teal
`:focus-visible` ring on arrival for a visitor who never touched a keyboard.
Focusing the container and giving it no outline removes that without losing the
announcement — the title is still read from `aria-labelledby`.

**Composition.** Phone: a bottom sheet, photograph across the top, type beneath,
`Pledge towards Vision 27` full width with `Not now` centred under it. Desktop
(≥768px): one 860px frame, photograph at 44%, type at 56%, action and dismissal
on one line. The action/dismissal media query is declared **after** the phone
rules — placed earlier it lost to the base rule on source order, and the first
desktop build had them stacked. That is the second source-order bug of this
build; both were caught by measuring rather than by looking.

| Viewport | Panel | Fits the viewport | Actions |
|---|---|---|---|
| 320 | 320×651 | yes | stacked, 278px each |
| 375 | 375×683 | yes | stacked, 333px each |
| 414 | 414×698 | yes | stacked, 372px each |
| 768 | 768×828 | yes | stacked, full width |
| 900 | 836×369 | yes | one row, 255 + 69 |
| 1280 | 860×380 | yes | one row, 255 + 69 |
| 1440 | 860×380 | yes | one row, 255 + 69 |
| 320 at 200% text | 320×662 | yes, body scrolls | stacked, 238px each |
| 375 at 200% text | 375×747 | yes, body scrolls | stacked, 293px each |
| 360 at 200% text | 360×718 | yes, body scrolls | stacked, 278px each |

Under `prefers-reduced-motion: reduce` the panel has no animation; measured at
375 and identical in geometry.

**Accessibility.** axe: 0 violations with the dialog open at 320, 375, 768, 1280
and at 200% text; 0 serious or critical on `/` with it closed. Console clean at
every size. Close button is 44×44 with `aria-label="Close"`; the CTA is 48px
tall; `role="dialog"`, `aria-modal="true"`, `aria-labelledby` and
`aria-describedby` are set.

**Performance.** The homepage first-load JS moved from **159 kB to 160 kB**
gzip (+1 kB): the component is hooks and one `<img>`, no library. That is still
over the 120 kB church budget, which is pre-existing and unrelated to this
component — reported as it measures, not rounded.

**Copy — drafted, needs the church's approval.** The eyebrow `+ Vision 27` (the
plus is part of the campaign's name now, as it is in the bank reference), the
heading `Help us build the new campus`, the line `Our goal is R2 500 000 towards
the new NBCFC campus. You can pledge any monthly amount over 3, 6 or 12 months.`,
the button `Pledge towards + Vision 27` and `Not now` are all new words on the
homepage. The R2 500 000 figure is the campaign goal already published on
`/pledge` — no new claim, but new placement.

**The photograph** is the East Rand Campus card's own picture — the church's
NBCFC sign on the wall — not the architect's render. Same files, same `-v2`
version suffix, same WebP-then-JPEG pair as the card; nothing new ships for
this. The card also carries a 16:10 slice for phones, and the first build here
used it: it holds three of the five letters, so the dialog read **"NBC"** above
a headline about the campus. The square crop holds the whole sign, so the dialog
uses the square at every width, in a `1 / 1` frame — measured crop **0%** at
320, 375, 768, 900, 1280 and 1440. Only one image is actually downloaded (the
WebP, 200), confirmed on the CDP network log; the JPEG is the fallback that old
browsers take and nobody else fetches. It is requested only when the dialog
opens, so it is absent from the homepage's critical path.

Alt text is the card's own: "The church's NBCFC sign standing vertically on the
wall, half in evening sun and half in shade."

**Two layout corrections, both from measurement.** The split layout started at
768px, which left a 309px photograph and a cramped 330px column; it now starts
at 900px, and 768 gets the bottom sheet with a full-width photo. And the desktop
action row was declared before the phone rules, so source order handed the win
to `.actions { flex-direction: column }` — the buttons stacked. Moved after the
base rules.

### 14.10 The EFT reference — `Name + Vision 27`, plus sign included

The owner's instruction, given twice, is the literal string: the giver's name,
a plus sign, then the campaign. `Sipho + Vision 27`.

Three places carry it and all three now say the same thing:

| Surface | Before | Now |
|---|---|---|
| Giving intro | "Put your name and **Vision 27** in the reference" | "Put your name before **Vision 27** in the reference — with the plus sign" |
| Bank row, Reference | `Vision 27`, copied as-is | `Name + Vision 27`, copied as-is, so what is on screen is what lands on the clipboard |
| Note under the rows | "Your name first, then Vision 27 — for example, Sipho Vision 27." | "Your name, then + Vision 27 — for example, Sipho + Vision 27." |

`CAMPAIGN_REFERENCE_FORMAT` and `CAMPAIGN_REFERENCE_EXAMPLE` live in
`campaign.ts` beside `CAMPAIGN_REFERENCE`, so the string is typed once. The copy
button copies the row's own value, so the displayed reference and the copied
reference cannot drift apart.

The note telling the giver to replace `Name` with their own is load-bearing, not
decoration. A pasted `Name + Vision 27` that is never edited still tells the
office nothing about who gave, and that is the one failure this row can produce.
`CAMPAIGN_REFERENCE` itself is unchanged at `Vision 27` and is still what
PayFast carries as its `item_name`.

### 14.11 Pledged, Received, and the pledges the office holds on paper

> **Superseded 5 Dec 2026 (owner instruction).** The barometer now reports
> **Received only**, against the goal: the `Pledged` figure and the `$n pledges
> made` count were removed from the console, and the two-up readout became one
> figure on one rail. `campaign_settings.pledgedBaselineCents` and the `pledges`
> sum still exist and still feed `GET /api/pledge/public`, but no public surface
> prints them. The whole pledge section on `/new-building-project` is now hidden
> — `PLEDGE_SECTION_VISIBLE = false` (`src/lib/pledge/visibility.ts`, 5 Dec
> 2026), so that page carries no barometer, no form and no sticky pledge CTA.
> `/pledge` remains a standalone public page and keeps the Received barometer;
> it is not gated by that switch. The history below is retained, not deleted.

The two figures are not the same kind of number and the page says so: *"Pledged
is what the church family has promised. Received is what finance has
confirmed."* Received is a figure the office types into `/admin/pledge`.
Pledged was only ever the sum of rows in `pledges` — so a promise recorded on
paper, in person, or before the page existed could not be counted, and the
barometer read low with no way to fix it that did not involve inventing donor
rows.

`campaign_settings.pledgedBaselineCents` (migration
`20261129130000_add_pledged_baseline`) is that missing number: a figure the
office holds outside this system. It is **added to** the database sum, never
substituted for it, so a pledge entered on the form and a pledge entered here
both count and neither can hide the other. It saves from the admin panel beside
Received, labelled *"Pledged outside this system (R)"*.

One consequence, handled: the console's footer read **"0 pledges made"** beside
a pledged figure. With the baseline carrying the money and no rows in the
table, those two statements contradict each other in public. The count is now
suppressed when it is zero and returns the moment a real pledge is entered; the
right-hand "Received last updated" keeps its place.

Production holds R291 000 in both fields as of 29 November 2026 — R29 100 000
cents in each, with zero live pledge rows. Every pledge entered from now on adds
to the pledged figure on top of that baseline.

---

## 15. `/events` — the monthly service cards

The two recurring service entries in "Upcoming Events" — Communion Sunday
(first Sunday) and Baptism Sunday (fourth Sunday) — are typographic cards, not
photography: `public/communion-sunday-card-4x3.jpg` and
`public/baptism-sunday-card-4x3-v2.jpg`, both 1600×1200 (4:3, the card's own
aspect ratio). Editable sources are `design/events/*.psd`.

They follow the Growth Track card grammar the church already had: #0A0A0A
ground, a 340px #458787 panel on the right carrying a rotated black "NBCFC", a
2px #7FAFAF rule above a small tracked "SERVICES" eyebrow, the event name in
Montserrat ExtraBold on two lines at 135pt, and a #2E2E2E rule above a tracked
line of #ADADAD.

**Neither card carries a date or service times.** Both entries recur every
month, and the card body directly beneath already prints the live date and
times from `src/data/events.js` (baptism times change for June–August 2026).
The artwork that shipped before this one said "25 OCTOBER 2026" and was still
on the page in December. The two lines read `FIRST SUNDAY OF EVERY MONTH` and
`FOURTH SUNDAY OF EVERY MONTH` — the same sentences the event descriptions use.

Baptism took a `-v2` name because an image that is replaced must not keep its
old name.

**The green small caps.** The "FIRST SUNDAY OF EVERY MONTH" eyebrow and each
card's category line used `--nbcfc-secondary` (#5d9c7e) directly. On the dark
page that measures 4.6:1 and passes; on the light page it sits on a #f5f5f5 or
#fafafa surface at **2.95–3.08:1** and fails AA for 11–12px text. Both now read
a page-local `--events-accent-text`, which is the brand green in dark mode and
`--nbcfc-secondary-text` (#2f5c45) in light. Dark mode is unchanged. The
communion panel's scripture line keeps the raw green: it sits on a fixed
`rgba(10,10,10,0.82)` overlay in both themes, where the ratio is fine.

---

## 16. `/give` — the pledge band

The Give page carries one band that sends people to `/pledge`, placed after
**Give Online** and before **Additional Resources**: the three ways to give are
one-off, and the campaign is a monthly commitment, so it follows them rather
than interrupting them. A fourth item, "Pledge", was added to the timeline nav
between Give Online and Resources.

It is the one block on that page that is not a card in a grid: the surface,
radius, hairline and 3px accent rule are the page's own tokens, but the layout
is a two-column statement at ≥900px (ask left, goal figure right) and a single
stack below it. No photograph, no icon, no barometer — a live percentage on a
page that does not fetch live data would be a number that goes stale, and the
campaign page already owns that figure.

**Every number is imported, never typed.** The goal comes from
`CAMPAIGN_TOTAL_CENTS`, the project names from `CAMPAIGN_PROJECTS`, the terms
from `PLEDGE_TERMS`, and the money is printed through `formatRand`, all in
`src/lib/pledge/`. The sentence on this page therefore cannot describe a term
the pledge form does not accept.

The words are drafted and awaiting the church's approval: the heading, the
paragraph, "Campaign goal", "Make a pledge" and the nav label.

---

## 17. One spelling: **Counsellor**

The 29 November sermon is called "He will be called - Wonderful **Counsellor**"
in the church's own YouTube title, and that is the spelling the site uses
everywhere. South African English takes the British `-ll-` form, and the
church's own video is the authority, not a Bible translation's American
typesetting.

This was resolved on 1 December 2026. The discussion guide, its card artwork,
its PDF and thumbnail, and the `/resources` card had all shipped as
"Counselor". All of them now read "Counsellor", including the guide's prose
("a really good counsellor on earth"), not only the title.

The PDF and thumbnail took new file names —
`public/Wonderful Counsellor - Discussion Guide.pdf` and
`public/wonderful-counsellor-thumb.jpg` — and the old pair was deleted, so no
cached copy can serve the old spelling. The build sources keep their old
`wonderful-counselor.html` slug: it is an internal path in
`tools/discussion-guide/`, never served, and renaming it would churn the build
scripts for nothing visible.

### 17.1 The second instalment — **El Gibbor**

The guide that follows is "He Will Be Called · **El Gibbor**", from the same
Isaiah 9:6 passage, built from the sermon points of 2 December 2026. It is the
**only** discussion-guide card on `/resources`, scheduled to unlock at **07:00
SAST on Sunday 6 December 2026** — the day of its service. The earlier
Wonderful Counsellor card, its PDF (`/Wonderful Counsellor - Discussion
Guide.pdf`) and its thumbnail were removed on the owner's instruction (6
December 2026) so that only the new guide shows; the old link now 404s. Both
removed files are in git history, and the print source
(`tools/discussion-guide/wonderful-counselor.html`) is retained, so the guide
can be rebuilt if it is ever wanted back. Five pages, same teal print system, no new components: the
name (El/Gibbor) with "Before Time · Behold the Throne" on page 2, the Man of
the In Between and the sacred oxymorons of the nativity on page 3, "Because He
Is El Gibbor" with Philippians 2:9 and "Christ in You" on page 4, and the
discussion apparatus on page 5. Every page was measured: headroom 11 / 54 / 55
/ 58 px against a 956 px body, no page over. The card image keeps the sibling's
`140px` `.title` — "THE MIGHTY GOD" measures 1272px inside the 1390px
crop-safe band, so it needed no delta.

### 17.2 The third instalment — **Everlasting Father**

The guide that follows is "He Will Be Called · **Everlasting Father**", from the
same Isaiah 9:6 passage, built from the sermon points of 13 December 2026. It is
the only discussion-guide card on `/resources`, scheduled to unlock at **07:00
SAST on Sunday 13 December 2026** — the day of its service. Five pages, same teal
print system, no new components: the name Avi ’Ad word by word, beside the names
God had already revealed (page 2); Abba and the Father Jesus came to reveal, the
attack on the father, and the four movements into His family (page 3); "You Are
Beloved", the attack on sonship, Ephesians 1:6 and Peter and John (page 4); the
discussion apparatus on page 5. Every page was measured: headroom 31 / 46 / 86 /
42 px against a 956 px body, no page over. The card image keeps the sibling's
`140px` `.title` — "EVERLASTING" measures 1017px inside the 1390px crop-safe
band (x 451–1469), so it needed no delta.

Two lines were rewritten before the build, both against the anti-machine-prose
rules rather than against the sermon. The page-2 sentence "not a father for a
season, but a Father who was, and is" was a not-X-but-Y contrast and became "a
Father who was, and is, and always will be. No season ends it." The page-3 lede
repeated the page-2 pull's religion-versus-Father contrast, so it was replaced
with "God had revealed Himself many times. He had never yet been called this."
Everything else is the sermon's own material, including "We do nothing for God's
love. We do everything from it" and the orphan-to-son list.

**El Gibbor's artefacts stay in `public/` this pass.** The two earlier
instalments were deleted from `public/` on the owner's instruction, so their
links 404. El Gibbor's PDF and thumbnail are being treated instead like every
older guide — Wisdom, The Architecture of Favor, Legacy Sunday and the rest are
all still served and still tracked in the status manifest — unless the owner asks
for the same removal. Its card is off `/resources`, so nothing on the site links
to it; the file is simply still reachable at its own URL.

---

## 18. The 404 — a document, not an apology

`src/pages/NotFound/` is served by `src/app/not-found.tsx` with a real 404
status. It was a centred heading, one sentence and one button on an otherwise
empty screen; the page had no answer for anyone who arrived from a broken link.

It is now set as a document. The numeral **404** is the one display object,
Montserrat ExtraBold at `clamp(4.25rem, 12vw, 8.5rem)` in
`--nbcfc-primary-text`, with a hairline closing it. Beneath: the existing
heading and sentence, unchanged, then the existing "Back to Home" button. A
second column carries a numbered index of five places to go instead — Home,
Plan a Visit, Sermons, Events, Give — separated by the same hairlines, with a
vertical rule between the columns from 900px. Below 900px the columns stack and
the vertical rule drops.

Nothing is a photograph, an icon or a card, so the page has no image to load and
no LCP to spend. The only colour is the brand teal and the theme's own text and
hairline tokens, which means one set of rules serves both themes: light mode
prints the numeral at #3a6f6f (5.3:1) and dark at #6fb0b0 (7:1).

The numeral is `aria-hidden`: a screen reader announcing "four hundred and four"
before "Page not found" would only say the same thing twice. The index is a
`<nav>` labelled by its own visible "Popular pages" line, and each row is a real
link with a 46px target.

**Words added and awaiting approval:** "Popular pages" and the five index
labels are new to the page. "Home", "Plan a Visit", "Sermons", "Events" and
"Give" are all words the site already uses elsewhere — the header's own CTA and
the page titles of the routes they point at.

---

## 19. `/small-groups` — closed, and no date printed

Small Groups registration for Quarter 4 ended with the groups closing on
23 November 2026. The page, however, still opened on **"REGISTRATION OPEN —
register on Church Center"** because its state was computed from a date
(`opensAt: 4 October 2026`) that had simply passed.

The state is now a flag, not a clock: `REGISTRATION_STATUS.registrationOpen`
in `src/pages/Groups/Groups.jsx`. False renders the closed state, true renders
the register state, and both sets of copy still exist — reopening is one word.

**No opening date is promised anywhere.** Quarter 1 is named, but every line
that used to say "opens on 4 October" now says the window "will be announced on
this page and on Church Center". A printed date is a date that goes stale the
day it passes, and the church had not set the next window. The countdown timer
went with the date: it had nothing left to count to, and the hook, its markup
and its CSS are removed rather than left as dead branches.

Two things were wrong in the closed state and are fixed because this state is
now the one people see:

1. The closed status card labelled itself `Quarter 1` — the *opening* quarter —
   while reporting that registration had closed. It named the wrong quarter: the
   one that closed is Quarter 4.
2. `.groups__registration-status-label` was `rgba(21,37,35,.58)` on the closed
   card's `rgba(247,245,241,.9)` surface — 4.3:1, under AA at 0.68rem. It is
   now 0.72 alpha, matching the note under it.

**Words added and awaiting approval:** the banner heading ("Quarter 4 has closed
— Quarter 1 is next"), the two status cards, the "What to do now" line, the
intro card, the Find Your Group line, the closed call-out, and both FAQ answers
about registration. Everything else on the page is unchanged.

**Leader training is closed with the groups.** The Leadership Portal's "Ready
to Lead?" box carried a "Register for Training" button pointing at the Church
Center training registration. It now says training registration is closed and
the next session will be announced on this page and on Church Center, and the
button became "Questions? Contact us" → `/contact`, the same way out the small
group call-out uses. The three teaching cards below it are unchanged: they
explain what the training covers, and that stays true whether a session is
scheduled or not.

---

## 20. `/kids` — the festive break, and a closed dedication

Two things changed on `src/app/kids/KidsPage.tsx` (the routed page; `src/pages/Kids/Kids.jsx` is the old Vite copy imported only by the unrouted `src/App.jsx`, and is untouched).

**NBCFC Kids stops for the festive season on Sunday 13 December 2026.** The
notice sits *inside* the Check-In Times card, under the 8:00 / 10:10 / 4:30
schedule and the `SAST · Sundays` chip, because the three times above it are
still the times and this only says when they stop. The subtitle "NBCFC Kids is
open every Sunday" is left as written: it describes the normal rhythm, and the
exception is stated in the same card, four lines below.

The date is printed because the church set it. The **reopening** is not known,
so the notice says "The reopening date will be announced here" rather than
guessing January — same rule as §19.

**Child Dedication is closed for now.** The green "Register for Child
Dedication" Lego button pointed at a live Church Center registration; it is
replaced by a closed box in the section's own grammar (2px black border, same
`#FFF6DA` / yellow as the "A Special Milestone" badge above it) saying
registration is closed and the next date will be announced here. No button
takes its place: the Get In Touch panel is the next section down and already
carries WhatsApp and a contact button, so a third contact link two hundred
pixels above it would be noise.

`#FFF6DA` with `#1a1a1a` text measures about 18:1; the new text is 15px/16px,
weight 600–700.

**Words added and awaiting approval:** "Festive season", the closure sentence,
and the dedication closed sentence. Everything else on the page is unchanged.

**Known copy that is now seasonally wrong elsewhere:** `/visit` and `/about`
both say NBCFC Kids runs "during every Sunday service". Flagged, not changed.

---

## 21. `/youth` and `/locations` — the 418 Youth break

**The last youth service of 2026 is Friday 11 December.** Two surfaces carried
the weekly Friday Night as if it always runs, and both now say when it stops.

**`/youth`.** A band sits above the hero — not a chip on the photograph — because
the closure is a fact about the whole page: every "Fridays" and "just show up"
below it is true for the year and paused for this break, so it is said once,
before anything else, in the page's own type. It reads: "Friday 11 December 2026
is our last service of the year / 418 Youth is closed for the festive season and
returns in the new year. The first Friday back will be announced here." The
"Service Time" block in Find Us Here carries the same sentence in one line —
that block is where people check times, and a deep link to `#location` skips the
top of the page.

**`/locations` — "When we meet".** The schedule is a weekly recurrence, and
`findNextService` walked it uniformly, so the next service could be announced as
"Friday · 7:00 PM · 418 Youth Night" in a week when the youth night no longer
meets. A slot can now carry `lastOn` — the last Johannesburg calendar date it
meets (`2026-12-11` for the Friday slot). After that date:

1. the slot is skipped when picking the next service, so the readout can only
   land on a Sunday meeting that actually happens;
2. the row's mode line becomes **"Closed for the festive season"** instead of
   naming a gathering that has finished, and the row's time steps back to
   `--text-secondary`.

The cutoff is the Johannesburg midnight *after* the last date, not a guessed
service length: on Friday 11 December the row still says "418 Youth Night" all
evening, and it flips the next morning. Both values are computed on the client
only, so the server HTML and the first client render agree.

**Words added and awaiting approval:** the `/youth` band heading and sentence,
its "Service Time" line, and "Closed for the festive season" on `/locations`.

**To reopen:** delete `lastOn` from the Friday slot and remove the band +
`__season-inline` line. The row label returns to "418 Youth Night" by itself.

---

## 22. New Year's Eve Services — the dated one-off card

The church is holding **two services on New Year's Eve, Thursday 31 December
2026: 6:00 PM – 8:00 PM and 8:30 PM – 10:30 PM**, with registration through a
Microsoft Forms page. It is now a normal event in `src/data/events.js`
(`new-years-eve-services-2026-12-31`), so it appears in Upcoming Events, in Key
Dates, and on its own `/events/…` page, and its Register button points at the
form.

**The card carries a date and the times**, unlike the Communion and Baptism
cards in §15. Those two recur every month and their dates go stale; this one
happens once, so the artwork is the flyer the church would otherwise post. The
card body underneath still prints the date and both times, so the image can be
shared on its own without losing either.

**Artwork.** `public/new-years-eve-card-4x3.jpg`, 1600 × 1200, the same grammar
as its siblings: #0A0A0A ground, 340px #458787 panel with the rotated black
"NBCFC", 2px #7FAFAF rule over the tracked "SERVICES" eyebrow, the name in
Montserrat 800 on two lines at 140px, a #2E2E2E rule, and a #ADADAD tracked
line. The editable source is `design/events/new-years-eve-card.html` — this one
was built in Chrome rather than Photoshop, so the source is HTML instead of a
PSD. Rendered at exactly 1600 × 1200 with the repo's own Montserrat files, it
reproduces the published JPEG pixel for pixel. As with every replaced image, a
future version takes a new filename.

**One Key Dates entry, with times.** The December calendar array already held
`31 Dec — New Year Eve Service` with no time. Its title now matches the event's
name exactly, which is what the strip's dedupe compares: the bare entry is
dropped and the event's own row — date, times, Add to Calendar — takes its
place. Two entries on the same day would have read as two events.

**Words:** the event name and the description sentence are the church's own
wording ("we will have 2 services on the evening"), with the two times spelled
out. Nothing else on `/events` changed.

---

## 23. First Visit Survey — where the responses live

The four-question sheet on `/visit` (card, or `/visit#experience-survey` /
`?survey=experience`) used to exist only as an email to the office. It is now
also stored: every submission writes a row to `experience_survey` before the
notification is sent, and the church reads them at **`/admin/surveys`** behind
the same sign-in as the campaign ledger. The pledge admin header links to it.

**Why save before mailing.** The row is the record; the email is a
notification. If the mail provider fails after the row is saved, the visitor
still sees success and the response is not lost. If the save fails but the
mail goes out, that is also a success. Only both failing returns an error. (The
old behaviour — email only, 502 on a mail failure — lost the response.)

**What is stored.** The four answers, the page it came from, the IP and user
agent, and the time. There is no name, email or phone: the survey is
anonymous by design, and the admin page says so. Adding contact fields would
change the survey, not just the page.

**The page.** Newest first, up to 500 rows, one card per response with only the
questions that were answered. **Download CSV** exports the same data with a
UTF-8 BOM so Excel reads the dashes and apostrophes correctly; the route
checks the admin session and returns 401 without it. Empty state explains that
older responses are only in the `admin@nbcfc.org.za` inbox.

**Recipient.** `EXPERIENCE_SURVEY_RECIPIENT` if set, otherwise
`admin@nbcfc.org.za`.

**Migration.** `prisma/migrations/20261202090000_add_experience_survey`. The
local migration history was already missing
`20260401090856_add_sbi_interest_reminders` (the database has it, the folder
does not), so `migrate dev` wanted to reset the database and was not used; the
SQL was applied and recorded with `migrate resolve --applied`. On production,
apply this migration before deploying the code — otherwise saving fails
(logged, mail still sends) and `/admin/surveys` errors.

---

## 24. `/visit` `#first-time` — the ledger, and the heading bar removed page-wide

**What changed.** The "First Time? What to Expect" block on `/visit` was a
3×2 grid of six equal cards (five expectations, plus the survey entry as a
sixth). It is now a printed contents sheet: five typographic rows separated
by hairlines, the first entry set a step larger as the lead, and the survey
entry rebuilt as one closing band that keeps its photograph in its own cell.
The header sits in a left rail beside the rows at ≥1024px.

**Words unchanged.** Every title, body, alt, and the survey trigger's copy
(`Tell us about your experience` / `Visited recently? Answer a few quick
questions and help us serve you better.` / `Start survey →`) is the same
string as before, in the same order. The card's photograph is the same file
at the same crop (`/images/experience-survey-bg.jpg`, `center 30% / cover`),
now in its own grid cell so no text is laid over it.

**What was removed, and why.**

- **The `01–05` ordinals.** A leading number is the most common decorative
  tell of a generated layout, and the client rejected it as such. Order is
  carried by the document (`<ol role="list">` — `role` present because
  `list-style: none` otherwise drops list semantics in Safari/VoiceOver) and
  prominence by the lead entry, so no numeral is needed.
- **The gradient bar under every `/visit` heading.** `.visit__section-title::after`
  (a 3px `linear-gradient` pill at `bottom: -10px`) rendered under all **nine**
  headings on the page. It was deleted outright — rule and the `position:
  relative` / `width: fit-content` that existed only to anchor it — not
  overridden per-section. `/giving` was already clean (`content: none`,
  replaced by the separate `.giving__accent-line` element) and the SBI
  `::after` is an accordion chevron, not a bar, so `/visit` was the only page
  affected.
- **The hover bar and the CTA flourish.** The row hover accent (`scaleX` rule)
  was replaced by a title colour shift; the survey CTA's partial-underline
  animation became a plain `text-decoration: underline`.

**Reduced motion.** The five rows fade in without translation, so the new
block adds no movement for `prefers-reduced-motion` to answer for.

**Classes.** `.visit__expect-grid`, `.visit__expect-card`,
`.visit__expect-card--action`, `.visit__expect-num`, `.visit__expect-copy`
and `.visit__expect-icon` are gone. Replacements: `.visit__expect` (section
modifier), `.visit__expect-head`, `.visit__expect-list`, `.visit__expect-row`,
`.visit__expect-title`, `.visit__expect-body`, `.visit__expect-survey`,
`.visit__expect-survey-media`, `.visit__expect-survey-copy`,
`.visit__expect-survey-title`, `.visit__expect-survey-body`,
`.visit__expect-cta`. References to the old names earlier in this document
describe the state before this change.

**Verified.** `npm run build` 0, `tsc --noEmit` 0, `next lint` 0 errors.
axe inside `#first-time` 0 violations (dark × light, 375 × 1280); whole-page
axe 0. 0 console errors, no horizontal overflow, keyboard focus visible on the
survey trigger (2px `#458787`), modal opens and closes, and screenshots at 375
and 1280 in both themes. Route JS **151 kB gzip, unchanged** (pre-existing,
over the church's 120 kB ceiling; this change adds no imports).

**The `.visit__cta--secondary` finding was a fade, not a colour.** Audits had
long recorded `/visit`'s "Get Directions" button at ~4.2:1. It is not. At rest
it is white on `--nbcfc-primary-dim` `#3a6f6f` — **5.70:1**, and the §13 table
already said so. The finding only appeared when axe ran while
`.visit__hero-content` was mid-reveal: that wrapper animated `opacity: 0 → 1`
over 0.9s, and a partly transparent element's text blends toward the backdrop,
so the *measured* ratio dipped into the 4.2 range for the length of the fade.
That is why the flag was flaky — present on some runs, absent on others, and
never present when axe ran after the animation settled. Fix: the hero content
now animates `y` only, with no opacity, so text never sits below full opacity.
The choreography reads the same. (The hero has no other opacity-animated text;
the hero *image* still fades, and it is `aria-hidden` with an empty `alt`.)

---

## 25. `/baptism` — the December pause and the January resume

**What changed.** The church announced that Baptism Sunday pauses for December
2026 and resumes in January 2027. The `/baptism` "Next Baptism Service" card
computes the **next 4th Sunday** from the current date, so on 2 December 2026 it
advertised **27 December 2026** — a baptism that is not happening. The page now
skips the paused month and shows **31 January 2027**, with the owner's note
rendered above the card:

> Kindly note that Baptism Sunday will resume in January 2027. First one being
> on the 31 January 2027 during our AM Services only.

The note is the owner's wording verbatim, with the date read off the service so
the two can never disagree. **31 January is the 5th Sunday of January**, not the
4th, so the resumed month is pinned by an explicit override rather than the
"4th Sunday" rule; the card's "Frequency: 4th Sunday of every month" line is
left in place as the general rule.

**Date source, not a hard-code.** The pause and the resume date live in one
place — `src/lib/baptismDate.js` — and every consumer reads them:

- `BAPTISM_PAUSE_PERIODS` holds the paused month (December 2026); the resume
  date is pinned in `BAPTISM_SERVICE_OVERRIDES` (`'2027-01': 31`).
- `getNextBaptismService()` (renamed from `getNextFourthSunday()` — the answer
  is no longer always a 4th Sunday) skips paused months and returns
  `getBaptismSunday(year, monthIndex)`, which is the 4th Sunday unless the month
  is overridden. Card, intro and times all roll to 31 January 2027 together.
- `isBaptismPaused()` is also used by the `/events` generator
  (`src/data/events.js` `buildRecurringEvents`), so no "Baptism Sunday — 27
  December 2026" event is produced. January's is generated from
  `getBaptismSunday()` and therefore lands on 31 January too; for an overridden
  month its description drops the "fourth Sunday of every month" sentence rather
  than contradict the date.
- `getBaptismResumeNote()` returns the note **only** when the next service is
  the first one back after a pause (`isFirstServiceAfterPause`). It renders
  conditionally and retires itself once January's service is the one ahead — no
  dated copy to remember to delete.
- 31 January 2027 is listed in `AM_ONLY_BAPTISM_DATES`, so
  `getBaptismServiceTimesLabel()` shows **8:30 AM · 10:30 AM** (AM only), which
  is what the note promises.

**Knock-on corrected.** The hand-maintained `december2026Calendar` strip on
`/events` listed "Baptism Sunday" for 27 Dec. It now reads
**"No Baptism Sunday · Resumes 31 January 2027"**, so the calendar explains the
gap instead of silently dropping the date.

**Note styling.** `.baptism__resume-note` is a quiet tinted band — 58ch measure,
`--radius-card`, a `color-mix` teal wash (`--nbcfc-primary` 7% over the page
ground, 28% border) — deliberately quieter than the card: no icon, no accent
rule, centred. `role="note"`. Text is `--text-primary`, which clears 4.5:1 on
the tinted surface in both modes.

**Verified** on the branch build. `npm run build` 0, `tsc --noEmit` 0, `next
lint` 0. At 375 and 1280, dark and light: note renders with the exact wording
above, card date **31 January 2027**, times **8:30 AM · 10:30 AM**, frequency
line unchanged, axe 0 violations, console 0 errors, no horizontal overflow.
`/events` shows no 27 December baptism and the resumed-calendar line. (An
earlier "0 console errors" pass caught a `classList` error that proved to be the
test harness's own `evaluateOnNewDocument`, not the page — the harness guards it
now.)

**The 4th-vs-5th Sunday question, settled.** The church's message named **31
January 2027** while the page's rule says 4th Sunday; 31 January is the 5th. The
owner confirmed **31 January**, so the resumed month is an explicit override
rather than a rule. To move the resumed date later, edit two lines in
`baptismDate.js` (`BAPTISM_SERVICE_OVERRIDES` and `AM_ONLY_BAPTISM_DATES`); the
note, card, times and `/events` entry all follow.

---

## 26. `/admin/status` and `/status` — the Website Health Console

### 26.1 What it is, and what it is not

An internal instrument. It answers one question with evidence: *is every link,
file and payment rail on nbcfc.co.za alive right now?* It is not a public page
and not a marketing surface. Two audiences touch it: the owner, signed in, and
management, holding one read-only link. It exists because a dead download link
(the budget template, the annual report) or a broken giving rail is invisible
until a congregant hits it, and the owner asked to be able to prove liveness,
not assert it.

The console checks a **fixed manifest** of URLs shipped with the code
(`src/lib/status/manifest.ts`): every public page and redirect, all 23
downloadable files, the giving rails, every outside form and registration,
socials, maps, streaming, music, and the site's own feeds. Each row shows the
real HTTP status measured live, and is a link that opens the real target in a
new tab.

### 26.2 Distinctiveness Declaration

**Visual thesis and craft credits.** A signal board, not a dashboard. One quiet
ground, hairline rows, monospace readouts for URLs and response times, and
exactly one saturated pixel per row — the status light. Energy: calm, precise,
operational. Craft credits carried by this build, all four of four:

1. **Two faces, two jobs.** The project's Montserrat (via `next/font`) sets the
   headings; a dedicated monospace "instrument" stack, scoped to the console as
   `--font-mono`, sets every URL, status code and duration. Different material
   for a different kind of information — the same reason a flight instrument is
   not set in a display face.
2. **Optical tracking on display type.** The H1 is tightened (`-0.01em`); the
   eyebrows are opened (`+0.18em`). Tracking is set by role, not left at zero.
3. **Radius hierarchy.** 16px controls and cards (`--radius-control`,
   `--radius-card`), a pill for filter chips and the broken-count badge
   (`--radius-pill`), 50% for the 9px status lights. Three roles, no role with
   two values.
4. **Designed focus state.** Every button, link and chip takes a 2px
   `--nbcfc-primary-text` ring at 3px offset on `:focus-visible`.

**Anti-transferability test.** Swap the logo and product name for an unrelated
product. The *shell* — a table of rows each carrying a status light — still
fits, and that is stated plainly rather than hidden: a health console is
instrument design, and it is supposed to be legible to an operator in two
seconds. What does **not** transfer is everything that gives this one its
meaning: the row taxonomy is this church's actual money and people (SnapScan,
PayFast, the ChurchCenter forms, the Quicket conferences, the 23 named
downloads, the sermon archive); the accent is the church's own teal; and the
"Needs attention" section is ordered around the church's risk — giving and
payment rails first. The composition passes the test the only way it honestly
can: its distinctiveness is in the *content model and the hue*, not in invented
chrome. A bespoke frame here would be worse for the two people who use it.

**Named divergence from the previous build for this operator.** The last thing
shipped was the page-inventory **report** — a static document, a snapshot with
a date. This build is **live instrumentation**: server-verified on demand, swept
daily on a schedule, and alerting by email when something breaks. The
divergence is from document to instrument: same operator, opposite temporal
model.

**Accent hue and its origin.** `--nbcfc-primary-dim` `#3a6f6f` — the brand's
accessible teal (5.70:1 as a fill or as text), already in `variables.css`. The
primary button, the active filter and the redirects' status dot use it. It is
the product's colour, not a default and not a new invention.

### 26.3 Components and states

| Component | States authored |
|---|---|
| Primary button (`Check everything`) | default, hover (`--nbcfc-primary`), active (1px down), disabled/loading (`progress`), focus-visible ring |
| Ghost button (`Download CSV`, `Copy share link`) | default, hover (border + `--input-hover`), disabled, focus-visible ring, copied (label change) |
| Ghost link (`Campaign ledger`) | default, hover, focus-visible ring |
| Filter chip | default, hover, active (`aria-pressed=true`, filled), focus-visible ring |
| Status light | ok / redirect / protected / broken — **colour + word**, never colour alone |
| Result row | default, hover tint, problem tint (`--nbcfc-danger-tint`) |
| Link cell | default, hover, focus-visible ring |
| Summary stat | neutral / good / bad / warn |

`<table>` with `<thead>` and `<th scope="col">` per group; a `<caption>`
equivalent via the group `<h2>`. Status is announced by word. The summary
carries `aria-live="polite"`; errors are a `role="alert"`.

### 26.4 Security (G4 surface — money, auth and a public token)

- **No SSRF.** The fetcher reads only `manifest.ts` plus the site's own curated
  sermon ids. No request value ever becomes a fetch target. Additionally, every
  redirect `Location` is re-validated before it is followed: scheme must be
  http(s), the host must not be loopback/private/link-local/cloud-metadata or a
  `.local`/`.internal` name, and a redirect target's hostname must not resolve
  to a private address. A refused hop is reported, never fetched.
- **Auth.** `/api/status` requires either the admin session cookie (the same one
  every `/api/admin/*` route trusts) or the read-only view token. `?fresh=1` is
  honoured for admins only, so a shared link cannot force a sweep.
- **The share token** (`STATUS_VIEW_TOKEN`) must be ≥16 chars; below that the
  read-only page is disabled. Compared in constant time (`token.ts`). A wrong or
  missing token yields a plain 404, so the route does not advertise itself.
- **Rate limit.** `/api/status` is capped per IP (`rateLimit.perStatusIP`,
  60/min).
- **Cron.** `/api/cron/status-check` refuses to run when `CRON_SECRET` is unset
  or shorter than 16 chars; the secret is compared in constant time and is
  accepted only via `Authorization: Bearer` or the `x-cron-secret` header — never
  in the query string, where it would land in access logs.
- **Response shape.** Only the fields the table renders. No env, no internals.
- **Time budget.** A total-run deadline (45 s) bounds the sweep so no wall of
  hanging hosts can push the function past `maxDuration`.

### 26.5 Performance and accessibility

- Route JS: `/admin/status` and `/status` are 107 kB first load — inside the
  church 120 kB ceiling and the G3 170 kB ceiling. The console imports no server
  code into the client; types live in `types.ts`.
- Both pages are `force-dynamic`; the first paint is the shell, and the sweep
  runs in the background, so neither page blocks on 140 network calls.
- Colour-blind and grayscale safe (word + dot). Tables are keyboard navigable.
  Focus is designed on every control. Dark and light are both authored from
  tokens.

### 26.6 Environment variables

| Name | Purpose | Required |
|---|---|---|
| `STATUS_VIEW_TOKEN` | read-only share token (≥16 chars) | for the shared link |
| `STATUS_SITE_URL` | which host to check (default `https://www.nbcfc.co.za`) | optional |
| `STATUS_ALERT_EMAIL` | breakage alert recipient — defaults to `thapelo@nbcfc.org.za` | optional; only set to change the recipient |
| `CRON_SECRET` | authorises the daily sweep | for the cron |

### 26.7 Verification log — measured

Local production build (`next start` on :3100, `STATUS_SITE_URL=http://localhost:3100`).
Rows not run are stated as not run.

| Check | Result |
|---|---|
| `tsc --noEmit` | 0 errors |
| `next lint` | 0 errors (pre-existing warnings only) |
| Production build | exit 0, compiled |
| Route JS, first load | `/admin/status` 107 kB · `/status` 107 kB · `/api/status` 103 kB · cron 103 kB — church ceiling 120 kB met |
| `GET /api/status` no auth | 401 |
| `GET /api/status?key=<wrong>` | 401 |
| `GET /api/status?key=<valid>` | 200, full sweep |
| `GET /status?key=<valid>` | 200 |
| `GET /status?key=<wrong>` | 404 |
| `GET /admin/status` unauthenticated | redirects to `/admin/login` (clean browser context) |
| `GET /api/cron/status-check` no secret | 401 |
| `GET /api/cron/status-check?secret=<valid>` | 200, `{checked:160, broken:7}` |
| Sweep | **160 links in ~7–9 s** → 131 OK · 13 redirects · 9 protected · 7 broken/error |
| axe (critical+serious) | **0** across 32 states (view + admin × dark/light × 375 + 1280) |
| Console errors | 0 across all 32 states |
| Horizontal overflow | 0 px across all 32 states |
| Keyboard | Tab reaches *Check everything* and *Download CSV* with a visible focus ring; Enter refetches |
| Landmarks | exactly one `<main>` (a nested `<main>` was found and fixed during this pass) |
| LCP (throttled 4G) | 848 ms (budget 2500 ms) |
| CLS (throttled 4G) | 0.0934 (budget 0.1) |
| Screenshots | `status-{view,admin}-{dark,light}-{375,1280}.png`, built-in-browser-confirmed DOM (1 × `<h1>`, 1 × summary) |
| **Real defects surfaced** | `/Beyond-survey` 404 **and** `/SeriesDiscussionsSurvey → /Beyond-survey`; ChurchCenter *find-a-group* 404 (verified in the real browser); ChurchCenter registrations **3546991 / 3657305 / 3742192** 404 (browser-verified; sibling 3397077 is 200); Streamworks live-player host `assetcdn.streamworks.co.za` **has no public DNS record** |
| Not run | Tell Score — `ai-design-tells` is not installed, so no numeric score exists; the structural scan is clean (no ordinals, no accent bar, no pure black/white literal, radius spread present, craft credits 4/4). Lighthouse not run — axe + LCP/CLS stand in. Screen readers not run. |

The seven breakages are reported, not silently fixed: the ChurchCenter ids and
the Streamworks host are content/provider issues for the owner, not code the
console can repair.

### 26.8 Open owner decisions

1. Confirm the alert recipient address (defaults to the office inbox).
2. Generate and set `STATUS_VIEW_TOKEN` (and `CRON_SECRET`) in Vercel to arm
   the shared link and the daily sweep.
3. Decide whether the check target should be the production alias only (current
   default) or also the latest preview deployment.

### 26.9 Security pass — G4 (owner: `web-security`)

Independent review of the auth, session, secret and fetcher surfaces, at HEAD
`a0bfde6`. **Verdict: PASS — 0 critical, 0 high.** Eight threat surfaces argued
with code evidence: SSRF (no request value reaches `fetch()`), the token route
(timing-safe, server-side, real 404, bounded), the cron route (refuses without a
secret), response shape (whitelisted fields only), DoS (fixed list, cached,
auth-gated), client-bundle secrets (none), email injection (fixed subject,
escaped body), PII (none — the feature checks links, not people).

- **Medium — redirect-chain SSRF** (fixed in this pass): `probe()` followed a
  `Location` with no scheme/host/IP check. Now every hop is validated by
  `assertSafeUrl()` — http(s) only, no loopback/private/link-local/metadata
  host, and redirect targets must not resolve to a private address. Not
  request-triggerable (fixed manifest), so exploitation was never reproduced;
  closed as hardening.
- **Low — cron secret in query + non-constant-time compare** (fixed): the
  `?secret=` branch is removed; comparison is constant-time.
- **Low — `maxDuration` below worst case** (fixed): a 45 s run deadline is now
  enforced inside the sweep.
- **Low — per-instance cache/limiter** (accepted): module state is per-instance
  without Redis; documented, not a defect.
- **Low — `x-forwarded-for` trust** (accepted): platform-set on Vercel.
- **Low — pre-existing** `vercel_envs*.json` committed to the repo (not this
  feature): flagged to the owner separately for `git rm --cached` + rotation.

---

## 27. `/small-groups` — landing page removed, a closed notice in its place

### 27.1 What it is, and what it is not

Small groups closed after Quarter 4 on 23 November 2026. `/small-groups` used
to render the full landing page (the `Groups` component, shared with
`/groups`). It now renders `GroupsClosed` — one message, two ways onward.

Owner decision, 2026-12-07: **message only**. The route is kept (never a 404);
every existing menu, footer and search link is kept and now lands on the
notice. `/groups` — the second URL that used to render the same landing page
and the target of the home-page Ministries card — now renders the same notice
and canonicalises to `/small-groups`, so the two identical pages do not compete
as duplicate content.

Not a landing page: no hero, no benefits grid, no "find your group", no FAQ.
One h1, one paragraph, two links. It is a **server component** — no state, no
motion — so the route ships as static HTML and adds no client JavaScript.

### 27.2 Distinctiveness Declaration

- **Thesis.** A quiet, on-brand pause: the page ground, a teal eyebrow, a
  balanced headline and two buttons. Restraint is the point — a closed notice
  that shouted would read as an error state.
- **Craft credits carried:** a designed `:focus-visible` (2px
  `--nbcfc-primary-text`, 3px offset); optical tracking on the eyebrow
  (`0.16em`, uppercase); the control radius role (`--radius-control`, 16px) on
  both controls; balanced headline (`text-wrap: balance`) and pretty body
  (`text-wrap: pretty`).
- **Anti-transferability.** Swap the logo and the name for another church
  pausing a programme and the composition still fits — because it is *meant*
  to: this is a utility notice, not a campaign. Its value is that it is the
  least designed-looking thing on the site that still belongs to it — it
  inherits the brand system and adds no house style of its own.
- **Named divergence.** Where §26 built a dense operational dashboard and §25 a
  pause banner inside a full page, §27 is an entire route reduced to one idea —
  the first page on the site whose whole content is a sentence and a choice.
- **Accent.** `--nbcfc-primary-text` / `--nbcfc-primary-dim`, taken from the
  product's own teal, not invented.

### 27.3 Copy (owner-approved, "warm & simple")

- Eyebrow: *Small Groups*
- H1: *Small Groups is taking a break*
- Body: *Our small-group season has wrapped up for now. Thank you for being
  part of it. We'll announce the next launch right here and on Church Center.
  You're always welcome at our Sunday services in the meantime.*
- CTAs: *Explore Next Steps* → `/next-steps`; *Plan Your Visit* → `/visit`

### 27.4 Verification — measured

| Check | Result |
|---|---|
| Route renders notice, landing markup absent | PASS (`Find a Group` / `Community at NBCFC` not in the HTML) |
| `/groups` unchanged | PASS (landing page still served) |
| Build (`next build`) | exit 0 |
| `/small-groups` First Load JS | **106 kB** (was 158 kB, sharing the landing page) |
| Lint / `tsc` | 0 errors (build) |
| axe (critical + serious), 375 & 1280, light & dark | 0 |
| Console errors | 0 |
| Overflow at 375 / 1280 | 0 |
| Screenshots | 375 & 1280, light & dark |
| Theme | tokens only — correct in both themes with no per-theme rule |

### 27.5 Consistency — `/groups`

`/groups` used to render the same landing page and is linked from the home page
Ministries card (`src/components/Ministries/Ministries.jsx`). It now renders the
same closed notice, with `<link rel="canonical">` pointing at `/small-groups`
so the duplicate is not indexed twice. `/groups` was removed from
`src/app/sitemap.ts` for the same reason; it stays in the health-console
manifest (`page-groups`) because it is still a live 200 route worth monitoring.
The landing page itself (`src/pages/Groups/Groups.jsx`) is kept in the tree
unused, as the source of truth for when small groups reopen.

---

## 28. Metadata, sharing cards and the 404 title — a pass on a third-party audit

### 28.1 Why

A third-party audit (dated 3 Dec 2026) was checked against the live site and the
code, claim by claim. Two of its loudest findings were false: the contact form
is wired (`ContactPage.tsx` → `/api/contact-email` → Neon + Resend, proven by a
live probe returning 400 and a real browser firing the POST), and the homepage
hero is a 43 KB local image, not a 1.6 MB one — the 1.6 MB asset is one step in
a responsive `srcset` a phone never selects. The rest were largely valid SEO
groundwork, addressed here.

### 28.2 What changed

- **Unique metadata on the four pages that shared the site default:** `/`
  (`src/app/page.tsx`), `/serving`, `/privacy-policy`, `/disclaimer`. The two
  client routes get a server `layout.tsx` holding the metadata, because Next.js
  does not allow a `metadata` export from a `"use client"` page.
- **Site-wide Open Graph + Twitter defaults** in `src/app/layout.tsx`, with a
  single 1200×630 share card (`public/og-default.jpg`, cropped from the homepage
  hero). `title`/`description` are deliberately omitted from the layout's
  `openGraph`, so Next derives `og:title`/`og:description` per page from that
  page's own `title`/`description`. Routes with their own `openGraph` (sermons,
  contact) keep their own image.
- **404 title** — `src/app/not-found.tsx` now exports `metadata` with
  `title: 'Page Not Found | NBCFC'` and `robots: noindex, follow`.
- **Short titles expanded** to the `Page | New Beginnings Christian Family
  Church` form across about, about/pastors, about/story, events, giving, kids,
  sermons, streaming, visit, youth, new-believers, locations, statement-of-faith,
  resources, nbcfc-cares, pledge, new-building-project, baptism, growth-track,
  easter and small-groups.
- **Broken Church Center link (`/new-believers`)** — the `groups/unique?…` deep
  link returns 404 on Church Center's side (verified). The "Join Fresh Start"
  button and the health-console manifest entry now point at
  `https://nbcfc.churchcenter.com/groups`, which answers 200.

### 28.3 Verification — measured (dev, `localhost:3100`; build exit 0)

| Check | Result |
|---|---|
| `next build` | exit 0 (only pre-existing `<img>`/CSS warnings) |
| Home / serving / privacy / disclaimer titles | unique — no longer the site default |
| `og:image` + `twitter:card` on every sampled route | present |
| `og:title` / `og:description` follow each page | yes |
| 404 `<title>` | `Page Not Found | NBCFC`; `robots: noindex, follow` |
| `/new-believers` group link | → `/groups` (200); old 404 deep link gone |
| `/small-groups` + `/groups` | unchanged (closed notice) |
| Console errors / overflow | 0 |

### 28.4 Deliberately not changed

- **HSTS `includeSubDomains`/`preload`** (audit item, Low): `src/middleware.ts`
  carries a comment explaining this is deferred until the subdomain inventory is
  confirmed — preload is one-way. Left as the deliberate decision it was.
- **Tailwind setup** (v4 installed, v3 `tailwind.config.js`): left as-is. Wiring
  the v3 config into v4 could shift styling site-wide, so it is an owner
  decision, not a side effect of fixing one link.

### 28.5 `/privacy-policy` and `/disclaimer` — the `mailto` link colour

The one `mailto:info@nbcfc.org.za` link on each page rendered in the browser
default blue (`rgb(0,0,238)`). The cause: the pages carried Tailwind class names
(`text-nbcfc-primary`, `hover:text-nbcfc-secondary`) that this project never
generates — Tailwind v4 does not read the v3 `tailwind.config.js`, so the custom
`nbcfc` colours produce no utility and the link fell through to the UA default.
On the dark ground that link failed colour contrast (axe `color-contrast`,
serious).

Fixed at the source, without touching the Tailwind setup: a single
`.legal-link` rule in `src/styles/global.css`, using the token authored to carry
*text* (`--nbcfc-primary-text`), and both anchors now use `class="legal-link"`.
Nothing else is affected.

Measured — computed colour and WCAG ratio, per theme and width (axe clean):

| Theme | Ground | Link colour | Ratio | axe |
|---|---|---|---|---|
| dark | `#121212` | `#6fb0b0` | 7.59:1 | 0 |
| light | `#f5f5f5` | `#3a6f6f` | 5.23:1 | 0 |

Hover uses `--nbcfc-secondary-text` (also a text-role token); underline,
`:focus-visible` and `prefers-reduced-motion` are handled in the same rule.

---

## Current root-contract validator — whole-site and `/about/pastors` G1

**Scope and evidence.** This is the current root-document verdict, superseding
any earlier whole-document pass language. Whole-site and `/about/pastors`
route-design scopes are evaluated independently using the approved amended
validator in `~/.config/opencode/references/design-contract.md`; the route-only
scope does not pass or waive whole-site G1. Evidence reviewed includes the
current `src/styles/variables.css`, `src/app/lib/fonts.ts`, `src/app/layout.tsx`,
`src/styles/global.css`, route delta `docs/design/pastors-landing.md`, route
discovery and route/shared-shell source. State names were checked against
`/Users/nbcfcdesign/WorkBuddy AI/2026-10-20-09-49-59/THAPZA-WEB-DESIGN-v2/references/component-states.md`.
`node scripts/contrast-audit.mjs` was run: **84 named measurements, 0
failures**. This is a bounded feature/site sample, not a repository-wide audit
of every text token, mode, palette role, component adjacency, or route. Only
project-root `DESIGN.md` was edited in this pass; no application or route-spec
source was changed.

### Section ledger

| Section | Status |
|---|---|
| 1. Visual Theme & Atmosphere | Present. Measurable pledge scope; one-accent interpretation for seasonal/route palettes remains a whole-site decision. |
| 2. Color Palette & Roles | Present. Nine neutral stops and disabled/info roles are owner-approved documentation mappings, not CSS declarations; full literal/HSL census, canonical HSL source format, global hover/active and semantic surface audit remain open. |
| 3. Typography Rules | Present. Montserrat is canonical by owner decision; source alias/runtime verification, mono face, size-adjust, weight-use census, language/glyph verification and 12px caption exception remain open. |
| 4. Component Stylings | Present. The whole-site 22-family state gap register remains incomplete. `/about/pastors` page links/card have rows, but the route inventory omits applicable shared-shell components and their complete state rows. |
| 5. Layout Principles | Present. General `.container` source padding is authoritative and pledge padding is scoped; the 4px scale is stated, but whole-site spacing census and shared-header z-order reconciliation remain incomplete. |
| 6. Depth & Elevation | Present. Elevations 0–4 have authored dark strings and exact light strings derived by the approved half-alpha rule; surface/separation use and remaining source-site audit are not fully reconciled. |
| 7. Do's and Don'ts | Present. 9 Do / 10 Don't; every Don't names a consequence. |
| 8. Responsive Behaviour | Present. Whole-site component/page matrix is incomplete. `/about/pastors` gives route-content breakpoints but omits shared header, drawer, search, footer and fixed-widget behavior. |
| 9. Agent Prompt Guide | Present. Quick reference, three prompts, iteration order and five drift errors are present; its core values remain feature-scoped. |

### Token inventory (source-backed, not target completeness)

| Inventory item | Delivered in current source/document | Contract target | Result |
|---|---:|---:|---|
| Neutral steps | 9 documented stops (`50,100,200,300,500,700,800,900,950`) per mode; 0 declarations in `variables.css` | 9 documented | Mapping approved; implementation/source declarations absent |
| Surfaces | 3 mapped page surfaces per mode; `--card-bg` additionally | 3 per mode | 3/3 base/raised/sunken source values; info base/card mappings also documented |
| Borders | 2 named roles (`--border-color`, `--border-hover`); `--card-border` and input-specific values also exist | 2 | Two semantic roles present; exhaustive role/HSL census incomplete |
| Text roles | 3 source roles (`--text-primary`, `--text-secondary`, `--text-tertiary`) plus `--text-meta`; `--text-disabled` maps to tertiary | 3 primary/secondary/disabled | Disabled mapping approved; 4 documented surface measurements pass ≥3:1 advisory; per-control measurement remains required |
| Semantic roles | Success, warning, danger, and owner-approved info mapping | 4 | 4 documented roles; info uses primary-text and 8% teal surface mix; no new CSS declaration |
| Focus ring | 1 primary teal ring; source measurements 4.52/4.20 dark and 3.80/3.38 light against page/card | 1, ≥3:1 against both adjacent surfaces | Listed pairs pass; full route/component adjacency census incomplete |
| Elevation | 5 tiers, 0–4 | 5 | Dark and exact half-alpha light documentation strings present; no CSS changes |
| Radius steps | 5 semantic steps: 4px input, 16px control/card/modal, 999px pill; circular 50% treatment | Full ladder + assignment | Ladder and assignments present; historical source divergences documented |
| Spacing steps | 9 named steps (`--space-1`, 2, 3, 4, 6, 8, 12, 16, 24) | Base-derived scale | 4px base; whole-site live spacing-token/use census remains incomplete |
| Z-layers | 5 semantic layers plus drawer aliases and raw header/search values | Named reconciled ladder | Names documented; shared header values collide with semantic order, no restack authorized |

### State row-set coverage

| Scope | Coverage result |
|---|---|
| Whole-site | **Incomplete — 22 mandatory component families.** §4 records missing state rows by name, but these are gap entries, not five-field rows. Complete contracts are not inferred for unbuilt/undocumented behavior. |
| `/about/pastors` route inventory | **Incomplete.** The delta specifies five-field link rows and informational-card rows. The route also includes the shared Header (desktop nav/menus, mobile drawer, search dialog, theme switcher, CTAs), Footer links, BackToTop button and Resources feedback/fixed link from `src/app/layout.tsx`; the route delta does not inventory/specify all their applicable state rows. `Pastors.tsx` still ships a two-button group switcher, while the delta explicitly removes that interaction; verify its removal during implementation review, but it is not an unresolved target behavior in the route spec. |

### Fifteen checks

| # | Validator check | Result | Evidence / exact status |
|---:|---|---|---|
| 1 | Nine required sections present; no unexplained N/A | **PASS — both** | Sections 1–9 are present in contract order. |
| 2 | Every hex has semantic name, HSL and role | **BLOCK — both** | Whole-site §2 still lacks a complete census of hex/RGBA literals and semantic roles across this long historical document/source tree; route spec uses `--card-border` (`#333` / light RGBA) without a documented HSL pairing, and shared-shell route colors are not completely inventoried. HSL conversions are documentation-only, not CSS format claims. |
| 3 | Neutral scale has nine steps | **PASS — both** | §2 now documents the nine owner-approved stops and both-mode values with roles. These are contract mappings, not `variables.css` declarations. |
| 4 | Both modes fully authored independently | **BLOCK — both** | Whole-site semantic surface variants, every palette role, and global primary hover/active remain incomplete. The route specifies dark/light for its page tokens, but the actual shared-shell inventory and its modes are not fully covered; not enough evidence to pass the route-level mode contract. |
| 5 | Measured contrast beside every text token | **BLOCK — whole-site; PASS — route text only** | The 84-pair script passes its bounded cases. Whole-site all-token/all-surface measurement is missing. Route body/name/link text pairings have stated measured card values; shared-shell and every conditional state are outside that table and contribute to the route inventory gap. |
| 6 | Every type-scale row has size, line-height, tracking, weight, use | **PASS — both** | §3 scale rows have all required fields; route delta gives explicit size, line-height, tracking, weight and use. |
| 7 | Body measure stated in `ch` | **PASS — both** | Root states 60ch/66ch; route delta states 68ch. |
| 8 | Scope-aware complete five-field state row sets | **BLOCK — whole-site and route** | Whole-site mandatory component gap register is not a set of completed five-field rows. Route delta covers content links and informational cards, but omits shared header/nav, dropdowns, drawer, search dialog/input/results, theme switcher, footer links and fixed widgets. The existing group switcher is explicitly removed by the route target; verify source conformance during implementation review. |
| 9 | Spacing scale derives from one stated base | **BLOCK — whole-site; PASS — route values** | Whole-site live spacing-use/off-scale audit remains incomplete. The route delta uses the declared 4px-based token ladder and route spacing values in multiples of 4px; it uses root spacing and does not redefine the scale. |
| 10 | Radius ladder defined | **PASS — both** | §5 defines and assigns the five semantic radius steps plus the circular treatment; the route consumes the specified input/control/card steps. |
| 11 | Named z-index ladder | **BLOCK — both** | The names exist, but the shared Header raw values (200/300/300/400/500) collide with or exceed semantic modal/toast ordering. The route includes the shared header and overlays, so the unresolved collision affects its scope too. |
| 12 | Shadow strings authored, not framework defaults | **PASS — both** | §6 supplies exact authored 0–4 strings for dark and exact light strings under the approved half-alpha rule; route profile surfaces use tier 0. |
| 13 | §7 has ≥8 Do and ≥8 Don't; every Don't has consequence | **PASS — both** | Root §7 has 9 Do / 10 Don't with consequences; route delta has 8 Do / 8 Don't with consequences. |
| 14 | Scope-aware responsive coverage | **BLOCK — whole-site and route** | Whole-site matrix is incomplete. Route delta covers masthead, profile sections, portraits, social links and copy, but not shared header nav/drawer/search, footer, BackToTop or Resources fixed link; these are in the actual root layout inventory. |
| 15 | No value ambiguous enough to be read two ways | **BLOCK — both** | Whole-site still has unresolved palette/HSL census, spacing coverage, z-order, typography source discrepancies, below-floor caption, state and responsive gaps. Route inherits the shared z collision and has no complete shared-shell inventory; its specified page-content behavior does not resolve those route-visible uncertainties. |

### Exact sections changed in this repair

Sections **1–9** received owner-approved documentation mappings and scoped
clarifications: §1 scope, §2 neutral/info/disabled values and HSL conversion
method, §3 Montserrat intent, §5 container-padding authority and z collision,
§6 exact light-shadow strings, plus opening/current-validator scope language.
The long historical sections, prior audit evidence, and route-specific
amendments remain intact. No source other than root `DESIGN.md` was changed.

### Open owner decisions (blocking)

1. **Section 1 palette scope:** decide whether the shipped route-specific palettes (SBI, Easter, Youth, Kids) are explicit exceptions to the one-accent-hue system rule. Until decided, the whole-site palette scope remains ambiguous.
2. **Section 2 format and audit:** decide whether canonical CSS custom properties must be migrated to HSL (or approve hex/RGBA source with HSL documentation-only). Authorize the full source/document literal-to-semantic-role/HSL census and exhaustive contrast matrix. The nine-stop values, info mapping and disabled mapping are approved for documentation only; applying them as source declarations requires a separate source-change authorization.
3. **Section 2 interactions/roles:** authorize source-backed component/route-specific hover/active inventory (no global primary values were approved); complete the semantic surface variants and actual adjacent-surface contrast audit for all shipped palette roles.
4. **Section 3 fonts/languages:** the `/new-building-project` `--font-heading` discrepancy is resolved to canonical Montserrat and the brand pair is enforced site-wide (SBI and Kids excepted, as documented in §2); decide system mono versus a dedicated mono face; approve `size-adjust`/fallback sizing policy; confirm actual language/script set for glyph verification; decide whether the 12px non-legal `caption` is raised to ≥14px or explicitly excepted. Complete the per-face/per-weight consumer inventory.
5. **Section 4 components:** complete source/owner-approved anatomy, tokens, variants/sizes, interactions, ARIA and exact tests for the 22-family whole-site minimum set. For any component not currently built, owner must decide whether and how it is intended to behave before implementation. Existing gap entries are not state rows.
6. **Section 5 layout:** complete the whole-site spacing-token/use census and identify any actual off-scale values to normalize or explicitly except. General `.container` padding is resolved to the existing global source; pledge section padding remains feature-scoped. Owner approval is still needed to reconcile the shared-header z stack with the semantic ladder; no restacking was authorized.
7. **Section 8 responsive:** complete the site-wide shipped-page/component responsive matrix, touch/overflow and +30% expansion verification. For `/about/pastors`, add shared shell components to its inventory and document their applicable responsive behavior, or define a narrower route-shell composition by owner decision. Route-specific content behavior is stated; no speculative site-wide collapse behavior was added.

### Verdict

**Whole-site G1: BLOCK — 7/15 checks pass** (checks 1, 3, 6, 7, 10, 12, 13).
The owner-approved neutral scale is documented but is not implemented in CSS;
whole-site audit gaps remain. **`/about/pastors` route G1: BLOCK — 8/15 checks
pass** (checks 1, 3, 6, 7, 9, 10, 12, 13). This route result does not
change whole-site status. Route blockers are checks 2, 4, 5, 8, 11, 14 and 15,
chiefly the unlisted shared shell, its color/contrast/state/responsive rows, the
shared z-order collision, and the incomplete route-visible hex census. Add the
shared-shell inventory/state/responsive specification and close those exact
palette/z ambiguities, then rerun the route validator before route component
implementation. Whole-site G1 requires closure of the site-wide open items and
a fresh fifteen-check audit.

**Application-code statement:** no application code, component, stylesheet,
page, route delta, or runtime source was changed in this pass. Only root
`DESIGN.md` was edited.
