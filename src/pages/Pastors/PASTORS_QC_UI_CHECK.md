# Pastors Page – UI Quality Check vs Website Page Look Guide

**Page:** `/about/pastors` (Our Pastors landing)  
**Reference:** BRAND_GUIDELINES.md, variables.css, About/Visit Look Guide standards

---

## Summary

The Pastors page matches the Look Guide in typography (Montserrat for H1/section titles, Poppins for body/labels), brand colors via variables, no icons, and good accessibility on social links (min-height 44px, `:focus-visible`). Gaps: **no scroll-margin-top** on sections (sticky header overlap), **hardcoded teal in rgba()**, **ministry “Learn more” touch target** not enforced, **ministry card hover layout shift** (y: -6px), and optional **aria-label** improvements. Fixing the top 5 items will bring the page to full compliance.

---

## Findings (checklist)

- **Spacing**
  - Section padding (4rem 1.5rem 5rem) and container max-width (1200px) are consistent.
  - Pastor cards gap 4rem; ministry grid gap 1.5rem; reduced on 480px ✓.
  - Hero padding 6rem 1.5rem 4rem; 900px: 5rem 1rem 3rem; 480px: section padding 2.5rem 1rem ✓.

- **Typography**
  - Hero H1 (`.pastors-page__hero-title`) uses Montserrat and `var(--text-primary)` ✓.
  - Section titles (`.pastor-section__title`, `.ministry-section__title`) use Montserrat ✓.
  - Labels and body use Poppins and `var(--text-secondary)` / `var(--nbcfc-primary)` ✓.
  - Quote uses Poppins; author uses `var(--nbcfc-primary)` ✓.

- **Colors**
  - Headings and accents use `var(--nbcfc-primary)` ✓.
  - **Issue:** `.pastor-card__title` background, `.pastor-card__social-link:hover`, and `.ministry-card:hover` use hardcoded `rgba(69, 135, 135, …)` instead of a theme variable — limits future theme consistency.

- **Buttons / CTAs / Links**
  - Social links (`.pastor-card__social-link`) have `min-height: 44px`, `:focus-visible` ✓.
  - **Issue:** Ministry “Learn more” (`.ministry-card__link`) has no `min-height` or padding to guarantee 44px touch target; it’s text-only.

- **Inputs**
  - N/A (no forms on this page).

- **Layout responsiveness**
  - Breakpoints: 900px (pastor card stacks, hero tweaks), 480px (section padding, single-column ministry grid) ✓.
  - No 375px-specific rules; other pages use 375px for small phones — optional improvement.

- **Accessibility**
  - Sections have `id` and `aria-labelledby` ✓.
  - Hero has `aria-label="Our Pastors"` ✓.
  - Social links have `aria-label={social.platform}` (e.g. “facebook”) — could be “Open Facebook profile” for clarity (optional).
  - **Issue:** Sections `#pastors` and `#ministries` have no `scroll-margin-top`; when linked (e.g. `/about/pastors#ministries`) content can sit under the sticky header.
  - **Issue:** Ministry “Learn more” links are repeated 4× with no distinguishing `aria-label` (e.g. “Learn more about Supernatural Ministry International”).

- **Layout shift**
  - Pastor card image `whileHover={{ scale: 1.02 }}` — small, acceptable ✓.
  - Social link `whileHover={{ scale: 1.05 }}` — minor; padding keeps shift small ✓.
  - **Issue:** Ministry card `whileHover={{ y: -6 }}` moves the card up 6px and causes visible layout shift and reflow of content below.

- **Consistency**
  - No icons on the page ✓.
  - Font and color usage align with BRAND_GUIDELINES ✓.
  - Hardcoded rgba(69, 135, 135, …) should use variables where possible for consistency with other pages.

---

## Findings (table-like bullets)

