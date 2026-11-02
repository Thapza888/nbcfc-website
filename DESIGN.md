# Design System: NBCFC

G1 contract. The shape of the brand, exact enough that two runs of the
pledge feature from this document produce the same UI. Existing tokens in
`src/styles/variables.css`, `src/styles/nbcfc.scss`, and
`src/app/lib/fonts.ts` are referenced as canonical; new tokens for the
pledge feature are declared in §5 and §6.

---

## 1. Visual Theme & Atmosphere

**Three adjectives + the evidence that delivers each.**

| Adjective | Evidence |
|---|---|
| **Grounded** | Inter for headings over `clamp(1.25rem, 2.6vw, 1.875rem)` — never larger than 30px on body; weight 700 only for primary actions. Hero/H1 may go to 56px but the second-tier heading never escapes 30px. The barometers are horizontal rails (no diagonal/thermometer theatrics) — a construction-fund tool, not a startup pitch deck. |
| **Quiet warmth** | Brand teal `#458787` (`--nbcfc-primary`), not neon. Backgrounds are `#121212` (dark default) and `#f5f5f5` (light) — never `#ffffff`. Section padding 96px / 56px (desktop / mobile). Radius 4px on inputs and 16px on barometer rails; no 24px bubbles. |
| **Honest** | Barometer percentages are calculated from real sums, never fabricated. The rail maps 0 → goal and the fill is clamped to the end of it; an overshoot is stated in words — "112% — over target" in the warning token — never drawn as a bar escaping its own track. Numbers are written in plain Rand, not engineered. No celebratory language ("You're amazing!") above R0. |

**Density.** `balanced`. Vertical rhythm 56px section padding mobile / 96px desktop, 24px inside a card, 16px inside a group, 8px between an icon and its label.

**Reference lineage (two, different industries).**

1. **GoFundMe** — applies the Fitts pattern: the Pledge button is a fixed-width full-radius pill, navy on teal, visible above the fold. Borrowed: the *one* action is sized so one thumb finds it without looking.
2. **Stripe Sigma dashboard** — barometers as horizontal rails with a 4px-tall progress fill inside a 16px rail, percentage right-aligned in tabular numerals. Borrowed: the reader's eye finishes on the number, not the fill.

**Anti-reference.** The page must never resemble a Kickstarter reward-tier page, a crypto-airdrop progress bar, or a stock-trading app's "you are here" gauge. Consequence: no diagonal thermometers, no fire/confetti animations when a pledge lands, no autoplay video.

---

## 2. Color Palette & Roles

Tokens live in `src/styles/variables.css`. Both modes fully authored — dark is default; light class on `<html>` (`.light`). Never `filter: invert`.

### Brand

| Token | Hex | HSL | Role | Contrast against own foreground |
|---|---|---|---|---|
| `--nbcfc-primary` | `#458787` | `hsl(180 31% 40%)` | Primary actions, accessible barometer fill, focus ring | 3.01:1 vs white (decorative); not used for text |
| `--nbcfc-primary-dim` | `#3a6f6f` | `hsl(180 31% 33%)` | Primary carrying text, button backgrounds with white text | 5.70:1 vs white — passes WCAG AA for normal text |
| `--nbcfc-on-primary` | `#ffffff` | — | Text on `--nbcfc-primary-dim` | 5.70:1, AA |
| `--nbcfc-secondary` | `#5d9c7e` | `hsl(146 25% 46%)` | Success state, `Received` barometer fill, confirmations | 3.65:1 vs white — large text only |
| `--nbcfc-primary-tint` | `rgba(69,135,135,0.15)` | — | Hover surface on primary backgrounds | n/a |
| `--nbcfc-primary-border` | `rgba(69,135,135,0.4)` | — | Form input borders in focus state | n/a |

**Forbidden:** raw hex in JSX (`text-[#458787]` is a gate failure). Default Tailwind palette (`#3B82F6`, `#6B7280`, `#EF4444`) appearing as brand is a failure. The forbidden `#ba877c` per brand guidelines.

### Neutrals (9-step, both modes via variables)

`--bg-primary`, `--bg-secondary`, `--bg-tertiary`, `--card-bg`, `--card-border`, `--border-color`, `--border-hover`, plus the text scale:

