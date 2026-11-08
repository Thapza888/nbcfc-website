# Discussion Guide — build system

Print-ready A4 discussion guides for NBCFC, generated from HTML so the design stays
in one place and re-editing copy never breaks the layout.

## What is here

| File | Purpose |
| --- | --- |
| `biblical-framework-wealth.html` | Guide 01 — A Biblical Framework for Wealth. Edit copy and layout here. |
| `covenant-keys-out-of-debt.html` | Guide 02 — 10 Covenant Keys to Come Out of Debt. Same skeleton, adds `.epigraph` (sermon opening quote), `.strip` (testimony timeline), `.keys` (ten-key ledger), `.tac` (five tactics), `.decree`. |
| `architecture-of-favor.html` | Guide 11 — The Architecture of Favor. Cover + three teaching pages + Talk/Prayer. |
| `wisdom-that-leads-to-wealth.html` | Guide 12 — Wisdom That Leads to Wealth. Part I, then the sermon's five principles split 01 on page 2 and 02–04 on page 3, 05 + practical + Talk + Prayer on page 4. Adds no new components: `.epigraph`, `.block`, `.pull`, `.panel`, `.keys`, `.act`, `.q`, `.prayer`. |
| `build.sh` | Renders the HTML to A4 PDF via headless Chrome. |
| `series-card-image.html` | The resources-card image (1920x1080). |
| `build-card.sh` | Renders that HTML to PNG, downsampled from a 2x render. |
| `fonts/` | Montserrat + Poppins (TTF, Google Fonts, SIL Open Font License). |
| `nbcfc-mark-white.png` | Cropped NBCFC flame mark, transparent padding removed. |
| `dist/` | Build outputs. |
| `archive/` | The earlier 8-page version of this guide, kept for reference. |
| `original-backup/` | The original plain-text PDF and the previous card thumbnail. |

## Card image sizing — measured, not guessed

The resources card is `.res-card__thumb { height: 200px }` with a **fluid width**, so the
rendered box ratio changes with viewport. Measured against the live page:

| Viewport | Box | Ratio |
| --- | --- | --- |
| 375px | 351 x 200 | 1.755 |
| 414px | 382 x 200 | 1.910 |
| 640px | 280 x 200 | 1.400 |
| 768px | 344 x 200 | 1.720 |
| **900px** | **257 x 200** | **1.287** ← narrowest |
| 1024px | 299 x 200 | 1.493 |
| 1280px and up | 320 x 200 | 1.600 |

`.res-card__thumb-img` uses `object-fit: cover` / `object-position: 50% 50%`, so the image
is centre-cropped. At a 16:9 (1.778) source that means:

- **900px viewport** shows only source x **265–1655** — 27.6% of the width is cut.
- 414px viewport shows source y 37–1043 — 6.9% of the height is cut.

So the binding constraint is **horizontal**, driven by the 900px three-column breakpoint.
`series-card-image.html` therefore centres its whole lockup inside **x 265–1655 /
y 37–1043**. Never move content outside that band.

Two further overlays sit on top of the image, both in `Resources.css`:

- a 38x38 white badge at top-left (12px inset) — keep that corner clear
- a black gradient from 10% at the top to **45% at the bottom** — avoid critical content
  in the bottom band

Build:

```bash
bash build-card.sh              # -> dist/series-card-image.png (1920x1080)
```

The build renders at 2x and downsamples, which is what keeps the type crisp. Publish to
`public/biblical-framework-thumb.jpg` as a JPEG q92 with 4:4:4 chroma — flat brand fields
band badly under default 4:2:0 subsampling.

## Series labelling

## Format — 4 pages

Keep new guides to **4 pages**. That is the length the church has settled on for this
series: cover, then three pages of content. It prints as a single duplex sheet folded once.

Current page map:

| Page | Content |
| --- | --- |
| 1 | Cover |
| 2 | Opening Thought + Three Decisions |
| 3 | The Biblical Framework (four points + principles panel) |
| 4 | Make It Practical + Talk About It + Prayer |

