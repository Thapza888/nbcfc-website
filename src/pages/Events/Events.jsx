// Programmer by Thapza
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, hoverLift } from '../../components/Animations/Animations';
import './Events.css';

/* Standard hero transition matching other pages */
const heroContentTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
};
import { fetchEvents } from '../../lib/cms';
import { useAnalytics } from '../../hooks/useAnalytics';
import { EVENT_CATEGORIES, february2026Calendar, april2026Calendar, events as defaultEvents } from '../../data/events';

const HERO_IMAGE = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/5b82b8ba-90ce-44b9-a38d-7c1e004edc5c/587985719_1228157499336980_4944276221889954886_n.jpg?content-type=image%2Fjpeg';

const FALLBACK_IMAGE = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';

// Church News video: set to a YouTube URL or video ID (e.g. 'https://youtu.be/VIDEO_ID' or 'VIDEO_ID'). Set to empty string to hide.
const CHURCH_NEWS_VIDEO_URL = 'https://www.youtube.com/watch?v=VczpfHHXE_s';
// Thumbnail for Church News: leave empty to use YouTube thumbnail, or set to a custom image URL.
const CHURCH_NEWS_THUMBNAIL_URL = '';
// Optional ad image URL shown on Events page (placed in Upcoming Events)
const EVENTS_AD_URL = 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1776165442/GROWTH_TRACK_april_19.jpg_xg7zi4.jpg';

function getYouTubeEmbedId(urlOrId) {
  if (!urlOrId || typeof urlOrId !== 'string') return null;
  const s = urlOrId.trim();
  const match = s.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return match ? match[1] : (s.length < 20 ? s : null);
}

function getChurchNewsThumbnailUrl(videoId) {
  if (CHURCH_NEWS_THUMBNAIL_URL) return CHURCH_NEWS_THUMBNAIL_URL;
  if (!videoId) return '';
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

// SVG Icons
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const SparklesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3L14.5 8.5L21 9.5L16.5 14L17.5 21L12 18L6.5 21L7.5 14L3 9.5L9.5 8.5L12 3Z" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 68 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M66.52 7.74c-.78-2.93-2.09-5.24-5.02-6.02C55.79.13 34 0 34 0S12.21.13 6.74 1.76c-2.93.78-4.24 3.09-5.02 6.02C.06 13.05 0 24 0 24s.06 10.95 1.76 16.26c.78 2.93 2.09 5.24 5.02 6.02C12.21 47.87 34 48 34 48s21.79-.13 27.26-1.76c2.93-.78 4.24-3.09 5.02-6.02 1.7-5.31 1.76-16.26 1.76-16.26s-.06-10.95-1.76-16.26z" fill="red" />
    <path d="M45 24L27 14v20" fill="white" />
  </svg>
);

const VideoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
  </svg>
);

const CalendarMonthIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
  </svg>
);

const FilterAllIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

const YouthIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>
);

const KidsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

const GrowthIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20V10" />
    <path d="M18 20V4" />
    <path d="M6 20v-4" />
  </svg>
);

const ServiceIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const EmptyCalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="9" y1="16" x2="15" y2="16" />
  </svg>
);

function Events() {
  useAnalytics('Events');

  return (
    <div className="events">
      <EventsHero />
      <motion.div
        className="events__container"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <EventsChurchNews />
        <EventsUpcoming />
        <EventsCalendarStrip />
        <EventsCta />
      </motion.div>
    </div>
  );
}

const MotionImage = motion(Image);

function EventsHero() {
  return (
    <section className="events__hero" aria-label="Events">
      <div className="events__hero-background">
        <MotionImage
          src={HERO_IMAGE}
          alt=""
          className="events__hero-image"
          fill
          priority
          sizes="100vw"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.35 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <div className="events__hero-overlay" />
      </div>
      <motion.div
        className="events__hero-content"
        initial={heroContentTransition.initial}
        animate={heroContentTransition.animate}
        transition={heroContentTransition.transition}
      >
        <span className="events__hero-label">
          <CalendarIcon />
          Upcoming Events
        </span>
        <h1 className="events__hero-title">
          What's Happening <span>at NBCFC</span>
        </h1>
        <p className="events__hero-subtitle">
          Discover upcoming events and gatherings at NBCFC where we come together to grow in faith and community.
        </p>
      </motion.div>
    </section>
  );
}

