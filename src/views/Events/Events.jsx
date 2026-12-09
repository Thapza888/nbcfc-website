// Programmer by Thapza
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, hoverLift } from '../../components/Animations/Animations';
import { eventFlyerAlt } from '../../lib/image-alt';
import './Events.css';

/* Standard hero transition matching other pages */
const heroContentTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
};
import { useAnalytics } from '../../hooks/useAnalytics';
import { useIsClient } from '../../hooks/useIsClient';
import { EVENT_CATEGORIES, february2026Calendar, april2026Calendar, may2026Calendar, june2026Calendar, july2026Calendar, august2026Calendar, september2026Calendar, october2026Calendar, november2026Calendar, december2026Calendar, events as defaultEvents } from '../../data/events';

const HERO_IMAGE = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/5b82b8ba-90ce-44b9-a38d-7c1e004edc5c/587985719_1228157499336980_4944276221889954886_n.jpg?content-type=image%2Fjpeg';

const FALLBACK_IMAGE = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';

// Church News video — schedule-aware.
// Before the go-live time we show CHURCH_NEWS_VIDEO_NOW; from that moment
// onward we switch to CHURCH_NEWS_VIDEO_LIVE (the current week's live video).
const CHURCH_NEWS_VIDEO_NOW = 'https://youtu.be/vhHJyb9yn8A';
const CHURCH_NEWS_VIDEO_LIVE = 'https://youtu.be/vhHJyb9yn8A';
// Sunday 28 September 2026, 7:00 AM SAST (UTC+2).
const CHURCH_NEWS_GO_LIVE_AT = new Date('2026-09-28T05:00:00.000Z');
// Thumbnail for Church News: leave empty to use YouTube thumbnail, or set to a custom image URL.
const CHURCH_NEWS_THUMBNAIL_URL = '';
// Freshness label shown beside the Church News headline.
const CHURCH_NEWS_FRESH_LABEL = 'This Week';
// Optional ad image URL shown on Events page (inserted as a regular EventCard next to Men's Night)
const EVENTS_AD_URL = '';

// Holy Communion section background image.
const COMMUNION_BG_IMAGE = 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1781787996/1E6A0955_2_mvwpgp.jpg';

function parseEventDay(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Upcoming through `endDate` (inclusive); single-day events use `date` only. */
function isEventStillUpcoming(ev, startOfToday) {
  if (ev?.hidden) return false;
  const start = parseEventDay(ev?.date);
  if (!start) return false;
  const end = parseEventDay(ev?.endDate || ev?.date);
  return end >= startOfToday;
}

function formatEventDateMeta(ev) {
  if (ev?.dateDisplay) return ev.dateDisplay;
  const start = parseEventDay(ev?.date);
  if (!start) return '';
  return start.toLocaleDateString('en-ZA', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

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

/** Helper to generate Google, Outlook, and Apple Calendar links */
function getCalendarLinks(ev) {
  if (!ev) return {};
  
  const title = encodeURIComponent(ev.name || 'NBCFC Event');
  const description = encodeURIComponent(ev.description || '');
  const location = encodeURIComponent(ev.location || 'NBCFC Boksburg');
  
  // Parse start date
  const startDateObj = new Date(ev.date || Date.now());
  const endDateObj = ev.endDate ? new Date(ev.endDate) : new Date(startDateObj.getTime() + 2 * 60 * 60 * 1000); // default 2 hours
  
  // Format as YYYYMMDDTHHMMSSZ
  const formatUTC = (date) => {
    try {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    } catch {
      return '';
    }
  };
  
  const startStr = formatUTC(startDateObj);
  const endStr = formatUTC(endDateObj);
  
  const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${description}&location=${location}`;
  const outlookUrl = `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${title}&startdt=${startStr}&enddt=${endStr}&body=${description}&location=${location}`;
  
  // ICS content
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NBCFC//Events Calendar//EN',
    'BEGIN:VEVENT',
    `UID:${ev.id || Math.random().toString(36).substring(2)}@nbcfc.co.za`,
    `DTSTAMP:${formatUTC(new Date())}`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${ev.name || 'NBCFC Event'}`,
    `DESCRIPTION:${ev.description || ''}`,
    `LOCATION:${ev.location || 'NBCFC Boksburg'}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\n');
  
  const icsUrl = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`;
  
  return { googleUrl, outlookUrl, icsUrl };
}

// SVG Icons
const CalendarIcon = () => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

const PlayIcon = () => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 68 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M66.52 7.74c-.78-2.93-2.09-5.24-5.02-6.02C55.79.13 34 0 34 0S12.21.13 6.74 1.76c-2.93.78-4.24 3.09-5.02 6.02C.06 13.05 0 24 0 24s.06 10.95 1.76 16.26c.78 2.93 2.09 5.24 5.02 6.02C12.21 47.87 34 48 34 48s21.79-.13 27.26-1.76c2.93-.78 4.24-3.09 5.02-6.02 1.7-5.31 1.76-16.26 1.76-16.26s-.06-10.95-1.76-16.26z" fill="var(--nbcfc-primary)" />
    <path d="M45 24L27 14v20" fill="white" />
  </svg>
);

const VideoIcon = () => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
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
      </motion.div>
      {/* Full-bleed: sits outside the container so the photo spans the viewport,
          as it does in the Option B mockup. */}
      <EventsCommunion />
      <EventsCta />
    </div>
  );
}

