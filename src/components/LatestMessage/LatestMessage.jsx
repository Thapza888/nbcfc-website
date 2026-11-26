'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { sermonThumbnailAlt } from '../../lib/image-alt';
import './LatestMessage.css';

const PREFERRED_LATEST_VIDEO_ID = 'RBkcTSkooFY';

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

const LATEST_SERMON = {
  id: PREFERRED_LATEST_VIDEO_ID,
  // Title mirrors the YouTube video title verbatim. The component's convention:
  // text before the "|" is the headline, text after it is the preacher.
  //
  // Named for the message and the preacher, both read off the video's own title.
  // A stream titled for the service instead ("Sunday Celebration | NBCFC")
  // names neither, and the trailing "NBCFC" is the channel rather than a
  // speaker — the guard below drops it, leaving no preacher on the card.
  title: 'The Money Test | Pastor Nicky Van Der Westhuizen',
  description: '',
  publishedAt: '2026-11-22',
  videoUrl: 'https://youtu.be/RBkcTSkooFY',
  thumbnail: 'https://i.ytimg.com/vi/RBkcTSkooFY/maxresdefault.jpg',
};

export default function LatestMessage() {
  const [thumbIndex, setThumbIndex] = useState(0);
  /** Ignore duplicate onError for the same thumbnail URL (avoids skipping past a working fallback). */
  const lastFailedThumbUrlRef = useRef(null);

  const displayVideo = LATEST_SERMON;
  const thumbnailCandidates = getThumbnailCandidates(displayVideo);
  const safeThumbIndex = Math.min(thumbIndex, thumbnailCandidates.length - 1);
  const thumbUrl = thumbnailCandidates[safeThumbIndex] || PLACEHOLDER_THUMB;

  const videoIdentityKey =
    displayVideo?.videoUrl ||
    displayVideo?.thumbnail ||
    (displayVideo?.id != null ? String(displayVideo.id) : '') ||
    displayVideo?.title ||
    '';

  useEffect(() => {
    setThumbIndex(0);
    lastFailedThumbUrlRef.current = null;
  }, [videoIdentityKey]);

  // YouTube titles read "Sermon Name | Speaker", but some also carry the series
  // in the middle ("Sermon | Series | Speaker"). Take the first part as the
  // headline and the LAST part as the preacher, so a middle series name can
  // never be mistaken for the speaker.
  const rawTitle = displayVideo.title || '';
  const titleParts = rawTitle.split('|').map((part) => part.trim()).filter(Boolean);
  const sermonTitle = titleParts[0] || rawTitle;
  // Streams titled for the service rather than the sermon sign off with the
  // channel name ("Sunday Celebration | NBCFC"). That is not a preacher, so it
  // is dropped and the meta line falls back to the date alone.
  const speakerSegment = titleParts.length > 1 ? titleParts[titleParts.length - 1] : '';
  const speaker = speakerSegment.toLowerCase() === 'nbcfc' ? '' : speakerSegment;
  const description = displayVideo.description;
  const dateLabel = formatDate(displayVideo.publishedAt);
  // The date is set large in the panel from 641px up. Split into its parts here
  // rather than in CSS, because "22" and "NOV" are two type sizes, not one
  // string upper-cased.
  const publishedDate = new Date(displayVideo.publishedAt);
  const hasPublishedDate = !Number.isNaN(publishedDate.getTime());
  const dayNumber = hasPublishedDate
    ? new Intl.DateTimeFormat('en-ZA', { day: '2-digit' }).format(publishedDate)
    : '';
  const monthLabel = hasPublishedDate
    ? new Intl.DateTimeFormat('en-ZA', { month: 'short' }).format(publishedDate).toUpperCase()
    : '';
  const watchUrl = displayVideo.videoUrl || '/sermons';
  const isExternal = watchUrl.startsWith('http');
  const videoId = extractVideoIdFromUrl(displayVideo.videoUrl);
  const mediaContent = (
    <>
      <Image
        key={thumbUrl}
        src={thumbUrl}
        alt={sermonThumbnailAlt(sermonTitle)}
        className="latest-sermon-card__media-img"
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1240px) 60vw, 700px"
        unoptimized
        onError={() => {
          const list = getThumbnailCandidates(displayVideo);
          setThumbIndex((current) => {
            const failedUrl = list[current];
            if (!failedUrl || lastFailedThumbUrlRef.current === failedUrl) return current;
            lastFailedThumbUrlRef.current = failedUrl;
            return current < list.length - 1 ? current + 1 : current;
          });
        }}
      />
      <div className="latest-sermon-card__media-overlay" />
      {videoId && (
        <div className="latest-sermon-card__play" aria-hidden="true">
          <span className="latest-sermon-card__play-icon">▶</span>
        </div>
      )}
    </>
  );

  return (
    <section id="latest-message" className="latest-message" aria-label="Latest sermon highlight">
      <div className="latest-message__container container">
        <div className="latest-sermon-card">
          {/* Media — full-bleed cinematic backdrop */}
          <div className="latest-sermon-card__media-wrap">
            {isExternal ? (
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="latest-sermon-card__media"
                aria-label="Watch this Sunday's message on YouTube"
              >
                {mediaContent}
              </a>
            ) : (
              <Link
                href={watchUrl}
                className="latest-sermon-card__media"
                aria-label="Watch this Sunday's message"
              >
                {mediaContent}
              </Link>
            )}
          </div>

          {/* Content panel */}
          <div className="latest-sermon-card__content">
            <div className="latest-sermon-card__body">
              <div className="latest-sermon-card__meta">
                {speaker && (
                  <>
                    <span className="latest-sermon-card__speaker">{speaker}</span>
                    <span className="latest-sermon-card__sep" aria-hidden="true"> · </span>
                  </>
                )}
                <span className="latest-sermon-card__date">{dateLabel}</span>
              </div>

              {/* h2, not h3 — this sits directly under the page h1 on /resources
                  and /, so an h3 here skipped a level and broke the outline. */}
              <h2 className="latest-sermon-card__title">{sermonTitle || rawTitle}</h2>

              {description && (
                <p className="latest-sermon-card__description">{description}</p>
              )}

              {!description && (
                <p className="latest-sermon-card__description">
                  Receive a fresh word from this week&apos;s Sunday celebration and stay connected to what God is saying at NBCFC.
                </p>
              )}

              {/* The poster already says the sermon name and the preacher, so
                  this panel says the one thing the poster cannot: when. The
                  numeral and month are decorative; rail-full carries the date
                  as text for assistive tech. */}
              <div className="latest-sermon-card__rail">
                <time
                  className="latest-sermon-card__rail-date"
                  dateTime={displayVideo.publishedAt}
                >
                  <span className="latest-sermon-card__rail-day" aria-hidden="true">{dayNumber}</span>
                  <span className="latest-sermon-card__rail-month" aria-hidden="true">{monthLabel}</span>
                  <span className="latest-sermon-card__rail-full">{dateLabel}</span>
                </time>
              </div>

              <div className="latest-sermon-card__actions">
                {isExternal ? (
                  <a
                    href={watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="latest-sermon-card__primary"
                  >
                    Watch Latest Sermon
                  </a>
                ) : (
                  <Link href={watchUrl} className="latest-sermon-card__primary">
                    Watch Latest Sermon
                  </Link>
                )}
                <Link href="/sermons" className="latest-sermon-card__secondary" aria-label="View all sermons">
                  View All Sermons
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

