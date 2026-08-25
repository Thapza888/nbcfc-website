/** Shared alt text helpers for NBCFC images */

export const NBCFC_LOGO_ALT = 'NBCFC Logo — New Beginnings Christian Family Church';

export function pastorPhotoAlt(name) {
  const trimmed = (name || '').trim();
  if (!trimmed) return 'Photo of Pastor';

  const withoutTitle = trimmed.replace(/^(Dr\.?|Ps\.?|Apostle|Reverend)\s+/i, '').trim();
  return `Photo of Pastor ${withoutTitle || trimmed}`;
}

export function sermonThumbnailAlt(title) {
  const trimmed = (title || '').trim();
  return `Sermon thumbnail: ${trimmed || 'Sermon'}`;
}

export function eventFlyerAlt(name, description, maxLength = 120) {
  const eventName = (name || '').trim() || 'NBCFC event';
  const cleaned = (description || '').replace(/\s+/g, ' ').trim();
  const brief = maxLength === Infinity || maxLength == null ? cleaned : cleaned.slice(0, maxLength);
  return brief ? `${eventName} — ${brief}` : `${eventName} — NBCFC event`;
}
