# Homepage Mobile Design Review – NBCFC vs Elevation Church

Comparison of the NBCFC homepage (hero + sections) with [Elevation Church](https://www.elevationchurch.org/), with a focus on **mobile responsiveness** and **text sizes** on small screens.

---

## Reference: Elevation Church (Mobile ~390px)

- **Hero**
  - Full-bleed video background; text in **lower-left**, white on dark overlay.
  - **H1:** “Welcome to Elevation Church” – large, bold, clear hierarchy.
  - **Subtitle:** “See what God can do through you.” – one line, slightly smaller but very legible.
  - **CTAs:** Two stacked buttons (“Get connected”, “Learn more”) – full-width style, generous touch targets.
- **Below hero**
  - Section headline: “Find the right experience for you.” – strong, readable size.
  - Body: “No matter where you are…” – comfortable reading size, not too small.
- **Navigation**
  - Hamburger + logo + search/profile.
  - Horizontal strip with icons: Sermons, Streaming, Locations, Giving, Groups.

**Takeaways:** Clear hierarchy, legible subtitle and body on mobile, stacked CTAs, consistent breakpoints (e.g. 768px, 480px).

---

## NBCFC Before vs After (Aligning to Elevation-Style Mobile)

### Hero

| Element        | Before (768px)     | After (768px)        | 480px (new)              | 375px (new)   |
|----------------|--------------------|----------------------|--------------------------|---------------|
| Container      | padding 15px       | 20px 16px            | 16px 14px                | 14px 12px     |
| Title          | clamp(2.8rem–4.5rem)| (unchanged)          | clamp(2.25rem, 10vw, 2.8rem) | 2.25rem    |
| Subtitle       | **0.95rem**       | **1rem**             | 0.9375rem                | 0.875rem      |
| Description    | (clamp only)      | **1rem**, mb 28px    | 0.9375rem, mb 24px       | 0.875rem      |
| Buttons        | margin 10px 0     | padding 14px 24px, 1rem | 13px 22px, 0.9375rem  | –             |
| Min height     | 70vh              | 70vh, min 420px      | min 380px                | –             |

- Subtitle at 768px was 0.95rem (a bit small); raised to **1rem** so it stays as legible as Elevation’s subtitle.
- Explicit **480px** and **375px** rules give a clear mobile hierarchy and comfortable padding on very small devices.

### Other Homepage Sections

- **ServiceTimesStrip:** 480px unchanged; **375px** – slightly smaller font and padding for narrow screens.
- **Experience:** **375px** – section padding 48px, title 24px, subtitle 15px, card title 18px, description 13px, content padding 18px.
- **Connect:** **375px** – banner “WASHED” 40px, section title 24px, sermon title 18px, banner padding reduced.
- **Ministries:** **375px** – section padding 60px, title 1.75rem, subtitle 0.9375rem, card padding 24px 18px.
- **GetInvolved:** **375px** – section padding 40px, title 1.75rem, subtitle and card title scaled down, image height 180px.

---

## Breakpoints Used (NBCFC)

- **1024px** – Tablet (grids, some typography).
- **768px** – Primary mobile (single column, stacked CTAs, hero 70vh).
- **480px** – Small mobile (tighter padding, smaller headings).
- **375px** – Very small (e.g. iPhone SE) – extra typography and padding tweaks so nothing feels cramped.

---

## Design Notes

1. **Hero**
   - NBCFC keeps **centre-aligned** hero text; Elevation uses **left-aligned** on mobile. Both are valid; we kept centre for brand consistency.
   - Touch targets: buttons remain full-width (max 280px) with generous padding, in line with Elevation.
2. **Typography**
   - Subtitle and description now use explicit mobile sizes (1rem → 0.9375rem → 0.875rem) so they never feel too small, similar to Elevation’s “well-proportioned” mobile copy.
3. **Consistency**
   - All homepage sections now have a **375px** pass so the whole page feels consistent on very small devices.

---

## How to Test

1. Run dev server: `npm run dev` (e.g. http://localhost:3000).
2. Chrome DevTools → Toggle device toolbar (e.g. iPhone SE 375×667, iPhone 14 390×844, Pixel 5 393×851).
3. Check: hero title/subtitle/description readability, button tap size, service strip, Experience/Connect/Ministries/GetInvolved headings and body text.
4. Compare side-by-side with https://www.elevationchurch.org/ at the same viewport widths.

---

*Last updated: Feb 2026. Reference: Elevation Church homepage at 390×844 and NBCFC homepage components (Hero, ServiceTimesStrip, Experience, Connect, Ministries, GetInvolved).*
