'use client';

import React from 'react';

export default function HeartbeatPromoVideo({ videoId }) {
  return (
    <div className="heartbeat-conference__video-iframe-container">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}&rel=0&modestbranding=1&mute=1`}
        title="Heartbeat Women's Conference promo video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="heartbeat-conference__video-iframe"
      />
    </div>
  );
}
