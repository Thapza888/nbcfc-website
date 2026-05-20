'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import './KidsFloatingPromo.css';

/** Add Cloudinary optimizations for the small floating asset */
function optimizeFloatingSrc(url) {
  if (typeof url !== 'string' || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url;
  }
  if (url.includes('f_auto') || url.includes('q_auto')) return url;
  return url.replace('/upload/', '/upload/f_auto,q_auto,c_limit,w_380/');
}

/** Two poses for the Lego-style character — alternates with a crossfade */
export const KIDS_FLOATING_PROMO_IMAGES = [
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779266347/ChatGPT_Image_May_20_2026_at_09_09_13_AM_ozjk24.png',
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779266352/ChatGPT_Image_May_20_2026_at_09_10_13_AM_x0h0rf.png',
];

const ROTATE_MS = 4800;
const CROSSFADE_S = 0.85;

export default function KidsFloatingPromo({ images = KIDS_FLOATING_PROMO_IMAGES }) {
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
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: 0.4 }}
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
