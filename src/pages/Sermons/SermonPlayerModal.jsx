'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function SermonPlayerModal({ playingVideo, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!playingVideo) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', handler);
  }, [playingVideo, onClose]);

  if (!playingVideo) return null;

  return (
    <div
      className="sermons__player-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
      onClick={onClose}
    >
      <div className="sermons__player-modal" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          className="sermons__player-close"
          onClick={onClose}
          aria-label="Close video"
        >
          <X className="sermons__player-close-icon" />
        </button>
        <div className="sermons__player-embed-wrap">
          <iframe
            title={playingVideo.title}
            src={`https://www.youtube.com/embed/${playingVideo.videoId}?autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="sermons__player-iframe"
          />
        </div>
        <p className="sermons__player-title">{playingVideo.title}</p>
      </div>
    </div>
  );
}