const MotionImage = motion(Image);

function EventsHero() {
  return (
    <section className="events__hero page-hero" aria-label="Events">
      <div className="events__hero-background page-hero__bg">
        <MotionImage
          src={HERO_IMAGE}
          alt=""
          className="events__hero-image"
          fill
          priority
          sizes="100vw"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.55 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <div className="events__hero-overlay page-hero__overlay" />
      </div>
      <motion.div
        className="events__hero-content page-hero__content"
        initial={heroContentTransition.initial}
        animate={heroContentTransition.animate}
        transition={heroContentTransition.transition}
      >
        <div className="page-hero__text">
          <h1 className="events__hero-title page-hero__title">
            What&rsquo;s Happening <span className="page-hero__accent">at NBCFC</span>
          </h1>
          <p className="events__hero-subtitle page-hero__subtitle">
            Discover upcoming events and gatherings at NBCFC where we come together to grow in faith and community.
          </p>
        </div>
        <div className="events__hero-meta page-hero__cta">
          <span className="events__hero-meta-chip">
            <CalendarIcon />
            Sundays · 8:30 AM · 10:30 AM · 5:00 PM
          </span>
          <span className="events__hero-meta-chip">
            <MapPinIcon />
            5 Huckleberry Road, Boksburg
          </span>
        </div>
      </motion.div>
    </section>
  );
}

