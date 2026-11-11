/**
 * Seasonal surface switch — read by both the hero component and the document
 * head.
 *
 * Keeping the flag in one place is deliberate: a head that preloads an asset the
 * page no longer renders is a silent regression, and two copies of a boolean is
 * how that happens.
 *
 * `true`  → the approved Christmas artwork replaces the video hero (DESIGN.md §10).
 * `false` → the cinematic video hero returns exactly as it shipped.
 */
export const CHRISTMAS_HERO = false;

/**
 * Seasonal homepage surface (DESIGN.md §11).
 *
 * `true`  → `/` carries the Christmas wall: the six bands beneath the hero and
 *           the footer are dressed in §10's palette, scoped to `/` by a class
 *           emitted only there. No other route changes.
 * `false` → no scope class is emitted, no override rule matches, and `/` returns
 *           to the mode-driven output it had before — byte for byte, because not
 *           one shared base rule was edited to build the surface.
 *
 * Read by the scope wrapper and the header, so the scope and the chrome cannot
 * disagree.
 */
export const SEASONAL_HOME = false;

/** Retired for the season. Preloaded only while the video hero is active. */
export const HERO_VIDEO_SRC = '/hero-timeline.mp4?v=6';
