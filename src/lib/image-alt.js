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
  let cleaned = (description || '').replace(/\s+/g, ' ').trim();

  // Most event descriptions open with the event's own name, but the wording often
  // differs slightly ("Growth Track — Step 1: Become a Member" vs
  // "Growth Track Step 1 — Become a Member."). Compare them with punctuation
  // stripped so we still catch it, then drop the leading repeat — otherwise the
  // alt reads "Growth Track — … — Growth Track …" and screen readers say it twice.
  const normalise = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const target = normalise(eventName);

  if (target) {
    let matched = '';
    let end = 0;
    for (let i = 0; i < cleaned.length && matched.length < target.length; i += 1) {
      const ch = cleaned[i];
      if (/[a-z0-9]/i.test(ch)) matched += ch.toLowerCase();
      end = i + 1;
    }
    if (matched === target) {
      cleaned = cleaned.slice(end).replace(/^\s*[—–:.\-]\s*/, '').trim();
    }
  }

  let brief = cleaned;
  if (maxLength !== Infinity && maxLength != null && cleaned.length > maxLength) {
    const cut = cleaned.slice(0, maxLength);
    const lastSpace = cut.lastIndexOf(' ');
    // Prefer ending on a whole word rather than mid-word.
    brief = (lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trim();
  }

  return brief ? `${eventName} — ${brief}` : `${eventName} — NBCFC event`;
}
