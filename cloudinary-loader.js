/**
 * Serves Cloudinary URLs directly (with size/quality transforms) instead of `/_next/image`,
 * which can fail or time out on large originals in local dev.
 */
export default function cloudinaryLoader({ src, width, quality }) {
  if (!src || typeof src !== 'string') return src;

  if (!src.includes('res.cloudinary.com')) {
    return src;
  }

  const q =
    quality >= 90 ? 'auto:best' : quality >= 85 ? 'auto:good' : quality ?? 80;
  const qParam = typeof q === 'number' ? `q_${q}` : `q_${q}`;
  const params = `f_auto,c_limit,w_${width},${qParam},dpr_auto`;
  const marker = '/upload/';
  const idx = src.indexOf(marker);
  if (idx === -1) return src;

  const before = src.slice(0, idx + marker.length);
  const after = src.slice(idx + marker.length);

  // Versioned path with no transforms yet (e.g. v1778495091/file.png)
  if (/^v\d+\//.test(after)) {
    return `${before}${params}/${after}`;
  }

  // Already has transformation segment — keep as-is
  if (/^(f_|c_|g_|q_|w_|h_|ar_|b_|dpr_)/.test(after) || after.includes(',')) {
    return src;
  }

  return `${before}${params}/${after}`;
}
