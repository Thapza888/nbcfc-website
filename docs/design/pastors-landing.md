# Design System: NBCFC — `/about/pastors` page delta

**Authority and validation scope.** This is a **route-design** delta for `/about/pastors`; it supplements, and does not replace, the project-root [`DESIGN.md`](../../DESIGN.md). The root contract owns shared palette values, typography, component rules, spacing/radius and depth. If a value is not overridden explicitly below, use the exact root value; do not create a route-local replacement. Discovery is `docs/discovery/pastors-landing.md` (`Status: COMPLETE`). The root whole-site G1 status remains **BLOCK**; this route verdict does not alter it. Root §4's route-scope rule applies: every component visible, interactive, or reachable on this route—including shared shell and conditional states—must be inventoried and have applicable complete state rows. Components absent from this route are catalogue-only and do not block this route.

## 1. Visual Theme & Atmosphere

| Adjective | Measurable evidence on this page |
|---|---|
| People-first | Each profile puts its existing portrait beside its existing name and role; at 375px, the portrait precedes that profile's text in normal document flow. No text is placed over a face. |
| Ordered | The page has one H1 and two always-visible profile sections in this exact order: Senior Pastors, then Founders. Both groups are in the initial HTML; neither requires a click to reveal. |
| Restrained | Exactly one accent text role is used for both group labels and inline links: `--nbcfc-primary-text` (§2). No gradient text, glass surface, video, extra accent, or entrance animation. The profile surface is flat elevation 0 (§6). |

Density: **balanced**. Vertical rhythm is 64px between the two profile sections on desktop and 48px on mobile; the profile image-to-copy gap is 24px at desktop and mobile (desktop: the stated grid gutter). These are specified values on the root 4px-derived scale. They are not existing CSS custom properties: `src/styles/variables.css` defines no `--space-*` variables. Until such variables are separately authorized and implemented, treat the numbers as design-spec values, not token names.

Reference lineage (different industries):
- **Church of the Highlands — Our Leadership** (`https://www.churchofthehighlands.com/about/leadership`, inspected 17 November 2026; church): borrow named, role-first leadership groups. Its style and long governance biographies are not copied.
- **Apple — Leadership** (`https://www.apple.com/leadership/`, inspected 17 November 2026; technology): borrow the direct association of each portrait, full name, and role. Do not copy its card styling, typography, or brand.

Anti-reference: a centered, oversized hero followed by a two-option switcher that hides half of the people until a visitor chooses. It inserts a decision before the page's purpose and conceals that more leaders exist. Also reject the existing route's overlaid glow/blur treatment as a design direction: faces and names, not atmosphere, are the content.

## 2. Color Palette & Roles

No route-local colors are introduced. The table records page-owned semantic color uses only; it is not a census of every route-visible shared-shell literal. Hex/HSL values and contrast figures are documentation representations of root source values, not a claim that `variables.css` uses HSL custom-property syntax. Root §2 approves deterministic HSL documentation conversions while leaving canonical HSL CSS authoring unresolved; source remains hex/RGBA. Both themes must use their independently authored source declarations (`:root` and `.light`); do not invert either mode. The approved nine-stop neutral ladder is a documentation mapping, not implemented CSS, and is not route-local.

| Page role / semantic name | Token | Dark value (hex; HSL) | Light value (hex; HSL) | Role / measured contrast |
|---|---|---|---|---|
| Page base | `--bg-primary` | `#121212`; `hsl(0 0% 7%)` | `#f5f5f5`; `hsl(0 0% 96%)` | Route canvas; surface, not text |
| Profile surface | `--card-bg` | `#1a1a1a`; `hsl(0 0% 10%)` | `#fafafa`; `hsl(0 0% 98%)` | Raised profile surface (flat elevation 0 by route rule) |
| Profile border | `--card-border` | `#333333`; `hsl(0 0% 20%)` | `rgba(0,0,0,.12)`; `hsl(0 0% 0% / 12%)` | 1px card boundary only; no accompanying shadow |
| Primary text | `--text-primary` | `#ffffff`; `hsl(0 0% 100%)` | `#1a1a1a`; `hsl(0 0% 10%)` | Source-measured on nominal page base: **18.73:1 / 15.96:1**; profile title on card: **17.40:1 / 16.67:1**. H1 radial-background worst pixel is not measured. |
| Secondary text | `--text-secondary` | `rgba(255,255,255,.7)`; `hsl(0 0% 100% / 70%)` | `rgba(26,26,26,.75)`; `hsl(0 0% 10% / 75%)` | Source-measured on nominal page base: **9.43:1 / 7.31:1**; body copy on card: **9.00:1 / 7.49:1**. Tint/alpha surfaces require their own pairing. |
| Accent text | `--nbcfc-primary-text` | `#6fb0b0`; `hsl(180 29% 56%)` | `#3a6f6f`; `hsl(180 31% 33%)` | Source-measured on nominal page base: **7.59:1 / 5.23:1**; quote author on nested `--bg-secondary`: **7.06:1 / 4.76:1**. Target: Founders badge uses this text role over its existing secondary tint; recomputed per the contrast artifact's sRGB method: **5.68:1 dark / 4.72:1 light**. Do not use raw `--nbcfc-primary` or `--nbcfc-light` as text. |
| Primary control fill / on-fill text | `--nbcfc-primary-dim` / `--nbcfc-on-primary` | `#3a6f6f`; `hsl(180 31% 33%)` / `#ffffff`; `hsl(0 0% 100%)` | Same authored source values in both modes | Target: page-owned MySMI painted link uses primary-dim fill and on-primary text, **5.70:1** in both modes per root §2. This replaces the failing secondary-green/white source pair; no label or destination change. |
| Focus ring | `--nbcfc-primary` | `#458787`; `hsl(180 32% 40%)` | same value; `hsl(180 32% 40%)` | `2px solid`, `3px` offset. Root §2 source measurements: page base **4.52:1 / 3.80:1**, card **4.20:1 / 3.38:1**; all exceed 3:1 against both adjacent surfaces. |

No status/success/warning/danger colors are needed on the static page content. HSL figures above are documentation conversions using root §2's deterministic sRGB-to-HSL method; they are **not CSS custom-property declarations**. The source census and pair calculations are in [`pastors-route-contrast.md`](pastors-route-contrast.md), which covers page text and the route-reachable shared Header/Search/drawer/ThemeSwitcher/Footer/widgets. Its ratios are WCAG 2.x calculations from source declarations and known immediate surfaces, not rendered-browser measurements. It marks alpha/gradient/layered or state-dependent pairs **UNMEASURED**; it does not establish a complete route target color contract or every decorative/focus/border color's semantic role. **Route-owned target resolution within the authorized page redesign:** (1) render the Founders badge label in `--nbcfc-primary-text` in each independently authored mode, retaining the existing secondary-tint surface and exact label; source-composite calculation gives **5.68:1 dark / 4.72:1 light**, above the 4.5:1 normal-text floor; (2) render the existing MySMI link label in `--nbcfc-on-primary` on `--nbcfc-primary-dim`, **5.70:1** in both modes per root §2, preserving the link text, URL, target and rel; and (3) keep the H1 plain `--text-primary` on the route base, with no gradient text or radial glow, as already required by §1 and the role table. These are target design requirements using already-approved tokens, not claims that current source has been changed. The current source failures remain explicit: Founder badge **4.38:1 dark / 2.67:1 light**; MySMI link **3.22:1**; drawer Give **4.14:1** on raw primary (shared-shell, out of this authorization); H1 light-gradient secondary-stop diagnostic **2.95:1** (actual radial worst pixel unmeasured); Search placeholder nominal flat-surface diagnostics **2.68:1 dark / 2.20:1 light** (actual layered surfaces unmeasured). The page-owned failures have safe compliant target roles without changing content or imagery. The shared drawer/Search failures and all variable raster pairs cannot be resolved in this route delta without separate shared-shell scope; do not change shared styles or treat nominal diagnostics as rendered results. Root HSL-source and neutral-CSS gaps are outside this route delta.

