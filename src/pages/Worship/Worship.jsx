'use client';

// NBCFC Worship Page - Modernized Interactive Catalog
// Features: Web Audio API synthesis, dynamic filtering, lyrics panel, command palette

import React, { useEffect } from 'react';
import WorshipModern from '../../components/WorshipModern/WorshipModern';
import { getWorshipCatalog } from '../../data/worshipCatalog';
import './Worship.css';

export default function Worship() {
  useEffect(() => {
    const catalog = getWorshipCatalog();
    window.__WORSHIP_CATALOG__ = catalog;

    if (window.WorshipEngine) {
      window.WorshipEngine.setCatalog?.(catalog);
      return () => {
        delete window.__WORSHIP_CATALOG__;
      };
    }

    const existing = document.querySelector('script[data-worship-engine="true"]');
    if (existing) {
      const onReady = () => window.WorshipEngine?.setCatalog?.(catalog);
      if (window.WorshipEngine) onReady();
      else existing.addEventListener('load', onReady, { once: true });
      return () => {
        delete window.__WORSHIP_CATALOG__;
      };
    }

    const script = document.createElement('script');
    script.src = '/assets/js/worship-engine.js';
    script.async = true;
    script.dataset.worshipEngine = 'true';
    script.onload = () => {
      window.WorshipEngine?.setCatalog?.(catalog);
    };
    document.body.appendChild(script);

    return () => {
      delete window.__WORSHIP_CATALOG__;
    };
  }, []);

  return (
    <div className="worship-page worship-page--loaded">
      <WorshipModern catalog={getWorshipCatalog()} />
    </div>
  );
}
