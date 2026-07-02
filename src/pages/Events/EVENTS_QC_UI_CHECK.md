# Events Page – UI Quality Check vs Website Page Look Guide

**Page:** `/events` (Events landing)  
**Reference:** BRAND_GUIDELINES.md, variables.css, Pastors/About Look Guide standards

---

## Summary

The Events page aligns with the Look Guide in several areas: **typography** (Montserrat for H1/section headings), **brand colors** via variables for primary/secondary and CTA gradient, **no icons**, **aria-labelledby** on sections, and **card image link** has `:focus-visible`. Gaps: **no scroll-margin-top** on sections (sticky header overlap when anchoring), **hardcoded colors** (rgba(69,135,135,…), #666, #555, #ccc, #000, white card background), **event card hover layout shift** (whileHover y: -6), **filter buttons and CTA buttons** missing explicit `:focus-visible`, **card CTA** not guaranteed 44px touch target in all cases, **body/secondary text** not explicitly set to Poppins in several places, and **empty/loading state** uses light-theme-only grays. Fixing the top 5 items will bring the page to full compliance.

---

## 1) Page and components

- **Route:** `/events`
- **Main components:**
  - **Header / Nav:** Site-wide (layout); not part of Events.jsx.
  - **Hero:** `.events__hero` — label, H1 “What’s Happening at NBCFC”, subtitle.
  - **Church News:** `.events__news` — badge, H2/H3, optional video iframe, body text.
  - **Upcoming Events:** `.events__upcoming` — H2, filter buttons (tablist), event grid.
  - **Event cards:** `.events__card` — image wrap (link), badge, date pill, title link, meta, location, CTA (Register/Learn more).
  - **February Calendar:** `.events__calendar-wrap` — H2, tagline, month header, list of dates.
  - **CTA block:** `.events__cta` — H2, description, two links (Join a Small Group, Support Our Mission).
- **Modals / forms / tables:** None.
- **Buttons:** Filter pills (`.events__filter-btn`), CTA links (`.events__cta-button`, `.events__card-cta`).

---

## 2) Comparison to Look Guide

- **Spacing:** Container max-width 1200px, padding 2rem; section margins (e.g. 3–4rem) and grid gap 1.75rem are consistent. ✓  
- **Typography:** Hero H1 and section headings use Montserrat ✓. Body/secondary (e.g. `.events__news-text`, `.events__card-meta`, `.events__calendar-tagline`, `.events__loading p`, `.events__empty p`) do not explicitly set Poppins — they inherit; Look Guide expects Poppins for secondary/body.
- **Colors:** Primary/secondary and CTA use variables ✓. **Issues:** `.events__card` uses `background: white` (ignores theme). `.events__video-description`, `.events__meta`, `.events__description`, `.events__loading p`, `.events__empty p` use `#666` / `#555` / `#ccc` instead of `var(--text-secondary)` / `var(--text-tertiary)`. Multiple uses of `rgba(69, 135, 135, …)` and `rgba(255,255,255,0.x)` instead of `var(--nbcfc-primary-tint)` / `var(--border-color)` where applicable. `.events__news-inner` border uses `rgba(255,255,255,0.1)` instead of `var(--border-color)`.
- **Buttons:** CTA buttons have `min-height: 48px` ✓. **Issues:** Filter buttons have no `:focus-visible`; CTA buttons have no explicit `:focus-visible`. `.events__card-cta` has `min-height: 44px` in one block but the detail-page block at end also defines `.events__card-cta`; ensure all card CTAs meet 44px. CTA primary/secondary use `transform: translateY(-2px)` on hover → layout shift.
- **Inputs:** N/A.
- **Layout responsiveness:** Breakpoints at 768px, 480px, 375px ✓. Grid and filters wrap; CTA stack on small screens ✓.
- **Accessibility:** Hero has `aria-label="Events"`. Sections have `aria-labelledby` and heading ids ✓. Filter has `role="tablist"` and `aria-label="Event categories"`; buttons have `aria-selected` ✓. **Issues:** No `scroll-margin-top` on sections — anchor links (e.g. `/events#upcoming-events-heading`) can place content under sticky header. Filter buttons and CTA links need visible focus (e.g. `:focus-visible`). Card title and “Register”/“Learn more” links are not uniquely labelled (e.g. `aria-label` per event).
- **Layout shift:** **Blocker-level:** Event card uses `whileHover={{ y: -6 }}` → card moves up 6px and causes reflow. CTA buttons use `transform: translateY(-2px)` on hover. Card image uses `transform: scale(1.05)` on hover (contained, acceptable). Cause: Framer `y` and CSS `transform` on hover.
- **Consistency:** No icons ✓. Card background and several text colors are hardcoded and don’t follow theme variables; some rgba teal should use `--nbcfc-primary-tint` / `--nbcfc-primary-border`.

---

## 3) Findings (table-like bullets)

- **1 · High ·** Sections (e.g. `.events__upcoming`, `.events__news`, `.events__calendar-wrap`, `.events__cta`) · Expected: Scroll into view with space for sticky header (e.g. 5rem). · Actual: No `scroll-margin-top`; anchors like `/events#upcoming-events-heading` can hide content under header. · Steps: With sticky header, open `/events#upcoming-events-heading` or link to “Upcoming Events”. · Fix: Add `scroll-margin-top: 5rem` to main sections (e.g. `[id="upcoming-events-heading"]`, `[id="church-news-heading"]`, `[id="calendar-heading"]` or their parent sections).

- **2 · High ·** `.events__card` (Events.css) · Expected: Card background respects theme (e.g. `var(--card-bg)`). · Actual: `background: white`; breaks dark theme. · Steps: View Events page in dark theme. · Fix: `background: var(--card-bg);`.

- **3 · Medium ·** EventCard `motion.article` – `whileHover={{ y: -6 }}` (Events.jsx) · Expected: No layout shift on hover (Look Guide). · Actual: Card moves up 6px; content below reflows. · Steps: Hover an event card. · Fix: Remove `whileHover={{ y: -6 }}` or use non-shift effect (e.g. box-shadow only in CSS).

- **4 · Medium ·** `.events__filter-btn` (Events.css) · Expected: Visible keyboard focus (Look Guide / WCAG). · Actual: No `:focus-visible` styles. · Steps: Tab to filter buttons. · Fix: Add `.events__filter-btn:focus-visible { outline: 2px solid var(--nbcfc-primary); outline-offset: 2px; }`.

- **5 · Medium ·** `.events__cta-button` (Events.css) · Expected: Visible keyboard focus. · Actual: No `:focus-visible`. · Steps: Tab to “Join a Small Group” / “Support Our Mission”. · Fix: Add `:focus-visible` with outline (and avoid overriding with `outline: none` without replacement).

- **6 · Medium ·** `.events__cta-button--primary:hover`, `.events__cta-button--secondary:hover` (Events.css) · Expected: No layout shift on hover. · Actual: `transform: translateY(-2px)` shifts buttons. · Steps: Hover CTA buttons. · Fix: Remove translateY or use box-shadow/scale that doesn’t affect layout (e.g. subtle shadow only).

- **7 · Medium ·** `.events__calendar-month` (Events.css) · Expected: Use theme variable for primary tint. · Actual: `background: rgba(69, 135, 135, 0.15)`. · Steps: Inspect. · Fix: `background: var(--nbcfc-primary-tint);`.

- **8 · Medium ·** `.events__card`, `.events__card:hover` (Events.css) · Expected: Border/shadow use variables. · Actual: `border: 1px solid rgba(69, 135, 135, 0.1)`, `box-shadow: 0 20px 40px rgba(69, 135, 135, 0.15)`. · Steps: Inspect. · Fix: Use `var(--nbcfc-primary-border)` and a variable or consistent rgba for shadow if desired.

- **9 · Low ·** `.events__video-description`, `.events__meta`, `.events__description`, `.events__loading p`, `.events__empty p` (Events.css) · Expected: Text color from theme. · Actual: `#666`, `#555`, `#ccc`. · Steps: View in dark theme. · Fix: Use `var(--text-secondary)` / `var(--text-tertiary)`.

- **10 · Low ·** `.events__news-inner`, `.events__calendar` borders (Events.css) · Expected: Use theme border. · Actual: `border: 1px solid rgba(255,255,255,0.1)`. · Steps: Inspect. · Fix: `border-color: var(--border-color);`.

- **11 · Low ·** Body/secondary text (Events.css) · Expected: Poppins for secondary/body (BRAND_GUIDELINES). · Actual: Several body classes don’t set `font-family: 'Poppins', sans-serif`. · Steps: Check .events__news-text, .events__card-meta, .events__calendar-tagline, .events__cta-description. · Fix: Add `font-family: 'Poppins', sans-serif;` to body/secondary text classes.

- **12 · Low ·** Event card “Register” / “Learn more” and card title link (Events.jsx) · Expected: Each link distinguishable for assistive tech. · Actual: Repeated “Learn more” / “Register” and event names without per-card `aria-label`. · Steps: Screen reader navigation. · Fix: e.g. `aria-label={\`${ctaText}: ${ev.name}\`}` on card CTA; title link can stay as is or get aria-label with event name.

---

## 4) Layout shift summary

| Element | Cause | Fix |
|--------|--------|-----|
| Event card | `whileHover={{ y: -6 }}` (Framer) | Remove or replace with shadow-only effect |
| CTA buttons | `transform: translateY(-2px)` on hover | Remove or use box-shadow only |
| Card image | `transform: scale(1.05)` on hover | Contained in card; acceptable |

---

## 5) Top 5 fixes first

**1. Add scroll-margin-top to sections (High)**  
**Where:** Events.css — sections that have id’d headings or are link targets.  
**Fix:** Prevent content from sitting under sticky header when using anchor links.

```css
.events__news,
.events__upcoming,
.events__calendar-wrap,
.events__cta {
  scroll-margin-top: 5rem;
}
```

**2. Card background theme (High)**  
**Where:** Events.css — `.events__card`.  
**Fix:** Use theme variable so cards respect dark/light mode.

```css
.events__card {
  background: var(--card-bg);
  /* keep existing border-radius, overflow, etc. */
}
```

**3. Remove event card hover layout shift (Medium)**  
**Where:** Events.jsx — `EventCard` motion.article.  
**Fix:** Remove `y: -6` so hover doesn’t move layout.

```jsx
<motion.article
  className="events__card"
  variants={hoverLift}
  initial="initial"
  animate="animate"
  transition={{ delay: index * 0.05 }}
>
```
(Remove `whileHover={{ y: -6 }}`. Rely on `.events__card:hover` for shadow/border in CSS.)

**4. Focus-visible for filter and CTA buttons (Medium)**  
**Where:** Events.css — `.events__filter-btn`, `.events__cta-button`.  
**Fix:** Visible focus ring for keyboard users.

```css
.events__filter-btn:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}

.events__cta-button:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.9);
  outline-offset: 2px;
}
.events__cta-button--primary:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}
```

**5. Replace hardcoded teal and borders with variables (Medium)**  
**Where:** Events.css — calendar month background, card border/shadow.  
**Fix:** Use design tokens for consistency and theme.

```css
.events__calendar-month {
  background: var(--nbcfc-primary-tint);
  /* ... */
}
.events__card {
  border: 1px solid var(--nbcfc-primary-border);
}
.events__card:hover {
  box-shadow: 0 20px 40px rgba(69, 135, 135, 0.15); /* or add --nbcfc-card-shadow-hover if you introduce it */
  border-color: var(--nbcfc-primary);
}
```

---

## Optional code snippets

**Snippet 1 – Scroll-margin (Fix 1)**  
Add near the top of Events.css after `.events__container`:

```css
.events__news,
.events__upcoming,
.events__calendar-wrap,
.events__cta {
  scroll-margin-top: 5rem;
}
```

**Snippet 2 – Card background (Fix 2)**  
In Events.css, update `.events__card`:

```css
.events__card {
  background: var(--card-bg);
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 1px solid var(--nbcfc-primary-border);
}
```

**Snippet 3 – Card hover without shift (Fix 3)**  
In Events.jsx, EventCard:

```jsx
<motion.article
  className="events__card"
  variants={hoverLift}
  initial="initial"
  animate="animate"
  transition={{ delay: index * 0.05 }}
>
```

**Snippet 4 – Body text Poppins (Low)**  
In Events.css, add to body/secondary classes:

```css
.events__news-text,
.events__card-meta,
.events__card-location,
.events__calendar-tagline,
.events__calendar-sub,
.events__cta-description {
  font-family: 'Poppins', sans-serif;
}
```

**Snippet 5 – Theme colors for loading/empty (Low)**  
Replace hardcoded grays:

```css
.events__loading p,
.events__empty p {
  color: var(--text-secondary);
}
.events__empty {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
}
```

---

## Optional follow-ups

- Add unique `aria-label` for each event card CTA (e.g. “Register for Marriage Night”).
- Consider 44px min-height for filter buttons on touch devices.
- Introduce a `--nbcfc-card-shadow-hover` (or similar) in variables.css and use it for card hover shadow to avoid repeated rgba.
- Ensure `.events__card-cta` is consistently at least 44px in all breakpoints (currently 40px in one 480px rule).
