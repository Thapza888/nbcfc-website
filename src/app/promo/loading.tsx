import React from 'react';
import './loading.css';

/**
 * Shown while the /promo segment loads (Next.js App Router).
 * Spinner pattern aligns with sermons / other NBCFC loading states.
 */
export default function PromoLoading() {
  return (
    <div className="promo-loading">
      <div className="promo-loading__spinner" role="status" aria-label="Loading page" />
      <p className="promo-loading__text">Loading…</p>
    </div>
  );
}
