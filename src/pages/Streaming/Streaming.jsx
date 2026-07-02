'use client';
import React from 'react';
import './Streaming.css';
import { useAnalytics } from '../../hooks/useAnalytics';

function Streaming() {
  useAnalytics('Streaming');
  
  return (
    <div className="streaming">
      <div className="streaming__container container">
        <span className="streaming__badge" aria-hidden="true">Coming soon</span>
        <h1 className="streaming__title">Streaming</h1>
        <p className="streaming__content">
          We&apos;re setting up the stage. Full live streams and on-demand experiences are on the way — grab a seat and stay tuned.
        </p>
        <div className="streaming__pulse" aria-hidden="true" />
      </div>
    </div>
  );
}

export default Streaming;