## 3. Typography Rules

Use the existing root §3 pairing and loading only: Montserrat (`--font-montserrat`) for display/headings and Poppins (`--font-poppins`) for body, both via `next/font`, Latin subset, `display: swap`; the document language is `en-ZA` in `src/app/layout.tsx`. English and Afrikaans are the supported page languages; the existing Latin subset covers their text. Do not load another face or weight. `src/app/lib/fonts.ts` uses `next/font/google` and does not override `adjustFontFallback`, so Next 15.5.7's default `true` applies. The current build passes after the transient `fonts.gstatic.com` DNS failure resolved. This proves build availability, not the root owner's still-open decision on the required fallback-metrics/`size-adjust` policy; this route inherits that root decision and does not make it independently.

| Root §3 token | Exact size | Line-height | Tracking | Weight | Page use |
|---|---|---:|---:|---:|---|
| `display-2xl` | `clamp(2.5rem, 5vw, 3.5rem)` | 1.05 | `-0.02em` | 800 | Single H1 “Our Pastors” |
| `display-xl` | `clamp(2rem, 4vw, 2.75rem)` | 1.1 | `-0.015em` | 700 | Group headings “Senior Pastors” and “Founders” |
| `display-md` | `clamp(1.25rem, 2.6vw, 1.875rem)` | 1.2 | `-0.005em` | 700 | Pastor names |
| `body-lg` | `1.0625rem` (17px) | 1.55 | `0` | 400 | Existing profile introductory paragraphs |
| `body-md` | `1rem` (16px) | 1.6 | `0` | 400 | Existing biographies, feature copy, and link labels |
| `body-sm` | `0.875rem` (14px) | 1.5 | `0` | 400 | Existing small metadata only; never biography text |

Paragraph measure: `max-width: 68ch` for existing profile copy. Body size stays fixed; only the heading tokens above are fluid. Use the listed loaded weights 400, 700, and 800 on this route. No monospace face is needed. Do not alter, truncate, line-clamp, or rewrite text to fit.

## 4. Component Stylings

### Page and profile anatomy

- The masthead contains the exact existing H1 text `Our Pastors` and its exact existing subtitle. It is left-aligned with the profile column; no centered hero stage, glow, or image.
- `src/app/layout.tsx` already supplies the route's single outer `<main>` around `{children}`. The page content must not introduce a nested `<main>`. Within that landmark, render two semantic profile `<section>` elements with headings, in order: `Senior Pastors`, then `Founders`. The existing group labels become section headings without changing their text. Each section contains its current portrait, names, biography paragraphs, and all current supporting copy and links, without omission or reordering within that group.
- At widths ≥1024px, each profile is a 12-column editorial grid: 5 columns for the portrait and 7 for the copy; the column gutter and image-to-copy gap are **24px**. At widths <1024px, stack portrait before its text. The Senior Pastors source was measured at 1066×1600 pixels (2:3). Preserve that source, `object-fit: cover`, and `object-position: 50% 25%`; do not impose a new container aspect ratio, change object position, or make another crop. The Founders source dimensions have not been independently measured; preserve its current source and crop behavior without inferring a ratio.
- **Measured source crop baseline — 17 November 2026, OpenCode built-in browser, current build `http://localhost:3100/about/pastors`.** The Senior Pastors image is the 1066×1600 source (intrinsic ratio 0.66625), `object-fit: cover`, `object-position: 50% 25%`. At CSS viewport 375×812, its container is `[x=28.1875, y=498.921875, width=318.625, height=420]` (container ratio 0.75863095). Cover scale is `max(318.625/1066, 420/1600) = 0.2988977486`; the rendered source is 318.625×478.236398px. The content-box clipping is 0px left/right and 58.236398px vertical total. At 50% horizontal / 25% vertical position, CSS-pixel crop offsets L/R/T/B are `0 / 0 / 14.559099 / 43.677299px`; in intrinsic source coordinates they are `0 / 0 / 48.709298 / 146.127893 source px` (total vertical source crop 194.837191px). At CSS viewport 1280×900, the container is `[x=49.5, y=579.953125, width=507.09375, height=761.109375]` (ratio 0.66625608). Cover scale is `max(507.09375/1066, 761.109375/1600) = 0.4756977017`; the rendered source is 507.09375×761.116323px. Clipping is 0px left/right and approximately 0.006948px vertical total; CSS-pixel crop offsets L/R/T/B are approximately `0 / 0 / 0.001737 / 0.005211px`, or in intrinsic source coordinates `0 / 0 / 0.003651 / 0.010954 source px`. These are measured current-source boxes and deterministic cover calculations, **not** measurements or proof of equivalent crop in the proposed layout. Proposed-layout acceptance: render at the same CSS viewports, record the same rectangle, natural dimensions and computed fit/position, then compare the visible source region against this baseline (prefer source-coordinate crop offsets; use image landmark/pixel comparison where browser subpixel rounding affects the near-zero 1280px crop). Preserve source, fit, position, and visible crop. No new aspect ratio or crop is authorized. If the proposed box changes the visible source region, stop and ask the owner for explicit approval before implementation; do not claim equivalence from matching CSS declarations alone. The Founders source dimensions and crop remain unmeasured and must not be inferred.
- Preserve the exact existing image source strings in the current TSX, all visible text, and every anchor `href`, `target`, and `rel`. Preserve the existing image alt text. Do not fetch, re-host, or substitute an asset in this task.
- The existing Mysmi link is source-backed as `href="https://mysmi.tv/"`, `target="_blank"`, `rel="noopener noreferrer"`; see the source-only [`pastors-mysmi-link-security.md`](pastors-mysmi-link-security.md). Preserve those exact attributes. That note assesses only the outbound link's source data flow, not the external destination or runtime navigation; it does not authorize changing content or destinations.
- Profile cards are informational, not clickable. They use `--card-bg`, `--card-border`, `--radius-card: 16px`, and elevation 0; no `backdrop-filter`, shadow, hover lift, or selected state.
- The only page interactions are the existing Mysmi and social anchors. Keep icon-only social anchors' existing accessible names. Do not retain the group switcher; replacing it with two visible sections removes its buttons and tab state rather than redesigning a redundant interaction.

### Link state matrix — every link on this page

Inline Mysmi and social link text uses `--nbcfc-primary-text`; the painted MySMI action is the explicit exception, using `--nbcfc-primary-dim` with `--nbcfc-on-primary` (5.70:1 in both modes). All preserve the root focus ring, use `--radius-control: 16px` when a visible box is painted, and meet ≥44×44px target size with ≥8px gaps for icon-only links. Inline text links retain a visible underline. No ARIA state changes are needed because these are ordinary anchors.

