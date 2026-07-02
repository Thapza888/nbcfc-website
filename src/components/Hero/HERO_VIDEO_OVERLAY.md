# Hero video background & overlay – NBCFC vs Elevation Church

## Elevation Church (reference)

- **Video:** Full-bleed hero video, muted, with play/pause controls (user can unmute).
- **Overlay:** Dark overlay over the video so white headline and subtitle stay readable.
- **Content:** Text and CTAs sit above the overlay (lower-left on mobile, with stacked buttons).
- **Pattern:** Container → video (cover) → overlay layer → content. Same approach as NBCFC.

---

## NBCFC implementation (aligned with Elevation)

### 1. Structure (Hero.jsx)

```
<section class="hero">                    ← outer container, gradient fallback
  <div class="hero__background">          ← z-index: 0 (video layer)
    {videoFailed && <div class="hero__background-image" />}   ← fallback image
    <div class="hero__video-wrapper">
      <video class="hero__video"
        src="/hero-timeline.mp4"
        poster={HERO_IMAGE_URL}
        autoPlay muted loop playsInline
        onError → setVideoFailed(true)
      />
    </div>
  </div>
  <!-- .hero::after = overlay (z-index: 1) -->
  <div class="hero__content">             ← z-index: 2 (text + buttons)
    ...
  </div>
</section>
```

- **Video:** Full-bleed (`object-fit: cover`, `object-position: center`), muted, loop, `playsInline` for mobile, `poster` for load state, `onError` → fallback image. Same idea as Elevation.
- **Fallback:** If the video fails or isn’t supported, the background image shows and the overlay still applies.

### 2. Overlay (Hero.css)

- **Layer:** `.hero::after` — `position: absolute; inset: 0; z-index: 1; pointer-events: none;`
- **Stacking:** Background (0) → overlay (1) → content (2). Overlay sits between video and text, so the implementation matches Elevation’s “video + overlay + content” pattern.
- **Composition:**
  - **Dark gradient:** `linear-gradient(180deg, rgba(0,0,0,0.60) 0%, rgba(0,0,0,0.35) 35%, rgba(0,0,0,0.55) 100%)` so text is legible top to bottom.
  - **Brand tint:** `radial-gradient(120% 60% at 50% 0%, rgba(69,135,135,0.45) 0%, rgba(93,156,126,0.35) 30%, transparent 70%)` for NBCFC branding (Elevation often uses a simpler dark-only overlay).
- **Light mode:** `.light .hero::after` uses a stronger dark gradient so contrast stays high.

### 3. Video styling

- **Cover:** `.hero__video` — `width/height: 100%`, `object-fit: cover`, `object-position: center`.
- **Light mode:** `.light .hero__video` and `.light .hero__background-image` use `filter: brightness(0.6) contrast(1.1)` so the overlay + text still read well.

---

## Summary

| Aspect              | Elevation        | NBCFC                          |
|---------------------|------------------|--------------------------------|
| Background video    | Yes, full-bleed | Yes, full-bleed                |
| Overlay for text    | Yes (dark)      | Yes (dark + brand gradient)     |
| Muted autoplay      | Yes             | Yes                            |
| Fallback if no video| (unknown)       | Poster + image fallback        |
| Content above overlay | Yes           | Yes (z-index 2)                 |

NBCFC’s background video and overlay follow the same pattern as Elevation; the main difference is our overlay includes a brand-colored radial gradient in addition to the dark gradient for legibility.
