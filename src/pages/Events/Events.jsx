// Programmer by Thapza
'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, hoverLift } from '../../components/Animations/Animations';
import './Events.css';
import { fetchEvents } from '../../lib/cms';
import { useAnalytics } from '../../hooks/useAnalytics';

function Events() {
  useAnalytics('Events');
  
  return (
    <div className="events">
      <motion.div 
        className="events__container container"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <motion.section className="events__hero" variants={fadeInUp}>
          <h1 className="events__title">Upcoming Events</h1>
          <p className="events__subtitle">
            Join us for worship, fellowship, and community events. There's always something happening at NBCFC!
          </p>
        </motion.section>
        
        <EventsGrid />
        
        <motion.section className="events__cta" variants={fadeInUp}>
          <h2 className="events__cta-title">Don't Miss Out!</h2>
          <p className="events__cta-description">
            Stay connected with our community and never miss an important event.
          </p>
          <div className="events__cta-buttons">
            <motion.a 
              href="/groups" 
              className="events__cta-button events__cta-button--primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join a Small Group
            </motion.a>
            <motion.a 
              href="/giving" 
              className="events__cta-button events__cta-button--secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Support Our Mission
            </motion.a>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}

function EventsGrid() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await fetchEvents();
        if (mounted) {
          setItems(data);
          setLoading(false);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (loading) {
    return (
      <motion.div 
        className="events__loading"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="events__loading-spinner"></div>
        <p>Loading events...</p>
      </motion.div>
    );
  }

  if (items.length === 0) {
    return (
      <motion.div 
        className="events__empty"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h3>No events scheduled</h3>
        <p>Check back soon for upcoming events!</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="events__grid"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      {items.map((ev, index) => (
        <motion.article 
          key={ev.id} 
          className="events__card"
          variants={hoverLift}
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="events__card-image">
            <img
              src={ev.image}
              alt={ev.name}
              className="events__image"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 320px"
            />
            <div className="events__card-overlay">
              <span className="events__card-date">
                {new Date(ev.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </span>
            </div>
          </div>
          <div className="events__card-content">
            <h3 className="events__name">
              <a href={`/events/${ev.id}`}>{ev.name}</a>
            </h3>
            <p className="events__meta">
              <span className="events__time">
                {new Date(ev.date).toLocaleDateString('en-US', { 
                  weekday: 'long',
                  month: 'long', 
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
              {ev.location && (
                <>
                  <span className="events__separator">•</span>
                  <span className="events__location">{ev.location}</span>
                </>
              )}
            </p>
            {ev.description && (
              <p className="events__description">{ev.description}</p>
            )}
            <a href={`/events/${ev.id}`} className="events__card-link">
              Learn More →
            </a>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}

export default Events;