| State | Tokens consumed | Visible behaviour | ARIA / semantics | Exact check |
|---|---|---|---|---|
| Default | Inline/social: `--nbcfc-primary-text`; MySMI painted action: `--nbcfc-primary-dim` + `--nbcfc-on-primary`; underline; `--radius-control` only on painted link controls | Inline link visibly underlined; MySMI keeps its existing text and is a 5.70:1 text-on-fill control; icon-only social targets have a 44×44px box | Native `<a href>`; existing accessible name retained | Inspect every page anchor: non-empty `href`, computed link text/accessible name, underline present where inline, MySMI fill/foreground resolve to approved tokens and 5.70:1, social target rectangles ≥44×44 and gaps ≥8px |
| Visited | Inline/social: `--nbcfc-primary-text`; MySMI: `--nbcfc-primary-dim` + `--nbcfc-on-primary`; same underline where inline | Deliberately same readable roles and treatment as default; browser history never reduces contrast | Native anchor; no ARIA change | Visit a link, return, and confirm computed semantic roles remain unchanged; MySMI pair remains 5.70:1 and inline underline remains visible |
| Hover | Inline/social: same text token; MySMI: same `--nbcfc-primary-dim` + `--nbcfc-on-primary` pair | Inline underline thickens from 1px to 2px; MySMI colors remain unchanged and label gains a 2px underline; no movement, overlay, or copy reveal | No ARIA change | Pointer-hover every link; assert inline underline thickness 2px, MySMI remains 5.70:1 with visible underline, and no hover-only information/action is introduced |
| Focus-visible | `2px solid var(--nbcfc-primary)`; 3px outline offset; existing text token | Full visible outline around the focused link; no layout shift | Native anchor; no ARIA change | Keyboard Tab through all links in DOM order; assert `:focus-visible`, outline width 2px, offset 3px, and no clipped ring |
| Active / pressed | Inline/social: same text token; MySMI: same dim fill/on-primary pair; 2px underline | Inline underline remains 2px while pressed; MySMI fill/foreground remain unchanged; no transform or color shift | Native anchor; no ARIA change | Keyboard Enter and pointer press both navigate to unchanged destination; verify URL/target/rel and return path; assert MySMI remains 5.70:1 |

No button, tab, input, or clickable-card component remains in the proposed page, so those component state sets do not apply. If implementation retains any, G1 must be re-opened and its full state matrix added before code.

### Informational profile card state rows

The card is a non-interactive structural grouping (`<section>`), not an anchor, button, or selectable item. Every state row names its non-applicability reason and exact check; no interaction state is implied.

| State | Tokens consumed | Visible behaviour | ARIA / semantics | Exact check |
|---|---|---|---|---|
| Default | `--card-bg`, `--card-border`, `--radius-card`, elevation 0, `--text-primary`, `--text-secondary` | Flat surface with 1px border, no shadow or hover affordance | Semantic `<section>` labelled by its heading; no role or state ARIA | DOM assertion: section has heading association, computed border/surface tokens, 16px radius, `box-shadow: none`; no descendant makes the entire card interactive |
| Hover | Not applicable; no hover tokens | No visual change; card does not imply clickability | No ARIA change | Pointer-hover card and assert surface, transform, cursor, and shadow are unchanged |
| Focus-visible | Not applicable; card is not focusable | No card focus ring; nested links retain the Link focus-visible row above | No `tabIndex`; no ARIA change | Tab through page; card itself never receives focus, while every nested anchor shows the specified focus ring |
| Selected | Not applicable; no selection action or selectable card state | No selected styling | No `aria-selected` or `aria-pressed` | DOM assertion: card has no selected state/class/ARIA attribute and no selection control |
| Disabled | Not applicable; informational content cannot be disabled | No dimmed or disabled appearance | No `aria-disabled` | DOM assertion: section and informational content have no disabled state/attribute |
| Skeleton | Not applicable; profile content is static and not fetched asynchronously | No skeleton or loading placeholder; actual image dimensions reserve the current layout | No `aria-busy`; no placeholder semantics | Render with network idle; assert profile copy is present and no skeleton/`aria-busy` marker exists; verify the portrait's layout box before and after image load changes by no more than 2px |

Do: use actual semantic headings for groups, names, and content; keep social names available to assistive technology. Don't: make a whole profile card a link or use hover as the only way to reveal a name or biography.

### Route component inventory and shared-shell state contracts

This route uses the shared shell exactly as imported by `src/app/layout.tsx`: `Header`, `Footer`, `BackToTop`, and `WebsiteFeedbackFab`. The header contains the shared `ThemeSwitcher`; its mobile drawer also contains a second instance. These components are **in route scope**, not exempt because shared. Root §4 requires complete applicable five-field state rows for every route-visible/interactable component. The independent [`pastors-route-component-states.md`](pastors-route-component-states.md) is the detailed source-state inventory and records exact tests; it is **not** a complete approved target contract where it marks fields UNRESOLVED, reports target/source mismatches, or lacks measured evidence. The companion [`pastors-route-contrast.md`](pastors-route-contrast.md) is a source-based contrast census with measured failures and unmeasured pairs, not a rendered audit or completed target palette. The browser was used for the image baseline in this route delta, but no rendered contrast-state screenshots or computed-style samples were taken; do not treat source calculations as browser verification. This route delta owns the page-specific link/static-profile targets below, and does not authorize shared-shell code changes or silently reinterpret source gaps as target behavior. Shared unresolved interactions/values therefore block route G1 pending owner decisions. State artifact verdict: BLOCK; it identifies current source failures (including search input focus indicator, target sizes, toggle/current semantics, and focus coverage), which are not claims that those failures are route target design.