| Token | Dark | Light | Role | Measured contrast |
|---|---|---|---|---|
| `--text-primary` | `#ffffff` | `#1a1a1a` | Headlines, h2, primary CTA text | 17.40:1 dark / 14.20:1 light on a card — AAA |
| `--text-secondary` | `rgba(255,255,255,0.7)` | `rgba(26,26,26,0.75)` | Body, descriptions | 9.00:1 / 6.84:1 on a card — AAA |
| `--text-tertiary` | `rgba(255,255,255,0.5)` | `rgba(26,26,26,0.6)` | Metadata on the page background only | 5.32:1 / 4.44:1 on `--bg-primary` |
| `--text-meta` | `rgba(255,255,255,0.55)` | `rgba(26,26,26,0.68)` | Small uppercase metadata **on a card** (barometer labels, timestamps, helper text) | 6.03:1 / 5.46:1 |

`--text-tertiary` clears 4.5:1 on the page background but **not** on a card
(4.44:1 light), so anything sitting inside a card uses `--text-meta`. Every
figure above is produced by `node scripts/contrast-audit.mjs`, not estimated.

### Surfaces

| Token | Dark | Light | Role |
|---|---|---|---|
| `--bg-primary` | `#121212` | `#f5f5f5` | Page base |
| `--bg-secondary` | `#1a1a1a` | `#e8e8e8` | Card base |
| `--bg-tertiary` | `#0a0a0a` | `#dcdcdc` | Sunken surface (code blocks, disabled) |

### Borders

`--border-color` (subtle, 12% on dark / 12% black on light) and `--border-hover` (25% / 20%). Inputs use `--input-border`. Cards use `--card-border`. **One rule:** form inputs carry borders; cards carry shadow OR border, never both at full strength (see §6).

### Semantic

Each semantic colour needs **three** roles. One hex cannot clear WCAG on a
near-black card and a light one at the same time, and the measurement below is
what forced the split — the single-hex version passed on dark and failed on
light.

| Role | Dark | Light | Purpose | Threshold |
|---|---|---|---|---|
| `--nbcfc-primary-text` | `#6fb0b0` | `#3a6f6f` | Teal that carries *text* (eyebrow, links). `--nbcfc-primary-dim` is tuned for light surfaces and only measures 3.29:1 on dark | 4.5:1 — 7.59 / 5.23 |
| `--nbcfc-success-text` | `#7fbf9d` | `#2f5c45` | Success copy and the Active badge | 4.5:1 — 6.60 / 5.50 |
| `--nbcfc-warning-text` | `#d4a14a` | `#6d4f0c` | "Pledge over goal" copy | 4.5:1 — 7.46 / 6.18 |
| `--nbcfc-danger-text` | `#e07a76` | `#a8342f` | Error copy, Deleted badge | 4.5:1 — 5.98 / 5.36 |
| `--nbcfc-danger-strong` | `#b9453f` | `#b9453f` | Red fill carrying white text (Wipe button). `--nbcfc-danger` gives only 4.36:1 under white | 4.5:1 — 5.27 |
| `--nbcfc-secondary-dim` | `#5d9c7e` | `#3d7359` | `Received` barometer fill against the rail track | 3:1 — 6.15 / 4.04 |
| `--nbcfc-{success,warning,danger}` | as specified | as specified | Borders, icons, indicators — never text | 3:1 |
| `--input-border-strong` | `rgba(255,255,255,0.35)` | `rgba(0,0,0,0.5)` | Identifiable form-control boundary (WCAG 1.4.11). The global `--input-border` measures 1.59:1 / 1.31:1 and is left alone — promoting it would restyle every form on the site | 3:1 — 3.22 / 3.81 |
| `--nbcfc-{x}-tint` | 12% alpha | 12% alpha | Paired surface variant for backgrounds | n/a |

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
| Section heading | `font-family: var(--font-heading, 'Oswald', sans-serif)`; `clamp(2rem, 4vw, 3rem)`; `700`; `text-transform: uppercase`; `text-align: center`; `margin-bottom: 1.5rem` | `.building__section-title` |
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

