// Programmer by Thapza
// Shared StreamWorks live player — used on /visit (Watch Online) and /streaming.
// Click-to-load facade: a branded "Join Us on Sunday" thumbnail shows first,
// so the slot never sits black off-air and the heavy iframe only loads on play.
'use client';

import React, { useState } from 'react';
import { trackEvent } from '../../lib/analytics';
import './LiveStreamPlayer.css';

const STREAM_URL =
  'https://assetcdn.streamworks.co.za/streamworksplayer.html?file=https://origin1.streamworks.co.za/live_abr/nbcfc_1/playlist.m3u8';

const THUMBNAIL_SRC = '/images/livestream-thumb.jpg';

export default function LiveStreamPlayer({ title = 'NBCFC Live Stream' }) {
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    trackEvent('livestream_play');
  };

  return (
    <div className="live-player">
      {started ? (
        <div className="live-player__frame">
          <iframe
            title={title}
            src={STREAM_URL}
            loading="lazy"
            scrolling="no"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          type="button"
          className="live-player__facade"
          onClick={start}
          aria-label="Play live stream — join us on Sunday"
        >
          <span className="live-player__facade-bg" aria-hidden="true" />
          <span className="live-player__facade-shade" aria-hidden="true" />
          <span className="live-player__facade-content" aria-hidden="true">
            <span className="live-player__play">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="live-player__heading">Join Us on Sunday</span>
            <span className="live-player__sub">Live at 10:30 AM &amp; 5:00 PM (CAT)</span>
          </span>
        </button>
      )}
    </div>
  );
}