| Route component | Anatomy / route-reachable interactions | Tokens / sizes | Applicable states | State contract reference and status |
|---|---|---|---|---|
| Shared header / desktop primary navigation | Sticky banner; logo link; primary nav links and disclosure triggers; mega-menu links; Search open/close, query input, category buttons, result links and empty-result suggestions; ThemeSwitcher; Plan a Visit and Give links. On `/about/pastors`, `Our Pastors` is a route link in About mega menu. | Existing `Header.css` and `ThemeSwitcher.css`; exact route visual tokens and responsive dimensions remain source-owned. | Link, Button, Nav item, Input, Modal/Drawer (search dialog), menu open/close, all applicable states. | Detailed source rows: [`pastors-route-component-states.md` §§2–4](pastors-route-component-states.md). To be a route target contract, every row must resolve behavior/tokens/ARIA/test; source artifact explicitly leaves visited/current semantics, button targets/pressed/focus, mega-menu focus, Search focus trap/return, input hover/focus, filter selection semantics, result focus/live announcements and text contrast incomplete/unverified. **BLOCK:** owner decisions/target contract required; shared changes are not authorized here. |
| Mobile navigation drawer | Header opener; modal drawer; close button; scrim; 5 expandable section buttons; one submenu panel with nav links; visit/give/extras/contact/social links; ThemeSwitcher. | Existing Header CSS; root drawer amendment is not fully source-matched. | Button, Link, Nav item, Modal/Drawer: entering/open/exiting/scroll-locked/dismiss-blocked; all trigger/button states. | Detailed source rows: [`pastors-route-component-states.md` §5](pastors-route-component-states.md). Current close is 36×36 versus root amendment 48×48; tile/close focus rules, target sizes, selected/current semantics, and contrast remain UNVERIFIED or unresolved. **BLOCK:** define/approve route target without changing shared code in this scope. |
| ThemeSwitcher (header and drawer instance) | Native button toggles dark/light; label, title and icon change to next mode. Drawer instance is conditional on drawer open. | `ThemeSwitcher.tsx` / `ThemeSwitcher.css`; 44px minimum documented at ≤480px; 16px radius. | Button reference states: default, hover, active/pressed, focus-visible, disabled, loading, selected/toggle. Disabled/loading are not emitted; toggle is selected/on state. | Detailed source rows: [`pastors-route-component-states.md` §6](pastors-route-component-states.md). Two-mode surface contrast and wider target size are UNVERIFIED; explicit toggle ARIA is absent in current source. **BLOCK:** exact target semantics/size and contrast require approval/evidence. |
| Footer and Footer links | Site `<footer>` with Footer links nav and 10 route links. On this route all footer links remain reachable in document flow. | `Footer.jsx` / `Footer.css`; no route-specific geometry override. | Each anchor Link states: default, visited, hover, focus-visible, active. Footer container itself is structural, no interaction states. | Detailed source rows: [`pastors-route-component-states.md` §7](pastors-route-component-states.md). Visited behavior, contrast, focus visibility/clipping and page-owned link source behavior remain unresolved/UNVERIFIED. **BLOCK:** shared Footer target contract cannot be completed by pretending its test probes are results. |
| BackToTop | Fixed button appears after `scrollY > 280`; click scrolls to top smoothly; hidden/visible conditions. | `BackToTop.jsx` / `.css`; 44×44px normally, 40×40px at ≤640; z-index 120. | Button states plus hidden/revealed scroll state; focus-not-obscured behavior. | Detailed source rows: [`pastors-route-component-states.md` §8](pastors-route-component-states.md). Route-specific ring pairs are UNVERIFIED; source smooth-scroll behavior does not honor reduced motion. **BLOCK:** define target reduced-motion behavior and resolve ring/focus obscuration without authoring shared implementation here. |
| WebsiteFeedbackFab / Resources link | Fixed Resources anchor becomes visible after `scrollY > 380`; it navigates to `/resources`; it does not open feedback panel on current source markup. | `WebsiteFeedbackFab.jsx` / `.css`; vertical tab ≥44×120px at ≥768px, horizontal ≥44px high below 768; hidden until scroll threshold. | Link states plus hidden/revealed state; focus visibility and reduced-motion transition. | Detailed source rows: [`pastors-route-component-states.md` §9](pastors-route-component-states.md). Route surface contrast, visited behavior and focus/obscuration are UNVERIFIED. **BLOCK:** resolve target contract and required evidence; feedback form/modal is route-unreachable and excluded by the matrix. |
| Page-owned Mysmi and social anchors | Already specified above in “Link state matrix”; exact destinations and names stay source-backed. | Inline/social text links use `--nbcfc-primary-text`; the painted MySMI control uses `--nbcfc-primary-dim` with `--nbcfc-on-primary` (5.70:1); retain 44×44 social target requirement. | Link default/visited/hover/focus-visible/active. | Complete route-specific five-field rows in this delta §4 link matrix; it covers only the anchors in page content, not shared shell anchors. MySMI source's white-on-secondary 3.22:1 is an implementation violation of this target, not a reason to change link content/destination. |
| Informational profile sections | Already specified above in “Informational profile card state rows”; no clickable whole-card behavior. | `--card-bg`, `--card-border`, `--radius-card`; elevation 0. | Static default plus explicitly non-applicable hover/focus/selected/disabled/skeleton rows. | Complete route-specific five-field rows in this delta §4 profile-card table. |

**Catalogue only — unbuilt / not on this route.** Input, textarea, select, checkbox, radio, switch, alert, tooltip, table, pagination, breadcrumb, avatar, empty state, Toast, Form, Combobox, Date/Time picker, wizard, and Slider/Range are neither rendered nor reachable from `/about/pastors` based on current `Pastors.tsx` and `layout.tsx`; they do not require route rows. The removed pastor group switcher is not part of the proposed route; its tabs/buttons do not remain reachable. Reopen this route inventory if any such component becomes rendered, reachable or conditionally active.

## 5. Layout Principles

Use the root §5 4px-derived **design scale**: 4, 8, 12, 16, 24, 32, 48, 64, 96px. The current `src/styles/variables.css` does not define `--space-*` custom properties, so these are numeric scale values in this delta, not existing CSS tokens. No off-scale page-owned gap is specified.

Use the root 12-column grid and 24px desktop / 16px mobile gutters; route content max-width is 1200px. Apply route-local explicit inline padding to the `/about/pastors` content section: 20px through 480px, 24px at 481–768px, 32px at 769–1024px, and 40px above 1024px. These are route-section values, not claims about the generic `.container` rule: root §5/global styles remain authoritative for generic containers. Keep the route content wrapper distinct from the generic `.container` where necessary so cascading global padding cannot change these values. Do not alter global shell, Header, Footer, or shared CSS. Existing group labels use the existing pill/eyebrow role only if a decorative badge remains; otherwise they are plain section headings. Profile border and radius use the root card rules above. The z-index ladder is subject to the unresolved root/shared-shell collision documented in the validator; this page creates no stacking context or new z-index.

Whitespace is deliberately functional: 96px top/bottom page section rhythm on desktop and 64px on mobile; 64px between profiles on desktop and 48px on mobile; **24px image-to-copy gap at desktop** (the 12-column grid gutter) and 24px at mobile; 16px between paragraphs; 8px between an icon and its label. This gives profile details room without leaving a blank hero before the first face. These figures are scale values, not names of currently defined CSS custom properties.

## 6. Depth & Elevation

Use the root §6 shadow ladder verbatim; no local shadow strings:

| Tier | Exact root shadow | Page use |
|---|---|---|
| 0 — flat | `none` | Both profile surfaces and all page content |
| 1 — raised | `0 1px 2px rgba(0,0,0,0.4)` | Not used on this page |
| 2 — overlay | `0 8px 24px rgba(0,0,0,0.5)` | Not used on this page |
| 3 — modal | `0 24px 48px rgba(0,0,0,0.6)` | Not used on this page |
| 4 — toast | `0 32px 64px rgba(0,0,0,0.7)` | Not used on this page |

Profiles are flat by rule. A 1px `--card-border` carries separation; no shadow accompanies it. No overlay scrim is needed on this route; should the shared site open a modal over it, the root scrim remains `rgba(0,0,0,0.6)` dark / `rgba(255,255,255,0.4)` light. Do not add local z-layers or image overlays.

## 7. Do's and Don'ts

**Do**
1. Keep every current word and punctuation mark; a copy change violates the owner's explicit constraint.
2. Keep Senior Pastors before Founders; the role hierarchy depends on that order.
3. Keep both groups visible in normal flow; hidden content costs a discovery click.
4. Keep every current URL and social destination; changing a destination breaks an existing route.
5. Keep each image with its current people, URL, alt, fit, and object position; substitutions or crop changes need owner approval.
6. Use one H1 and semantic group headings; skipped or duplicated heading levels make navigation harder.
7. Use the specified text and focus tokens; raw teal text fails contrast in one theme.
8. Test both themes and mobile before presenting; a spec is not proof of rendered behavior.

**Don't**
1. Don't rewrite a bio for length; it changes approved facts and wording.
2. Don't restore a group switcher; it hides one leadership group and adds an unnecessary decision.
3. Don't force a 4:5 aspect ratio; it can alter the existing portrait crop without approval.
4. Don't overlay text on the photos; it reduces face recognition and risks text contrast against variable pixels.
5. Don't use `--nbcfc-primary` or `--nbcfc-light` for link text; root §2 documents failing mode/foreground pairings.
6. Don't add entrance, scroll, or hover-lift motion; it adds movement and latency with no page task benefit.
7. Don't use border and shadow together on profile cards; it doubles the edge signal and violates the root depth policy.
8. Don't change shared header/footer, individual pastor pages, or any other route; that exceeds the approved unit and expands regression risk.

