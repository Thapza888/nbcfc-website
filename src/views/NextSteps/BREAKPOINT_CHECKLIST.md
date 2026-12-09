# Growth Track Page – Breakpoint & Standards Checklist

Use this when testing **http://localhost:3000/growth-track** in your browser (DevTools → Toggle device toolbar, or resize window).

## Breakpoints to test

| Width | Device type | Notes |
|-------|-------------|--------|
| **320–374px** | Small phone | Hero: 62vw top, 0.5rem sides; h1 clamp(1.6rem, 8vw, 2rem) |
| **375–479px** | Phone | Hero: 62vw top, 12px/0.75rem sides; 3-col features, compact block |
| **480–767px** | Large phone / small tablet | Same: 62vw top, 3-col features, CTA max 280px |
| **768–1023px** | Tablet | Hero: min(62vw, 50vh) top, same compact block & 3 cols; timeline 70px |
| **1024px+** | Desktop | Same hero look; timeline 5rem; 3-col testimonials & quick links |

## Professional standards checks

### Layout & responsiveness
- [ ] **No horizontal scroll** at any width (320px–1920px).
- [ ] **Hero**: Background image scales (cover/contain); logo stays visible; wording at bottom.
- [ ] **Timeline**: “Week X – Every Y Sunday” wraps; no text overflow in cards.
- [ ] **Sticky header**: Section titles (e.g. “Your Journey in 3 Steps”) sit below header, not under the “N” logo.

### Typography & touch
- [ ] **Headings** scale with viewport (clamp / fluid).
- [ ] **Body text** readable (min ~16px on mobile).
- [ ] **Buttons/CTAs** at least 44px tall (touch target).

### Accessibility
- [ ] **Focus**: Tab through page; all interactive elements show a clear focus ring (no outline: none without :focus-visible).
- [ ] **Hero**: Decorative background/overlay have `aria-hidden="true"`.
- [ ] **One H1**: Only “Growth Track” is the main heading.

### Visual consistency
- [ ] **Spacing**: No unexpectedly large gaps between hero and timeline on mobile.
- [ ] **Brand**: Teal/green (#458787, #5d9c7e) used consistently.

## Breakpoint simulation summary (code audit)

Verified in CSS – hero uses the **same compact treatment** at every breakpoint:

| Viewport | Hero padding-top | Hero sides | Features | CTA |
|----------|------------------|------------|----------|-----|
| **≤374px** | 62vw | 0.5rem | 3 col | full width, max 280px |
| **375–480px** | 62vw | 12px / 0.75rem | 3 col | full width, max 280px |
| **481–767px** | 62vw | 0.75rem | 3 col | full width, max 280px |
| **768px+** | min(62vw, 50vh) | 1rem | 3 col | full width, max 280px |

- **Timeline**: 5rem top + 1.5rem bottom on mobile (≤767px); 70px vertical at 768px; 5rem at 1024px+.
- **Schedule text** (`.schedule-info`): `overflow-wrap: break-word`, `word-break: break-word`, `max-width: 100%` so “Week 2 – Every 2nd Sunday…” wraps.
- **Sticky header**: `.timeline-section` has `scroll-margin-top: 5rem`; section padding-top clears the header.

## Quick DevTools test

1. Open **http://localhost:3000/growth-track**
2. **F12** → **Ctrl+Shift+M** (device toolbar).
3. Test: **320px**, **375px**, **480px**, **768px**, **1024px**, **1440px**.
4. Confirm: hero logo visible, no horizontal scroll, schedule text wraps, focus rings on Tab.
