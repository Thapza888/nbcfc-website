// Programmer by Thapza
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, hoverLift } from '../../components/Animations/Animations';
import './Events.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};
import { fetchEvents } from '../../lib/cms';
import { useAnalytics } from '../../hooks/useAnalytics';
import { EVENT_CATEGORIES, february2026Calendar, events as defaultEvents } from '../../data/events';

const HERO_IMAGE = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/5b82b8ba-90ce-44b9-a38d-7c1e004edc5c/587985719_1228157499336980_4944276221889954886_n.jpg?content-type=image%2Fjpeg';

const FALLBACK_IMAGE = 'https://images.squarespace-cdn.com/content/66866fed2ede463b01604b71/ff8c2cf3-913b-4bf7-baeb-1958d23656fe/logo_brand_500x500_transparent.png?content-type=image%2Fpng';

// Church News video: set to a YouTube URL or video ID (e.g. 'https://youtu.be/VIDEO_ID' or 'VIDEO_ID'). Set to empty string to hide.
const CHURCH_NEWS_VIDEO_URL = 'https://www.youtube.com/watch?v=QhleYaeyFKI&t=1s';

function getYouTubeEmbedId(urlOrId) {
  if (!urlOrId || typeof urlOrId !== 'string') return null;
  const s = urlOrId.trim();
  const match = s.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
  return match ? match[1] : (s.length < 20 ? s : null);
}

function Events() {
  useAnalytics('Events');

  return (
    <div className="events">
      <EventsHero />
      <motion.div
        className="events__container container"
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

function EventsHero() {
  return (
    <section className="events__hero" aria-label="Events">
      <div className="events__hero-background">
        <motion.img
          src={HERO_IMAGE}
          alt=""
          className="events__hero-image"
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
        <h1 className="events__hero-title">What's Happening <span className="events__hero-title-nowrap">at NBCFC</span></h1>
        <p className="events__hero-subtitle">
          Discover upcoming events and gatherings at NBCFC where we come together to grow in faith and community.
        </p>
      </motion.div>
    </section>
  );
}

function EventsChurchNews() {
  const videoId = getYouTubeEmbedId(CHURCH_NEWS_VIDEO_URL);
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&start=1`
    : null;

  return (
    <motion.section className="events__news" variants={fadeInUp} aria-labelledby="church-news-heading">
      <div className="events__news-inner">
        <span className="events__news-badge">Church News</span>
        <h2 id="church-news-heading" className="events__news-title">
          Latest Update
        </h2>
        <h3 className="events__news-headline">February 2026 Church Updates</h3>
        {embedUrl && (
          <div className="events__news-video-wrap">
            <iframe
              className="events__news-video"
              src={embedUrl}
              title="NBCFC Church News – February 2026 Updates"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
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
  const [items, setItems] = useState(Array.isArray(defaultEvents) ? defaultEvents : []);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await fetchEvents();
        if (mounted && Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      } catch (_) {
        /* keep defaultEvents */
      }
    })();
    return () => { mounted = false; };
  }, []);

  const filtered = category === 'all'
    ? items
    : items.filter((ev) => (ev.category || '').toLowerCase() === category);

  return (
    <motion.section className="events__upcoming" variants={staggerContainer} aria-labelledby="upcoming-events-heading">
      <h2 id="upcoming-events-heading" className="events__upcoming-heading">
        Upcoming Events
      </h2>
      <div className="events__filters" role="tablist" aria-label="Event categories">
        {EVENT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={category === cat.id}
            className={`events__filter-btn ${category === cat.id ? 'events__filter-btn--active' : ''}`}
            onClick={() => setCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="events__loading" aria-busy="true">
          <div className="events__loading-spinner" />
          <p>Loading events...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="events__empty">
          <p>No upcoming events in this category. Check back soon!</p>
        </div>
      ) : (
        <div className="events__grid">
          {filtered.map((ev, index) => (
            <EventCard key={ev.id} event={ev} index={index} />
          ))}
        </div>
      )}
    </motion.section>
  );
}

function EventCard({ event: ev, index }) {
  const badgeLabel = ev.badge === 'in-person-online' ? 'In-Person & Online' : 'In-Person';
  const ctaText = ev.ctaText || 'Learn more';
  const linkTo = `/events/${ev.id}`;
  const imageSrc = ev.image || FALLBACK_IMAGE;

  const handleImageError = (e) => {
    if (e?.target && e.target.src !== FALLBACK_IMAGE) {
      e.target.src = FALLBACK_IMAGE;
    }
  };

  return (
    <motion.article
      className="events__card"
      variants={hoverLift}
      initial="initial"
      animate="animate"
      transition={{ delay: index * 0.05 }}
    >
      <Link href={linkTo} className="events__card-image-wrap">
        <div className="events__card-image">
          <img
            src={imageSrc}
            alt=""
            className="events__image"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 380px"
            onError={handleImageError}
          />
        </div>
        <span className="events__card-badge" data-badge={ev.badge}>
          {badgeLabel}
        </span>
        <span className="events__card-date-pill">
          {new Date(ev.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}
        </span>
      </Link>
      <div className="events__card-body">
        <h3 className="events__card-title">
          <Link href={linkTo}>{ev.name}</Link>
        </h3>
        <p className="events__card-meta">
          {new Date(ev.date).toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
          {ev.time && (
            <>
              <span className="events__card-meta-sep"> · </span>
              <span>{ev.time}</span>
            </>
          )}
        </p>
        {ev.location && (
          <p className="events__card-location">{ev.location}</p>
        )}
        {ev.registerUrl && ev.registerUrl.startsWith('http') ? (
          <a href={ev.registerUrl} className="events__card-cta" target="_blank" rel="noopener noreferrer">
            {ctaText}
          </a>
        ) : ev.registerUrl ? (
          <a href={ev.registerUrl} className="events__card-cta">{ctaText}</a>
        ) : (
          <Link href={linkTo} className="events__card-cta">{ctaText}</Link>
        )}
      </div>
    </motion.article>
  );
}

function EventsCalendarStrip() {
  return (
    <motion.section className="events__calendar-wrap" variants={fadeInUp} aria-labelledby="calendar-heading">
      <h2 id="calendar-heading" className="events__calendar-heading">
        February 2026 Calendar
      </h2>
      <p className="events__calendar-tagline">
        Join us this month for inspiring events and meaningful connections.
      </p>
      <div className="events__calendar">
        <div className="events__calendar-month">
          <span className="events__calendar-month-name">FEBRUARY</span>
          <span className="events__calendar-year">2026</span>
        </div>
        <ul className="events__calendar-list">
          {february2026Calendar.map((item) => (
            <li key={item.date} className="events__calendar-item">
              <time dateTime={item.date} className="events__calendar-date">
                {new Date(item.date).getDate()}
              </time>
              <span className="events__calendar-day">FEB</span>
              <div className="events__calendar-content">
                <strong className="events__calendar-title">{item.title}</strong>
                {item.subtitle && <span className="events__calendar-sub">{item.subtitle}</span>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}

function EventsCta() {
  return (
    <motion.section className="events__cta" variants={fadeInUp}>
      <h2 className="events__cta-title">Don't Miss Out</h2>
      <p className="events__cta-description">
        Stay connected with our community and never miss an important event.
      </p>
      <div className="events__cta-buttons">
        <Link href="/groups" className="events__cta-button events__cta-button--primary">
          Join a Small Group
        </Link>
        <Link href="/giving" className="events__cta-button events__cta-button--secondary">
          Support Our Mission
        </Link>
      </div>
    </motion.section>
  );
}

export default Events;
