'use client';

/**
 * UTM discipline for NBCFC.
 * Standard sources: bulletin_qr, whatsapp, instagram, facebook, youtube, google, direct
 * Usage: https://www.nbcfc.co.za/visit?utm_source=bulletin_qr&utm_medium=qr&utm_campaign=sunday_invite
 */

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

export function getUtmParams() {
  try {
    if (typeof window === 'undefined') return {};
    const url = new URL(window.location.href);
    const out = {};
    UTM_KEYS.forEach((k) => {
      const v = url.searchParams.get(k);
      if (v) out[k] = v;
    });
    // Persist first-touch UTM for the session
    if (Object.keys(out).length) {
      try { sessionStorage.setItem('nbcfc_utm', JSON.stringify(out)); } catch (_) {}
      return out;
    }
    try {
      const saved = sessionStorage.getItem('nbcfc_utm');
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return {};
  } catch (_) {
    return {};
  }
}

export function withUtm(path, source, medium, campaign) {
  const sep = path.includes('?') ? '&' : '?';
  return `${path}${sep}utm_source=${source}&utm_medium=${medium || 'link'}&utm_campaign=${campaign || 'general'}`;
}
