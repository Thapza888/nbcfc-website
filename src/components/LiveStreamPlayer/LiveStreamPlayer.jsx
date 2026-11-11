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
        >
          <span className="live-player__facade-bg" aria-hidden="true" />
          <span className="live-player__facade-shade" aria-hidden="true" />
          <span className="live-player__facade-content">
            <span className="live-player__play" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            {/*
              The visible wording is the accessible name, with the action word
              prepended for screen readers. The old aria-label replaced the name
              outright, so WCAG 2.5.3 (Label in Name) failed: the visible text
              "Join Us on SundayLive at 10:30…" was not contained in it.
            */}
            <span className="visually-hidden">Play live stream —</span>
            <span className="live-player__heading">Join Us on Sunday</span>
            <span className="live-player__sub">Live at 10:30 AM &amp; 5:00 PM (CAT)</span>
          </span>
        </button>
      )}
    </div>
  );
}
