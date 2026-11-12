'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './KidsFloatingPromo.css';

/** Transparent cutout + size cap for the corner character */
function optimizeFloatingSrc(url) {
  if (typeof url !== 'string' || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url;
  }
  if (url.includes('e_background_removal')) return url;
  return url.replace(
    '/upload/',
    '/upload/e_background_removal,f_png,q_auto:good,c_limit,w_420/'
  );
}

/** Two poses for the Lego-style character — alternates with a crossfade */
export const KIDS_FLOATING_PROMO_IMAGES = [
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779266347/ChatGPT_Image_May_20_2026_at_09_09_13_AM_ozjk24.png',
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779266352/ChatGPT_Image_May_20_2026_at_09_10_13_AM_x0h0rf.png',
];

const ROTATE_MS = 4800;
const CROSSFADE_S = 0.85;

export default function KidsFloatingPromo({ images = KIDS_FLOATING_PROMO_IMAGES }) {
  /*
    `prefers-reduced-motion`, and this component needs it in two places:

      • The entrance — `opacity 0→1`, a 16px travel and a 0.96→1 scale over
        450ms. Travel and scale are exactly what the media query exists to
        suppress, so under `reduce` the mounted state IS the resting state.
      • The pose rotation below, which already checked the media query
        imperatively before this change.

    The hook rather than a second `matchMedia`, because it is the house pattern
    (`WhatsHappening.jsx`, `PledgeSection.tsx`, `KidsPage.tsx`). It resolves
    synchronously on the first client render — `initPrefersReducedMotion()` runs
    before its own `useState` reads the value — so there is no flash of animated
    state to correct afterwards.
  */
  const reduceMotion = useReducedMotion();

  const uniq = useMemo(() => {
    const seen = new Set();
    const out = [];
    for (const u of images) {
      const s = optimizeFloatingSrc(u);
      if (s && !seen.has(s)) {
        seen.add(s);
        out.push(s);
      }
    }
    return out;
  }, [images]);

  const [active, setActive] = useState(0);
  const twoUp = uniq.length >= 2;

  useEffect(() => {
    if (!twoUp || typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return undefined;

    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % uniq.length);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, [twoUp, uniq.length]);

  if (!uniq.length) return null;

  return (
    <motion.div
      className="kids-floating-promo"
      initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={reduceMotion ? undefined : { duration: 0.45, ease: 'easeOut', delay: 0.4 }}
      role="img"
      aria-label="NBCFC Kids — friendly Lego-style character"
    >
      <div className="kids-floating-promo__frame">
        {uniq.map((src, i) => (
          <motion.img
            key={`kids-float-${i}`}
            src={src}
            alt=""
            className="kids-floating-promo__img"
            loading="eager"
            decoding="async"
            initial={false}
            animate={{
              opacity: !twoUp ? 1 : i === active ? 1 : 0,
              zIndex: !twoUp ? 1 : i === active ? 2 : 1,
            }}
            transition={{
              duration: CROSSFADE_S,
              ease: [0.4, 0, 0.2, 1],
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
