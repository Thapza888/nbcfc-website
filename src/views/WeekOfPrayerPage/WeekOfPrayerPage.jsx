// Programmer by Thapza
// Week of Prayer landing page — Zoom links first, full schedule below.
// This is the destination for the "VIEW FULL SCHEDULE" button in the welcome email.
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Video, Clock, Hash } from 'lucide-react';
import WeekOfPrayerSection from '../../components/WeekOfPrayerSection/WeekOfPrayerSection';
import './WeekOfPrayerPage.css';

const ZOOM_JOIN_URL = 'https://us02web.zoom.us/j/7204060000?omn=87116672025';
const ZOOM_CHAT_URL = 'https://us02web.zoom.us/launch/jc/87116672025';
const MEETING_ID = '720 406 0000';

const fadeInUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function WeekOfPrayerPage() {
  return (
    <div className="wop-page">
      {/* ═══ ZOOM LINKS ═══ */}
      <section className="wop-zoom" aria-labelledby="wop-zoom-heading">
        <div className="wop-zoom__inner">
          <motion.div
            className="wop-zoom__header"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <span className="wop-zoom__eyebrow">Week of Prayer · 14–19 September</span>
            <h1 id="wop-zoom-heading" className="wop-zoom__title">
              Morning Prayer — Zoom Links
            </h1>
            <p className="wop-zoom__sub">
              Join us online every morning, Monday to Friday. Tap a button below to enter the meeting.
            </p>
          </motion.div>

          <motion.div
            className="wop-zoom__card"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.1 }}
          >
            <p className="wop-zoom__invite">
              NBCFC CHURCH is inviting you to a scheduled Zoom meeting.
            </p>
            <div className="wop-zoom__card-head">
              <span className="wop-zoom__card-icon" aria-hidden="true">
                <Video size={22} strokeWidth={2} />
              </span>
              <div>
                <h2 className="wop-zoom__card-title">Morning Prayer (Mon–Fri)</h2>
                <p className="wop-zoom__card-meta">
                  <Clock size={14} strokeWidth={2} aria-hidden="true" />
                  06:30 AM – 07:00 AM
                </p>
              </div>
            </div>
            <div className="wop-zoom__actions">
              <a
                href={ZOOM_JOIN_URL}
                className="wop-zoom__btn wop-zoom__btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Zoom Meeting <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
              </a>
            </div>
            <p className="wop-zoom__link-line">
              <a href={ZOOM_JOIN_URL} target="_blank" rel="noopener noreferrer">
                {ZOOM_JOIN_URL}
              </a>
            </p>
            <p className="wop-zoom__chat-line">
              Meeting chat link
              <br />
              <a href={ZOOM_CHAT_URL} target="_blank" rel="noopener noreferrer">
                {ZOOM_CHAT_URL}
              </a>
            </p>
            <p className="wop-zoom__id">
              <Hash size={14} strokeWidth={2} aria-hidden="true" />
              Meeting ID: {MEETING_ID}
            </p>
            <p className="wop-zoom__help">
              Having trouble joining? Open the Zoom app and enter Meeting ID <strong>{MEETING_ID}</strong>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══ FULL WEEK SCHEDULE ═══ */}
      <WeekOfPrayerSection />
    </div>
  );
}