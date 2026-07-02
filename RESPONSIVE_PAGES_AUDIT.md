# Responsive Pages Audit – Elevation-Style Mobile Alignment

All main pages have been checked and updated to align with **Elevation Church–style responsiveness** on mobile and small screens, using breakpoints **768px**, **480px**, and **375px**.

---

## Breakpoints used (standard)

| Breakpoint | Use |
|------------|-----|
| **768px** | Tablet / large phone – single column, stacked CTAs, reduced padding |
| **480px** | Small mobile – smaller typography, tighter padding, full-width buttons (max 280px) |
| **375px** | Very small (e.g. iPhone SE) – minimum comfortable font sizes and padding |

---

## Pages audited and status

### Already aligned (768 + 480 + 375 before audit)

| Page | Notes |
|------|------|
| **Home** | Hero + sections updated earlier; ServiceTimesStrip, Experience, Connect, Ministries, GetInvolved have 375px |
| **Events** | Events.css had 768, 480, 375 |
| **Giving** | Giving.css – full 768/480/375 with clamp typography |
| **Locations** | Same pattern as Giving |
| **Streaming** | Same pattern as Giving |
| **Serving** | Same pattern as Giving |
| **Store** | Same pattern as Giving |
| **Groups** | Same pattern as Giving |
| **About** | About.css – 1024, 768, 600, 375 |
| **Visit** | Visit.css – 900, 768, 560, 375 |

### Updated in this audit

| Page | Changes |
|------|--------|
| **Statement of Faith** | **Added** 768, 480, 375. Container padding, section titles/body, CTA buttons and typography scale down on small screens. |
| **NotFound (404)** | **Added** 768, 480, 375. Title/subtitle/link scale; full-width CTA at 480px; 375px for very small. |
| **Products** | **Added** 768, 480, 375 and improved base styles (container, vars, clamp). Page had no @media before. |
| **Youth** | **Added** 480 and 375. Section titles, lead/body text, leadership card, meet card, CTA button scale. (Already had 768 and 640.) |
| **Pastors** | **Added** 768 and 375. Section padding/titles at 768; hero and card content at 375. (Already had 900 and 480.) |
| **Our Story** | **Added** 375. Container padding, hero height, blocks, timeline, CTA. (Already had 768 and 480.) |
| **Sermons** | **Added** 375. Hero stats, spotlight title/text, CTA button sizing. (Already had 1024, 768, 480.) |

### Already heavily responsive (no structural changes)

| Page | Notes |
|------|------|
| **Next Steps** | NextSteps.css has many breakpoints (768, 480, 375, 374, 640, 767). No changes made; already aligned. |
| **SBI** | SBI.css has 900, 768, 480. Could add 375 in a future pass if needed. |
| **EventDetail / SermonDetail** | Rely on parent list page CSS and shared components; not separately audited. |

---

## Summary

- **Standard breakpoints:** 768px, 480px, 375px (Elevation-style).
- **Pages that had no or partial mobile CSS** (StatementOfFaith, NotFound, Products, Youth, Pastors, OurStory, Sermons) now have full 768/480/375 coverage where applicable.
- **Typography:** Titles and body text use `clamp()` or explicit smaller sizes at 480px and 375px so content stays readable on small screens.
- **Touch targets:** Primary CTAs use `width: 100%; max-width: 280px` in mobile breakpoints where appropriate.

To verify: run the app and use Chrome DevTools device toolbar (e.g. 375×667, 390×844, 414×896) on each page listed above.

---

*Last updated: Feb 2026. Reference: Elevation Church mobile patterns and NBCFC MOBILE_DESIGN_REVIEW.md.*
