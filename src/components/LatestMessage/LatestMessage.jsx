'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { sermonThumbnailAlt } from '../../lib/image-alt';
import './LatestMessage.css';

const PREFERRED_LATEST_VIDEO_ID = '-KvF5q8Ck54';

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
  title: 'He will be called - Wonderful Counsellor | Pastor Nicky Van Der Westhuizen',
  description: '',
  publishedAt: '2026-11-29',
  videoUrl: 'https://youtu.be/-KvF5q8Ck54',
  thumbnail: 'https://i.ytimg.com/vi/-KvF5q8Ck54/maxresdefault.jpg',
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
  // in the middle ("Sermon | Series | Speaker"). Only the first part is used,
  // as the headline. The preacher's name is printed on the poster itself and is
  // deliberately not repeated in this block.
  const rawTitle = displayVideo.title || '';
  const titleParts = rawTitle.split('|').map((part) => part.trim()).filter(Boolean);
  const sermonTitle = titleParts[0] || rawTitle;
  const description = displayVideo.description;
  const dateLabel = formatDate(displayVideo.publishedAt);
  // The date is the only type this block sets, so it is split here into its
  // two sizes rather than upper-cased as one string in CSS.
  const publishedDate = new Date(displayVideo.publishedAt);
  const hasPublishedDate = !Number.isNaN(publishedDate.getTime());
  const dayNumber = hasPublishedDate
    ? new Intl.DateTimeFormat('en-ZA', { day: '2-digit' }).format(publishedDate)
    : '';
  const monthLabel = hasPublishedDate
    ? new Intl.DateTimeFormat('en-ZA', { month: 'long' }).format(publishedDate).toUpperCase()
    : '';
  const watchUrl = displayVideo.videoUrl || '/sermons';
  const isExternal = watchUrl.startsWith('http');
  // No overlay, no play disc. A poster is a print, not a player: the whole
  // image is the link, and the line beside it names the action.
  const mediaContent = (
    <Image
      key={thumbUrl}
      src={thumbUrl}
      alt={sermonThumbnailAlt(sermonTitle)}
      className="latest-sermon-card__media-img"
      fill
      sizes="(max-width: 1024px) 100vw, 62vw"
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
  );

  return (
    <section id="latest-message" className="latest-message" aria-label="Latest sermon highlight">
      <div className="latest-message__container container">
        <div className="latest-sermon-card">
          {/* The poster, as a print rather than a player: a keyline and the
              image, no frame, no shadow, no chrome. */}
          <div className="latest-sermon-card__poster">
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

          <div className="latest-sermon-card__content">
            {/* The date, and nothing the poster already says. The preacher's
                name used to sit here, directly repeating the name printed on
                the poster a few inches to the right of it. */}
            <time className="latest-sermon-card__date" dateTime={displayVideo.publishedAt}>
              <span className="latest-sermon-card__day" aria-hidden="true">{dayNumber}</span>
              <span className="latest-sermon-card__month" aria-hidden="true">{monthLabel}</span>
              <span className="latest-sermon-card__date-text">{dateLabel}</span>
            </time>

            {/* h2, not h3 — this sits directly under the page h1 on /resources
                and /, so an h3 here skipped a level and broke the outline.
                Painted on phones only; from 641 the poster is large enough to
                carry the title and this stays in the accessibility tree. */}
            <h2 className="latest-sermon-card__title">{sermonTitle || rawTitle}</h2>

            {description && (
              <p className="latest-sermon-card__description">{description}</p>
            )}

            {!description && (
              <p className="latest-sermon-card__description">
                Receive a fresh word from this week&apos;s Sunday celebration and stay connected to what God is saying at NBCFC.
              </p>
            )}

            <div className="latest-sermon-card__actions">
              {isExternal ? (
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="latest-sermon-card__primary"
                >
                  <span>Watch Latest Sermon</span>
                  <span className="latest-sermon-card__arrow" aria-hidden="true">→</span>
                </a>
              ) : (
                <Link href={watchUrl} className="latest-sermon-card__primary">
                  <span>Watch Latest Sermon</span>
                  <span className="latest-sermon-card__arrow" aria-hidden="true">→</span>
                </Link>
              )}
              <Link href="/sermons" className="latest-sermon-card__secondary" aria-label="View all sermons">
                View All Sermons
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