function EventsChurchNews() {
  // Show the embedded player directly (do not render thumbnail + play button)
  const [showVideo, setShowVideo] = useState(true);
  const videoId = getYouTubeEmbedId(CHURCH_NEWS_VIDEO_URL);
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`
    : null;
  const thumbnailUrl = getChurchNewsThumbnailUrl(videoId);

  return (
    <motion.section className="events__news" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true, margin: '-100px' }} aria-labelledby="church-news-heading">
      <div className="events__news-inner">
        <span className="events__news-badge">
          <VideoIcon />
          Church News
        </span>
        <h2 id="church-news-heading" className="events__news-title">
          March 2026 Church Updates
        </h2>
        <p className="events__news-headline">Latest Update</p>
        {embedUrl && (
          <div className="events__news-video-wrap">
            {!showVideo && thumbnailUrl ? (
              <button
                type="button"
                className="events__news-thumbnail"
                onClick={() => setShowVideo(true)}
                aria-label="Play March 2026 Church Updates video"
              >
                <img
                  src={thumbnailUrl}
                  alt="March 2026 Church News thumbnail"
                  className="events__news-thumbnail-img"
                  loading="lazy"
                />
                <span className="events__news-play-icon" aria-hidden="true">
                  <PlayIcon />
                </span>
              </button>
            ) : (
              <iframe
                className="events__news-video"
                src={embedUrl}
                title="NBCFC Church News – March 2026 Updates"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            )}
          </div>
        )}
        <p className="events__news-text">
          Stay connected with our latest church news, upcoming events, and ministry highlights. Join us as we continue to grow in faith and community together.
        </p>
      </div>
    </motion.section>
  );
}

function EventsUpcoming() {
  const [category, setCategory] = useState('all');
  const items = Array.isArray(defaultEvents) ? defaultEvents : [];

  // Only show events that are today or in the future
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const upcomingItems = items.filter((ev) => {
    if (!ev?.date) return false;
    const eventDate = new Date(ev.date);
    if (Number.isNaN(eventDate.getTime())) return false;
    return eventDate >= startOfToday;
  });

  const filtered = category === 'all'
    ? upcomingItems
    : upcomingItems.filter((ev) => (ev.category || '').toLowerCase() === category);

    // If an events ad image is configured, render it as an event-style card first
    const displayItems = (() => {
      if (!EVENTS_AD_URL) return filtered;
      const adEvent = {
        id: 'growth-track-ad',
        name: 'Growth Track — Discover Your Design',
        date: '2026-04-19',
        time: '',
        location: '',
        image: EVENTS_AD_URL,
        badge: 'in-person',
        linkHref: '/growth-track',
        ctaText: 'Learn more',
      };
      return [adEvent, ...filtered];
    })();

  const categoryIcons = {
    'all': FilterAllIcon,
    '418-youth': YouthIcon,
    'nbcfc-kids': KidsIcon,
    'growth-track': GrowthIcon,
    'services': ServiceIcon,
  };

  return (
    <motion.section className="events__upcoming" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true, margin: '-100px' }} aria-labelledby="upcoming-events-heading">
      <h2 id="upcoming-events-heading" className="events__upcoming-heading">
        Upcoming Events
      </h2>
      <p className="events__upcoming-subtitle">Find your next opportunity to connect, grow, and serve.</p>
      <div className="events__filters" role="tablist" aria-label="Event categories">
        {EVENT_CATEGORIES.map((cat) => {
          const IconComponent = categoryIcons[cat.id] || FilterAllIcon;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`events__filter-btn ${category === cat.id ? 'events__filter-btn--active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              <IconComponent />
              {cat.label}
            </button>
          );
        })}
      </div>
      {EVENTS_AD_URL && (
        <div className="events__upcoming-ad" style={{ margin: '1.5rem 0' }}>
          <a href="/growth-track" className="events__upcoming-ad-link">
            <img
              src={EVENTS_AD_URL}
              alt="Growth Track — Discover Your Design"
              className="events__upcoming-ad-img"
              loading="lazy"
              style={{ width: '100%', borderRadius: '8px' }}
            />
          </a>
        </div>
      )}
      {filtered.length === 0 ? (
        <div className="events__empty">
          <div className="events__empty-icon">
            <EmptyCalendarIcon />
          </div>
          <h3>No upcoming events</h3>
          <p>Check back soon for new events in this category.</p>
        </div>
      ) : (
        <div className="events__grid">
            {displayItems.map((ev, index) => (
            <EventCard key={ev.id} event={ev} index={index} />
          ))}
        </div>
      )}
    </motion.section>
  );
}

