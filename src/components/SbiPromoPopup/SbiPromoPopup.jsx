"use client";

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { eventFlyerAlt } from '../../lib/image-alt';
import { useIsClient } from '../../hooks/useIsClient';
import './SbiPromoPopup.css';

const SBI_POPUP_IMAGE = '/sbi-popup-oct-2026.jpg';

export default function SbiPromoPopup({ delay = 3000 }) {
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
    <div className="sbi-promo-popup-overlay" role="dialog" aria-modal="true" aria-label="Supernatural Bible Institute Promo">
      <div className="sbi-promo-popup">
        <button className="sbi-promo-popup-close" onClick={handleClose} aria-label="Close promo">×</button>
        <div className="sbi-promo-popup-content">
          <div className="sbi-promo-popup-image-container">
            <Image
              src={SBI_POPUP_IMAGE}
              alt={eventFlyerAlt('Supernatural Bible Institute', 'Applications are open for the Supernatural Bible Institute at NBCFC.')}
              width={800}
              height={914}
              unoptimized
              className="sbi-promo-popup-image"
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>
          <div className="sbi-promo-popup-body">
            <h3 className="sbi-promo-popup-title">Supernatural Bible Institute</h3>
            <p className="sbi-promo-popup-desc">
              Applications are open for the Supernatural Bible Institute at NBCFC. Start your journey today.
            </p>
            <div className="sbi-promo-popup-actions">
              <Link href="/supernatural-bible-institute" className="sbi-promo-popup-cta" onClick={handleTake}>
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
