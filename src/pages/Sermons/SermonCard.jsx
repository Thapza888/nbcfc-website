// Programmer by Thapza
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Youtube } from 'lucide-react';
import { fadeInUp } from '../../components/Animations/Animations';
import { formatSermonDate, PAGE_SIZE } from '../../lib/sermon-catalogue';

const PLACEHOLDER_THUMB =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='480' height='270' viewBox='0 0 480 270'%3E%3Crect fill='%23e5e7eb' width='480' height='270'%3E%3C/rect%3E%3C/svg%3E";

/** hqdefault is 480×360 with 4:3 letterbox bars; object-fit: cover crops them. */
function thumbUrl(id) {
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : PLACEHOLDER_THUMB;
}

function SermonCard({ sermon, index = 0, reducedMotion = false }) {
  const [fallback, setFallback] = useState(false);
  // Prerendered as a Pages Router route with no props — see SermonDetail.
  if (!sermon) return null;
  const src = fallback ? PLACEHOLDER_THUMB : thumbUrl(sermon.id);
  const external = Boolean(sermon.external);
  const href = external ? sermon.videoUrl : `/sermons/${sermon.id}`;
  const delay = reducedMotion ? 0 : (index % PAGE_SIZE) * 0.05;

  const body = (
    <>
      <div className="sermons__card-thumb">
        <Image
          src={src}
          alt=""
          className="sermons__card-img"
          width={480}
          height={360}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          loading="lazy"
          unoptimized
          onError={() => setFallback(true)}
        />
        <div className="sermons__card-overlay" aria-hidden="true">
          <div className="sermons__card-play-btn">
            <Play className="sermons__card-play-icon" />
          </div>
        </div>
        {sermon.duration ? (
          <span className="sermons__card-duration">{sermon.duration}</span>
        ) : null}
      </div>

      <div className="sermons__card-body">
        <h3 className="sermons__card-title">{sermon.title}</h3>
        <div className="sermons__card-meta">
          <span className="sermons__card-date">{formatSermonDate(sermon.date)}</span>
          {external ? (
            <Youtube className="sermons__card-source" aria-hidden="true" />
          ) : null}
        </div>
      </div>
    </>
  );

  return (
    <motion.div
      variants={fadeInUp}
      initial={reducedMotion ? false : 'initial'}
      animate={reducedMotion ? false : 'animate'}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: 'easeOut', delay }}
    >
      {external ? (
        <a
          className="sermons__card"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {body}
          <span className="sermons__sr-only"> (opens on YouTube)</span>
        </a>
      ) : (
        <Link className="sermons__card" href={href}>
          {body}
        </Link>
      )}
    </motion.div>
  );
}

export default SermonCard;
