'use client';

import { useEffect } from 'react';

/**
 * Adds .visible to .reveal-up elements inside root when they enter the viewport.
 */
export function useScrollReveal(rootSelector = '.youth-418') {
  useEffect(() => {
    const root = document.querySelector(rootSelector);
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;

    const elements = root.querySelectorAll('.reveal-up');
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [rootSelector]);
}
