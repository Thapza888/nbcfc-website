'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { eventFlyerAlt } from '../../lib/image-alt';
import { useIsClient } from '../../hooks/useIsClient';
import './HeartbeatPromoPopup.css';

const HEARTBEAT_POPUP_IMAGE =
  'https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,c_limit,w_800/v1782811627/OFFICIAL_HEARTBEAT_DESIGN_yoipxg.jpg';

export default function HeartbeatPromoPopup({ delay = 5000 }) {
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
    <div className="heartbeat-promo-popup-overlay" role="dialog" aria-modal="true" aria-label="Heartbeat Conference Promo">
      <div className="heartbeat-promo-popup">
        <button className="heartbeat-promo-popup-close" onClick={handleClose} aria-label="Close promo">×</button>
        <div className="promo-popup-content">
          <div className="heartbeat-promo-popup-image-container">
            <Image
              src={HEARTBEAT_POPUP_IMAGE}
              alt={eventFlyerAlt('Heartbeat Conference', 'Join us for Heartbeat Conference at NBCFC.')}
              width={1080}
              height={1350}
              unoptimized
              className="promo-popup-image"
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>
          <div className="heartbeat-promo-popup-body">
            <h3 className="heartbeat-promo-popup-title">Heartbeat Conference</h3>
            <p className="heartbeat-promo-popup-desc">
              28–29 August 2026 at NBCFC. A powerful weekend for women with Ps Tyneal van der Westhuizen, Dr Pearl Kupe, and Ps Lillian.
              Free event — registration required.
            </p>
            <div className="heartbeat-promo-popup-actions">
              <Link href="/heartbeat-conference-promo" className="heartbeat-promo-popup-cta" onClick={handleTake}>
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