## 8. Responsive Behaviour

**Transition breakpoints:** 480px, 640px, 720px, 768px, 980px, 1024px, and 1280px. Reasons: 480/768 are this route's explicit content-padding steps; 640 is the fixed BackToTop control's size/position change; 720 is current Pastor CSS compact-type/social layout; 980 is current profile stack threshold; 1024 is the intended route profile-grid transition; 1280 is where the 1200px route content max-width caps. These values do not redefine the global `.container` or shell padding. **Review widths, not breakpoints:** 375px (phone baseline) and 1536px (wide viewport). No extra layout transition is assigned solely to either review width. At ≥1024px, use the 5/7 split only if both columns remain at least 280px wide; otherwise keep the stacked layout at that width and report a fit failure—do not invent another breakpoint. Note: current CSS stacks at ≤980px; proposed grid transition at 1024px is a page-design change and must pass the crop-preservation gate in §4.

| Page component | <1024px | ≥1024px |
|---|---|---|
| Masthead | Left-aligned, full column, H1 uses `display-2xl`; no centered hero | Same alignment and scale within 1200px container |
| Leadership section | One profile column; image then text; 48px section gap | Each profile uses 5/7-column split, with 24px grid gutter; 64px section gap |
| Portrait | Full available width with existing source, `object-fit: cover`, `object-position: 50% 25%`; Senior Pastors source is 1066×1600 (ratio 0.66625). Current measured baseline at 375×812: box `[28.1875, 498.921875, 318.625, 420]`, rendered source 318.625×478.236398px, crop L/R/T/B = 0/0/14.559099/43.677299px. No new aspect ratio or crop change. Founders source ratio remains unverified. | 5/12 grid column, same source and crop rules. Current measured baseline at 1280×900: box `[49.5, 579.953125, 507.09375, 761.109375]`, rendered source 507.09375×761.116323px, crop L/R/T/B ≈ 0/0/0.001737/0.005211px. Compare proposed geometry and visible source region against this baseline; if changed, implementation is blocked pending owner approval. |
| Social links | Wrap; each icon target ≥44×44px, ≥8px gap | Same target and gap; inline layout where it fits |
| Copy | Natural wrapping, no truncation; body fixed at 16–17px; max-width 68ch | Same type sizes and 68ch measure; no stretched line length |

**Shared route shell behavior (not a catalogue-only exemption).** `layout.tsx` renders Header above the outer `<main>`, Footer after page children, and fixed BackToTop and WebsiteFeedbackFab siblings after the scoped main/footer. Source-backed breakpoint/collapse facts and width-specific acceptance probes are also listed in [`pastors-route-component-states.md` §§1 and 3–9](pastors-route-component-states.md). These are specifications/tests to run, not proof of browser outcomes. Their source behavior remains authoritative; no shared-shell change is authorized:

| Component | Route-relevant responsive/collapsing behavior |
|---|---|
| Header / nav | `Header.css`: desktop nav at ≥1024px; mobile drawer below 1024px; Plan a Visit hidden at ≤1180px; Give hidden at ≤640px; header container max-width 1280px and 68px tall. Preserve those current boundaries; root §11.8 records the 1024–1180 overflow defect and sticky failure as unresolved, so route delta does not promise they work. |
| Search palette | Modal overlay is reachable from the header's Search button at every width where the button is rendered; source CSS sets the mobile palette layout at ≤640px, with modal-wide vertical scrolling and horizontally scrollable categories, while result-list max-height changes from 380px to 320px. Keep it within the viewport, retain internal scroll access, and prevent page-level horizontal overflow. Matrix rows and exact responsive probes are in `pastors-route-component-states.md` §§3–4; focus trap/return, focus-visible result/input treatment and focus-obscuration acceptance remain unresolved, so this is not complete route responsive approval. |
| ThemeSwitcher | Header instance is responsive with the header; drawer instance appears only while drawer is open. CSS changes padding/icon/label at ≤768 and hides the text label at ≤480. Source explicitly guarantees a 44px minimum target only at ≤480; wider target size is UNVERIFIED in `pastors-route-component-states.md` §6 and is not claimed here. |
| Footer links | Flex-wrap at every width; footer link min-height 32px at ≤768 and 24px above; container padding 12px at ≤480, 15px at 481–768, 20px above. Preserve natural wrapping, no horizontal scroll. These are current source facts, not an approval to redesign the shared footer. |
| BackToTop | Visibility toggles when `scrollY > 280`; 44×44 above 640 and 40×40 at ≤640. Fixed bottom/right offsets change at ≤640. It remains keyboard reachable only when visible per CSS visibility. Test focus not obscured by the header and adjacent fixed widgets. |
| WebsiteFeedbackFab Resources link | Hidden until `scrollY > 380`; vertical tab at ≥768, horizontal pill at ≤767; tablet size at 768–1023; placement changes at ≤640 to keep 12px separation from BackToTop. This current element is a Resources link, not a feedback form trigger. |
| Page profiles / images / copy / social anchors | Single-column image-then-copy below 1024; target 5/7 grid at ≥1024 subject to ≥280px per column; social anchors wrap and meet the stated route target floor; copy wraps without truncation. Image `src`/crop preservation is subject to §4's measured-box gate. |

The current page markup uses native `<img>` elements with a single `src` each and no `srcset` (see `src/pages/Pastors/Pastors.tsx`); do not add responsive source candidates in this task. Therefore no `sizes` attribute is required or specified: `sizes` only informs candidate selection when a `srcset` is present. CSS resizes the same source. No alternate crop/source candidates are authorized; if candidates are approved later, define and verify their `srcset`/`sizes` from measured rendered boxes and revalidate this delta.

No horizontal scrolling. Names, bios, and labels wrap and never truncate. The layout must remain intact at +30% text length. No motion is specified; if existing site-level motion affects this route, it must respect `prefers-reduced-motion` per root motion law.

## 9. Agent Prompt Guide

**Quick reference:** route `/about/pastors`; content source `src/pages/Pastors/Pastors.tsx`; exact order Senior Pastors → Founders; route content max-width 1200px; route-local inline padding 20/24/32/40px at the §5 breakpoints (not global `.container` padding); 12-column desktop split 5/7 at ≥1024px; 375px stack portrait then text; existing images/URLs/crop unchanged subject to measured source-region comparison and owner approval for any crop change; flat cards with root semantic tokens; both groups always visible.

Worked prompts:
1. “Implement the `/about/pastors` static profile sections from this delta. Preserve all text, source URLs, alt strings, anchor attributes, and group order. Remove the tab interaction; do not edit shared shell files.”
2. “At 375px and 1280px, verify the image order, 5/7 desktop split, exact text, links, no overflow, 44px social targets, and focus outlines. Do not alter copy or crop to resolve a visual problem.”
3. “Compare dark and light browser renders with the existing root tokens. Report measured contrast and any content/route regression; do not claim accessibility or performance checks that were not run.”

Iteration order: composition and spacing → portrait/name association and responsive wrapping → semantic surface/color tokens → type hierarchy → motion (none by default). Never trade copy fidelity, photo crop, or a11y for a composition shortcut.

Five likely drift errors: hidden tabbed group; altered copy or order; changed portrait URL or crop; new non-brand colors/gradients; shared-shell or other-route edits.

**G1 status:** page-specific design delta written; implementation has not started. `web-design-system` must issue PASS against the root nine-section contract and this delta before any component code is changed.

