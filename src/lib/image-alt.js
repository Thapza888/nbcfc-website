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

export function eventFlyerAlt(name, description) {
  const eventName = (name || '').trim() || 'NBCFC event';
  const brief = (description || '').replace(/\s+/g, ' ').trim().slice(0, 120);
  return brief ? `${eventName} — ${brief}` : `${eventName} — NBCFC event`;
}
