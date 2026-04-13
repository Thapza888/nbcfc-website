'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './LatestMessage.css';

const LATEST_SERMON_KEYWORD = 'Sunday Celebration | NBCFC';
const PREFERRED_LATEST_VIDEO_ID = '1EAW3NFSG0g';
const SERMON_EXCLUDE_PATTERNS = ['#', 'worship', 'experience easter', 'trailer', 'teaser', 'announcement'];

const FALLBACK_LATEST = {
  title: 'Latest sermon from NBCFC',
  description:
    'Watch the newest Sunday Celebration message as soon as it is available on our YouTube channel.',
  publishedAt: '',
  videoUrl: '/sermons',
  thumbnail: '',
};

const PLACEHOLDER_THUMB =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect fill='%23e5e7eb' width='640' height='360'/%3E%3C/svg%3E";

function formatDate(iso) {
  if (!iso) return 'Latest Sunday';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Latest Sunday';
  return d.toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });
}

function extractVideoIdFromUrl(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return m ? m[1] : null;
}

function getThumbnailCandidates(video) {
  if (!video) return [PLACEHOLDER_THUMB];

  const id = video.id && !String(video.id).startsWith('fallback-')
    ? video.id
    : extractVideoIdFromUrl(video.videoUrl);

  if (id) {
    return [
      `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi/${id}/sddefault.jpg`,
      `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    ];
  }

  if (video.thumbnail && typeof video.thumbnail === 'string') {
    return [video.thumbnail];
  }

  return [PLACEHOLDER_THUMB];
}

function matchesLegacyKeyword(title) {
  return (title || '').toLowerCase().includes(LATEST_SERMON_KEYWORD.toLowerCase());
}

function isLikelySermonTitle(title) {
  const normalizedTitle = (title || '').toLowerCase();
  if (!normalizedTitle) return false;
  if (SERMON_EXCLUDE_PATTERNS.some((pattern) => normalizedTitle.includes(pattern))) return false;

  return (
    normalizedTitle.includes('pastor') ||
    normalizedTitle.includes('apostle') ||
    normalizedTitle.includes(' ps ') ||
    normalizedTitle.startsWith('ps ') ||
    normalizedTitle.includes('|')
  );
}

function pickLatestSermon(videos) {
  if (!Array.isArray(videos) || videos.length === 0) return null;

  const preferredMatch = videos.find((video) => {
    if (!video) return false;
    if (video.id === PREFERRED_LATEST_VIDEO_ID) return true;
    return (video.videoUrl || '').includes(PREFERRED_LATEST_VIDEO_ID);
  });
  if (preferredMatch) return preferredMatch;

  const exactMatch = videos.find((video) => matchesLegacyKeyword(video?.title));
  if (exactMatch) return exactMatch;

  const sermonLike = videos.find((video) => isLikelySermonTitle(video?.title));
  if (sermonLike) return sermonLike;

  return videos[0] || null;
}

export default function LatestMessage() {
  const [latest, setLatest] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [thumbIndex, setThumbIndex] = useState(0);

  useEffect(() => {
    // Update to the latest sermon details
    setLatest({
      title: 'Catch Our Latest Sermon',
      description: '',
      publishedAt: '2026-04-12',
      videoUrl: 'https://www.youtube.com/watch?v=1EAW3NFSG0g',
      thumbnail: 'https://i.ytimg.com/vi/1EAW3NFSG0g/maxresdefault.jpg',
    });
    setHasLoaded(true);
  }, []);

  const displayVideo = latest || FALLBACK_LATEST;
  const thumbnailCandidates = getThumbnailCandidates(displayVideo);
  const safeThumbIndex = Math.min(thumbIndex, thumbnailCandidates.length - 1);
  const thumbUrl = thumbnailCandidates[safeThumbIndex] || PLACEHOLDER_THUMB;

  useEffect(() => {
    setThumbIndex(0);
  }, [displayVideo?.videoUrl, displayVideo?.thumbnail, displayVideo?.title]);

  if (!hasLoaded) {
    return (
      <section className="latest-message" aria-label="Latest sermon highlight">
        <div className="latest-message__container container">
          <div className="latest-sermon-card">
            <div className="latest-sermon-card__media" aria-hidden="true">
              <Image
                src={PLACEHOLDER_THUMB}
                alt=""
                className="latest-sermon-card__media-img"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
              />
            </div>

            <div className="latest-sermon-card__content">
              <div className="latest-sermon-card__meta">
                <span className="latest-sermon-card__label">Latest Message</span>
                <span className="latest-sermon-card__date">Loading latest sermon...</span>
              </div>

              <h3 className="latest-sermon-card__title">Fetching the newest Sunday Celebration message</h3>

              <p className="latest-sermon-card__description">
                We are pulling the newest sermon directly from the NBCFC YouTube RSS feed.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const title = displayVideo.title;
  const description = displayVideo.description;
  const dateLabel = formatDate(displayVideo.publishedAt);
  const watchUrl = displayVideo.videoUrl || '/sermons';
  const isExternal = watchUrl.startsWith('http');

  return (
    <section className="latest-message" aria-label="Latest sermon highlight">
      <div className="latest-message__container container">
        <div className="latest-sermon-card">
          <div className="latest-sermon-card__media" aria-hidden="true">
            <Image
              src={thumbUrl}
              alt=""
              className="latest-sermon-card__media-img"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              onError={() => {
                setThumbIndex((current) => {
                  if (current < thumbnailCandidates.length - 1) return current + 1;
                  return current;
                });
              }}
            />
          </div>

          <div className="latest-sermon-card__content">
            <div className="latest-sermon-card__meta">
              <span className="latest-sermon-card__label">Latest Message</span>
              <span className="latest-sermon-card__date">{dateLabel}</span>
            </div>

            <h3 className="latest-sermon-card__title">{title}</h3>

            {description && (
              <p className="latest-sermon-card__description">{description}</p>
            )}

            <p className="latest-sermon-card__cta">Help us improve future sermon series — take a short, 2‑minute survey to share your feedback.</p>

            <div className="latest-sermon-card__actions">
              {isExternal ? (
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="latest-sermon-card__primary"
                >
                  Watch latest sermon
                </a>
              ) : (
                <Link href={watchUrl} className="latest-sermon-card__primary">
                  Watch latest sermon
                </Link>
              )}
              <Link href="/SeriesDiscussionsSurvey" className="latest-sermon-card__secondary" aria-label="Take the Series Survey">
                Take the Series Survey
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