function EventsChurchNews() {
  const isClient = useIsClient();
  const [showVideo, setShowVideo] = useState(false);
  const [startTime, setStartTime] = useState(0);

  // Resolve which video should be live based on the schedule.
  // Resolve only on the client to avoid SSR/CSR hydration mismatch.
  const videoUrl = isClient
    ? (Date.now() >= CHURCH_NEWS_GO_LIVE_AT.getTime()
        ? CHURCH_NEWS_VIDEO_LIVE
        : CHURCH_NEWS_VIDEO_NOW)
    : CHURCH_NEWS_VIDEO_NOW;
  const videoId = getYouTubeEmbedId(videoUrl);
  
  // Re-generate embed URL when startTime or showVideo changes to allow jumping to timestamps
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=${showVideo ? 1 : 0}${startTime ? `&start=${startTime}` : ''}`
    : null;
  const thumbnailUrl = getChurchNewsThumbnailUrl(videoId);

  const topics = [];

  const handleTopicClick = (seconds) => {
    setStartTime(seconds);
    setShowVideo(true);
  };

  return (
    <motion.section className="events__news" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true, margin: '-100px' }} aria-labelledby="church-news-heading">
      {embedUrl ? (
        <div className="events__news-card">
          <div className="events__news-media">
            <div className="events__news-video-wrap">
              {!showVideo && thumbnailUrl ? (
                <button
                  type="button"
                  className="events__news-thumbnail"
                  onClick={() => setShowVideo(true)}
                  aria-label="Play latest church news update video"
                >
                  <Image
                    src={thumbnailUrl}
                    alt={eventFlyerAlt('Latest Church News Update', 'Latest church news and updates from NBCFC')}
                    className="events__news-thumbnail-img"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    unoptimized
                  />
                  <span className="events__news-play-icon" aria-hidden="true">
                    <PlayIcon />
                  </span>
                </button>
              ) : (
                <iframe
                  key={embedUrl}
                  className="events__news-video"
                  src={embedUrl}
                  title="NBCFC Church News - Latest Church News Update"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              )}
            </div>
          </div>

          <div className="events__news-copy">
            <span className="events__news-badge">
              <VideoIcon />
              Church News
            </span>
            <h2 id="church-news-heading" className="events__news-title">
              Latest Church News Update
            </h2>
            <div className="events__news-headline-row">
              <p className="events__news-headline">Sunday Service & Church Updates</p>
              {CHURCH_NEWS_FRESH_LABEL && (
                <span className="events__news-fresh">{CHURCH_NEWS_FRESH_LABEL}</span>
              )}
            </div>

            {topics.length > 0 && (
              <div className="events__news-sidebar">
                <h3 className="events__news-sidebar-title">Topics Covered</h3>
                <ul className="events__news-topics-list">
                  {topics.map((topic) => (
                    <li key={topic.seconds}>
                      <button
                        type="button"
                        className={`events__news-topic-btn ${startTime === topic.seconds && showVideo ? 'events__news-topic-btn--active' : ''}`}
                        onClick={() => handleTopicClick(topic.seconds)}
                      >
                        <span className="events__news-topic-time">{topic.time}</span>
                        <span className="events__news-topic-text">{topic.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="events__news-coming">
          <span className="events__news-coming-icon" aria-hidden="true">
            <PlayIcon />
          </span>
          <h3 className="events__news-coming-title">New Church News Update Coming Soon</h3>
          <p className="events__news-coming-text">
            We&rsquo;re preparing this week&rsquo;s church news update. Check back soon for the latest highlights, upcoming events, and ministry moments from NBCFC.
          </p>
        </div>
      )}
    </motion.section>
  );
}

function AddCalendarDropdown({ event: ev, className = '', minimal = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const { googleUrl, outlookUrl, icsUrl } = getCalendarLinks(ev);

  useEffect(() => {
    if (!isOpen) return;
    const handleClose = () => setIsOpen(false);
    document.addEventListener('click', handleClose);
    return () => document.removeEventListener('click', handleClose);
  }, [isOpen]);

  return (
    <div className={`events__calendar-dropdown-wrap ${className} ${minimal ? 'events__calendar-dropdown-wrap--minimal' : ''}`}>
      <button
        type="button"
        className={minimal ? "events__calendar-dropdown-btn-minimal" : "events__calendar-dropdown-btn"}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        aria-expanded={isOpen}
        aria-haspopup="true"
        title="Add to Calendar"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="calendar-add-icon">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <line x1="12" y1="14" x2="12" y2="20" />
          <line x1="9" y1="17" x2="15" y2="17" />
        </svg>
        {!minimal && "Add to Calendar"}
      </button>
      {isOpen && (
        <ul className="events__calendar-dropdown-menu" role="menu">
          <li role="none">
            <a href={googleUrl} target="_blank" rel="noopener noreferrer" role="menuitem">
              Google Calendar
            </a>
          </li>
          <li role="none">
            <a href={outlookUrl} target="_blank" rel="noopener noreferrer" role="menuitem">
              Outlook Calendar
            </a>
          </li>
          <li role="none">
            <a href={icsUrl} download={`${ev.id || 'event'}.ics`} role="menuitem">
              Apple / iCal (.ics)
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}

function categoryLabel(catId) {
  const found = (EVENT_CATEGORIES || []).find((c) => (c.id || '') === (catId || '').toLowerCase());
  return found ? found.label : '';
}

function EventsUpcoming() {
  const [category, setCategory] = useState('all');
  const items = Array.isArray(defaultEvents) ? defaultEvents : [];

  // Only show events whose calendar date is today or later (past dates are hidden).
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const upcomingItems = items.filter((ev) => isEventStillUpcoming(ev, startOfToday));

  const baseList = upcomingItems;

  const filtered = baseList.filter(
    (ev) => category === 'all' || (ev.category || '').toLowerCase() === category
  );

  // Insert Growth Track ad next to "Men's Night" if configured
  const displayItems = (() => {
    const sortByDate = (list) =>
      [...list].sort((a, b) => {
        const ta = a?.date ? new Date(a.date).getTime() : 0;
        const tb = b?.date ? new Date(b.date).getTime() : 0;
        return ta - tb;
      });

    if (!EVENTS_AD_URL) return sortByDate(filtered);
    const adEvent = {
      id: 'growth-track-ad',
      name: 'Growth Track Step 3 — Join the Team',
      date: '2026-05-17',
      time: '8:30 AM · 10:30 AM · 5:00 PM',
      location: '5 Huckleberry Road, Freeway Park, Boksburg',
      category: 'growth-track',
      image: EVENTS_AD_URL,
      badge: 'in-person',
      linkHref: '/growth-track',
      ctaText: 'Learn more',
    };

    const adDate = new Date(adEvent.date);
    if (Number.isNaN(adDate.getTime()) || adDate < startOfToday) {
      return sortByDate(filtered);
    }

    const menIndex = filtered.findIndex((ev) => {
      const name = (ev?.name || '').toLowerCase();
      return name.includes("men's night") || name.includes('mens night') || name.includes("men's");
    });

    const withAd =
      menIndex === -1
        ? [...filtered, adEvent]
        : (() => {
            const itemsCopy = [...filtered];
            itemsCopy.splice(menIndex + 1, 0, adEvent);
            return itemsCopy;
          })();

    return sortByDate(withAd);
  })();

  const categoryIcons = {
    'all': FilterAllIcon,
    '418-youth': YouthIcon,
    'nbcfc-kids': KidsIcon,
    'growth-track': GrowthIcon,
    'services': ServiceIcon,
  };

  // Option B artwork grid: every upcoming event renders as a grid card.
  const gridItems = displayItems;

  return (
    <motion.section className="events__upcoming" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true, margin: '-100px' }} aria-labelledby="upcoming-events-heading">
      <div className="events__upcoming-header">
        <div className="events__upcoming-heading-group">
          <span className="events__upcoming-eyebrow-label">What&rsquo;s on</span>
          <h2 id="upcoming-events-heading" className="events__upcoming-heading">
            Upcoming Events
          </h2>
        </div>
        <span className="events__upcoming-count">{displayItems.length} {displayItems.length === 1 ? 'event' : 'events'} coming up</span>
      </div>
      <p className="events__upcoming-subtitle">Find your next opportunity to connect, grow, and serve.</p>

      <div className="events__filters" role="tablist" aria-label="Event categories">
        {EVENT_CATEGORIES.map((cat) => {
          const IconComponent = categoryIcons[cat.id] || FilterAllIcon;
          const isActive = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`events__filter-btn ${isActive ? 'events__filter-btn--active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              <span className="events__filter-btn-content">
                <IconComponent />
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid — every upcoming event renders as an artwork card */}
      {displayItems.length === 0 ? (
        <div className="events__empty">
          <div className="events__empty-icon">
            <EmptyCalendarIcon />
          </div>
          <h3>No matching events found</h3>
          <p>Try adjusting your search or category filter to find what you&rsquo;re looking for.</p>
        </div>
      ) : (
        <div className="events__grid">
          {gridItems.map((ev, index) => (
            <EventCard key={ev.id} event={ev} index={index} />
          ))}
        </div>
      )}
    </motion.section>
  );
}

