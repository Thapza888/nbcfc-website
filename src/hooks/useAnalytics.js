import { useEffect } from 'react';

/**
 * Page-level hook. Pageviews are auto-tracked by mcp-analytics script.js
 * (hooks into history.pushState), so this is intentionally lightweight.
 * Pass pageName for future consent/debug use — never blocks render.
 */
export function useAnalytics(pageName) {
  useEffect(() => {
    void pageName;
  }, [pageName]);
}

export { trackEvent, AnalyticsEvents } from '../lib/analytics';


