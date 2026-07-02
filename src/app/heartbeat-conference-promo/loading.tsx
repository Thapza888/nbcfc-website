import React from 'react';
import './loading.css';

/**
 * Shown while the /heartbeat-conference-promo segment loads (Next.js App Router).
 * Spinner pattern aligns with NBCFC promo / campaign loading states.
 */
export default function HeartbeatConferenceLoading() {
  return (
    <div className="heartbeat-loading">
      <div className="heartbeat-loading__spinner" role="status" aria-label="Loading page" />
      <p className="heartbeat-loading__text">Loading…</p>
    </div>
  );
}
