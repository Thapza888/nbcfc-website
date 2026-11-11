/**
 * Cloudinary responsive delivery.
 *
 * The hero photographs and the Visit gallery previously shipped as raw
 * delivery URLs — no transform segment at all. A raw Cloudinary URL returns
 * the asset at its uploaded size: `/about`'s hero was 3667 KB on a phone.
 * Measured against the same asset with transforms, `w_1920` is 258 KB and
 * `w_1024` is 91 KB, so the bytes were pure waste, not detail anyone sees.
 *
 * These helpers only rewrite the URL. They do not resize anything at build
 * time — Cloudinary derives the derivative on first request and caches it.
 *
 * A URL that already carries a transform segment is returned untouched, so
 * this is safe to apply to a route that was already correct (Baptism, New
 * Believers) and it can never double-apply.
 */

const UPLOAD = '/image/upload/';

/* Widths tuned for a full-bleed hero: enough for a 1920 CSS-px stage at 1x,
   and a 2x phone picks 768. Never above 1920, because the source photographs
   are not sharp enough at that size for the extra bytes to buy anything. */
export const HERO_WIDTHS = [480, 768, 1024, 1440, 1920];

/** True when the URL is a Cloudinary delivery URL we can rewrite. */
export function isCloudinary(url) {
  return typeof url === 'string' && url.includes('res.cloudinary.com') && url.includes(UPLOAD);
}

/**
 * Return `url` at `width`, with automatic format and quality.
 *
 * `c_limit` never upscales and never pads — it only caps width, so a source
 * narrower than `width` comes back at its own size instead of being blown up.
 *
 * @param {string} url    original Cloudinary delivery URL
 * @param {number} width  target width in CSS px
 * @param {object} [opts]
 * @param {string} [opts.quality]  Cloudinary quality token, default `q_auto:good`
 * @param {string} [opts.crop]     optional crop mode, e.g. `c_fill`
 * @param {string} [opts.gravity]  optional gravity, only with `crop`
 */
export function cldImage(url, width, opts = {}) {
  if (!isCloudinary(url)) return url;

  const [head, rest] = url.split(UPLOAD);
  const firstSegment = rest.split('/')[0] || '';

  /* `v1234/...` or a public id with no version — either way, if the first
     path segment already looks like a transform list, leave the URL alone. */
  if (/(^|,)(w_|f_|q_|c_|ar_|g_|dpr_)/.test(firstSegment)) return url;

  const parts = ['f_auto', opts.quality || 'q_auto:good'];
  /* `c_limit` is explicit even though Cloudinary defaults to it for a bare
     `w_`: a crop mode passed in by the caller replaces it, and neither path
     is allowed to upscale. */
  parts.push(opts.crop || 'c_limit');
  if (opts.crop && opts.gravity) parts.push(opts.gravity);
  parts.push(`w_${width}`);

  return `${head}${UPLOAD}${parts.join(',')}/${rest}`;
}

/**
 * Build a `srcSet` string across `widths`.
 * Defaults to the hero ladder; pass a smaller ladder for card imagery.
 */
export function cldSrcSet(url, widths = HERO_WIDTHS, opts = {}) {
  if (!isCloudinary(url)) return undefined;
  return widths.map((w) => `${cldImage(url, w, opts)} ${w}w`).join(', ');
}

/** The widest variant, for the `src` attribute (the fallback). */
export function cldHeroSrc(url, opts = {}) {
  return cldImage(url, HERO_WIDTHS[HERO_WIDTHS.length - 1], opts);
}
