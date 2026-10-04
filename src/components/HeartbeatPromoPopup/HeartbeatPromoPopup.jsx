'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { eventFlyerAlt } from '../../lib/image-alt';
import { useIsClient } from '../../hooks/useIsClient';
import './HeartbeatPromoPopup.css';

/**
 * Schedule when the homepage promo popup swaps content.
 * South Africa is UTC+2 (SAST). NBCFC is in Boksburg.
 */
const POPUP_SCHEDULE = {
  swapAt: new Date('2026-07-26T00:00:00+02:00'),
  portalShowAt: new Date('2026-08-12T00:00:00+02:00'),
};

/**
 * Master switch — Heartbeat Women's Conference (28–29 Aug 2026) is over.
 * Set to true to re-enable the popup for a future event.
 */
const POPUP_ENABLED = false;

/**
 * Two popup variants. The active one is chosen client-side based on
 * POPUP_SCHEDULE.swapAt — before that timestamp the Heartbeat conference
 * variant shows; from that timestamp onward the Quarter 4 Small Groups
 * variant takes over. SSR/CSR mismatch is impossible because the popup
 * doesn't render at all until isClient (handled in useIsClient).
 */
const POPUP_VARIANTS = {
  heartbeat: {
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,c_limit,w_800/v1782811627/OFFICIAL_HEARTBEAT_DESIGN_yoipxg.jpg',
    imageWidth: 1080,
    imageHeight: 1350,
    alt: eventFlyerAlt('Heartbeat Conference', 'Join us for Heartbeat Conference at NBCFC.'),
    title: 'Heartbeat Conference',
    description:
      '28–29 August 2026 at NBCFC. A powerful weekend for women with Ps Tyneal van der Westhuizen, Dr Pearl Kupe, and Ps Lillian. Free event — registration required.',
    href: '/heartbeat-conference-promo',
    cta: 'Sign Up',
  },
  smallGroups: {
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/f_auto,q_auto,c_limit,w_800/v1784802080/q-3_SMALL_GROUPS_AD_cyk0pi.png',
    imageWidth: 1080,
    imageHeight: 1350,
    alt: 'Quarter 4 Small Groups — registration now open at NBCFC.',
    title: 'Small Groups — Quarter 4',
    description:
      'Quarter 4 registration is now open. Find a group and grow with people who care about you.',
    href: '/small-groups',
    cta: 'Sign Up',
  },
  heartbeatPortal: {
    image:
      'https://res.cloudinary.com/drto6ifro/image/upload/v1786520679/WATCHPARTYDESIGN_fv88km.jpg',
    imageWidth: 1080,
    imageHeight: 1350,
    alt: 'Host a Heartbeat watch party — register now',
    title: '',
    description: '',
    href: 'https://heartbeat-port.vercel.app/',
    external: true,
    nowOpen: true,
    cta: 'Sign up',
  },
};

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

  // Three-variant routing: portal → smallGroups → heartbeat (original)
  const variant = useMemo(() => {
    if (!isClient) return POPUP_VARIANTS.heartbeatPortal;
    if (Date.now() >= POPUP_SCHEDULE.portalShowAt.getTime()) return POPUP_VARIANTS.heartbeatPortal;
    return Date.now() >= POPUP_SCHEDULE.swapAt.getTime()
      ? POPUP_VARIANTS.smallGroups
      : POPUP_VARIANTS.heartbeat;
  }, [isClient]);

  // Popup disabled — Heartbeat Women's Conference (28–29 Aug 2026) is over.
  if (!POPUP_ENABLED || !isClient || !visible) return null;

  return (
    <div
      className="heartbeat-promo-popup-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={variant.title}
    >
      <div className="heartbeat-promo-popup">
        <button className="heartbeat-promo-popup-close" onClick={handleClose} aria-label="Close promo">×</button>
        <div className="promo-popup-content">
          <div className="heartbeat-promo-popup-image-container">
            {variant.nowOpen && (
              <span className="heartbeat-promo-popup-badge">Now Open</span>
            )}
            <Image
              src={variant.image}
              alt={variant.alt}
              width={variant.imageWidth}
              height={variant.imageHeight}
              unoptimized
              className="promo-popup-image"
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>
          <div className="heartbeat-promo-popup-body">
            {variant.title ? (
              <h3 className="heartbeat-promo-popup-title">{variant.title}</h3>
            ) : null}
            {variant.description ? (
              <p className="heartbeat-promo-popup-desc">{variant.description}</p>
            ) : null}
            <div className="heartbeat-promo-popup-actions">
              {variant.external ? (
                <a
                  href={variant.href}
                  className="heartbeat-promo-popup-cta heartbeat-promo-popup-cta--external"
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleTake}
                >
                  {variant.cta}
                </a>
              ) : (
                <Link href={variant.href} className="heartbeat-promo-popup-cta" onClick={handleTake}>
                  {variant.cta}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