### Route-design G1 validator — current result

This table validates this named route only. It does not assert or imply a whole-site G1 PASS. State rows and responsive coverage for shared shell components are required because they are route-visible/reachable; catalogue-only components listed in §4 do not block. The redesign's binding image rule is no source, object-position, or visible-crop change; existing measured Senior Pastors geometry is the comparison baseline. Runtime comparison remains a G3 gate, not permission to crop.

| # | Route-scope check | Result | Evidence / exact closure |
|---:|---|---|---|
| 1 | Nine sections present; no unexplained N/A | **PASS** | Sections 1–9 present in required order. |
| 2 | Every route-used hex has semantic name and role; HSL representation | **BLOCK** | The contrast artifact now supplies a substantial source census and HSL representations for route text pairs. It explicitly excludes decorative/icon fills, borders, shadows, focus rings and hit-area boundaries from its text matrix; it also records source declarations whose effective colors depend on alpha/gradient compositing. §2 gives semantic target roles for route-owned content but cannot claim a complete route-wide role/HSL census for all shared-shell and non-text colors from the text-pair artifact alone. **Exact closure:** complete a source-backed role + source hex/RGBA + deterministic HSL inventory for every route-used paint, including the non-text/focus/border colors, without changing shared code or inventing values. |
| 3 | Nine neutral steps | **PASS** | Root §2 documents the owner-approved nine-step 50–950 mapping; it explicitly is documentation, not implemented custom properties. This route adds no neutral values. |
| 4 | Both modes authored independently | **PASS** | Route-owned target roles specify the independently authored dark/light tokens; the contrast artifact enumerates dark and light source foreground/surface pairings for its route text census, including shared components. The source uses independently authored `:root` and `.light` values, with no inversion. Check 2 still blocks complete semantic inventory and check 5 still blocks contrast completeness; neither is conflated with mode authoring. |
| 5 | Measured contrast beside every route text token | **BLOCK** | `pastors-route-contrast.md` provides reproducible WCAG source calculations for known opaque/immediate surfaces, but explicitly marks layered/raster/state-dependent cases UNMEASURED. Route-owned target failures have compliant roles specified in §2; current source violations remain implementation findings, not target approvals. Shared-shell examples still block: drawer Give white/raw-primary **4.14:1**; Search placeholder flat-surface diagnostics **2.68:1 dark / 2.20:1 light**, with actual alpha-panel composites UNMEASURED; header, menu and search-panel foregrounds over translucent/gradient backdrops are UNMEASURED. No rendered contrast screenshot/computed-style measurement was taken. **Exact closure:** scope approval for shared-shell contrast remediation, then measured target pairs for every route-visible text state on its actual rendered surface; retain no shared-code edits under this route-only authorization. |
| 6 | Type scale rows have size, line-height, tracking, weight, use | **PASS** | Each route-used scale row in §3 supplies all columns. |
| 7 | Body measure in `ch` | **PASS** | §3 states `max-width: 68ch`. |
| 8 | Complete applicable state rows for every route-inventory interactive component | **BLOCK** | The page-owned MySMI/social links and static profile groups have deterministic five-field targets in this delta, including the contrast-safe MySMI role. The state matrix gives five fields for shared route components but marks target behavior/value unresolved in Header/mega-menu focus and current semantics, Search trap/return and focus/results announcements, drawer target/focus/current states, ThemeSwitcher toggle semantics/target size, Footer visited/focus behavior, and fixed-widget focus/reduced-motion behavior. A source test row with UNRESOLVED is not an approved target row. **Exact closure:** owner-approved complete shared target rows, including tokens, behavior, ARIA and tests. This route authorization does not permit implementing shared-shell changes. |
| 9 | Spacing scale from one stated base | **PASS** | §5 identifies a 4px base and derived numeric scale; it correctly does not claim `--space-*` CSS variables exist. |
| 10 | Radius ladder defined | **PASS** | §5 refers to root ladder and §4 assigns card/control roles; no route-local radius change. |
| 11 | Named z-index ladder | **BLOCK** | The route uses shared header/search/drawer/fixed-widget layers. Root names semantic z-layers but its current validator records collisions between raw shared Header values (200/300/300/400/500) and the semantic modal/toast ordering; the route cannot claim a reconciled ladder. **Fix:** owner-approved reconciliation of the shared z-order, or a source-backed route-specific declaration showing no ambiguity. No restacking is authorized by this delta. |
| 12 | Authored shadow strings, not framework defaults | **PASS** | Route elevation is `none`; inherited root ladder provides explicit strings. |
| 13 | At least 8 Do and 8 Don't, each Don't with consequence | **PASS** | §7 contains eight of each, every Don't names a consequence. |
| 14 | Responsive behavior for the entire route inventory | **PASS — route; BLOCK — whole-site** | Route §8 records page and shared-shell collapse/overflow behavior; `pastors-route-component-states.md` §§1, 3–9 adds exact responsive widths and acceptance probes for Search, drawer, ThemeSwitcher, Footer, both fixed widgets, and page links/content. This passes G1 specification coverage; actual browser geometry/focus/overlap outcomes remain UNVERIFIED in that artifact and are G3 execution gates, not claimed as passing. Root whole-site responsive audit remains incomplete. |
| 15 | No ambiguity or contradictions | **BLOCK** | The route target explicitly forbids source, object-position and visible-crop changes, so unmeasured proposed geometry is a G3 comparison gate, not an open design choice; any changed crop is disallowed without owner authorization. Root §3 still records the fallback-metrics/`size-adjust` policy as an owner decision even though `next/font/google` leaves Next 15.5.7's `adjustFontFallback=true` default in effect and the build now passes. The root/shared z collision is counted separately at check 11. **Exact closure:** root owner decides whether the framework default is the accepted fallback-metrics policy or specifies another explicit policy. No crop change or implementation is authorized by this delta. |