function EventsCommunion() {
  return (
    <motion.section 
      className="events__communion" 
      variants={fadeInUp} 
      initial="initial" 
      whileInView="animate" 
      viewport={{ once: true, margin: '-100px' }}
      aria-labelledby="communion-heading"
    >
      <div className="events__communion-bg">
        {COMMUNION_BG_IMAGE && (
          <Image
            src={COMMUNION_BG_IMAGE}
            alt="Holy Communion at NBCFC"
            fill
            sizes="100vw"
            className="events__communion-bg-image"
            unoptimized
          />
        )}
        <div className="events__communion-overlay" />
      </div>
      <div className="events__communion-content">
        <h2 id="communion-heading" className="events__communion-title">
          Holy Communion
        </h2>
        <p className="events__communion-description">
          At New Beginnings Christian Family Church (NBCFC), we gather at the Lord’s Table on the first Sunday of every month to partake in Holy Communion. It is a sacred moment of reflection, thanksgiving, and covenant alignment. As we break bread and drink of the cup, we remember Jesus’ ultimate sacrifice on the cross, celebrate His resurrection, and receive His healing, grace, and renewing power for our lives. Whether you are joining us in-person or online, we invite you to prepare your heart to receive this monthly blessing.
        </p>
        <blockquote className="events__communion-scripture">
          <p>“For as often as you eat this bread and drink this cup, you proclaim the Lord’s death till He comes.”</p>
          <cite>— 1 Corinthians 11:26</cite>
        </blockquote>
      </div>
    </motion.section>
  );
}

