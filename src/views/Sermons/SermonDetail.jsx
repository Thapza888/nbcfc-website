// Programmer by Thapza
'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ExternalLink } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { useAnalytics } from '../../hooks/useAnalytics';
import { displayTitle, formatSermonDate, youtubeIdFromUrl } from '../../lib/sermon-catalogue';
import SermonCard from './SermonCard';
import './Sermons.css';

const YouTubePlayer = dynamic(() => import('../../components/YouTube/YouTubePlayer'), {
  ssr: false,
  loading: () => (
    <div className="sermons__video-loading" role="status" aria-live="polite">
      Loading player…
    </div>
  ),
});

/**
 * `related` defaulted to `[]`, which made TypeScript infer `never[]` for the
 * prop and reject the real `Sermon[]` the page passes. Typed from the catalogue.
 *
 * @param {{
 *   sermon: import('../../lib/sermon-catalogue').Sermon,
 *   related?: import('../../lib/sermon-catalogue').Sermon[],
 * }} props
 */
function SermonDetail({ sermon, related = [] }) {
  const headingRef = useRef(null);
  const reduceMotion = useReducedMotion();
  useAnalytics(`SermonDetail:${sermon?.id || 'unknown'}`);

  // Keyboard and screen-reader users land on the headline, not on the archive
  // card they clicked (DESIGN.md §12.7).
  useEffect(() => {
    if (sermon) headingRef.current?.focus();
  }, [sermon?.id]);

  // `src/pages` is also read as the Pages Router root, so this file is
  // prerendered as /Sermons/SermonDetail with no props. Render a valid
  // document instead of throwing.
  if (!sermon) {
    return (
      <div className="sermons sermons__detail-page">
        <div className="sermons__container">
          <h1 className="sermons__detail-title">Sermon not found</h1>
          <p className="sermons__detail-meta">That message is not in the archive.</p>
          <Link className="sermons__detail-back" href="/sermons">All sermons</Link>
        </div>
      </div>
    );
  }

  const videoId = youtubeIdFromUrl(sermon.videoUrl) || sermon.id;
  const title = displayTitle(sermon.title, sermon.speaker);
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  const meta = [
    sermon.speaker ? { key: 'speaker', value: sermon.speaker } : null,
    { key: 'date', value: formatSermonDate(sermon.date), date: sermon.date },
    sermon.duration ? { key: 'duration', value: sermon.duration } : null,
  ].filter(Boolean);

  return (
    <div className="sermons sermons__detail-page">
      <div className="sermons__container">
        <nav className="sermons__breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/sermons">Sermons</Link>
            </li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>

        <header className="sermons__detail-header">
          <h1 className="sermons__detail-title" tabIndex={-1} ref={headingRef}>
            {title}
          </h1>
          <p className="sermons__detail-meta">
            {meta.map((item, index) => (
              <React.Fragment key={item.key}>
                {index > 0 ? <span aria-hidden="true">·</span> : null}
                {item.date ? (
                  <time dateTime={item.date}>{item.value}</time>
                ) : (
                  <span>{item.value}</span>
                )}
              </React.Fragment>
            ))}
          </p>
        </header>

        <div className="sermons__player">
          <YouTubePlayer videoId={videoId} title={sermon.title} autoplay={false} />
        </div>

        <div className="sermons__detail-actions">
          <a
            className="sermons__detail-btn"
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="sermons__detail-btn-icon" aria-hidden="true" />
            Watch on YouTube
            <span className="sermons__sr-only"> (opens in a new tab)</span>
          </a>
          <Link className="sermons__detail-back" href="/sermons">
            All sermons
          </Link>
        </div>

        {related.length > 0 ? (
          <section className="sermons__related" aria-labelledby="more-messages">
            <h2 id="more-messages" className="sermons__related-title">
              More messages
            </h2>
            <div className="sermons__grid sermons__grid--related">
              {related.map((item, index) => (
                <SermonCard
                  key={item.id}
                  sermon={item}
                  index={index}
                  reducedMotion={Boolean(reduceMotion)}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}

export default SermonDetail;
