// Programmer by Thapza
// NBCFC YouTube Video Player Component

'use client';

import React from 'react';
import { sermonThumbnailAlt } from '../../lib/image-alt';
import { Play, ExternalLink } from 'lucide-react';

interface YouTubePlayerProps {
  videoId: string;
  title: string;
  className?: string;
  autoplay?: boolean;
}

export default function YouTubePlayer({ 
  videoId, 
  title, 
  className = "",
  autoplay = false 
}: YouTubePlayerProps) {
  // Debug logging
  console.log('YouTubePlayer Debug:', {
    videoId,
    title,
    className,
    autoplay
  });
  
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&controls=1&rel=0&modestbranding=1`;

  return (
    <div className={`youtube-player ${className}`}>
      <div className="youtube-player__container">
        <div className="youtube-player__wrapper">
          <iframe
            src={embedUrl}
            title={title}
            className="youtube-player__iframe"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        
        <div className="youtube-player__overlay">
          <div className="youtube-player__info">
            <h3 className="youtube-player__title">{title}</h3>
            <div className="youtube-player__actions">
              <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-player__external-link"
              >
                <ExternalLink size={20} />
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// YouTube Video Card Component
interface YouTubeVideoCardProps {
  video: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    publishedAt: string;
    duration: string;
    viewCount: string;
    channelTitle: string;
    videoUrl: string;
  };
  onClick?: (video: any) => void;
  className?: string;
}

export function YouTubeVideoCard({ video, onClick, className = "" }: YouTubeVideoCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatViewCount = (count: string) => {
    const num = parseInt(count);
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M views`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K views`;
    }
    return `${num} views`;
  };

  return (
    <div 
      className={`youtube-video-card ${className}`}
      onClick={() => onClick?.(video)}
    >
      <div className="youtube-video-card__thumbnail">
        <img 
          src={video.thumbnail} 
          alt={sermonThumbnailAlt(video.title)}
          className="youtube-video-card__image"
        />
        <div className="youtube-video-card__duration">
          {video.duration}
        </div>
        <div className="youtube-video-card__play-button">
          <Play size={24} aria-hidden="true" />
        </div>
      </div>
      
      <div className="youtube-video-card__content">
        <h3 className="youtube-video-card__title">{video.title}</h3>
        <p className="youtube-video-card__channel">{video.channelTitle}</p>
        <div className="youtube-video-card__meta">
          <span className="youtube-video-card__views">{formatViewCount(video.viewCount)}</span>
          <span className="youtube-video-card__date">{formatDate(video.publishedAt)}</span>
        </div>
        <p className="youtube-video-card__description">
          {video.description.substring(0, 100)}...
        </p>
      </div>
    </div>
  );
}
