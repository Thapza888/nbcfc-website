'use client';

/**
 * NBCFC analytics wrapper — mcp-analytics (site s7jdmasa / nbcfc.co.za)
 * Pageviews are auto-tracked by script.js via history.pushState.
 * Use trackEvent() for conversions only.
 */

export function trackEvent(eventName, props) {
  try {
    if (typeof window !== 'undefined' && typeof window.mcpa === 'function') {
      let enriched = props || {};
      try {
        const url = new URL(window.location.href);
        ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => {
          const v = url.searchParams.get(k);
          if (v && !enriched[k]) enriched = { ...enriched, [k]: v };
        });
        if (!enriched.utm_source) {
          const saved = sessionStorage.getItem('nbcfc_utm');
          if (saved) enriched = { ...enriched, ...JSON.parse(saved) };
        }
      } catch (_) {}
      if (props) window.mcpa('track', eventName, enriched);
      else window.mcpa('track', eventName);
    }
  } catch (_) {
    // analytics must never break UX
  }
}

export const AnalyticsEvents = {
  SERMON_PLAY: 'sermon_play',
  GIVING_START: 'giving_start',
  PLAN_VISIT: 'plan_visit',
  GET_DIRECTIONS: 'get_directions',
  EVENT_REGISTER: 'event_register',
  CONTACT_SUBMIT: 'contact_submit',
};
