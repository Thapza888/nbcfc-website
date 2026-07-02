// Programmer by Thapza
'use client';
import React from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { sermons } from '../../data/sermons';
import { useAnalytics } from '../../hooks/useAnalytics';
import { sermonThumbnailAlt } from '../../lib/image-alt';

const YouTubePlayer = dynamic(() => import('../../components/YouTube/YouTubePlayer'), {
  ssr: false,
  loading: () => (
    <div className="sermons__video-loading" role="status" aria-live="polite">
      Loading player…
    </div>
  ),
});

function SermonDetail({ params }) {
  const { id } = params || {};
  const sermon = sermons.find((s) => s.id === id);
  useAnalytics(`SermonDetail:${id}`);

  if (!sermon) {
    return (
      <div className="sermons">
        <div className="sermons__container container">
          <h1 className="sermons__title">Sermon Not Found</h1>
          <p className="sermons__content">We couldn't find that message.</p>
        </div>
      </div>
    );
  }

  // Extract video ID from YouTube URL
  const getVideoId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  const videoId = getVideoId(sermon.videoUrl);
  
  // Debug logging
  console.log('Sermon Detail Debug:', {
    sermonId: sermon.id,
    videoUrl: sermon.videoUrl,
    videoId: videoId,
    hasVideoId: !!videoId
  });

  return (
    <div className="sermons">
      <div className="sermons__container container">
        <div className="sermons__detail">
          <div className="sermons__detail-header">
            <h1 className="sermons__title">{sermon.title}</h1>
            <p className="sermons__meta">{sermon.speaker} • {new Date(sermon.date).toLocaleDateString()}</p>
            <p className="sermons__description">{sermon.description}</p>
          </div>
          
          {videoId ? (
            <div className="sermons__video-section">
              <YouTubePlayer 
                videoId={videoId}
                title={sermon.title}
                className="sermons__video-player"
                autoplay={false}
              />
            </div>
          ) : (
            <div className="sermons__no-video">
              {sermon.thumbnail ? (
                <Image
                  src={sermon.thumbnail}
                  alt={sermonThumbnailAlt(sermon.title)}
                  className="sermons__thumb"
                  width={1280}
                  height={720}
                  priority
                  sizes="(max-width: 768px) 100vw, 800px"
                />
              ) : (
                <div className="sermons__placeholder">
                  <h3>Video Coming Soon</h3>
                  <p>This sermon video will be available soon.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SermonDetail;