**Current route verdict: BLOCK — 10/15 checks pass.** Checks **2, 5, 8, 11 and 15** fail; checks **1, 3, 4, 6, 7, 9, 10, 12, 13 and 14** pass. The contrast artifact is incorporated. It establishes source-backed dark/light text pairings and calculations for known immediate surfaces; it does not close the full all-paint semantic census, rendered alpha/raster contrasts, or shared component target-state gaps. The route-owned target does specify safe existing roles: Founders badge label `--nbcfc-primary-text` on the existing tint (**5.68:1 dark / 4.72:1 light**, recomputed by the artifact's method); MySMI action `--nbcfc-on-primary` on `--nbcfc-primary-dim` (**5.70:1**); plain `--text-primary` H1 on the page base, without route-owned gradient text/radial glow. These preserve exact content, URLs, image sources, alt text, and crop; they are target requirements, not claims that source code has been fixed. No shared-shell modification is approved. Remaining owner decisions: (2) complete route-wide role/HSL census for non-text, focus, borders and other omitted paints; (5, 8) authorize or decline a separate shared-shell design/code scope for its known Give failure, unmeasured layered text pairs and unresolved interaction targets; (11) reconcile the shared z-order ladder; (15) decide whether Next's default `adjustFontFallback=true` satisfies root's fallback-metrics/`size-adjust` requirement. The route G1 stays BLOCK until those spec-level gaps/decisions close. No rendered contrast-state screenshots or computed-style samples were taken; responsive/focus outcome tests also remain G3 gates. Authorization remains limited to page redesign: shared-shell changes and content/link/photo/crop changes are excluded. Root whole-site G1 remains separately **BLOCK — 7/15**; its recorded route result **8/15** predates this delta's added state, responsive and contrast evidence. No implementation has been assessed.

### Open owner decisions — exact G1 blockers

1. **Shared-shell authority (checks 5 and 8):** Do you authorize a separate shared-shell design/code scope for drawer Give (4.14:1), Search placeholder (2.68:1 / 2.20:1 nominal diagnostics; rendered composite unmeasured), other variable-surface contrast pairs and unresolved interaction targets? If not, route G1 remains BLOCK under the current prohibition.
2. **Route paint census (check 2):** Do you authorize a source-backed route-wide semantic role/HSL inventory for decorative fills, borders, focus rings and other non-text paints omitted from the contrast artifact? No new source values are proposed here.
3. **Shared z-order (check 11):** Do you approve reconciliation of the route-visible z-layer ladder with root semantic layers and Header's existing raw values, or should the collision remain open? No restacking is proposed.
4. **Fallback metrics (check 15):** Do you accept Next 15.5.7's default `adjustFontFallback=true` from the current `next/font/google` calls as satisfying the root's explicit fallback-metrics/`size-adjust` requirement, or specify an alternative policy? The now-successful build resolves the transient DNS failure only.
5. **Image gate (G3, not a design choice):** no crop change is authorized. During implementation verification compare source-coordinate crop at 375×812 and 1280×900 against §4; if it differs, stop and seek explicit owner approval before any crop change.

**Implementation statement (as of the original validator run):** no application component, TS/TSX, CSS, or runtime code had been changed or assessed; only this route design delta was edited, and no deployment was attempted.

**Superseded by the implementation record below.** Code for this route was written on 19 Nov 2026 on explicit owner direction, with route G1 still BLOCK. The validator result above stands as the specification-level verdict; it is not a PASS, and no deployment of this route has been made.

---

### Implementation record — post-G1 build (2026-11-19)

Owner direction on 18 Nov was to stop designing and ship the page, so the build proceeded with route G1 still **BLOCK** (checks 2, 5, 8, 11, 15). This section records what was built and what was measured. It does not change the validator result above and it does not claim G1 PASS.

**Files changed**

| File | Change |
|---|---|
| `src/pages/Pastors/Pastors.tsx` | Rewritten as a server component. `'use client'`, `useState`, `useEffect`, `framer-motion` and `AnimatePresence` removed. Two `<section>` groups in normal flow, `aria-labelledby="senior-pastors"` / `"founders"`, heading order h1 → h2 group → h3 name → h4 feature/SMI/socials. |
| `src/pages/Pastors/Pastors.css` | Rewritten. Route-local shell padding, masthead, group rhythm, flat card, inset group rule, two-column profile, 44×44 social targets, explicit focus ring. |

No shared-shell file, token, or other route was touched.

**Content parity — verified on the rendered production build, not in source**

Rendered at `localhost:3101` (new) and `localhost:3100` (current live page, with the Founders tab clicked):

- Every text node identical, in the same order: 16 strings, exact match including `’Heartbeat Woman’` and `women’s empowerment`.
- All 6 links identical: same `href`, `target="_blank"`, `rel="noopener noreferrer"`, same `aria-label` values (`Facebook`, `Instagram`, `YouTube`).
- Both image URLs and both `alt` strings identical.
- The only text reduced from two occurrences to one each is `Senior Pastors` and `Founders`: they appeared twice in the old page (tab button plus badge) and once now (group heading). No label was lost, only its duplicate.
- Group order unchanged: Senior Pastors, then Founders.

**Photo crop — measured against the pre-change geometry**

`object-fit: cover` and `object-position: 50% 25%` are unchanged on both images. Box ratios are held to the pre-change values:

| Viewport | Old box | New box | Ratio | Rendered overflow |
|---|---|---|---|---|
| 375×812 | 318.625 × 420 (0.75863) | 294 × 387.53 (0.75863) | identical | proportional (13.45 px top / 40.35 px bottom vs 14.56 / 43.68) |
| 768×1024 | stacked, same ratio | 255 × 336 in a 2fr/3fr card | identical | proportional |
| 1280×900 | 507.09 × 761.11 (0.66626) | 423.83 × 635.73 (0.66667) | identical within 0.06% | Senior: 0 px. Founders source is 1638×2048 so 2:3 crops 8% per side — the same crop the old desktop box applied. |

**Breakpoints** — 375 / 481 / 768 / 1024. The profile is stacked below 768, two-column from 768, and 5fr/7fr from 1024. The group rule is inset to the shell width via a background gradient, not a full-bleed border.

**Build and budget**

- `npx tsc --noEmit`: clean.
- `npm run build`: exit 0, all routes generated.
- `/about/pastors` first-load JS: **103 kB** (church budget < 120 kB).
- Console on production build load: **zero entries**. All four images loaded (`naturalWidth > 0`).

**Contrast — measured on the rendered page, both themes**

Computed from resolved styles and alpha-composited over the real surfaces (dark page `#121212`, dark card `#1a1a1a`, light page `#f5f5f5`, light card `#fafafa`):

| Element | Dark | Light |
|---|---|---|
| h1 / h2 group / h3 name | 18.73 / 18.73 / 17.40 | 15.96 / 15.96 / 16.67 |
| h1 accent | 7.59 | 5.23 |
| Masthead subtitle | 9.43 | 7.31 |
| Profile lead and copy | 9.00 | 7.49 |
| Feature heading / copy | 17.40 / 9.00 | 16.67 / 7.49 |
| SMI heading / copy | 14.09 / 7.70 | 14.42 / 6.90 |
| MySMI button label on `--nbcfc-primary-dim` | 5.70 | 5.70 |
| Social icon on `--nbcfc-primary-dim` | 5.70 | 5.70 |
| Group icon glyph in tint chip | 6.47 / 7.22 (founders) | **4.42** / 6.11 (founders) |

The one number under 4.5 is the Senior Pastors group icon glyph in light mode at **4.42:1**. It is a decorative, `aria-hidden` 18 px glyph inside a redundant heading row, so the applicable requirement is the 3:1 non-text threshold, which it clears. It is recorded rather than adjusted, because darkening it would require either a new colour literal or a per-theme tint change the contract does not currently authorise.

**Keyboard** — tabbed the full cycle on the built page. All six page links are reachable and every focused element resolves `outline-style: solid` (2 px `--nbcfc-primary`, 3 px offset; ring contrast 4.57:1 on the dark page, 3.75:1 on the light card). No element on this route traps or skips focus. The ring follows each control's own radius, so the 44 px social circles keep circular rings.

**Still not run, and not claimed**

Lighthouse, axe, screen-reader pairings, contrast scan outside the pairs above, `saveData` opt-out, 320 px reflow, +30% text expansion, and throttled-4G LCP/INP/CLS. The two Cloudinary images are 135,355 and 240,092 bytes; the second is `loading="lazy"` and below the fold.

---

### Revision 2 — editorial pass (2026-11-19)

Owner direction: stay off the current trend grammar that reads as machine-made. The tell is not a colour or a font, it is a signature — a rounded card around every block, a tinted circle behind every heading, an icon-plus-label-plus-one-line row, glass, bento, 3-D. Revision 1 still carried that signature. Revision 2 removes it.

**What was deleted**

| Removed | Why |
|---|---|
| The 16px card around each profile | A card per block is the single strongest template signal. Structure now comes from a hairline rule at each section marker and from type. |
| Tinted circle chips behind `Users` / `Award` | Decorative icon in a tint is the second strongest. The section label is now a 12px uppercase marker with a 28px teal rule, no glyph. |
| `Compass` / `Heart` icons on the two fact rows | They carried no information the label did not. The rows are now a ruled definition list. |
| `Tv` icon in the Supernatural Ministries block | Replaced by a 2px teal left rule and a typographic kicker. |
| Filled circles behind the social marks | The brand glyphs remain (they are brand marks, not decoration) at 20px in 44px hit areas, on the page surface. |

**What replaced it**

- The name is now a nameplate above the portrait at `clamp(1.9rem, 4.4vw, 3.25rem)`, tracking `-0.03em`, balanced wrapping. Hero is `clamp(2.75rem, 7.5vw, 5rem)` at `0.98` line-height.
- Section markers: full-width hairline, then a 12px/700 uppercase label at `0.16em` tracking in `--text-secondary`, with a 28px teal bar before it.
- Fact rows: `border-top` + `border-bottom` hairlines, label and copy on one baseline split 34/66 from 1024px, stacked below that.
- Portrait column `4.5fr / 7.5fr` from 1024px (385 × 578 at 1280), `2fr / 3fr` from 768px, stacked below. No radius on the photograph.
- Everything sits on `--bg-primary`; the card surface is gone from this route.

**Re-measured on the production build**

| Check | Result |
|---|---|
| `tsc --noEmit` / `npm run build` | clean / exit 0 |
| `/about/pastors` first-load JS | 103 kB (budget 120) |
| Console on load | zero entries |
| Copy, links, aria-labels, image URLs, alt, group order | identical to the live page (same 16 strings, same order) |
| Crop | boxes still 0.75863 stacked and 0.66667 from 1024; `cover` + `50% 25%` unchanged |
| Contrast, dark | every text pair 6.06:1 or better; button label on its fill 5.70 |
| Contrast, light | every text pair 5.23:1 or better; button label on its fill 5.70 |
| Keyboard | all six page links reachable, `outline-style: solid` on each; ring 2px `--nbcfc-primary` at 3px offset |

**Visible changes that are typographic, not content:** the group labels render uppercase via `text-transform` (the text is still `Senior Pastors` / `Founders`), and each name now sets above its portrait instead of beneath it. No word, link, href, `target`, `rel`, `aria-label`, image URL, `alt`, or group order changed.

### Verification record — 19 Nov 2026, production URL `www.nbcfc.co.za/about/pastors`

Run against the deployed build of commit `3bd6738`, plus the local production build for the one change made after it.

**Lighthouse 12 (mobile preset, simulated 4G: 1.6 Mbps, 150 ms RTT, 4× CPU)**

| Category | Score |
|---|---|
| Performance | 100 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

LCP 1,446 ms · CLS 0 · TBT 17 ms · FCP 1,221 ms. Accessibility audit failures: **0**. LCP element: `article.pastor-profile > div.pastor-profile__grid > div.pastor-profile__media > img.pastor-profile__image` (the senior portrait).

**Lighthouse 12 (desktop preset)** — 100 / 100 / 100 / 100. LCP 709 ms · CLS 0 · TBT 0 ms · FCP 279 ms. Accessibility failures: **0**.

**axe-core 4.11.0**, tags `wcag2a wcag2aa wcag21a wcag21aa wcag22aa best-practice`, injected over `puppeteer-core` + Chrome, four runs in isolated browser contexts (375 dark, 375 light, 1280 dark, 1280 light):

| Severity | Count |
|---|---|
| Critical | 0 |
| Serious | 0 |
| Moderate | 0 |
| Minor | 0 |

Zero violations and zero incomplete results in all four runs.

**Keyboard walkthrough (live)** — all six page links reachable in DOM order, `outline-style: solid` on each when focused.

**Real throttling, not simulated** (CDP, 375 × 812, 4× CPU throttling applied to the renderer, network actually shaped to 150 ms RTT / 1.6 Mbps down / 750 kbps up, cache disabled, cold load):

| Metric | Live (`3bd6738`) | Local build + `fetchPriority` |
|---|---|---|
| LCP | 3,448 ms | 3,044 ms |
| CLS | 0.00072 | 0.00072 |
| INP p98 | — | 56 ms |
| INP max | 80 ms | 80 ms |
| INP median | 16 ms | 16 ms |

INP decomposition on the slowest interaction: input delay 3.4 ms, processing 0.4 ms, presentation 52.2 ms. Nothing on this route executes long enough to block input.

**The two LCP numbers, and why they disagree.** Lighthouse reports 1,446 ms because it simulates 4G with a Lantern model that assumes full parallel connection use. Actual shaping at the same 4G profile reports 3,044 ms. The second number is the truthful one for a real phone on a real 1.6 Mbps link.

**What the remaining 544 ms is.** Two isolation runs, same profile, request interception only:

| Condition | LCP |
|---|---|
| As shipped | 3,044 ms |
| Founders photograph blocked | 2,744 ms |
| Founders photograph + light-theme logo blocked | 2,644 ms |
| Both logo PNGs blocked, founders left in | 2,788 ms |

The founders photograph is 235,092 bytes and starts at 1,029 ms — inside the LCP image's own download window — because Chrome's lazy-load threshold on a slow link fetches it early regardless of `fetchpriority="low"`. The header ships both `logo-white.png` (23 KB) and `logo-black.png` (22 KB) on every load; the second is `alt="" aria-hidden="true"` and only needed in light theme. Between them they take ~400 ms off LCP.

Even with both removed the floor is 2,644 ms: 103 kB of first-load JS and a 105,938-byte hero photograph do not fit a 2.5 s LCP on a 1.6 Mbps pipe. The lever that closes it is delivery width — the senior portrait is requested at `w_1200` and rendered at 372 × 490 CSS px on a 375 viewport. Dropping to `w_800` and adding the missing `q_auto,f_auto,w_1200,c_limit` to the founders URL are both URL changes and are held for owner approval.

**`fetchPriority` applied after the deploy, not yet shipped:** `high` on the senior portrait, `low` on the founders portrait. Measured effect on real throttling: 3,284 ms → 3,044 ms (−240 ms) on the same local build.

**Screen readers: NOT RUN.** No pairing was tested. VoiceOver + Safari was not attempted (VoiceOver output cannot be captured without a loopback audio device, and none is installed); NVDA + Chrome and JAWS + Chrome need a Windows host; TalkBack + Chrome needs an Android device. None of those exist on this machine. No claim is made for any of the three.

**Accessibility tree as substitute evidence** (CDP `Accessibility.getFullAXTree`, both 375 and 1280): heading outline is `h1 Our Pastors` → `h2 Senior Pastors` → `h2 Founders` → `h3` per profile → `h4` per sub-block, with **no skipped levels** at either width. Landmarks: `banner`, `main`, `contentinfo`, `navigation "Primary navigation"`, `region "SENIOR PASTORS"`, `region "FOUNDERS"`, `navigation "Footer links"`. Decorative light-theme logo carries `alt=""` and `aria-hidden="true"`; the named logo carries the full church name. Two known non-violations are recorded here rather than fixed, because fixing them means editing aria-labels: the senior and founders groups each expose a link named `Facebook` and one named `Instagram` with no group qualifier, and the section labels reach the tree uppercase via `text-transform` while the DOM text remains `Senior Pastors` / `Founders`.

Re-measured caveat carried forward: 320 px reflow and +30% text sizing were not re-run in this pass. Route G1 remains BLOCK 10/15 for the shared-shell rows.