function EventCard({ event: ev, index }) {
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
              alt={ev.alt || eventFlyerAlt(ev.name, ev.description, ev.altFull ? Infinity : 120)}
              className="events__image"
              loading="lazy"
              width={600}
              height={360}
              sizes="(max-width: 768px) 100vw, 380px"
              onError={handleImageError}
            />
          )}
        </div>
      </CardLink>
      <div className="events__card-body">
        {categoryLabel(ev.category) && (
          <span className="events__card-cat">{categoryLabel(ev.category)}</span>
        )}
        <h3 className="events__card-title">
          <CardLink {...cardLinkProps}>{ev.name}</CardLink>
        </h3>
        <p className="events__card-meta">
          <ClockIcon />
          {formatEventDateMeta(ev)}
          {ev.time && (
            <>
              <span className="events__card-meta-sep"> · </span>
              <span>{ev.time}</span>
            </>
          )}
        </p>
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
          <AddCalendarDropdown event={ev} className="events__card-cta--calendar" />
        </div>
      </div>
    </motion.article>
  );
}

/** Normalize "8 AM" / "7 PM" → "8:00 AM" / "7:00 PM" for consistent calendar copy. */
function normalizeCalendarTime(time) {
  const trimmed = time.trim();
  const match = trimmed.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!match) return trimmed;
  const hour = match[1];
  const minutes = match[2] ?? '00';
  return `${hour}:${minutes} ${match[3].toUpperCase()}`;
}

const WORSHIP_SERVICE_TIME = /^(8:00\s*AM|8:30\s*AM|9:45\s*AM|10:30\s*AM|11:30\s*AM|5:00\s*PM)$/i;

function isWorshipServiceTime(time, title = '') {
  const normalized = normalizeCalendarTime(time);
  if (WORSHIP_SERVICE_TIME.test(normalized)) return true;
  const titleLower = title.toLowerCase();
  return /^7:00\s*PM$/i.test(normalized) && /service|baptism|good friday|ascension|pentecost|revival|dedication/.test(titleLower);
}

function formatCalendarTimeLabel(time, title = '') {
  const normalized = normalizeCalendarTime(time);
  if (isWorshipServiceTime(time, title)) {
    return `${normalized} Service`;
  }
  return normalized;
}

function formatCalendarNoteText(text) {
  if (!text) return text;
  return text.replace(/\bno\s+5\s*pm\s+service\b/i, 'No 5:00 PM Service');
}

/** Collapse multi-day runs into a single entry.
 *
 *  The calendar data lists a multi-day event once per day — Week of Prayer is
 *  five rows sharing the title 'Week of Prayer' and the subtitle '14-18
 *  September'. The mockup shows that as ONE block at 14 SEP. Collapsing only
 *  when title AND a non-empty subtitle match on consecutive days keeps genuinely
 *  separate events (e.g. two youth nights) apart. */
function collapseMultiDayRuns(items) {
  const sorted = [...items].sort((a, b) => new Date(a.date) - new Date(b.date));
  const out = [];

  for (let i = 0; i < sorted.length; i += 1) {
    const item = sorted[i];
    // Compare against the immediately preceding row, not the last row kept —
    // otherwise a run longer than two days breaks after the first skip.
    const previous = sorted[i - 1];
    const isContinuation =
      previous &&
      item.subtitle &&
      previous.title === item.title &&
      previous.subtitle === item.subtitle &&
      (new Date(item.date) - new Date(previous.date)) / 86400000 === 1;

    if (!isContinuation) {
      // runEnd tracks the last day of the run. Only the first day is rendered,
      // so without it a run that started last week but is still on would look
      // like it had already finished.
      out.push({ ...item, runEnd: item.date });
    } else {
      out[out.length - 1].runEnd = item.date;
    }
  }

  return out;
}

/** Flat "at a glance" date strip - one block per key date in the current and
 *  next month, in the mockup's date-block style. A day carrying two entries gets
 *  two blocks, as the mockup draws it. Entries that have already ended are
 *  filtered out upstream; anything still dated in the past here is a run that
 *  started earlier and is dimmed rather than hidden. */
