'use client';

import React from 'react';
import Link from 'next/link';
import './PromoConference.css';

export default function PromoConference() {
  return (
    <div className="promo-conference promo-conference--ended">
      <section className="promo-conference__hero" aria-label="Conference ended">
        <div className="promo-conference__hero-overlay-bg" aria-hidden="true" />
        <div className="container promo-conference__ended-content">
          <div className="promo-conference__ended-card">
            <div className="promo-conference__ended-badge">Beyond Conference 2026</div>
            <h1 className="promo-conference__ended-title">
              Thank You for
              <br />
              <span className="promo-conference__ended-title-em">Being Part of It</span>
            </h1>
            <div className="promo-conference__ended-divider" aria-hidden="true" />
            <p className="promo-conference__ended-subtitle">
              The Beyond Conference has concluded. We were blessed to gather with you.
            </p>
            <p className="promo-conference__ended-message">
              Watch this space for details on <strong>Beyond Conference 2027</strong> — same heart, greater move.
            </p>
            <div className="promo-conference__ended-actions">
              <Link href="/" className="promo-conference__btn promo-conference__btn--primary">
                Visit Homepage
              </Link>
              <a
                href="https://www.youtube.com/watch?v=kWU35sFv6r8&list=PLNFM3INhwJwY"
                className="promo-conference__btn promo-conference__btn--outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch Recordings on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
