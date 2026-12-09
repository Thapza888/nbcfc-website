# About Page – UI Quality Check vs Website Page Look Guide

**Page:** `/about` (About landing)  
**Reference:** BRAND_GUIDELINES.md, variables.css, Look Guide standards

---

## Summary

The About page aligns well with the Look Guide: typography (Montserrat/Poppins), brand colors, no icons, and timeline nav with focus states. Remaining gaps are **touch targets for CTA buttons**, **hardcoded teal in timeline nav**, and **timeline nav title font** (secondary vs primary). Fixing the top 3 items will bring the page to full compliance.

---

## Bullet checks (10–20)

- **Spacing**
  - Section margins (4rem) and container padding (2rem → 1.5rem → 1rem by breakpoint) are consistent with other sections.
  - Mission grid gap 2rem; leadership and values grids 2rem; reduced to 1.5rem on smaller breakpoints ✓.

- **Typography**
  - H1 (`.about__title`) uses Montserrat and `var(--nbcfc-primary)` ✓.
  - Section titles (`.about__section-title`) use Montserrat and brand primary ✓.
  - Body and descriptions use `var(--text-secondary)` and inherit Poppins ✓.
  - **Note:** Timeline nav title “About” uses Montserrat; brand says “Poppins for secondary headings” — consider Poppins for this UI heading.

- **Colors**
  - Headings and accents use `var(--nbcfc-primary)` / `var(--nbcfc-secondary)` ✓.
  - **Issue:** Timeline nav uses hardcoded `#458787` in several places (active link, hover, focus-visible, title) instead of `var(--nbcfc-primary)` — limits theme consistency.

- **Buttons / CTAs**
  - CTA buttons have hover (translateY -2px) and `:focus-visible` outline ✓.
  - **Issue:** No explicit `min-height: 44px` (or equivalent) on `.about__cta-button` — touch target may fall short on small viewports or when font-size is reduced.

- **Alignment**
  - Section titles and CTA block are centered; mission 2×2 grid and leadership 3-column grid align with container ✓.
  - Timeline nav is fixed right and only shows after hero ✓.

- **Responsiveness**
  - Breakpoints at 768px, 480px, 375px; hero and sections scale appropriately ✓.
  - Timeline nav hidden below 1024px ✓.
  - Leadership grid: 3 → 2 → 1 columns; CTA buttons stack on small screens ✓.

- **Accessibility**
  - Timeline nav has `aria-label="About page sections"` and `aria-hidden="true"` on the line ✓.
  - CTA links and timeline nav buttons have `:focus-visible` ✓.
  - Hero and leader images have appropriate `alt` ✓.
  - **Optional:** Add `aria-label` to CTA links (e.g. “Visit this Sunday”, “Start Growth Track”) for extra clarity.

- **Layout shift**
  - CTA and value/leader cards use small hover transforms (translateY -2px, scale 1.02) — acceptable; no large shift ✓.

- **Brand**
  - No icons on the About page ✓.
  - Only approved brand colors used in content; timeline nav is the only place using hardcoded hex ✓.

- **Scroll / nav**
  - Sections have `scroll-margin-top: 5rem` for sticky header ✓.
  - Timeline nav appears only when past hero ✓.

---

## Top 3 highest priority issues + suggested fixes

### 1. **CTA buttons: ensure 44px minimum touch target (Accessibility)**

**Location:** `.about__cta-button` in About.css.  
**Expected:** Interactive controls meet minimum touch target (e.g. 44×44px) per Look Guide / WCAG.  
**Actual:** Only `padding: 1rem 2rem` (and on mobile `0.9rem 1.5rem`); no explicit `min-height`.  
**Suggested fix:** Add a minimum height so the target is always at least 44px:

```css
.about__cta-button {
  /* existing styles */
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
```

Adjust padding if needed so text stays vertically centered. On mobile, keep `min-height: 44px` (and flex centering) so stacked buttons remain easy to tap.

---

### 2. **Timeline nav: use CSS variables instead of hardcoded teal (Consistency)**

**Location:** About.css — `.about-timeline-nav__title`, `.about-timeline-nav__link--active`, `.about-timeline-nav__link:hover`, `.about-timeline-nav__link:focus-visible` use `#458787`.  
**Expected:** Use design tokens so the nav respects theme and future color changes.  
**Actual:** Hardcoded `#458787`.  
**Suggested fix:** Replace with `var(--nbcfc-primary)` everywhere in the timeline nav:

- `.about-timeline-nav__title` → `color: var(--nbcfc-primary);`
- `.about-timeline-nav__link--active` and `:hover` → `color: var(--nbcfc-primary);`
- `.about-timeline-nav__link:focus-visible` → `outline: 2px solid var(--nbcfc-primary);`

Light theme overrides already use `var(--nbcfc-primary)` or `#458787`; after the change, ensure `.light` rules also use the variable if they still reference hex.

---

### 3. **Timeline nav title: use Poppins for “About” (Brand typography)**

**Location:** `.about-timeline-nav__title` in About.css (currently Montserrat).  
**Expected:** BRAND_GUIDELINES — “Poppins for secondary headings and body text.” The “About” label is a secondary/UI heading, not a main page heading.  
**Actual:** `font-family: 'Montserrat', sans-serif`.  
**Suggested fix:** Use Poppins for the timeline nav title so it matches “secondary headings”:

```css
.about-timeline-nav__title {
  font-family: 'Poppins', sans-serif;
  /* keep existing size, weight, color */
}
```

---

## Optional follow-ups

- Add `aria-label` to the two CTA links for screen reader clarity.
- Confirm all interactive elements (e.g. any future “Back to top” or service-time links) have visible `:focus-visible` and meet touch target size where applicable.
