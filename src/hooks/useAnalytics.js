'use client';

import { useEffect } from 'react';

export function useAnalytics(pageName) {
  useEffect(() => {
    // Placeholder for analytics/consent integration
    // e.g., window.gtag('event', 'page_view', { page_path: window.location.pathname });
    void pageName;
  }, [pageName]);
}