function EventCard({ event: ev, index }) {
  const badgeLabel = ev.badge === 'in-person-online' ? 'In-Person & Online' : 'In-Person';
  const hasRegisterUrl = Boolean(ev.registerUrl);
  const isExternalRegister = hasRegisterUrl && ev.registerUrl.startsWith('http');

  // If there is a registration URL, make the card and primary CTA point there.
  // Otherwise fall back to internal event detail page.
  const primaryLink = hasRegisterUrl ? ev.registerUrl : (ev.linkHref || `/events/${ev.id}`);
  const ctaText = hasRegisterUrl ? 'Register' : (ev.ctaText || 'Learn more');

  const imageSrc = ev.image || FALLBACK_IMAGE;
  const hasImage = !!imageSrc;

  const handleImageError = (e) => {
    if (e?.target && e.target.src !== FALLBACK_IMAGE) {
      e.target.src = FALLBACK_IMAGE;
    }
  };

  const CardLink = isExternalRegister ? 'a' : Link;
  const cardLinkProps = isExternalRegister
    ? { href: primaryLink, target: '_blank', rel: 'noopener noreferrer' }
    : { href: primaryLink };

  return (
    <motion.article
      className="events__card"
      variants={hoverLift}
      initial="initial"
      animate="animate"
      transition={{ delay: index * 0.05 }}
    >
      <CardLink className="events__card-image-wrap" {...cardLinkProps}>
        <div className={`events__card-image ${!hasImage ? 'events__card-image--blank' : ''}`}>
          {hasImage && (
            <Image
              src={imageSrc}
              alt={ev.name || ''}
              className="events__image"
              loading="lazy"
              width={600}
              height={360}
              sizes="(max-width: 768px) 100vw, 380px"
              onError={handleImageError}
            />
          )}
        </div>
        <span className="events__card-badge" data-badge={ev.badge}>
          {badgeLabel}
        </span>
        <span className="events__card-date-pill">
          {new Date(ev.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}
        </span>
      </CardLink>
      <div className="events__card-body">
        <h3 className="events__card-title">
          <CardLink {...cardLinkProps}>{ev.name}</CardLink>
        </h3>
        <p className="events__card-meta">
          <ClockIcon />
          {new Date(ev.date).toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
          {ev.time && (
            <>
              <span className="events__card-meta-sep"> · </span>
              <span>{ev.time}</span>
            </>
          )}
        </p>
        {ev.location && (
          <p className="events__card-location">
            <MapPinIcon />
            {ev.location}
          </p>
        )}
        <div className="events__card-cta-row">
          {isExternalRegister ? (
            <a
              href={primaryLink}
              className="events__card-cta events__card-cta--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {ctaText}
            </a>
          ) : (
            <Link href={primaryLink} className="events__card-cta">
              {ctaText}
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function EventsCalendarStrip() {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const upcomingMarchItems = february2026Calendar.filter((item) => {
    if (!item?.date) return false;
    const d = new Date(item.date);
    if (Number.isNaN(d.getTime())) return false;
    return d >= startOfToday;
  });

  const upcomingAprilItems = april2026Calendar.filter((item) => {
    if (!item?.date) return false;
    const d = new Date(item.date);
    if (Number.isNaN(d.getTime())) return false;
    return d >= startOfToday;
  });

  // Group March items by date
  const groupedMarchItems = upcomingMarchItems.reduce((acc, item) => {
    const dateKey = item.date;
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(item);
    return acc;
  }, {});

  // Group April items by date
  const groupedAprilItems = upcomingAprilItems.reduce((acc, item) => {
    const dateKey = item.date;
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(item);
    return acc;
  }, {});

  const marchEntries = Object.entries(groupedMarchItems);
  const aprilEntries = Object.entries(groupedAprilItems);

  return (
    <motion.section className="events__calendar-wrap" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true, margin: '-100px' }} aria-labelledby="calendar-heading">
      <h2 id="calendar-heading" className="events__calendar-heading">
        Key Dates
      </h2>
      <p className="events__calendar-tagline">
        Mark your calendar for these important church events and gatherings in March and April.
      </p>

      {/* March Calendar */}
      {marchEntries.length > 0 && (
        <div className="events__calendar">
          <div className="events__calendar-month">
            <div className="events__calendar-month-icon">
              <CalendarMonthIcon />
            </div>
            <span className="events__calendar-month-name">MARCH</span>
            <span className="events__calendar-year">2026</span>
          </div>
          <ul className="events__calendar-list">
            {marchEntries.map(([date, items]) => {
              const eventCount = items.filter((item) => item.title?.toLowerCase() !== 'note').length;

              return (
                <li key={date} className={`events__calendar-item ${eventCount > 1 ? 'events__calendar-item--multi' : ''}`}>
                  <div className="events__calendar-date">
                    <span className="events__calendar-date-day">{new Date(date).getDate()}</span>
                    <span className="events__calendar-date-month">MAR</span>
                    {eventCount > 1 && <span className="events__calendar-count-badge">{eventCount}</span>}
                  </div>
                  <div className="events__calendar-content">
                    {items.map((item) => {
                      const isNote = item.title?.toLowerCase() === 'note';

                      return (
                        <div key={`${item.date}-${item.title}-${item.subtitle || ''}`} className={`events__calendar-entry ${isNote ? 'events__calendar-entry--note' : ''}`}>
                          {isNote ? (
                            <div className="events__calendar-note" role="note">
                              <span className="events__calendar-note-label">NOTE</span>
                              <span className="events__calendar-note-text">{item.subtitle || item.title}</span>
                            </div>
                          ) : (
                            <>
                              <span className="events__calendar-entry-dot" aria-hidden="true" />
                              <div className="events__calendar-entry-text">
                                <span className="events__calendar-title">{item.title}</span>
                                {item.subtitle && <span className="events__calendar-sub">- {item.subtitle}</span>}
                                {item.times && (
                                  <div className="events__calendar-times">
                                    {item.times.map((t) => (
                                      <span key={t} className="events__calendar-time-chip">{t}</span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* April Calendar */}
      {aprilEntries.length > 0 && (
        <div className="events__calendar">
          <div className="events__calendar-month">
            <div className="events__calendar-month-icon">
              <CalendarMonthIcon />
            </div>
            <span className="events__calendar-month-name">APRIL</span>
            <span className="events__calendar-year">2026</span>
          </div>
          <ul className="events__calendar-list">
            {aprilEntries.map(([date, items]) => {
              const eventCount = items.filter((item) => item.title?.toLowerCase() !== 'note').length;

              return (
                <li key={date} className={`events__calendar-item ${eventCount > 1 ? 'events__calendar-item--multi' : ''}`}>
                  <div className="events__calendar-date">
                    <span className="events__calendar-date-day">{new Date(date).getDate()}</span>
                    <span className="events__calendar-date-month">APR</span>
                    {eventCount > 1 && <span className="events__calendar-count-badge">{eventCount}</span>}
                  </div>
                  <div className="events__calendar-content">
                    {items.map((item) => {
                      const isNote = item.title?.toLowerCase() === 'note';

                      return (
                        <div key={`${item.date}-${item.title}-${item.subtitle || ''}`} className={`events__calendar-entry ${isNote ? 'events__calendar-entry--note' : ''}`}>
                          {isNote ? (
                            <div className="events__calendar-note" role="note">
                              <span className="events__calendar-note-label">NOTE</span>
                              <span className="events__calendar-note-text">{item.subtitle || item.title}</span>
                            </div>
                          ) : (
                            <>
                              <span className="events__calendar-entry-dot" aria-hidden="true" />
                              <div className="events__calendar-entry-text">
                                <span className="events__calendar-title">{item.title}</span>
                                {item.subtitle && <span className="events__calendar-sub">- {item.subtitle}</span>}
                                {item.times && (
                                  <div className="events__calendar-times">
                                    {item.times.map((t) => (
                                      <span key={t} className="events__calendar-time-chip">{t}</span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </motion.section>
  );
}

function EventsCta() {
  return (
    <motion.section className="events__cta" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true, margin: '-100px' }}>
      <div className="events__cta-content">
        <h2 className="events__cta-title">Don't Miss Out</h2>
        <p className="events__cta-description">
          Stay connected with our community and never miss an important event or opportunity to grow.
        </p>
        <div className="events__cta-buttons">
          <Link href="/small-groups" className="events__cta-button events__cta-button--primary">
            Join a Small Group
          </Link>
          <Link href="/giving" className="events__cta-button events__cta-button--secondary">
            Support Our Mission
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

export default Events;