function EventsDateStrip({ entries, startOfToday }) {
  if (!entries.length) return null;

  return (
    <ul className="events__dates">
      {entries.map((item) => {
        const d = new Date(item.date);
        const day = String(d.getDate()).padStart(2, '0');
        const monthAbbr = d.toLocaleDateString('en-ZA', { month: 'short' }).toUpperCase();
        const isPast = d < startOfToday;
        const isNote = item.title?.toLowerCase() === 'note';

        return (
          <li
            key={`${item.date}-${item.title}-${item.subtitle || ''}`}
            className={`events__date ${isPast ? 'events__date--past' : ''}`}
          >
            <div className="events__date-num">
              {day}
              <small>{monthAbbr}</small>
            </div>
            <div className="events__date-entry">
              {isNote ? (
                <div className="events__calendar-note" role="note">
                  <span className="events__calendar-note-label">NOTE</span>
                  <span className="events__calendar-note-text">{formatCalendarNoteText(item.subtitle || item.title)}</span>
                </div>
              ) : (
                <>
                  <span className="events__date-title">{item.title}</span>
                  {item.subtitle && (
                    <span className="events__date-sub">{formatCalendarNoteText(item.subtitle)}</span>
                  )}
                  {item.times && item.times.length > 0 && (
                    <span className="events__date-times">
                      {item.times.map((t) => formatCalendarTimeLabel(t, item.title)).join(' \u00b7 ')}
                    </span>
                  )}
                  {/* Add to Calendar for Key Date */}
                  <AddCalendarDropdown
                    event={{
                      id: `key-date-${item.date}-${item.title}`,
                      name: item.title,
                      description: item.subtitle || '',
                      date: item.date,
                      time: item.times ? item.times.join(' \u00b7 ') : ''
                    }}
                    className="events__date-add"
                    minimal
                  />
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function EventsCalendarStrip() {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // The strip covers the current month and the month after it. Selecting by the
  // date's own month (not by which array it came from) keeps this correct as the
  // year rolls over.
  const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const inWindow = [monthKey(now), monthKey(nextMonth)];

  // Everything in "Upcoming Events" must also show up here, so the two lists can
  // never drift apart. Events are the source of truth; the month arrays only
  // contribute the extra key dates that are not events.
  const eventEntries = defaultEvents
    .filter((ev) => ev?.date && inWindow.includes(ev.date.slice(0, 7)))
    .map((ev) => ({
      date: ev.date,
      title: ev.name,
      subtitle: ev.dateRangeLabel || undefined,
      times: ev.time ? [ev.time] : undefined,
    }));

  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  const monthEntries = [
    february2026Calendar,
    april2026Calendar,
    may2026Calendar,
    june2026Calendar,
    july2026Calendar,
    august2026Calendar,
    september2026Calendar,
    october2026Calendar,
    november2026Calendar,
    december2026Calendar,
  ]
    .flatMap((month) => month)
    .filter((item) => item?.date && inWindow.includes(item.date.slice(0, 7)))
    // Drop a key date only when an event already covers that exact day and
    // describes the same thing — anything else is kept, so a month entry that
    // has no matching event (e.g. Communion Sunday) still shows.
    .filter(
      (item) =>
        !defaultEvents.some((ev) => {
          if (!ev?.date) return false;
          const end = ev.endDate || ev.date;
          if (item.date < ev.date || item.date > end) return false;
          const a = norm(item.title);
          const b = norm(ev.name);
          return Boolean(a && b && (a === b || b.includes(a) || a.includes(b)));
        })
    );

  // Multi-day runs collapsed, in date order. One block per entry — a day with
  // two entries gets two blocks, as the mockup draws it.
  //
  // Entries that have already ended are dropped. The strip is headed "Mark your
  // calendar", so leading it with four expired dates told people to attend
  // things that were over. A run survives until its LAST day, not its first.
  const entries = collapseMultiDayRuns([...monthEntries, ...eventEntries]).filter(
    (item) => new Date(item.runEnd || item.date) >= startOfToday
  );

  return (
    <motion.section className="events__calendar-wrap" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true, margin: '-100px' }} aria-labelledby="calendar-heading">
      <h2 id="calendar-heading" className="events__calendar-heading">
        Key Dates
      </h2>
      <p className="events__calendar-tagline">
        Mark your calendar for these important church events and gatherings.
      </p>
      <EventsDateStrip entries={entries} startOfToday={startOfToday} />
    </motion.section>
  );
}



function EventsCta() {
  return (
    <motion.section className="events__cta" variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true, margin: '-100px' }}>
      <div className="events__cta-content">
        <h2 className="events__cta-title">Don&rsquo;t Miss Out</h2>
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