Page 3 is the tightest. Four framework points plus a five-item panel plus a closing
callout on one A4 is close to the ceiling — if you add copy there, something else has to
come out. Every cut made to reach 4 pages is a cut to teaching copy, so treat additions
with care and re-render before assuming they fit.

## Build

```bash
bash build.sh                    # -> dist/biblical-framework-wealth.pdf
```

Requires Google Chrome (or Chromium) on the machine. No npm dependencies.

## Publish

The website serves the guide from `public/`, referenced by `src/pages/Resources/Resources.jsx`
(the card unlocks 18 Oct 2026, 07:00 SAST). To publish a rebuild:

```bash
cp dist/biblical-framework-wealth.pdf \
   "../../public/A Biblical Framework for Wealth - Discussion Guide.pdf"
```

Keep the filename exactly as-is — the site links to that path.

## Design system

Brand tokens are declared once at the top of the HTML in `:root`.

| Token | Value | Use |
| --- | --- | --- |
| `--teal` | `#458787` | Primary. Cover, callouts, rules, markers. |
| `--green` | `#5d9c7e` | Secondary brand green. |
| `--accent` | `#3a6f6f` | Deep teal. Pull-quote and prayer text. |
| `--teal-light` | `#8bb8b8` | Lede rule. |
| `--teal-wash` | `#eef4f4` | Pull-quote and prayer panels. |
| `--ink` | `#122a2a` | Headings. |
| `--ink-soft` | `#3c5a5a` | Body copy. |

Type: **Montserrat** for display, eyebrows, numerals and references. **Poppins** for
body copy. Nothing below 6.2 pt. Body copy sits at 11.2 pt / 1.76.

Page geometry: A4, 15 mm side margins, 14 mm head, 12 mm foot. Each page is a fixed
`210 × 297 mm` `.page` element — never a flowing document — so pagination is exact.

## Adding a new guide

1. Copy `biblical-framework-wealth.html` to `<your-slug>.html`.
2. Replace the copy. Keep the `.page` / `.sheet` / `.rh` / `.pf` skeleton.
3. Update the cover title, series pill, key text and the `In This Guide` list.
4. Renumber the footers (`Page NN / NN`).
5. `bash build.sh <your-slug>`.

## Series labelling

These guides are part of the **Faith, Money, Legacy** series, and the cover says so
explicitly. Two places carry it, and both must be updated for a new series:

- **Cover pill** — `Series | Faith, Money, Legacy`. The `Series` label is muted
  (`rgba(255,255,255,.58)`) and separated by a hairline rule so it reads as a category,
  not part of the title. Keep the commas — that is the canonical series name as it appears
  in `Resources.jsx` and the original source document.
- **Running header** — `Faith, Money, Legacy Series` on the general teaching pages
  (`.rh__series`). Section-specific pages (Part One/Two/Three, Make It Practical,
  Talk About It) use their own contextual label instead.

## Part labelling (guide 02 onward)

Guides built from a sermon blueprint carry the blueprint's own part structure on the page —
`Part I · The Foundation`, `Part II · The Master Story`, and so on — in the `.eyebrow` slot.
Do not substitute generic labels like "Opening Thought" or "Make It Practical": the parts are
the pastor's outline and the congregation should be able to follow the sermon in the guide.
Discussion apparatus that is not in the source (Talk About It, Prayer) keeps a plain eyebrow.
Order the pages by part number, even where the guide's own logic would put something else last.

## Layout rules to respect

- `.body` uses `justify-content: space-between` and reserves a 6 mm bottom pad.
  If you add copy, re-render and check the last line still clears the footer rule —
  overflowing text will silently collide with it.
- Wrap content in `.grp` groups. Space is distributed *between* groups, never inside them.
- Always build and look at all pages before shipping. Page count must stay at the
  number printed in the footers.
