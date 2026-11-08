# Highlands marquee — study and pending decision

**Status: PARKED at the user's request, 2026-11-08.** Nothing on NBCFC was
touched. No code exists. This file is the resume point.

Reference site: <https://www.churchofthehighlands.com/> — the section headed
"For Your Family", `class="swiper swiper-initialized swiper-horizontal"`.

Captures in this folder: `rail-1280.jpeg`, `flip-1280.jpeg`, `rail-390.jpeg`.

---

## 1. What their component actually is

An ambient marquee of poster cards. No arrows, no pagination, no pause button.
It drifts on its own forever, and each card flips on hover (desktop only).

Recovered from their `page-*.js` bundle, verbatim shape:

```js
let x = [...items];
while (x.length < 5 * items.length) x.push(...items);   // 10 items → 50 slides

{ modules: [Autoplay], spaceBetween: 40, centeredSlides: true,
  slidesPerView: 'auto', speed: 4500, loop: true,
  autoplay: { delay: 0, disableOnInteraction: false,
              pauseOnMouseEnter: true, enabled: true } }
```

The list is duplicated ×5 because `loop` needs slides either side of the
viewport and 10 unique cards is not enough to fill a wide screen.

## 2. Measured values

| Property | Value |
|---|---|
| Slides in DOM | 50, from **10 unique** items |
| Slide width | **230px** below 992, **300px** at ≥992 (`!important`) |
| Gap | **40px** |
| Alignment | `centeredSlides: true` — rail anchored centre, not left edge |
| Card height | follows the poster's own ratio: **300 × 406** from an 856×1159 source |
| Card | image only, `object-fit: cover`, radius **17px** (`.rounded-4`), no shadow, white page |
| Rail | `overflow: hidden`; bleeds **12px past the container each side** (1289 wide at a 1280 viewport, x = −12) |
| Step | **340px** (300 + 40) per **4.5s** |
| Timing function | `ease` — peaks ≈162px/s, means **75.5px/s**, nearly stops at every card boundary |
| Hover (>992 only) | `.flipped .card-wrapper { transform: rotateY(180deg) }` over **0.6s**, `preserve-3d`, both faces `backface-visibility: hidden`; strength measured as `matrix3d(-1,0,0,0, 0,1,0,0, 0,0,-1,0, 0,0,0,1)` |
| Back face | the item's own colour (default `#000`), white pill button, max-width 265px, "Join us November 11" / "Learn More" + blue arrow |
| ≤992 | flip is disabled in JS (`window.innerWidth <= 992`); instead a grey block under the poster — radius 17px, `min-height: 90px`, background `#f2f2f2`, bold dark-blue title |
| Keyboard / a11y | no keyboard module, no pagination, **no `prefers-reduced-motion` check** — the component reads only `window.innerWidth`. WCAG 2.2.2 is unmet on their side |
| Extra | `.hover-scale:hover { transform: scale(1.03) }` exists in their CSS but does not apply to these slides |

## 3. What ours does today

`src/components/Ministries/Ministries.jsx` + `.css` — a native scroll rail, not
a marquee.

| | Theirs | Ours |
|---|---|---|
| Mechanism | Swiper 11, JS transform | `overflow-x: auto` + `scroll-snap` |
| Loop | infinite both ways | clamps at both ends |
| Motion | continuous ≈76px/s | 3200ms interval, one card, then rest |
| Card | 300×406 poster, radius 17 | `clamp(280–360)` × `min-height 320–440`, radius 24, shadow |
| Copy | baked into the artwork | live text: category, title, description, link |
| Hover | 3D flip to colour panel + pill | lift + image zoom |
| Mobile | grey info bar under poster | same card, native swipe |
| Edge | cut by viewport, 12px bleed | inside the container padding |
| Count | 10 unique, 50 slides | 8 cards |

Arrows exist on ours (`ministries-nav`), desktop only; theirs has none.

## 4. Options, as presented

1. **Clone it with Swiper 11.** Exact in every number. Cost: ~25KB gzip on `/`,
   which is already 159KB against the 120KB church budget — it would go to
   ~184KB. Also inherits their a11y debt, which then has to be fixed anyway.
2. **Reproduce the result without the library — recommended.** Duplicate the
   list once, `aria-hidden` the clone, drift `scrollLeft` on one rAF at ≈76px/s,
   wrap when the first copy is passed, pause on hover / focus / tab-hidden /
   off-screen, stop dead under `prefers-reduced-motion`. Same 300/406 card, same
   40px gap, same 17px radius, same edge bleed, same flip. ~40 lines, no
   dependency, and keyboard + swipe + reduced motion stay correct by
   construction.
3. **CSS-only marquee.** Cheapest; no drag, no per-card pause, no focus
   handling, and it cannot stop on a card — ever.
4. **Take only the look, keep the 3.2s step.** Smallest change, misses the
   point: the drift is what makes theirs read as a living window rather than a
   carousel.

Recorded position: build **2**, and do **not** copy their `ease` pulse — a
constant ≈76px/s reads smoother than the 4.5s pulse produces. If the pulse is
wanted, it is one `cubic-bezier` on the step.

## 5. The part that is not CSS

Their cards are **posters** — the message lives inside the artwork, which is why
a card can be a bare image. Ours carry live text over a photo. An "exact" clone
without eight posters in one art system looks like photos with the text deleted.

The alternative that keeps the mechanics and the geometry but not the artwork:
front = photo, back = colour panel carrying the existing category, description
and pill. Text stays real and editable; DESIGN.md §6 "real copy or nothing"
stays satisfied.

## 6. Decisions required before any build

1. **Section** — transform `Ministries`, or build this as a new strip for
   events/promos? Their rail mixes events and ministries; ours has both kinds of
   content available (`src/app/api/events/route.ts` falls back to
   `src/data/events`).
2. **Poster artwork or flip-to-copy** — eight ministry posters in one art
   system, or carry the copy on the back?

Build, when authorised: DESIGN.md entry first, then component, then verification
at 375 / 768 / 1280 with the flip and the pause states captured.
