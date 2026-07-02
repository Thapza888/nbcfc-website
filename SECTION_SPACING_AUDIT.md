# Section spacing audit – NBCFC vs Elevation Church

Vertical padding (top/bottom) between homepage sections, aligned with **Elevation Church–style** rhythm: consistent scale across breakpoints so spacing feels even and intentional.

---

## Elevation-style scale (applied)

| Breakpoint | Vertical padding | Use |
|------------|------------------|-----|
| **Desktop** (default) | **100px** | Main content sections |
| **1024px** (tablet) | **80px** | Slightly reduced (WorshipShowcase only uses this) |
| **768px** (tablet/mobile) | **72px** | Single-column layout |
| **480px** (mobile) | **56px** | Small mobile |
| **375px** (very small) | **48px** | iPhone SE–sized |

Rationale: Elevation and similar church sites use **generous but consistent** section spacing (roughly 80–100px desktop, 48–64px mobile). One scale avoids sections feeling uneven (e.g. 80 vs 120).

---

## Homepage sections – before vs after

| Section | Before (desktop → 768 → 480 → 375) | After (aligned scale) |
|---------|-------------------------------------|------------------------|
| **ServiceTimesStrip** | 0.65rem (thin bar) | Unchanged – intentional compact strip |
| **Experience** | 100 → 60 → (none) → 48 | 100 → 72 → **56** → 48 |
| **WorshipShowcase** | 120 → 100 → 80 → 60 (duplicate 480) | **100** → 80 → **72** → **56** → **48** (375) |
| **Connect** | 80 → 60 → (none) → 48 | **100** → **72** → **56** → 48 |
| **Ministries** | 120 → 80 → (none) → 60 | **100** → **72** → **56** → **48** |
| **GetInvolved** | 100 → 60 → 50 → 40 | 100 → **72** → **56** → **48** |

---

## Summary

- **Desktop:** All main sections use **100px** vertical padding (Connect and Ministries reduced from 80/120 to match).
- **768px:** All use **72px** (replaces 60 or 80).
- **480px:** **56px** added or set where it was missing (Experience, Connect, Ministries); GetInvolved 50→56.
- **375px:** **48px** for all (Ministries 60→48; GetInvolved 40→48).
- **WorshipShowcase:** Duplicate `@media (max-width: 480px)` blocks merged; 375px block added with 48px.
- **ServiceTimesStrip:** Left as-is (deliberately tight under hero).

Result: Even rhythm between sections at every breakpoint, in line with Elevation’s spacing approach.

---

*Last updated: Feb 2026. Reference: Elevation Church homepage section rhythm.*
