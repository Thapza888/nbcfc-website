'use client';

import { useEffect } from 'react';
import { getWorshipCatalog } from '../../data/worshipCatalog';

const WORSHIP_ENGINE_SCRIPT = '/assets/js/worship-engine.js';

function applyCatalog(catalog: ReturnType<typeof getWorshipCatalog>) {
  window.__WORSHIP_CATALOG__ = catalog;
  window.WorshipEngine?.setCatalog?.(catalog);
}

/** Loads worship-engine.js once after hydration; safe under React Strict Mode. */
export default function WorshipEngineLoader() {
  useEffect(() => {
    const catalog = getWorshipCatalog();
    applyCatalog(catalog);

    if (window.WorshipEngine) {
      return () => {
        delete window.__WORSHIP_CATALOG__;
      };
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-worship-engine="true"]',
    );

    if (existing) {
      const onReady = () => applyCatalog(catalog);
      if (window.WorshipEngine) {
        onReady();
      } else {
        existing.addEventListener('load', onReady, { once: true });
      }

      return () => {
        delete window.__WORSHIP_CATALOG__;
      };
    }

    const script = document.createElement('script');
    script.src = WORSHIP_ENGINE_SCRIPT;
    script.async = true;
    script.dataset.worshipEngine = 'true';
    script.onload = () => applyCatalog(catalog);
    document.body.appendChild(script);

    return () => {
      delete window.__WORSHIP_CATALOG__;
    };
  }, []);

  return null;
}
