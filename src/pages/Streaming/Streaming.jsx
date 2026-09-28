'use client';
import React from 'react';
import './Streaming.css';
import LiveStreamPlayer from '../../components/LiveStreamPlayer/LiveStreamPlayer';
import { useAnalytics } from '../../hooks/useAnalytics';

function Streaming() {
  useAnalytics('Streaming');

  return (
    <div className="streaming">
      <div className="streaming__container container">
        <span className="streaming__badge">
          <span className="streaming__live-dot" aria-hidden="true" />
          Live
        </span>
        <h1 className="streaming__title">Watch Live</h1>
        <p className="streaming__content">
          Join our Sunday Celebration live at 10:30 AM &amp; 5:00 PM (CAT) —
          worship, the Word, and the NBCFC family, wherever you are.
        </p>
        <div className="streaming__player">
          <LiveStreamPlayer title="NBCFC Live — Sunday Celebration" />
        </div>
        <p className="streaming__note">
          Missed the live broadcast? Catch up anytime on our sermons page or YouTube channel.
        </p>
      </div>
    </div>
  );
}

export default Streaming;
