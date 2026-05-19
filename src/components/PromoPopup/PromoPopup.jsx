"use client";

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './PromoPopup.css';

const PROMO_POPUP_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,c_limit,w_800/v1778672717/drilldown_bfrbc5.jpg';

export default function PromoPopup({ delay = 5000 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const handleClose = useCallback(() => setVisible(false), []);
  const handleTake = useCallback(() => setVisible(false), []);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, handleClose]);

  if (!visible) return null;

  return (
    <div className="promo-popup-overlay" role="dialog" aria-modal="true" aria-label="Beyond Conference Promo">
      <div className="promo-popup">
        <button className="promo-popup-close" onClick={handleClose} aria-label="Close promo">×</button>
        <div className="promo-popup-content">
          <div className="promo-popup-image-container">
            <Image
              src={PROMO_POPUP_IMAGE}
              alt="Beyond Conference"
              fill
              unoptimized
              className="promo-popup-image"
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>
          <div className="promo-popup-body">
            <h3 className="promo-popup-title">Beyond Conference</h3>
            <p className="promo-popup-desc">Join us for an unforgettable week of worship, teaching, and impartation. Don't miss out!</p>
            <div className="promo-popup-actions">
              <Link href="/promo" className="promo-popup-cta" onClick={handleTake}>
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