**Known repo-wide defect — recorded, not fixed here.** `--font-heading` is
referenced by `.building__hero-title` and `.building__section-title` and is
**defined in no stylesheet**; `src/app/lib/fonts.ts` imports Bebas_Neue, Inter,
Montserrat and Poppins and never Oswald. The landing page's display face is
therefore whatever the visitor's operating system supplies, or `sans-serif` when
the OS has no Oswald — the page does not ship its own heading face. Measured on
the built page, the live heading renders "Vision" at **162.70px**, identical to
generic `sans-serif` (**162.70**) and unlike `'Oswald'` (**170.72**).

The pledge section references the *same token*, so both sections agree on every
device. The defect is escalated for a separate decision — ship Oswald as a
webfont, or replace the token with a loaded face — rather than fixed
unilaterally inside a typographic-alignment task, because either fix changes the
hero title and every section heading on the page.

---

## 3. Typography Rules

### Pairing

- **Display / H1 / H2**: Montserrat via `src/app/lib/fonts.ts` (`--font-montserrat`). Variable; axes: weight (300–900) — single font, not a stack.
- **Page section headings on `/new-building-project`** are the one exception: they take the *host page's* token, `var(--font-heading, 'Oswald', sans-serif)` (§2). The pledge section's heading does the same, so it sits in the page's rhythm instead of arguing with the five sections above it.
- **Figures** — the `Pledged` and `Received` amounts — stay on `--font-display` (Montserrat) with tabular numerals at every size. Two faces do the section's work: the host page's face for the heading, the design system's face for the data. A third is not added.
- **Body / labels / inputs**: Poppins (`--font-poppins`). Wght 300–900.
- **Numbers in barometers**: Montserrat with `font-feature-settings: 'tnum' 1`. Tabular numerals so the 0 doesn't shift while the figure animates.
- **Stack strings** (CSS variable ready):

```css
--font-display: var(--font-montserrat), 'Montserrat', system-ui, sans-serif;
--font-body:    var(--font-poppins),    'Poppins',   system-ui, sans-serif;
```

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
| `caption` | `0.75rem` (12px) | 1.4 | 0.05em | 600 | Last-updated label; UPPERCASE where stated |
| `number-xl` | `clamp(2.25rem, 5vw, 3.5rem)` | 1.0 | -0.02em | 800 | R-barometer big number, tabular |

**Measure**: pledge description and form helper text — `max-width: 60ch`. Body paragraphs — `66ch`. Above 75ch on desktop breaks comprehension on long pledge copy.

**Fluid type**: `clamp()` on display and heading steps only. Body stays fixed at 16px; fluid body breaks zoom behaviour.

**Weights in use**: 400, 500, 700, 800. Loaded weights 300, 400, 500, 600, 700, 800, 900; 300/600/900 generated but unused — **performance defect to address at next font audit**: drop unused weights from `fonts.ts`. Until then, the faces ship unused weights.

**Loading**: next/font with `display: swap`, `size-adjust` to suppress CLS. Latin subset. (South Africa is bilingual English/Afrikaans on this site; Afrikaans glyph coverage is in Latin-1, so the Latin subset is sufficient. Future multilingual support is a §3 revisit.)

**Mono**: none required.

---

## 4. Component Stylings

State row set format: `state → tokens consumed → behaviour → ARIA → test`.
Source-of-truth reference: `references/component-states.md` (loaded when
authoring any pledge component).

### Pl-exposed component set

The pledge feature exposes / extends these components. Each must ship with state rows before code.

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

1. **Figures band** — a two-up readout, equal weight, no redundancy with the
   rails below. Left cell: `PLEDGED` meta label → amount (`--font-display`,
   `clamp(1.875rem, 4.5vw, 2.75rem)`, `800`, tabular) → `3.4% of goal`. Right
   cell: `RECEIVED` meta label → amount (`clamp(1.5rem, 3.4vw, 2rem)`, `800`,
   tabular) → `0.6% of goal`. `1px` `--border-color` divider between cells on
   desktop; row border on stacked mobile. Pledged is the larger figure because
   it is the campaign's headline measure and the one that moves on its own.
2. **Scale band** — two rows, `[label 8ch] [rail 1fr]`, both rails the **same
   width** by construction (shared grid), so equal goal-eighths land on equal
   pixels. Row 1 `Pledged` → `--nbcfc-primary`. Row 2 `Received` →
   `--nbcfc-secondary-dim`. Rails are `aria-hidden` decoration; every figure the
   rails encode is already in band 1 as text.
