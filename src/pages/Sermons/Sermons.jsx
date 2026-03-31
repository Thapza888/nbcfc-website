// Programmer by Thapza
// NBCFC EPIC Sermons Page — Redesigned

'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../components/Animations/Animations';
import { fetchYouTubeVideos } from '../../lib/cms';
import { Play, Calendar, Youtube, ExternalLink, X, Clock } from 'lucide-react';
import './Sermons.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

/* ─── helpers ─── */
const SERMON_KEYWORDS = [
  'pastor nicky van der westhuizen',
  'apostle nicky van der westhuizen',
  'ps nicky van der westhuizen',
  'pastor andrew walton',
  'ps andrew walton',
  'pastor tshepiso malahlela',
  'ps tshepiso malahlela',
];

const SERMON_EXCLUDE_PATTERNS = ['#', 'worship', 'experience easter', 'trailer', 'teaser', 'announcement'];

function isSermonOnly(v) {
  const title = `${v?.title || ''}`.toLowerCase();
  const text = `${v?.title || ''} ${v?.description || ''}`.toLowerCase();

  if (SERMON_EXCLUDE_PATTERNS.some((word) => title.includes(word))) return false;
  if (SERMON_KEYWORDS.some((word) => text.includes(word))) return true;

  // Many current uploads use "Ps ..." plus a pipe-delimited sermon title.
  return (title.includes('|') && (title.includes(' ps ') || title.startsWith('ps ')));
}

function byNewestFirst(a, b) {
  return new Date(b?.publishedAt || 0) - new Date(a?.publishedAt || 0);
}

function getNewestSermons(videos) {
  if (!Array.isArray(videos)) return [];
  return videos.filter(isSermonOnly).sort(byNewestFirst);
}

function extractId(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return m ? m[1] : null;
}

