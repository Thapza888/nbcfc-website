# About Page – UI Quality Check vs Website Page Look Guide

**Page:** `/about` (About landing)  
**Reference:** BRAND_GUIDELINES.md, variables.css, global.css, Elevation-style standards

---

## Summary

The About page has solid structure and responsive breakpoints but has **brand guideline violations** (icons), **missing accessibility focus states**, **hardcoded colors** that ignore theme, and **layout shift on hover** in a few places. Fixing the top 3 issues will align the page with the Look Guide and improve accessibility and consistency.

---

## Bullet checks (10–20)

- **Spacing**
  - Section margins (4rem / 3rem / 2.5rem by breakpoint) are consistent; no obvious grid violations.
  - Container uses both `about__container` and `container`; global `.container` padding can override local padding (same issue as header).
  - CTA section padding (4rem 2rem) is generous; mobile (2.5rem 1.5rem) is adequate.

- **Typography**
  - H1 (`.about__title`) uses Montserrat and `var(--nbcfc-primary)` ✓.
  - Section titles (`.about__section-title`) use Montserrat and `var(--nbcfc-primary)` ✓.
  - Body/paragraphs inherit Poppins from global ✓.
  - Pillars intro and mission description use hardcoded `#666` / `#555` instead of `var(--text-secondary)` – not theme-aware.

- **Colors**
  - Primary/secondary brand colors used correctly for headings and accents ✓.
  - **Issue:** `.about__pillars-intro`, `.about__mission-description`, `.about__value-description`, `.about__history-text p`, `.about__service-time span`, `.about__stat p` use `#666` / `#555` – fail in dark theme and bypass design tokens.
  - **Issue:** `.about__value-card`, `.about__leader-card`, `.about__stat` use `background: white` – only overridden in `prefers-color-scheme: dark`; theme toggle (`.light`) is not reflected, so light/dark toggle can show wrong card background.
  - CTA primary button uses `color: #000000` – could use a semantic variable for consistency.

- **Buttons / CTAs**
  - CTA buttons have hover (scale/translateY) ✓.
  - **Issue:** No `:focus-visible` styles on `.about__cta-button` – keyboard users get no visible focus.
  - Buttons are `<a>` tags; min height and padding are reasonable for touch (e.g. 1rem 2rem).

- **Alignment**
  - Section titles and CTA are centered ✓.
  - Mission content grid and history grid align correctly; stacked on small screens ✓.

- **Responsiveness**
  - Breakpoints at 768px, 480px, 375px ✓.
  - Hero height scales (70vh → 65vh → 60vh → 55vh) ✓.
  - Values grid: 768px uses `repeat(2, 1fr)` – can feel tight on narrow tablets; 480px single column ✓.
  - CTA buttons stack on small mobile ✓.

- **Accessibility**
  - **Issue:** No focus-visible on CTA links or any interactive element in About.css.
  - **Issue:** Culture pillar cards use Lucide icons (Heart, Users, Star, etc.) – **BRAND_GUIDELINES: "NO icons on pages"**.
  - Hero image has appropriate `alt`; leader images have `alt={leader.name}` ✓.
  - Section structure (sections, h1, h2, h3) is logical for headings hierarchy ✓.

- **Consistency / Layout shift**
  - **Issue:** `.about__service-time:hover { transform: translateX(5px) }` causes horizontal layout shift.
  - **Issue:** Value cards use `whileHover={{ scale: 1.05, y: -5 }}` – vertical shift; consider reducing or matching other pages (e.g. Growth Track cards).
  - Leader cards `whileHover={{ scale: 1.02 }}` is subtle and acceptable.

- **Other**
  - **Issue:** Page uses global class `container` on `.about__container` – global padding can override; recommend using only `about__container` and local padding for full control (same pattern as Header).

---

## Top 3 highest priority issues + suggested fixes

### 1. **Icons on page (Brand violation – High)**  
**Location:** Culture Pillars section – each pillar uses a Lucide icon (Heart, Users, Star, Smile, Lightbulb, Rocket).  
**Guide:** BRAND_GUIDELINES.md – "Icons: NO icons on pages (clean, text-only design preferred)".  
**Suggested fix:**  
- Remove the icon column/circle from each pillar card in `About.jsx` (remove `about__value-icon` block and the `IconComponent` usage).  
- Optionally replace with a short text label or verse only, or a small decorative element that is not an icon (e.g. a colored bar or initial) if you want a visual anchor without using icons.

### 2. **No focus-visible on interactive elements (Accessibility – High)**  
**Location:** CTA buttons (`.about__cta-button`), and any other links/clickable areas on the About page.  
**Expected:** Visible focus ring when navigating with keyboard (e.g. Tab).  
**Actual:** No `.about__cta-button:focus-visible` (or equivalent) in About.css.  
**Suggested fix:** In `About.css`, add:

```css
.about__cta-button:focus-visible {
  outline: 2px solid white;
  outline-offset: 3px;
}
.about .light .about__cta-button:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 3px;
}
```

Also add `:focus-visible` for `.about__service-time` if it becomes a link/button, or remove hover transform to avoid layout shift.

### 3. **Hardcoded grays and white backgrounds (Theme / consistency – Medium–High)**  
**Location:** Multiple classes in About.css: `#666`, `#555`, `background: white` on cards/stats.  
**Expected:** Use CSS variables (e.g. `var(--text-secondary)`, `var(--card-bg)`) so light/dark and theme toggle behave correctly.  
**Actual:** Body/secondary text and card backgrounds are hardcoded; dark mode is only handled via `prefers-color-scheme`, not `.light` class.  
**Suggested fix:**  
- Replace `#666` / `#555` with `var(--text-secondary)` (and `var(--text-tertiary)` where appropriate).  
- Replace `background: white` on `.about__value-card`, `.about__leader-card`, `.about__stat` with `background: var(--card-bg)`.  
- Ensure CTA and any other theme-dependent UI use variables so the theme switcher (e.g. `.light`) applies consistently across the About page.

---

## Optional next steps

- Remove the `container` class from `.about__container` in About.jsx and rely on `about__container` padding only (mirror Header fix).  
- Reduce or remove `.about__service-time:hover { transform: translateX(5px) }` to prevent layout shift; keep a non-shifting hover effect (e.g. background only).  
- Slightly reduce value-card hover lift (e.g. `y: -2` or scale only) to align with other pages and reduce layout shift.
