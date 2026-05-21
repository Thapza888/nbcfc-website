'use client';

import { useEffect } from 'react';

export function useHeroParallax(imageId = 'youth-hero-parallax') {
  useEffect(() => {
    const heroImg = document.getElementById(imageId);
    if (!heroImg) return undefined;

    const onScroll = () => {
      const scrollValue = window.scrollY;
      if (scrollValue < 800) {
        heroImg.style.transform = `translateY(${scrollValue * 0.4}px)`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [imageId]);
}
