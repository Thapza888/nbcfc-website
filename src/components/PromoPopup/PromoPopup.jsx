"use client";

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { eventFlyerAlt } from '../../lib/image-alt';
import { useIsClient } from '../../hooks/useIsClient';
import './PromoPopup.css';

const PROMO_POPUP_IMAGE =
  'https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,c_limit,w_800/v1782119512/d017cc93-d8b5-4b96-8ca7-fe902cbc087a_rng75g.jpg';

export default function PromoPopup({ delay = 5000 }) {
  const isClient = useIsClient();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isClient) return;
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay, isClient]);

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

  if (!isClient || !visible) return null;

  return (
    <div className="promo-popup-overlay" role="dialog" aria-modal="true" aria-label="Beyond Conference Promo">
      <div className="promo-popup">
        <button className="promo-popup-close" onClick={handleClose} aria-label="Close promo">×</button>
        <div className="promo-popup-content">
          <div className="promo-popup-image-container">
            <Image
              src={PROMO_POPUP_IMAGE}
              alt={eventFlyerAlt('Beyond Conference', 'Join us for Beyond Conference at NBCFC.')}
              width={1080}
              height={1350}
              unoptimized
              className="promo-popup-image"
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>
          <div className="promo-popup-body">
            <h3 className="promo-popup-title">Beyond Conference</h3>
            <p className="promo-popup-desc">
              30 June – 2 July at NBCFC. Three evenings of worship, teaching, and impartation with Apostle Nicky
              and Ps Lillian, plus guest speakers. Free event — registration required.
            </p>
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