function thumbUrl(video) {
  if (!video) return null;
  const id = video.id && !String(video.id).startsWith('fallback-') ? video.id : extractId(video.videoUrl);
  if (id) return video.thumbnail?.includes('ytimg') ? video.thumbnail : `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  return video.thumbnail || null;
}

function sortVideos(arr, by) {
  const sorted = [...arr];
  if (by === 'oldest') sorted.sort((a, b) => new Date(a.publishedAt || 0) - new Date(b.publishedAt || 0));
  else if (by === 'popular') sorted.sort((a, b) => (parseInt(b.viewCount) || 0) - (parseInt(a.viewCount) || 0));
  else sorted.sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));
  return sorted;
}

/* Neutral placeholder when no thumbnail (no logo fallback) */
const PLACEHOLDER_THUMB = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360' viewBox='0 0 640 360'%3E%3Crect fill='%23e5e7eb' width='640' height='360'/%3E%3C/svg%3E";

const FALLBACK_VIDEOS = [
  { id: 'fallback-1', title: 'Activating the Supernatural Power of God', description: 'Learn how to walk in the miraculous power of God in your daily life.', thumbnail: PLACEHOLDER_THUMB, videoUrl: 'https://www.youtube.com/@NBCFConline', publishedAt: new Date().toISOString(), duration: '50:30' },
  { id: 'fallback-2', title: 'Living in Freedom Through Christ', description: 'Discover the freedom that comes from walking with Jesus.', thumbnail: PLACEHOLDER_THUMB, videoUrl: 'https://www.youtube.com/@NBCFConline', publishedAt: new Date(Date.now() - 7*864e5).toISOString(), duration: '45:15' },
  { id: 'fallback-3', title: 'Discovering Your God-Given Purpose', description: "Find your unique calling and purpose in God's kingdom.", thumbnail: PLACEHOLDER_THUMB, videoUrl: 'https://www.youtube.com/@NBCFConline', publishedAt: new Date(Date.now() - 14*864e5).toISOString(), duration: '48:20' },
  { id: 'fallback-4', title: 'Making a Difference in Your Community', description: 'How to impact your world for Christ and make a lasting difference.', thumbnail: PLACEHOLDER_THUMB, videoUrl: 'https://www.youtube.com/@NBCFConline', publishedAt: new Date(Date.now() - 21*864e5).toISOString(), duration: '52:10' },
  { id: 'fallback-5', title: 'Encountering God in Worship', description: 'Experience the presence of God through authentic worship.', thumbnail: PLACEHOLDER_THUMB, videoUrl: 'https://www.youtube.com/@NBCFConline', publishedAt: new Date(Date.now() - 28*864e5).toISOString(), duration: '46:45' },
  { id: 'fallback-6', title: 'Walking in Faith and Miracles', description: 'Understanding faith and how to see miracles in your life.', thumbnail: PLACEHOLDER_THUMB, videoUrl: 'https://www.youtube.com/@NBCFConline', publishedAt: new Date(Date.now() - 35*864e5).toISOString(), duration: '49:30' },
];

/* ─── main component ─── */
function Sermons() {
  const [playingVideo, setPlayingVideo] = useState(null);
  const [latestSermon, setLatestSermon] = useState(null);
  const playerCloseRef = useRef(null);

  // Fetch latest sermon for spotlight
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch('/api/youtube?action=latest&source=rss&maxResults=20', { cache: 'no-store' });
        const data = await res.json();
        if (mounted && data.videos?.length) {
          const newestSermons = getNewestSermons(data.videos);
          setLatestSermon(newestSermons[0] || null);
        }
      } catch (_) {}
    })();
    return () => { mounted = false; };
  }, []);

  // Close modal on Escape
  useEffect(() => {
    if (!playingVideo) return;
    const handler = (e) => { if (e.key === 'Escape') setPlayingVideo(null); };
    window.addEventListener('keydown', handler);
    playerCloseRef.current?.focus();
    return () => window.removeEventListener('keydown', handler);
  }, [playingVideo]);

  const handlePlay = (item) => {
    const id = item.id && !String(item.id).startsWith('fallback-') ? item.id : extractId(item.videoUrl);
    if (id) setPlayingVideo({ videoId: id, title: item.title || 'Sermon' });
    else window.open(item.videoUrl || 'https://www.youtube.com/@NBCFConline', '_blank', 'noopener,noreferrer');
  };

  const spotlightThumb = latestSermon
    ? (thumbUrl(latestSermon) || PLACEHOLDER_THUMB)
    : PLACEHOLDER_THUMB;

  return (
    <div className="sermons">

      {/* ══════════════ HERO ══════════════ */}
      <section className="sermons__hero" aria-label="Sermons hero">
        {/* Background */}
        <div className="sermons__hero-bg">
          <Image
            src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1771505821/608538939_1257790976373632_2075495197447707153_n_useuty.jpg"
            alt=""
            className="sermons__hero-bg-img"
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
          />
        </div>

        {/* Glow blobs */}
        <div className="sermons__hero-glow" aria-hidden="true" />
        <div className="sermons__hero-glow sermons__hero-glow--right" aria-hidden="true" />

        {/* Main content */}
        <motion.div
          className="sermons__hero-body"
          initial={heroContentTransition.initial}
          animate={heroContentTransition.animate}
          transition={heroContentTransition.transition}
        >
          <div className="sermons__hero-text">
            <div>
              <span className="sermons__hero-eyebrow">
                <span className="sermons__hero-eyebrow-dot" aria-hidden="true" />
                NBCFC Sermons
              </span>
            </div>

            <h1 className="sermons__hero-title">
              Powerful Teaching
              <span className="sermons__hero-title-accent">Every Week</span>
            </h1>

            <p className="sermons__hero-subtitle">
              Discover messages that will transform your life, deepen your faith,
              and activate the supernatural power of God in you from our Sunday services.
            </p>
          </div>

          <div className="sermons__hero-stats" aria-label="Sermon statistics">
            <div className="sermons__hero-stat">
              <span className="sermons__hero-stat-number">48+</span>
              <span className="sermons__hero-stat-label">Sermons</span>
            </div>
            <div className="sermons__hero-stat">
              <span className="sermons__hero-stat-number">Weekly</span>
              <span className="sermons__hero-stat-label">New Content</span>
            </div>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <div className="sermons__hero-scroll" aria-hidden="true">
          <span>Scroll</span>
          <span className="sermons__hero-scroll-bar" />
        </div>
      </section>

      {/* ══════════════ SPOTLIGHT — LATEST SERMON ══════════════ */}
      <motion.section
        className="sermons__spotlight"
        variants={fadeInUp} initial="initial" animate="animate"
        aria-labelledby="spotlight-title"
      >
        <div className="sermons__container">
          <div className="sermons__spotlight-inner">
            {/* Thumbnail side */}
            <div
              className="sermons__spotlight-media"
              onClick={() => latestSermon ? handlePlay(latestSermon) : window.open('https://www.youtube.com/@NBCFConline', '_blank', 'noopener,noreferrer')}
              role="button"
              tabIndex={0}
              aria-label={latestSermon ? `Play: ${latestSermon.title}` : 'Visit NBCFC YouTube'}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); latestSermon ? handlePlay(latestSermon) : window.open('https://www.youtube.com/@NBCFConline', '_blank'); } }}
            >
              <Image
                src={spotlightThumb}
                alt={latestSermon?.title || 'Latest sermon'}
                className="sermons__spotlight-thumb"
                width={1280}
                height={720}
                priority
                sizes="(max-width: 768px) 100vw, 600px"
              />
              <div className="sermons__spotlight-play">
                <div className="sermons__spotlight-play-btn">
                  <Play className="sermons__spotlight-play-icon" />
                </div>
              </div>
            </div>

            {/* Text side */}
            <div className="sermons__spotlight-text">
              <span className="sermons__spotlight-badge">Latest Sermon</span>
              <h2 id="spotlight-title" className="sermons__spotlight-title">
                {latestSermon?.title || 'Supernatural Power'}
              </h2>
              <p className="sermons__spotlight-desc">
                {latestSermon?.description
                  ? latestSermon.description.substring(0, 200) + (latestSermon.description.length > 200 ? '…' : '')
                  : "Activate this generation in the supernatural power of God. This message will help you understand and walk in the miraculous every day."}
              </p>
              <div className="sermons__spotlight-meta">
                {latestSermon?.publishedAt && (
                  <span className="sermons__spotlight-meta-item">
                    <Calendar className="sermons__spotlight-meta-icon" />
                    {new Date(latestSermon.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                )}
                {latestSermon?.duration && (
                  <span className="sermons__spotlight-meta-item">
                    <Clock className="sermons__spotlight-meta-icon" />
                    {latestSermon.duration}
                  </span>
                )}
              </div>
              <div className="sermons__spotlight-actions">
                <button
                  type="button"
                  className="sermons__spotlight-btn sermons__spotlight-btn--primary"
                  onClick={() => latestSermon ? handlePlay(latestSermon) : document.getElementById('latest-sermons')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Play className="sermons__spotlight-btn-icon" />
                  Watch Now
                </button>
                <a
                  href="https://www.youtube.com/@NBCFConline"
                  target="_blank" rel="noopener noreferrer"
                  className="sermons__spotlight-btn sermons__spotlight-btn--outline"
                >
                  <Youtube className="sermons__spotlight-btn-icon" />
                  Full Channel
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ══════════════ LATEST SERMONS GRID ══════════════ */}
      <motion.section
        id="latest-sermons"
        className="sermons__youtube-section"
        variants={staggerContainer} initial="initial" animate="animate"
        aria-labelledby="latest-sermons-title"
      >
        <div className="sermons__container">
          <div className="sermons__section-head">
            <span className="sermons__section-label">Fresh Every Sunday</span>
            <h2 id="latest-sermons-title" className="sermons__section-title">Latest Sermons</h2>
            <p className="sermons__section-subtitle">New messages uploaded weekly straight from our Sunday services</p>
          </div>

          <LatestSermonsGrid onPlay={handlePlay} />
        </div>
      </motion.section>

      {/* ══════════════ FEATURED MESSAGES ══════════════ */}
      <motion.section
        className="sermons__featured-section"
        variants={staggerContainer} initial="initial" animate="animate"
        aria-labelledby="featured-title"
      >
        <div className="sermons__container">
          <div className="sermons__section-head">
            <span className="sermons__section-label">Must-Watch</span>
            <h2 id="featured-title" className="sermons__section-title">Featured Messages</h2>
            <p className="sermons__section-subtitle">Powerful sermons that have impacted our community</p>
          </div>

          <FeaturedGrid onPlay={handlePlay} />
        </div>
      </motion.section>

      {/* ══════════════ CTA ══════════════ */}
      <motion.section
        className="sermons__cta"
        variants={fadeInUp} initial="initial" animate="animate"
        aria-labelledby="cta-title"
      >
        <div className="sermons__container">
          <div className="sermons__cta-content">
            <p className="sermons__cta-label">We'd Love to See You</p>
            <h3 id="cta-title" className="sermons__cta-title">Join Us This Sunday</h3>
            <p className="sermons__cta-desc">
              Experience powerful teaching and worship in person. There's always room for you at NBCFC.
            </p>
            <div className="sermons__cta-actions">
              <Link href="/about#visit-us" className="sermons__cta-btn sermons__cta-btn--white">
                <Calendar className="sermons__cta-btn-icon" />
                Service Times
              </Link>
              <Link href="/about#visit-us" className="sermons__cta-btn sermons__cta-btn--outline">
                <ExternalLink className="sermons__cta-btn-icon" />
                Find Us
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ══════════════ VIDEO MODAL ══════════════ */}
      {playingVideo && (
        <div
          className="sermons__player-backdrop"
          role="dialog" aria-modal="true" aria-label="Video player"
          onClick={() => setPlayingVideo(null)}
        >
          <div className="sermons__player-modal" onClick={(e) => e.stopPropagation()}>
            <button
              ref={playerCloseRef}
              type="button"
              className="sermons__player-close"
              onClick={() => setPlayingVideo(null)}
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
      )}
    </div>
  );
}

/* ─────────────────────────────────────
   LATEST SERMONS GRID
───────────────────────────────────── */
function LatestSermonsGrid({ onPlay }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const result = await fetchYouTubeVideos({
          maxResults: 12,
          action: 'latest',
        });
        if (cancelled) return;
        if (result.videos?.length) {
          const clean = getNewestSermons(result.videos).map(v => ({
            ...v,
            thumbnail: thumbUrl(v) || PLACEHOLDER_THUMB,
            videoUrl: v.videoUrl || (v.id ? `https://www.youtube.com/watch?v=${v.id}` : 'https://www.youtube.com/@NBCFConline'),
          }));
          setVideos(clean.length ? clean : FALLBACK_VIDEOS);
        } else {
          setVideos(FALLBACK_VIDEOS);
        }
      } catch (_) {
        if (!cancelled) setVideos(FALLBACK_VIDEOS);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      {loading ? (
        <div className="sermons__loading-wrap">
          <div className="sermons__spinner" role="status" aria-label="Loading sermons" />
          <p className="sermons__loading-text">Loading sermons…</p>
        </div>
      ) : videos.length === 0 ? (
        <div className="sermons__empty" role="status">
          <p>No sermons available at the moment.</p>
        </div>
      ) : (
        <div className="sermons__grid">
          {videos.map((v, i) => (
            <SermonCard key={v.id || i} video={v} index={i} onPlay={onPlay} />
          ))}
        </div>
      )}

      <div className="sermons__load-more-row">
        <a
          href="https://www.youtube.com/@NBCFConline"
          target="_blank" rel="noopener noreferrer"
          className="sermons__yt-link"
        >
          <Youtube className="sermons__yt-link-icon" />
          View All on YouTube
        </a>
      </div>
    </>
  );
}

