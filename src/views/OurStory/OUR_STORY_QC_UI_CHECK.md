# Our Story Page – UI Quality Check vs Website Page Look Guide

**Page:** `/story` (Our Story) — rendered via App Router `src/app/about/story/page.tsx` or equivalent Our Story route  
**Reference:** BRAND_GUIDELINES.md, variables.css, About/Events Look Guide standards

---

## Summary

The Our Story page aligns with the Look Guide in several areas: **typography** (Montserrat for H1 and section headings, Poppins for body), **brand colors** via variables for primary/secondary and CTAs, **no icons**, **scroll-margin-top** on all main sections for sticky header, and **touch targets** (44px/48px) on hero, Statement of Faith button, and CTA buttons. Gaps: **hardcoded colors** (#fff, #111, rgba, #161616) instead of theme variables, **narrative section** has no heading or aria-label after title removal (accessibility), **hover layout shift** (translateY(-2px) on buttons), **pillar/timeline** borders and shadows use raw rgba, and **timeline card** focus-within has no focusable children. Fixing the top 5 items will bring the page to full compliance.

---

## 1) Page name / route and main components

- **Route:** Our Story (project uses Next.js App Router; Our Story component is used by the story route).
- **Main components:**
  - **Header / Navigation:** Global (layout); not part of Our Story component.
  - **Hero:** `.our-story__hero` — full-bleed image, overlay, H1 “New Beginnings Christian Family Church”, two buttons (Learn More, Join Us).
  - **Content sections:** Vision (`.our-story__vision`) with pillars grid; Mission (`.our-story__mission`) with statement + Statement of Faith CTA; Narrative (`.our-story__narrative`) — body paragraphs only; Timeline (`.our-story__timeline-wrap`) — “Our Journey” heading + list of timeline cards with image + year + title + description; CTA (`.our-story__cta`) — “Join Us This Sunday” with two buttons.
  - **Buttons:** Hero primary/secondary, Statement of Faith button, CTA primary/secondary. No forms, modals, or tables.
  - **Cards:** Vision pillars (non-interactive), Timeline cards (image + content; non-interactive).

---

## 2) Findings (table-like bullets)

- **Blocker · Narrative section has no heading or aria-label**  
  **Location:** `OurStory.jsx` — `<motion.section id="our-story" className="our-story__block our-story__narrative">` with only `<div className="our-story__narrative-body">` and paragraphs.  
  **Expected:** Per Look Guide / WCAG, sections should have a heading or aria-label for screen readers.  
  **Actual:** The section title was removed; there is no `<h2>` and no `aria-label` / `aria-labelledby`.  
  **Steps:** Open Our Story, use “Learn More” (anchor to #our-story) or navigate to the narrative block; inspect with screen reader.  
  **Fix:** Add `aria-label="Our story"` to the section, or restore a visually hidden `<h2>` (e.g. “Our Story”) for accessibility.

- **High · Hardcoded colors instead of theme variables**  
  **Location:** OurStory.css — hero content `color: #fff`; hero overlay `rgba(0,0,0,0.45)` / `rgba(0,0,0,0.65)`; hero buttons `#fff`, focus `rgba(255,255,255,0.9)`, secondary border/hover `rgba(255,255,255,…)`; pillar border `rgba(0, 0, 0, 0.06)`, pillar hover shadow `rgba(0, 0, 0, 0.06)`; timeline card fallback `#161616`; timeline year `color: #fff`; CTA primary `color: #111`; CTA secondary border/hover `rgba(255,255,255,…)`; statement btn `color: #fff`, focus outline `rgba(255, 255, 255, 0.9)`.  
  **Expected:** Look Guide / BRAND_GUIDELINES — use design tokens so theme (dark/light) and future changes are consistent.  
  **Actual:** Multiple hex and rgba values that ignore `--text-primary`, `--bg-secondary`, `--border-color`, etc.  
  **Steps:** View page in dark theme; switch to light theme (if available) and see inconsistent contrast/colors.  
  **Fix:** Replace with variables (e.g. hero text `var(--text-primary)` or keep #fff only where hero is always on dark overlay; CTA primary text `var(--text-primary)`; pillar border `var(--border-color)` or theme-aware token; timeline card use `var(--bg-secondary)` without hardcoded fallback).

- **High · Hover layout shift on buttons**  
  **Location:** OurStory.css — `.our-story__hero-btn--primary:hover`, `.our-story__statement-btn:hover`, `.our-story__cta-btn--primary:hover` use `transform: translateY(-2px)`.  
  **Expected:** Look Guide — avoid layout shift on hover/click so content below does not reflow.  
  **Actual:** Buttons move up 2px on hover; content below shifts.  
  **Steps:** Hover hero “Learn More”, Statement of Faith button, or CTA “Plan Your Visit”.  
  **Fix:** Remove `translateY(-2px)` and use non-layout-shifting feedback (e.g. `box-shadow` change only), or reserve transform for non-reflow cases.

- **Medium · Timeline cards have no focusable content but use :focus-within**  
  **Location:** OurStory.css — `.our-story__timeline-card:focus-within { outline: … }`. Timeline cards are `<div>`s with no `<a>`, `<button>`, or focusable element.  
  **Expected:** Focus styles apply to interactive elements; non-interactive cards don’t need :focus-within.  
  **Actual:** :focus-within never triggers; rule is redundant.  
  **Steps:** Tab through the page; no focus ring appears on timeline cards.  
  **Fix:** Remove `.our-story__timeline-card:focus-within` or add a focusable element (e.g. “Read more” link) if cards become interactive.

- **Medium · Hero image and timeline images have empty alt**  
  **Location:** OurStory.jsx — hero `<motion.img … alt="" />`, timeline `<img … alt="" />`.  
  **Expected:** Decorative images may use alt=""; hero image often benefits from a short descriptive alt for context (e.g. “NBCFC church community or gathering”).  
  **Actual:** All use alt="".  
  **Steps:** Use screen reader on hero and timeline; no description for hero.  
  **Fix:** Set hero image to a short descriptive alt (e.g. “NBCFC church community”); keep timeline images as alt="" if purely decorative.

- **Low · “Our Journey” timeline heading lacks accent styling**  
  **Location:** OurStory.css — `.our-story__timeline-heading` has no left border/accent. Vision and Mission use `.our-story__block-title--accent` (border-left + padding).  
  **Expected:** Consistency with other section headings on the same page.  
  **Actual:** “Our Journey” looks plainer than “Our Vision” / “Our Mission”.  
  **Steps:** Compare Vision, Mission, and Our Journey headings visually.  
  **Fix:** Add same accent class or duplicate accent styles to `.our-story__timeline-heading` (e.g. `padding-left: 1rem; border-left: 4px solid var(--nbcfc-primary);`).

- **Low · Pillar border and shadow in light theme**  
  **Location:** OurStory.css — `.our-story__pillar` border `rgba(0, 0, 0, 0.06)`, hover shadow `rgba(0, 0, 0, 0.06)`.  
  **Expected:** Theme-aware borders/shadows so they work on light background.  
  **Actual:** Dark-theme-centric values; on light theme may be too faint or inconsistent.  
  **Steps:** If light theme is used, view Vision pillars.  
  **Fix:** Use `var(--border-color)` for border and a theme-aware shadow or variable.

- **Low · CTA section has no id for deep linking**  
  **Location:** OurStory.jsx — `<motion.section className="our-story__cta">` has no `id`.  
  **Expected:** Optional but useful for “Jump to Join Us” or analytics.  
  **Actual:** No id.  
  **Fix:** Add e.g. `id="join-us"` if you want anchor links to this block.

---

## 3) Layout shift summary

- **Hero primary, Statement of Faith button, CTA primary:** `translateY(-2px)` on hover causes a small vertical reflow (content below moves). **Cause:** `transform: translateY(-2px)` in CSS.  
- **Timeline card image:** `.our-story__timeline-card:hover .our-story__timeline-image { transform: scale(1.03); }` — image scales inside a clipped container; no layout shift.  
- **Pillar hover:** Only border and box-shadow change; no transform — no layout shift.

---

## 4) Top 5 fixes first

1. **Narrative section accessibility (Blocker)**  
   Add `aria-label="Our story"` to the narrative `<motion.section id="our-story" …>` (or a visually hidden H2). Ensures the section is announced and “Learn More” anchor target is meaningful.

2. **Replace hardcoded colors with variables (High)**  
   In OurStory.css, replace at least: CTA primary text `#111` → `var(--text-primary)`; timeline card background fallback → `var(--bg-secondary)` only; pillar border → `var(--border-color)`; hero/CTA/statement button focus outline consider `var(--nbcfc-primary)` where appropriate. Leave #fff on hero/CTA if design intentionally keeps those blocks always “on dark”.

3. **Remove or replace hover layout shift (High)**  
   Remove `transform: translateY(-2px)` from `.our-story__hero-btn--primary:hover`, `.our-story__statement-btn:hover`, `.our-story__cta-btn--primary:hover`. Add a hover effect that doesn’t move layout (e.g. stronger `box-shadow`).

4. **Hero image alt (Medium)**  
   Give the hero image a short descriptive `alt` (e.g. “NBCFC church community or gathering”) in OurStory.jsx; keep timeline image alts as "" if decorative.

5. **Timeline card :focus-within (Medium)**  
   Remove the `.our-story__timeline-card:focus-within` rule from OurStory.css, or add a focusable element (e.g. link) inside each card and keep the rule.

---

## 5) Optional: code snippets for fixes

**Fix 1 – Narrative section aria-label (OurStory.jsx):**

```jsx
<motion.section
  id="our-story"
  className="our-story__block our-story__narrative"
  variants={fadeInUp}
  initial="initial"
  animate="animate"
  aria-label="Our story"
>
  <div className="our-story__narrative-body">
```

**Fix 2 – CTA primary text and theme-aware pillar (OurStory.css):**

```css
.our-story__cta-btn--primary {
  background: #fff;
  color: var(--text-primary);
}
```

```css
.our-story__pillar {
  /* existing ... */
  border: 1px solid var(--border-color);
}
.our-story__pillar:hover {
  border-color: var(--nbcfc-primary);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06); /* or define --card-shadow if available */
}
```

**Fix 3 – Remove hover layout shift (OurStory.css):**

```css
.our-story__hero-btn--primary:hover {
  background: var(--nbcfc-secondary);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}
.our-story__statement-btn:hover {
  background: var(--nbcfc-secondary);
  border-color: var(--nbcfc-secondary);
  color: #fff;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}
.our-story__cta-btn--primary:hover {
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
}
```

Remove the `transform: translateY(-2px);` from these three hover rules.

**Fix 4 – Hero image alt (OurStory.jsx):**

```jsx
<motion.img
  src={HERO_IMAGE}
  alt="NBCFC church community"
  className="our-story__hero-image"
  ...
/>
```

**Fix 5 – Remove redundant focus-within (OurStory.css):**

Delete the block:

```css
.our-story__timeline-card:focus-within {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}
```

---

**End of Our Story QC / UI Check**
