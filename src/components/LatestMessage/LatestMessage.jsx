'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import './LatestMessage.css';

const FALLBACK_LATEST = {
  title: 'Celebration Sunday Service | 15 March 2026',
  description:
    'We hope that you enjoyed our Sunday Celebration. Let us know your thoughts on our new series “Who is this Man?”.',
  publishedAt: '2026-03-15T00:00:00Z',
  videoUrl: 'https://www.youtube.com/watch?v=SZ-THmWvAyU',
  thumbnail: 'https://i.ytimg.com/vi/SZ-THmWvAyU/hqdefault.jpg',
};

const PLACEHOLDER_THUMB =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect fill='%23e5e7eb' width='640' height='360'/%3E%3C/svg%3E";

function formatDate(iso) {
  if (!iso) return 'Latest Sunday';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Latest Sunday';
  return d.toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });
}

function isSermonOnly(video) {
  const title = (video?.title || '').toLowerCase();
  if (!title) return true;
  const blockedPhrases = [
    'shorts',
    'morning live',
    'upcoming',
    'premiere',
    'countdown',
    'live in',
  ];
  return !blockedPhrases.some((phrase) => title.includes(phrase));
}

function isMainService(video) {
  const title = (video?.title || '').toLowerCase();
  if (!title) return false;
  const positiveKeywords = [
    'sunday service',
    'sunday celebration',
    'sunday',
    'service',
    'church online',
  ];
  return positiveKeywords.some((kw) => title.includes(kw));
}

function extractVideoIdFromUrl(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return m ? m[1] : null;
}

function getThumbnail(video) {
  if (!video) return PLACEHOLDER_THUMB;
  if (video.thumbnail && typeof video.thumbnail === 'string') return video.thumbnail;
  const id = video.id && !String(video.id).startsWith('fallback-')
    ? video.id
    : extractVideoIdFromUrl(video.videoUrl);
  if (id) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  return PLACEHOLDER_THUMB;
}

export default function LatestMessage() {
  const latest = FALLBACK_LATEST;

  const title = latest.title;
  const description = latest.description;
  const dateLabel = formatDate(latest.publishedAt);
  const watchUrl = latest.videoUrl || '/sermons';
  const isExternal = watchUrl.startsWith('http');
  const thumbUrl = getThumbnail(latest || FALLBACK_LATEST);

  return (
    <section className="latest-message" aria-label="Latest sermon highlight">
      <div className="latest-message__container container">
        <div className="latest-sermon-card">
          <div className="latest-sermon-card__media" aria-hidden="true">
            <img
              src={thumbUrl}
              alt=""
              className="latest-sermon-card__media-img"
              loading="lazy"
            />
          </div>

          <div className="latest-sermon-card__content">
            <div className="latest-sermon-card__meta">
              <span className="latest-sermon-card__label">Latest Message</span>
              <span className="latest-sermon-card__date">{dateLabel}</span>
            </div>

            <h3 className="latest-sermon-card__title">{title}</h3>

            <p className="latest-sermon-card__description">{description}</p>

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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

