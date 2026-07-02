# Sermons Page – UI Quality Check vs Website Page Look Guide

**Page:** `/sermons` (Sermons landing)  
**Reference:** BRAND_GUIDELINES.md, variables.css, About/Events Look Guide standards

---

## Summary

The Sermons page uses **Montserrat** for H1 and section titles and **Poppins** for body in many places, and uses **brand variables** for primary/secondary in several spots. It has **major gaps**: **BRAND_GUIDELINES state “NO icons on pages”** but the Sermons page uses Lucide icons throughout (Search, Filter, Play, Calendar, User, Youtube, ExternalLink, etc.); **controls and cards use hardcoded light backgrounds** (white, #2a2a2a, #666, #e9ecef, #f8f9fa) that break or duplicate theme; **no scroll-margin-top** on sections so anchor links (e.g. `#latest-sermons`) sit under the sticky header; **search and filter inputs** use `outline: none` on `:focus` with no `:focus-visible` replacement; **hover layout shift** on YouTube/featured cards (`y: -4`) and on series/CTA buttons (`translateY(-2px)`); **buttons/links** lack explicit `:focus-visible` and min 44px touch targets in places. Fixing the top 5 items will bring the page toward full compliance; the icon rule is a brand decision that may require product approval to relax or an alternative text-only design.

---

## 1) Page name / route and main components

- **Route:** `/sermons`
- **Main components:**
  - **Header / Nav:** Site-wide (layout); not part of Sermons.jsx.
  - **Hero:** `.sermons__hero` — background image, overlay, H1 “Experience EPIC Teaching”, subtitle, stats (48+ Sermons, 6 Series, Weekly).
  - **Controls:** `.sermons__controls` — search bar (input + Search icon), filter group (Filter icon + series select), sort select.
  - **Current Series:** `.sermons__current-series` — card with badge, title “Supernatural Power”, description, meta, “Watch Latest” / “View Playlist” buttons, series image with play overlay.
  - **YouTube section:** `#latest-sermons`, `.sermons__youtube-section` — “Latest Sermons” header, grid of YouTube cards (thumbnail, play overlay, duration, title, description, date/views), “View All Sermons on YouTube” link.
  - **Featured section:** `.sermons__featured-section` — “Featured Messages” header, grid of featured cards (image, play overlay, duration, series/date, title, speaker, description, “Watch Now” + YouTube icon button).
  - **CTA:** `.sermons__cta` — “Join Us This Sunday”, description, “Service Times” / “Find Us” buttons.
- **Modals / forms / tables:** None. Search is a single input; filters are two `<select>`s.
- **Buttons / links:** Hero (none), series buttons, CTA buttons, YouTube cards (clickable div), featured card “Watch Now” and YouTube icon link, “View All Sermons on YouTube” link.

---

## 2) Findings (table-like bullets)

- **Blocker · Icons on page (BRAND_GUIDELINES violation)**  
  **Location:** Sermons.jsx — Lucide icons used: `Search`, `Filter`, `Play`, `Calendar`, `User`, `Clock`, `Youtube`, `ExternalLink`, `Star`, `Heart` (imported; Star/Heart may be unused). BRAND_GUIDELINES: “Icons: NO icons on pages (clean, text-only design preferred).”  
  **Expected:** No icons; text-only UI.  
  **Actual:** Icons in search bar, filter group, series buttons, CTA, YouTube cards, featured cards, play overlays.  
  **Steps:** Open /sermons and inspect.  
  **Fix:** Remove icon components and rely on text/labels (e.g. “Search”, “Filter”, “Watch”, “Play”) or get explicit approval to keep icons; if kept, ensure they are decorative (aria-hidden) or have accessible names where actionable.

- **High · Sections lack scroll-margin-top**  
  **Location:** `.sermons__hero`, `.sermons__controls`, `.sermons__current-series`, `.sermons__youtube-section` (id="latest-sermons"), `.sermons__featured-section`, `.sermons__cta` — none have `scroll-margin-top`.  
  **Expected:** Anchor links (e.g. from “Watch Latest” to #latest-sermons) scroll content into view with space for sticky header (e.g. 5rem).  
  **Actual:** Target section can sit under the header.  
  **Steps:** Click “Watch Latest” or open /sermons#latest-sermons.  
  **Fix:** Add `scroll-margin-top: 5rem` to these sections (or a common class).

- **High · Controls and cards use hardcoded light backgrounds**  
  **Location:** Sermons.css — `.sermons__controls { background: white }`; `.sermons__series-card`, `.sermons__youtube-card`, `.sermons__featured-card { background: white }`; `.sermons__search-input` background/border `#f8f9fa`, `#e9ecef`; `.sermons__loading`, `.sermons__error` use `#666`, `#f8f9fa`, `#e9ecef`. Dark block at end uses `prefers-color-scheme: dark` and hardcodes `#2a2a2a`, `#3a3a3a`, `#444`.  
  **Expected:** Use theme variables (e.g. `var(--bg-secondary)`, `var(--card-bg)`, `var(--text-secondary)`, `var(--input-bg)`, `var(--border-color)`) so light/dark and future theme work.  
  **Actual:** Light-only and hardcoded hex.  
  **Steps:** View page in dark theme (or with .dark on root).  
  **Fix:** Replace with variables; remove or adapt `prefers-color-scheme` to use same variables.

- **High · Search and filter inputs remove focus outline without replacement**  
  **Location:** `.sermons__search-input:focus { outline: none; … }`, `.sermons__filter-select:focus { outline: none }`.  
  **Expected:** Keyboard users get a visible focus ring (e.g. `:focus-visible` with outline or box-shadow).  
  **Actual:** No visible focus indicator when tabbing.  
  **Steps:** Tab to search input and filter selects.  
  **Fix:** Add `.sermons__search-input:focus-visible`, `.sermons__filter-select:focus-visible { outline: 2px solid var(--nbcfc-primary); outline-offset: 2px; }` (and keep or adjust existing focus border/shadow so it doesn’t rely only on :focus).

- **Medium · Hover layout shift on cards and buttons**  
  **Location:** Sermons.jsx — YouTube card `whileHover={{ scale: 1.02, y: -4 }}`; featured card `whileHover={{ scale: 1.02, y: -4 }}`. Sermons.css — `.sermons__series-btn--primary:hover`, `--secondary:hover`, `.sermons__youtube-link:hover`, `.sermons__cta-btn--primary:hover`, `--secondary:hover` use `transform: translateY(-2px)`.  
  **Expected:** No layout shift on hover (Look Guide).  
  **Actual:** Cards move up 4px; buttons move up 2px; content below reflows.  
  **Steps:** Hover a sermon card or any of the above buttons/links.  
  **Fix:** Remove `y: -4` from Framer whileHover; remove `translateY(-2px)` from button/link hovers and use box-shadow or color change instead.

- **Medium · Buttons and key links missing :focus-visible**  
  **Location:** `.sermons__series-btn`, `.sermons__cta-btn`, `.sermons__youtube-link`, `.sermons__featured-btn`, `.sermons__featured-favorite` — no `:focus-visible` styles.  
  **Expected:** All interactive elements have a visible focus ring for keyboard users.  
  **Actual:** Focus not clearly visible.  
  **Steps:** Tab through series buttons, CTA, “View All Sermons”, featured “Watch Now” and YouTube icon.  
  **Fix:** Add `:focus-visible { outline: 2px solid var(--nbcfc-primary); outline-offset: 2px; }` (or white outline on dark CTA) for each.

- **Medium · CTA primary button text contrast**  
  **Location:** `.sermons__cta-btn--primary { background: white; color: #000000; }`.  
  **Expected:** Text on white meets contrast and works in both themes.  
  **Actual:** #000 is fine on white; if CTA block is ever themed, a variable (e.g. `var(--text-primary)` with a dark value when on white) is safer.  
  **Steps:** View CTA in light/dark.  
  **Fix:** Consider `color: #1a1a1a` or a “text on light” variable for consistency with Our Story CTA fix.

- **Medium · YouTube/featured card content uses hardcoded white text**  
  **Location:** `.sermons__youtube-title { color: #ffffff }`, `.sermons__featured-title { color: #ffffff }`, `.sermons__youtube-description` rgba(255,255,255,0.8). Cards have `background: white` (or #2a2a2a in dark).  
  **Expected:** Card text uses theme variables so it works when card background uses variables.  
  **Actual:** White text on white card in light theme would be invisible; dark override gives dark card.  
  **Steps:** With cards using var(--card-bg), ensure title/description use var(--text-primary) / var(--text-secondary).  
  **Fix:** Use `var(--text-primary)` and `var(--text-secondary)` for card text when card background is theme-aware.

- **Medium · Hero and sections missing accessibility attributes**  
  **Location:** Hero section has no `aria-label`; sections (controls, current-series, youtube, featured, cta) have no `aria-labelledby` or `aria-label` tying to headings.  
  **Expected:** Landmarks have accessible names (Look Guide / WCAG).  
  **Actual:** Hero and some sections are not explicitly named for assistive tech.  
  **Steps:** Navigate with screen reader.  
  **Fix:** Add e.g. `aria-label="Sermons"` to hero; add `aria-labelledby` to sections with existing H2s (e.g. id on section title, aria-labelledby pointing to it).

- **Medium · Search input has no accessible label**  
  **Location:** Search input has only `placeholder="Search sermons, speakers, or topics..."`.  
  **Expected:** Form inputs have a visible or programmatic label (label element or aria-label).  
  **Actual:** No `<label>` or `aria-label`.  
  **Steps:** Screen reader or “click label to focus” test.  
  **Fix:** Add `<label for="sermons-search" class="visually-hidden">Search sermons, speakers, or topics</label>` and `id="sermons-search"` on input, or `aria-label="Search sermons, speakers, or topics"` on input.

- **Low · Touch targets not guaranteed 44px**  
  **Location:** `.sermons__series-btn`, `.sermons__cta-btn` use padding only; `.sermons__featured-favorite` is 40×40px.  
  **Expected:** Interactive controls meet ~44px min touch target (Look Guide / WCAG).  
  **Actual:** May fall short on small viewports or with large padding.  
  **Steps:** Check on touch device or with zoom.  
  **Fix:** Add `min-height: 44px` (and `display: inline-flex; align-items: center`) to buttons; make featured favorite at least 44×44px.

- **Low · Hero stats use hardcoded teal rgba**  
  **Location:** `.sermons__stat { background: rgba(69, 135, 135, 0.1); border: 2px solid rgba(69, 135, 135, 0.2); }`.  
  **Expected:** Use design tokens.  
  **Actual:** Hardcoded rgba.  
  **Fix:** Use `var(--nbcfc-primary-tint)` and `var(--nbcfc-primary-border)` if available, or keep for brand consistency and document.

- **Low · Loading and error states use light-theme-only colors**  
  **Location:** `.sermons__loading { color: #666 }`, `.sermons__error { color: #666; background: #f8f9fa; border: #e9ecef }`.  
  **Expected:** Theme-aware text and background.  
  **Actual:** Gray on light only.  
  **Fix:** Use `var(--text-secondary)`, `var(--bg-secondary)`, `var(--border-color)`.

- **Low · YouTube card is clickable div without keyboard support**  
  **Location:** YouTube card uses `onClick` and `style={{ cursor: 'pointer' }}` on a div; no `tabIndex` or `onKeyDown`.  
  **Expected:** Clickable custom controls are focusable and activatable by keyboard (Enter/Space).  
  **Actual:** Not focusable by default.  
  **Steps:** Tab through page; card is skipped.  
  **Fix:** Add `tabIndex={0}`, `role="button"`, `onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleVideoClick(video); } }}`, and `aria-label` describing the action (e.g. “Play: {video.title}`).

---

## 3) Layout shift summary

| Element | Cause | Fix |
|--------|--------|-----|
| YouTube card | `whileHover={{ scale: 1.02, y: -4 }}` (Framer) | Remove `y: -4` or use shadow-only effect |
| Featured card | `whileHover={{ scale: 1.02, y: -4 }}` (Framer) | Same |
| Series buttons | `transform: translateY(-2px)` on hover | Remove; use box-shadow |
| CTA buttons | `transform: translateY(-2px)` on hover | Remove; use box-shadow |
| YouTube “View All” link | `transform: translateY(-2px)` on hover | Remove; use box-shadow |
| Image scale on card hover | `transform: scale(1.05)` / `scale(1.03)` | Contained in overflow; acceptable |

---

## 4) Top 5 fixes first

1. **Scroll-margin for anchor targets (High)**  
   Add `scroll-margin-top: 5rem` to `.sermons__hero`, `.sermons__controls`, `.sermons__current-series`, `.sermons__youtube-section`, `.sermons__featured-section`, `.sermons__cta` so “Watch Latest” and direct links to `#latest-sermons` don’t hide content under the sticky header.

2. **Theme variables for controls and cards (High)**  
   Replace `background: white` on controls and cards with `var(--bg-secondary)` or `var(--card-bg)`; replace search/loading/error colors with `var(--text-secondary)`, `var(--input-bg)`, `var(--border-color)`; align dark overrides with the same variables instead of hardcoded hex.

3. **Focus visibility on inputs (High)**  
   Add `.sermons__search-input:focus-visible` and `.sermons__filter-select:focus-visible` with a visible outline (e.g. `outline: 2px solid var(--nbcfc-primary); outline-offset: 2px`) and avoid relying on `outline: none` alone for keyboard focus.

4. **Remove hover layout shift (Medium)**  
   Remove `y: -4` from YouTube and featured card `whileHover` in Sermons.jsx; remove `transform: translateY(-2px)` from series buttons, CTA buttons, and YouTube link hovers in Sermons.css; use box-shadow or color change for hover feedback.

5. **Focus visibility on buttons and links (Medium)**  
   Add `:focus-visible` with a clear outline for `.sermons__series-btn`, `.sermons__cta-btn`, `.sermons__youtube-link`, `.sermons__featured-btn`, `.sermons__featured-favorite` so keyboard users can see focus.

**Note:** Icons are a **Blocker** per BRAND_GUIDELINES. Resolving this requires either removing icons (text-only) or getting an exception; the fixes above do not change icon usage.

---

## 5) Optional: code snippets for fixes

**Fix 1 – Scroll-margin (Sermons.css):**

```css
.sermons__hero,
.sermons__controls,
.sermons__current-series,
.sermons__youtube-section,
.sermons__featured-section,
.sermons__cta {
  scroll-margin-top: 5rem;
}
```

**Fix 2 – Theme variables for controls and cards (Sermons.css):**

```css
.sermons__controls {
  background: var(--bg-secondary);
  /* keep rest */
}

.sermons__series-card,
.sermons__youtube-card,
.sermons__featured-card {
  background: var(--card-bg);
  /* or var(--bg-secondary) */
}

.sermons__search-input {
  background: var(--input-bg);
  border-color: var(--input-border);
  color: var(--text-primary);
}

.sermons__loading { color: var(--text-secondary); }
.sermons__error {
  background: var(--bg-secondary);
  color: var(--text-secondary);
  border-color: var(--border-color);
}
```

**Fix 3 – Focus-visible on inputs (Sermons.css):**

```css
.sermons__search-input:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}

.sermons__filter-select:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}
```
(Keep or refine existing :focus border/box-shadow so it doesn’t conflict.)

**Fix 4 – Remove layout shift (Sermons.jsx and Sermons.css):**

In Sermons.jsx, change:
```jsx
whileHover={{ scale: 1.02, y: -4 }}
```
to:
```jsx
whileHover={{ scale: 1.02 }}
```
for both YouTube and featured cards.

In Sermons.css, remove `transform: translateY(-2px)` from:
- `.sermons__series-btn--primary:hover`, `.sermons__series-btn--secondary:hover`
- `.sermons__youtube-link:hover`
- `.sermons__cta-btn--primary:hover`, `.sermons__cta-btn--secondary:hover`

Add non-shift hover feedback, e.g.:
```css
.sermons__series-btn--primary:hover {
  background: var(--nbcfc-secondary);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}
```

**Fix 5 – Focus-visible on buttons/links (Sermons.css):**

```css
.sermons__series-btn:focus-visible,
.sermons__youtube-link:focus-visible,
.sermons__featured-btn:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}

.sermons__cta-btn:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.9);
  outline-offset: 2px;
}

.sermons__featured-favorite:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}
```

---

**End of Sermons QC / UI Check**