3. **Foot band** — `12 pledges` · `Received last updated 2 November 2026`, in
   `caption`/`--text-meta`. Never the operator's name (§7 Don't #5).

| State | Tokens | Behaviour | ARIA | Test |
|---|---|---|---|---|
| default | card `--bg-secondary` + `1px --border-color` + `16px` radius; rails `--bg-tertiary`; fills as above | fill width = `clamp(0, sum/goal, 1)` — capped at the end of the rail, because the rail *is* the goal line | wrapper `role="status"`, `aria-label` carries both labelled figures; fills `aria-hidden="true"` | axe: aria-allowed-attr |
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

---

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

**Grid.** 12 columns, 24px gutter desktop / 16px gutter mobile. Container `max-width: 1200px`; the pledge section on `/new-building-project` uses that page's `1100px` container per §2, because it is a section of that page and not a surface of its own. The console's two rail rows share a single width (§4) rather than sitting in 6/6 columns — aligned rows are the point.

**Edge padding per breakpoint.**

| Breakpoint | Padding-inline |
|---|---|
| ≤480 | 20px |
| 481–768 | 24px |
| 769–1024 | 32px |
| ≥1025 | 40px |

**Radius ladder.**

| Token | Value | Use |
|---|---|---|
| `--radius-input` | `4px` | Inputs, buttons-as-link |
| `--radius-pill` | `999px` | Primary buttons |
| `--radius-rail` | `16px` | Barometer rails |
| `--radius-card` | `16px` | Cards |
| `--radius-modal` | `16px` | Modal dialogs |

**Whitespace philosophy.** Pledged/Received bars live in a row of equal-weight panels; the eye reads top-down — heading, copy, barometer pair, then pledge CTA. The pledge button is anchored at the bottom of the section via `position: sticky; bottom: 0` only `≤480px` so it stays a thumb's reach on a phone.

**z-ladder.**

| Layer | Value | Use |
|---|---|---|
| `--z-base` | `0` | All content |
| `--z-raise` | `10` | Sticky pledges on mobile; barometer overlay labels |
| `--z-modal` | `100` | Modal dialogs |
| `--z-toast` | `200` | Status banners |
| `--z-skip` | `1000` | Skip-to-content link (always on top, focusable first) |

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

Light mode shadows reduce alpha by half.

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
5. **Don't** use the existing `--nbcfc-primary` (`#458787`) as text on `--bg-primary` (#121212); contrast is 3.01:1, fails AA at body size. Use `--nbcfc-primary-dim` on primary backgrounds only, paired with `--nbcfc-on-primary` text.
6. **Don't** paginate the admin list above 50 rows. Larger pages require a server-side query, not in-memory filter, and the design contract does not govern query plans.
7. **Don't** ship a wiped pledges count anywhere public (e.g., "× pledges from × families"). Consequence: a sparse barometer in week one reads as failed-the-launched-not-the-project.
8. **Don't** add a third display face. The repo already loads Bebas_Neue and Inter unused — adding another costs 40–60 KB and buys nothing the existing pair cannot do.

---

## 8. Responsive Behaviour

**Breakpoints.** Each breakpoint exists because a specific trigger happens there.

| Width | Reason | Behaviour |
|---|---|---|
| 360 | Floor — tightest real device |
| 480 | Two-column inputs become one-column (480 = upper bound of "thumb reach only") |
| 768 | Barometer pair stacks to a single column. Header sticky pledge CTA flips to in-flow. |
| 1024 | Desktop nav is shown. Donate / pledge sticky CTA returns to in-flow content instead of fixed bar. |
| 1280 | Container caps at 1200px center-justified. Above this, the design does not stretch — it stays centered. |
| 1536 | Canvas ceiling. Above, content remains centered with `max-width: 1200px`. |

**Collapsing strategy.**

- Nav `≥1024` → drawer/modal `<1024`.
- Header "Plan a Visit" + "Give" buttons collapse into a single "Menu" trigger `≤768`.
- Barometer pair `≥768` side-by-side, `<768` stacked. The sticky CTA stands `≤480` only.
- Admin table `≥1024` full columns, `<1024` collapses Date / Name columns first into a card list with action buttons; status column last to go.
- Barometer pill labels always visible — never collapse to icons alone.

