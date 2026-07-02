'use client';

import { useEffect } from 'react';

export function useHeroParallax(imageId = 'youth-hero-parallax') {
  useEffect(() => {
    const heroImg = document.getElementById(imageId);
    if (!heroImg) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    if (motionQuery.matches || mobileQuery.matches) {
      heroImg.style.transform = 'none';
      return undefined;
    }

    const onScroll = () => {
      const scrollValue = window.scrollY;
      if (scrollValue < 800) {
        heroImg.style.transform = `translate3d(0, ${scrollValue * 0.25}px, 0)`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [imageId]);
}