| # | Severity | Location | Expected | Actual | Steps to reproduce | Suggested fix |
|---|----------|----------|----------|--------|--------------------|---------------|
| 1 | **High** | `#pastors`, `#ministries` (Pastors.css) | Sections scroll into view with space for sticky header (e.g. 5rem). | No `scroll-margin-top`; anchored links can place content under header. | Open `/about/pastors#ministries` or `#pastors` with sticky header. | Add `scroll-margin-top: 5rem` to `.pastor-section` and `.ministry-section` (or `section[id]` on this page). |
| 2 | **Medium** | `.pastor-card__title`, `.pastor-card__social-link:hover`, `.ministry-card:hover` (Pastors.css) | Use theme variables for primary color and tints. | Hardcoded `rgba(69, 135, 135, 0.15)` and `rgba(69, 135, 135, 0.4)`. | Inspect styles. | Use a CSS variable for primary-with-opacity (e.g. add to variables.css) or keep rgba but document; prefer `var(--nbcfc-primary)` where no alpha needed. |
| 3 | **Medium** | `.ministry-card__link` (Pastors.css) | Interactive link meets ~44px touch target (Look Guide / WCAG). | No min-height or padding; touch target can be small. | Tap “Learn more” on mobile. | Add `min-height: 44px`, `display: inline-flex`, `align-items: center`, and padding so the link is at least 44px tall. |
| 4 | **Medium** | MinistrySection.jsx – `.ministry-card` motion | No layout shift on hover. | `whileHover={{ y: -6 }}` moves card up and causes reflow. | Hover a ministry card. | Remove `y: -6` or replace with a non-layout-shift effect (e.g. subtle box-shadow or border-color only). |
| 5 | **Low** | MinistrySection.jsx – “Learn more” `<a>` | Each link is distinguishable for assistive tech. | Four “Learn more” links with no unique `aria-label`. | Navigate with screen reader. | Add `aria-label={`Learn more about ${ministry.title}`}` to each link. |
| 6 | **Low** | PastorCard.jsx – social link `aria-label` | Clear action (e.g. “Open Facebook”). | `aria-label={social.platform}` (e.g. “facebook”). | Screen reader. | Use e.g. `aria-label={`Open ${social.label}`}` or “Visit our Facebook”. |
| 7 | **Low** | Pastors.css – small viewports | Alignment with other pages’ breakpoints. | No 375px media query. | Resize to 375px. | Optional: add 375px rules for hero/section padding if needed. |

---

## Top 5 fixes first

1. **Add scroll-margin-top to sections (High)**  
   **Where:** Pastors.css – `.pastor-section` and `.ministry-section`.  
   **Fix:** So anchored links don’t hide content under the sticky header.

```css
.pastor-section,
.ministry-section {
  scroll-margin-top: 5rem;
}
```

2. **Replace hardcoded rgba with theme (Medium)**  
   **Where:** Pastors.css – pastor card title background, social link hover, ministry card hover.  
   **Fix:** Use a variable for primary tint (e.g. in variables.css add `--nbcfc-primary-tint: rgba(69, 135, 135, 0.15);` and use it), or leave rgba but ensure only primary is used for consistency.

```css
/* In variables.css add if desired: */
:root {
  --nbcfc-primary-tint: rgba(69, 135, 135, 0.15);
  --nbcfc-primary-border: rgba(69, 135, 135, 0.4);
}

/* In Pastors.css: */
.pastor-card__title {
  background: var(--nbcfc-primary-tint, rgba(69, 135, 135, 0.15));
}
.pastor-card__social-link:hover {
  background: var(--nbcfc-primary-tint, rgba(69, 135, 135, 0.15));
}
.ministry-card:hover {
  border-color: var(--nbcfc-primary-border, rgba(69, 135, 135, 0.4));
}
```

3. **Ministry “Learn more” touch target (Medium)**  
   **Where:** Pastors.css – `.ministry-card__link`.  
   **Fix:** Ensure at least 44px height and visible hit area.

```css
.ministry-card__link {
  /* existing styles */
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.5rem 0; /* or padding that keeps text centered */
}
```

4. **Remove ministry card hover layout shift (Medium)**  
   **Where:** MinistrySection.jsx – `motion.div` with `whileHover={{ y: -6 }}`.  
   **Fix:** Remove `y: -6` or use an effect that doesn’t move layout (e.g. box-shadow).

```jsx
// Remove whileHover or use:
whileHover={{ boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}
// And rely on CSS .ministry-card:hover for border/shadow.
```

5. **Unique aria-labels for “Learn more” (Low)**  
   **Where:** MinistrySection.jsx – `<a href="/about" className="ministry-card__link">`.  
   **Fix:** Make each link identifiable.

```jsx
<a href="/about" className="ministry-card__link" aria-label={`Learn more about ${ministry.title}`}>
  Learn more
</a>
```

---

## Optional code snippets

**Snippet 1 – Scroll-margin (Top fix #1)**  
In `Pastors.css`, after the section block definitions (e.g. after `.ministry-section__grid`), add:

```css
.pastor-section,
.ministry-section {
  scroll-margin-top: 5rem;
}
```

**Snippet 2 – Ministry link touch target (Top fix #3)**  
In `Pastors.css`, update `.ministry-card__link`:

```css
.ministry-card__link {
  font-family: 'Poppins', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--nbcfc-primary);
  text-decoration: none;
  transition: color 0.2s;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
```

**Snippet 3 – Ministry card hover without shift (Top fix #4)**  
In `MinistrySection.jsx`, remove `whileHover` from the card or change to shadow-only:

```jsx
<motion.div
  key={ministry.id}
  className="ministry-card"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
>
```

---

## Optional follow-ups

- Add 375px media query for hero/section padding if small-phone layout needs tuning.
- Improve social link `aria-label` to “Open Facebook” / “Visit our Instagram” etc.
- If you add a CTA button (e.g. “Contact our pastors”), give it `min-height: 44px` and `:focus-visible` like the About page CTAs.