**Touch targets.** Minimum 44×44 CSS px. Adjacent targets minimum 8px gap. Single-thumb pledge button on mobile is exactly 56px tall so it sits dead-centre for a one-thumb pledge.

**Type.**

- Display steps are fluid (`clamp()`).
- Body `body-md` is fixed at 16px across breakpoints.
- The pledge section description (`body-lg`) is fixed 17px across breakpoints.
- Tabular numerals remain on numbers at all widths (no proportional digits).

**Images.**

- Pledge section hero image gets `sizes="(max-width: 768px) 100vw, 1200px"` and srcset `640/960/1200`.
- Section image is cropped centered; no art-direction changes per breakpoint.
- The pledge section has a fallback if the hero image is missing: a 24px-tall `--nbcfc-primary` rail pointing at the section heading, no actual image rendered.

**Overflow policy.**

- Pledge barometer row never scrolls horizontally. If amounts push the row wider than the viewport, the rail shrinks proportionally and the amount stays readable.
- Admin panel table scrolls horizontally inside its container on `<768`; never breaks the page layout.
- Sticky pledge button on mobile has `safe-area-inset-bottom` respected.

**+30% string expansion.** The pledge form's first-name field holds 40 chars max. The copy "Pledge towards the new campus" is 32 characters and grows under localisation into Afrikaans — every container is tested with the longest realistic string before sign-off.

---

## 9. Agent Prompt Guide

### Quick reference (copy-pasteable)

```
--nbcfc-primary:        #458787  hsl(180 31% 40%)   decorative
--nbcfc-primary-dim:    #3a6f6f  hsl(180 31% 33%)   AA text, button bg
--nbcfc-on-primary:     #ffffff  pair with primary-dim
--nbcfc-secondary:      #5d9c7e  received barometer
--nbcfc-text-secondary: rgba(255,255,255,0.7) dark / rgba(26,26,26,0.75) light

--font-display: var(--font-montserrat)
--font-body:    var(--font-poppins)
base spacing:   4px
radius rail:    16px
radius pill:    999px
radius modal:   16px

barometer fill: clamp(0, sum/goal, 1)
barometer anim: 900ms cubic-bezier(0.16, 1, 0.3, 1)
breakpoints:    360 / 480 / 768 / 1024 / 1280 / 1536
```

### Three worked prompts (for an agent that must reproduce one feature from this spec alone)

**Prompt 1 — Build the pledge console on `/new-building-project`.**
"Render one console card inside `#pledge` on `/new-building-project`, on the host page's rhythm: section padding `6rem 1.5rem` (`4rem 1.25rem` at ≤768), container `max-width: 1100px`, a centred uppercase heading in `var(--font-heading, 'Oswald', sans-serif)` at `clamp(2rem, 4vw, 3rem)` weight 700, and a centred 800px intro at `1.125rem` / `line-height: 1.8` in `--text-secondary`. The console is one `--card-bg` card, `16px` radius, `1px solid var(--border-color)`, in three bands: (1) a two-up figures readout — `Pledged` dominant at `clamp(1.875rem, 4.5vw, 2.75rem)` and `Received` one step down at `clamp(1.5rem, 3.4vw, 2rem)`, both weight 800 in `--font-display` with tabular numerals, each captioned `X% of goal`; (2) two rails of **identical width** sharing one `0 → goal` axis and one fixed label column, Pledged filled `--nbcfc-primary` and Received `--nbcfc-secondary-dim`, with an `R0` / `Goal R2 000 000` axis caption beneath; (3) a foot carrying the pledge count and the received last-updated date in `--text-meta`. Fill width is `clamp(0, sum/goal, 1)` — capped at the goal line, never escaping the track; an over-target campaign reads `112% — over target` in `--nbcfc-warning-text`. Rails carry `aria-hidden`; every figure they encode is present as text above them. Read totals from `GET /api/pledge/public` with `Cache-Control: public, max-age=0, s-maxage=15, stale-while-revalidate=30`. Sticky bottom CTA only at ≤480. Honour `prefers-reduced-motion`."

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
