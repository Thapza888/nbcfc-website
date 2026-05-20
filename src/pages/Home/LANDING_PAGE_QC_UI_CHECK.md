# Landing Page (Home) – QA + UI Check vs Website Page Look Guide

**Page:** `/` (Landing / Home)  
**Reference:** BRAND_GUIDELINES.md, variables.css, About/Events/Sermons Look Guide standards

---

## Summary

The landing page is built from six sections: **Hero**, **Experience**, **WorshipShowcase**, **Connect**, **Ministries**, and **GetInvolved**. It aligns with the Look Guide in several areas: **typography** (Montserrat for H1/H2, Poppins for body in most sections), **brand colors** via variables in many places, **responsive breakpoints**, and **Hero** has `:focus-visible` on buttons. Gaps: **Experience uses Lucide icons** (BRAND_GUIDELINES: "NO icons on pages"), **no scroll-margin-top** on any landing section (sticky header can cover content when anchoring), **multiple layout shifts on hover** (Hero/Experience/Connect/GetInvolved/WorshipShowcase buttons and cards use `translateY(-2px)` or Framer `y`/`scale`), **missing `:focus-visible`** on Connect, GetInvolved, WorshipShowcase, and Experience CTAs, **hardcoded colors** (rgba teal, #ffffff, #1a1a1a) instead of variables in several components, and **Ministries cards** use `href="#"`. Fixing the top 5 items will bring the page much closer to Look Guide compliance and improve accessibility and consistency.

---

## 1) Page and components

- **Route:** `/` (root; renders `Home` from `src/pages/Home/Home.jsx`)
- **Main components:**
  - **Header / Nav:** Site-wide (layout); not part of Home.jsx
  - **Hero:** `.hero` — video background, H1 "Welcome to NBCFC", subtitle, description, two CTA buttons (Watch the Sermon, Learn About Us)
  - **Experience:** `.experience` — H2 "Find Your Place at NBCFC", feature pills (Encounter God, Live in Freedom, etc.), four experience cards (Small Groups, Growth Track, Events, New Here?), CTA block (Find a Location, Contact Us)
  - **WorshipShowcase:** `.worship-showcase` — "NBCFC Worship" header, music showcase card, album stats, Browse Albums / Listen Now / View All Albums buttons
  - **Connect:** `.connect` — "New Sermon Series" header, banner with "NEW / SERMON SERIES", Watch Now / Join This Sunday buttons
  - **Ministries:** `.ministries` — "Get Involved" header, grid of six ministry cards (Dream Team, NBCFC Cares, etc.)
  - **GetInvolved:** `.get-involved` — "Next Gen Programs" header, three cards (NBCFC Kids, 418 Youth, Stay Connected), social links, "Follow Our Journey" CTA with Instagram/Facebook/YouTube
- **Modals / forms / tables:** None
- **Buttons / links:** Hero (2), Experience (feature pills, 4 card links, 2 CTA), WorshipShowcase (3 buttons), Connect (2), Ministries (6 card links), GetInvolved (card links, social links, 3 social buttons)

---

## 2) Findings (table-like bullets)

- **1 · High ·** Experience section (Experience.jsx) · **Expected:** Look Guide / BRAND_GUIDELINES — "NO icons on pages (clean, text-only design preferred)". · **Actual:** Section uses Lucide icons: ArrowRight, Users, Zap, Calendar, Heart, Star, Shield, Globe in feature pills and on every experience card. · **Steps:** View landing page; scroll to "Find Your Place at NBCFC". · **Fix:** Remove icon column from experience cards and icon from feature pills; use text-only labels or a small non-icon visual (e.g. colored bar or initial) if needed.

- **2 · High ·** All landing sections (`.hero`, `.experience`, `.worship-showcase`, `.connect`, `.ministries`, `.get-involved`) · **Expected:** Scroll into view with space for sticky header (e.g. 5rem) when using anchor links. · **Actual:** No `scroll-margin-top` on any section; in-page or nav anchor links can place content under the sticky header. · **Steps:** With sticky header, use nav or a link that targets an id on the page (if any) or add anchors and test. · **Fix:** Add `scroll-margin-top: 5rem` to `.hero`, `.experience`, `.worship-showcase`, `.connect`, `.ministries`, `.get-involved` (e.g. in Home.css or each component’s CSS).

- **3 · High ·** Connect section (Connect.css) · **Expected:** Visible keyboard focus on interactive elements (Look Guide / WCAG). · **Actual:** `.sermon-btn` has no `:focus-visible` styles. · **Steps:** Tab to "Watch Now" or "Join This Sunday". · **Fix:** Add `.sermon-btn:focus-visible { outline: 2px solid var(--nbcfc-primary); outline-offset: 2px; }` (and for `.sermon-btn.primary` / `.secondary` adjust outline color if needed for contrast).

- **4 · High ·** GetInvolved section (GetInvolved.css) · **Expected:** Visible keyboard focus on card links and social buttons. · **Actual:** `.get-involved__card-link`, `.social-link`, `.social-btn` have no `:focus-visible`. · **Steps:** Tab through "Learn more", WhatsApp/Chat/Pastoral, Follow on Instagram/Facebook/YouTube. · **Fix:** Add `:focus-visible` with outline (e.g. 2px solid var(--nbcfc-primary), outline-offset 2px) for `.get-involved__card-link`, `.social-link`, `.social-btn`.

- **5 · Medium ·** Hero (Hero.jsx / Hero.css) · **Expected:** No layout shift on hover (Look Guide). · **Actual:** `.hero__button` uses `whileHover={{ scale: 1.05, y: -2 }}` and CSS `transform: translateY(-2px)` on hover; buttons move and cause reflow. · **Steps:** Hover "Watch the Sermon" or "Learn About Us". · **Fix:** Remove `y: -2` from Framer and `transform: translateY(-2px)` from `.hero__button--primary:hover` and `.hero__button--secondary:hover`; use box-shadow or scale only if desired.

- **6 · Medium ·** Experience (Experience.jsx / Experience.css) · **Expected:** No layout shift on hover. · **Actual:** Experience cards use `whileHover={{ scale: 1.05, rotateY: 5 }}` and CSS `.experience-card--robust:hover { transform: translateY(-8px) rotateY(5deg); }`; CTA buttons use `whileHover={{ scale: 1.05 }}` and `.view-locations-btn--primary:hover` / `--secondary:hover` use `transform: translateY(-2px)`. · **Steps:** Hover an experience card or "Find a Location" / "Contact Us". · **Fix:** Remove or reduce vertical movement (e.g. drop `translateY(-8px)` and Framer `y`; use shadow or subtle scale only). Add `:focus-visible` for `.view-locations-btn`, `.experience-card-cta`, and card container if focusable.

- **7 · Medium ·** Experience (Experience.css) · **Expected:** Visible keyboard focus on CTA buttons and card links. · **Actual:** No `:focus-visible` on `.view-locations-btn--primary`, `.view-locations-btn--secondary`, or `.experience-card-cta`. · **Steps:** Tab to "Find a Location", "Contact Us", or card "Join a Group" etc. · **Fix:** Add `.view-locations-btn:focus-visible`, `.experience-card-cta:focus-visible { outline: 2px solid var(--nbcfc-primary); outline-offset: 2px; }`.

- **8 · Medium ·** Connect (Connect.css) · **Expected:** No layout shift on hover. · **Actual:** `.sermon-btn.primary:hover` and `.sermon-btn.secondary:hover` use `transform: translateY(-2px)`. · **Steps:** Hover "Watch Now" or "Join This Sunday". · **Fix:** Remove `transform: translateY(-2px)` from sermon button hovers; use box-shadow or background change only.

- **9 · Medium ·** GetInvolved (GetInvolved.css) · **Expected:** No layout shift on hover. · **Actual:** `.get-involved__card-link:hover`, `.social-link:hover` use `transform: translateY(-2px)`. · **Steps:** Hover "Learn more" or social links. · **Fix:** Remove `translateY(-2px)` from these hovers; keep background/shadow change.

- **10 · Medium ·** WorshipShowcase (WorshipShowcase.jsx / WorshipShowcase.css) · **Expected:** Visible keyboard focus and no layout shift on buttons. · **Actual:** `.primary-music-btn`, `.secondary-music-btn`, `.view-all-albums-btn` use `whileHover={{ scale: 1.05, y: -3 }}` or `y: -2`; no `:focus-visible` in WorshipShowcase.css for these. · **Steps:** Tab to or hover "Browse Albums", "Listen Now", "View All Albums". · **Fix:** Add `:focus-visible` for music/album buttons; remove or reduce Framer `y` and any CSS translateY on hover.

- **11 · Medium ·** Ministries (Ministries.jsx) · **Expected:** Links navigate to real destinations. · **Actual:** All ministry cards use `href="#"`. · **Steps:** Click any ministry card. · **Fix:** Replace `href="#"` with real routes (e.g. `/serving`, `/giving`, `/next-steps`, etc.) or placeholder paths and ensure each card has a valid destination.

- **12 · Low ·** Experience, Connect, GetInvolved (various CSS files) · **Expected:** Use theme variables instead of hardcoded teal/white. · **Actual:** Experience uses `rgba(69, 135, 135, …)`, `rgba(93, 156, 126, …)` in many places; Connect uses `rgba(255,255,255,0.95)`, `#1a1a1a`; GetInvolved uses `rgba(69, 135, 135, 0.08)` etc. · **Steps:** Inspect styles. · **Fix:** Replace with `var(--nbcfc-primary)`, `var(--nbcfc-primary-tint)`, `var(--text-primary)`, `var(--card-bg)` where appropriate so theme toggle and dark/light stay consistent.

- **13 · Low ·** Hero (Hero.css) · **Expected:** Primary button text color from variable for theme. · **Actual:** `.hero__button--primary` uses `color: #ffffff`. · **Steps:** Inspect. · **Fix:** Use `color: var(--text-primary)` or a semantic "button text on primary" variable if added.

- **14 · Low ·** Experience card CTA (Experience.jsx) · **Expected:** Touch target at least ~44px (Look Guide / WCAG). · **Actual:** `.experience-card-cta` is a Link with text + icon; min-height not explicitly set. · **Steps:** Check on mobile. · **Fix:** Ensure `.experience-card-cta` has `min-height: 44px`, `display: inline-flex`, `align-items: center`, and adequate padding.

- **15 · Low ·** GetInvolved (GetInvolved.jsx) · **Expected:** Section and subsections have accessible names. · **Actual:** Section has no `aria-label` or `aria-labelledby`; CTA "Follow Our Journey" has no heading id for reference. · **Steps:** Screen reader navigation. · **Fix:** Add `aria-labelledby` to section pointing to the title id; ensure one main heading per section has an id where needed.

---

## 3) Layout shift summary

| Element | Cause | Fix |
|--------|--------|-----|
| Hero buttons | `whileHover={{ y: -2 }}` + CSS `translateY(-2px)` | Remove y/translateY; use shadow or scale only |
| Experience cards | `whileHover={{ scale: 1.05, rotateY: 5 }}` + CSS `translateY(-8px) rotateY(5deg)` | Remove vertical movement; keep scale/shadow if desired |
| Experience CTA buttons | `whileHover={{ scale: 1.05 }}` + CSS `translateY(-2px)` | Remove translateY |
| Connect sermon buttons | CSS `transform: translateY(-2px)` on hover | Remove translateY |
| GetInvolved card link / social link | CSS `transform: translateY(-2px)` on hover | Remove translateY |
| WorshipShowcase buttons | Framer `whileHover={{ y: -3 }}` or `y: -2` | Remove y; use scale or shadow only |

---

## 4) Top 5 fixes first

1. **Remove icons from Experience (High – brand)**  
   In `Experience.jsx`, remove Lucide icon usage from the feature pills and from each experience card (remove `IconComponent` and the icon wrapper div). Rely on text only or a non-icon visual per BRAND_GUIDELINES.

2. **Add scroll-margin-top to all landing sections (High – accessibility/UX)**  
   In `Home.css` (or each component CSS), add:
   ```css
   .hero,
   .experience,
   .worship-showcase,
   .connect,
   .ministries,
   .get-involved {
     scroll-margin-top: 5rem;
   }
   ```

3. **Add :focus-visible to Connect sermon buttons (High – accessibility)**  
   In `Connect.css`, add:
   ```css
   .sermon-btn:focus-visible {
     outline: 2px solid var(--nbcfc-primary);
     outline-offset: 2px;
   }
   ```

4. **Add :focus-visible to GetInvolved links and buttons (High – accessibility)**  
   In `GetInvolved.css`, add:
   ```css
   .get-involved__card-link:focus-visible,
   .social-link:focus-visible,
   .social-btn:focus-visible {
     outline: 2px solid var(--nbcfc-primary);
     outline-offset: 2px;
   }
   ```

5. **Remove hover layout shift on Hero buttons (Medium – consistency)**  
   In `Hero.jsx`, change `whileHover={{ scale: 1.05, y: -2 }}` to `whileHover={{ scale: 1.02 }}` (or remove). In `Hero.css`, remove `transform: translateY(-2px)` from `.hero__button--primary:hover` and `.hero__button--secondary:hover`.

---

## 5) Optional code snippets for fixes

**Home.css – scroll-margin for all sections**
```css
/* Scroll-margin for sticky header when anchoring to landing sections */
.hero,
.experience,
.worship-showcase,
.connect,
.ministries,
.get-involved {
  scroll-margin-top: 5rem;
}
```

**Connect.css – focus-visible for sermon buttons**
```css
.sermon-btn:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}
```

**GetInvolved.css – focus-visible and remove hover shift**
```css
.get-involved__card-link:focus-visible,
.social-link:focus-visible,
.social-btn:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}

.get-involved__card-link:hover,
.social-link:hover {
  transform: none; /* was translateY(-2px) */
  /* keep background/shadow changes */
}
```

**Experience.css – focus-visible for CTAs**
```css
.view-locations-btn:focus-visible,
.experience-card-cta:focus-visible {
  outline: 2px solid var(--nbcfc-primary);
  outline-offset: 2px;
}
```

---

*QC performed against BRAND_GUIDELINES.md and Website Page Look Guide (About/Events/Sermons QC docs). Programmer by Thapelo.*