/* ─────────────────────────────────────
   FEATURED GRID
───────────────────────────────────── */
function FeaturedGrid({ onPlay }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch('/api/youtube?action=latest&source=rss&maxResults=20', { cache: 'no-store' });
        const data = await res.json();
        if (mounted && data.videos?.length) {
          const clean = getNewestSermons(data.videos).slice(0, 6).map(v => ({
            ...v,
            thumbnail: thumbUrl(v) || PLACEHOLDER_THUMB,
            videoUrl: v.videoUrl || (v.id ? `https://www.youtube.com/watch?v=${v.id}` : 'https://www.youtube.com/@NBCFConline'),
          }));
          if (clean.length > 0) {
            setItems(clean);
            return;
          }
        }
        // fallback: static data or placeholder
        try {
          const { sermons } = await import('../../data/sermons');
          if (mounted) setItems(sermons.slice(0, 6).map(s => ({ ...s, publishedAt: s.date || s.publishedAt })));
        } catch (_) {
          if (mounted) setItems(FALLBACK_VIDEOS.slice(0, 6));
        }
      } catch (_) {
        if (mounted) setItems(FALLBACK_VIDEOS.slice(0, 6));
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (loading && items.length === 0) return (
    <div className="sermons__loading-wrap">
      <div className="sermons__spinner" role="status" aria-label="Loading" />
      <p className="sermons__loading-text">Loading featured messages…</p>
    </div>
  );

  if (items.length === 0) return null;

  return (
    <div className="sermons__grid">
      {items.map((v, i) => (
        <SermonCard key={v.id || i} video={v} index={i} onPlay={onPlay} />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────
   REUSABLE SERMON CARD
───────────────────────────────────── */
function SermonCard({ video, index, onPlay }) {
  const [imgSrc, setImgSrc] = useState(thumbUrl(video) || PLACEHOLDER_THUMB);

  const handleClick = () => onPlay(video);

  const handleImgError = () => {
    const id = video.id && !String(video.id).startsWith('fallback-') ? video.id : extractId(video.videoUrl);
    if (id) {
      const fallbacks = [
        `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
        `https://i.ytimg.com/vi/${id}/default.jpg`,
        PLACEHOLDER_THUMB,
      ];
      const next = fallbacks.find(u => u !== imgSrc);
      if (next) setImgSrc(next);
    } else {
      setImgSrc(PLACEHOLDER_THUMB);
    }
  };

  const dateStr = video.publishedAt
    ? new Date(video.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    : '';

  const views = video.viewCount
    ? (parseInt(video.viewCount) >= 1000 ? `${(parseInt(video.viewCount) / 1000).toFixed(1)}K views` : `${video.viewCount} views`)
    : '';

  return (
    <motion.div
      className="sermons__card"
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      transition={{ delay: index * 0.07 }}
      whileHover={{ scale: 1.01 }}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } }}
      role="button"
      tabIndex={0}
      aria-label={`Play: ${video.title}`}
    >
      {/* Thumbnail */}
      <div className="sermons__card-thumb">
        {imgSrc === PLACEHOLDER_THUMB ? (
          <img
            src={imgSrc}
            alt=""
            className="sermons__card-img"
            width={640}
            height={360}
            loading="lazy"
          />
        ) : (
          <Image
            src={imgSrc}
            alt={video.title}
            className="sermons__card-img"
            onError={handleImgError}
            loading="lazy"
            width={640}
            height={360}
            sizes="(max-width: 768px) 100vw, 360px"
          />
        )}
        <div className="sermons__card-overlay">
          <div className="sermons__card-play-btn">
            <Play className="sermons__card-play-icon" />
          </div>
        </div>
        {video.duration && (
          <span className="sermons__card-duration">{video.duration}</span>
        )}
      </div>

      {/* Body */}
      <div className="sermons__card-body">
        <h3 className="sermons__card-title">{video.title}</h3>
        {video.description && (
          <p className="sermons__card-desc">{video.description}</p>
        )}
        <div className="sermons__card-meta">
          {dateStr && <span className="sermons__card-date">{dateStr}</span>}
          {views && <span className="sermons__card-views">{views}</span>}
        </div>
      </div>
    </motion.div>
  );
}

export default Sermons;
