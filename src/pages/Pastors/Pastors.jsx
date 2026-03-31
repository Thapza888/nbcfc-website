// Programmer by Thapza
'use client';
import React from 'react';
import { motion } from 'framer-motion';
import './Pastors.css';

/* Same hero transition as Our Story: fade up, 0.9s, 0.2s delay, easeOut */
const heroContentTransition = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.2, ease: 'easeOut' },
};

const COMBINED_PASTORS_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773840001/1E6A1663.jpg_woaaoe.jpg';

function Pastors() {
  return (
    <div className="pastors-page">
      <section className="pastors-page__hero" aria-label="Our Pastors">
        <div className="pastors-page__hero-overlay" />
        <motion.div
          className="pastors-page__hero-content"
          initial={heroContentTransition.initial}
          animate={heroContentTransition.animate}
          transition={heroContentTransition.transition}
        >
          <div className="pastors-page__hero-text">
            <h1 className="pastors-page__hero-title">Dr Nicky &amp; Ps Lillian</h1>
            <p className="pastors-page__hero-subtitle">
              Leading NBCFC with a passion for revival, freedom, and empowering people to live in their God-given
              purpose.
            </p>
          </div>
        </motion.div>
      </section>

      <section
        className="pastors-page__profile"
        aria-labelledby="pastors-profile-heading"
      >
        <div className="pastors-page__profile-inner">
          <div className="pastors-page__profile-image-wrapper">
            <img
              src={COMBINED_PASTORS_IMAGE}
              alt="Dr Nicky and Ps Lillian van der Westhuizen"
              className="pastors-page__profile-image"
              loading="lazy"
            />
          </div>

          <div className="pastors-page__profile-content">
            <h2
              id="pastors-profile-heading"
              className="pastors-page__profile-title"
            >
              Dr Nicky &amp; Ps Lillian van der Westhuizen
            </h2>

            <p className="pastors-page__profile-text">
              With over 26 years of dedicated ministry, Dr Nicky carries powerful teaching, a healing ministry, and an
              unquenchable passion for revival. Together with Ps Lillian, who leads Heartbeat Woman and is passionate
              about women&apos;s empowerment, they are building a nurturing NBCFC family marked by the presence of God
              and a deep commitment to people.
            </p>

            <ul className="pastors-page__profile-list">
              <li>Founded Supernatural Ministry International in 2020, empowering lives in the supernatural.</li>
              <li>26+ years in full-time ministry, committed to spreading the gospel and touching countless lives.</li>
              <li>
                Ps Lillian leads Heartbeat Woman, championing women&apos;s empowerment with compassion and spiritual
                insight.
              </li>
              <li>
                Together they lead NBCFC with vision, excellence, and a heart to see people Encounter God, Live in
                Freedom, Discover Purpose and Make a Difference.
              </li>
            </ul>

            <p className="pastors-page__profile-quote">
              &ldquo;Together, we are dedicated to spreading the gospel and empowering believers globally through
              dynamic leadership and deep spiritual insight.&rdquo;
            </p>

            <div className="pastors-page__profile-smi">
              <p className="pastors-page__profile-smi-text">
                Dr Nicky also leads Supernatural Ministries International, an online platform reaching people globally
                with live broadcasts, teachings, and faith-building resources.
              </p>
              <a
                href="https://mysmi.tv/"
                target="_blank"
                rel="noreferrer"
                className="pastors-page__profile-smi-link"
              >
                Visit mysmi.tv
              </a>
            </div>

            <div className="pastors-page__profile-socials" aria-label="Social media profiles">
              <div className="pastors-page__profile-social-column">
                <p className="pastors-page__profile-social-title">Follow Dr Nicky</p>
                <div className="pastors-page__profile-social-links">
                  <a
                    href="https://www.facebook.com/psnicky/"
                    target="_blank"
                    rel="noreferrer"
                    className="pastors-page__profile-social-link"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/nickyvanderwesthuizen_/"
                    target="_blank"
                    rel="noreferrer"
                    className="pastors-page__profile-social-link"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.youtube.com/@NickyvanderWesthuizen"
                    target="_blank"
                    rel="noreferrer"
                    className="pastors-page__profile-social-link"
                  >
                    YouTube
                  </a>
                </div>
              </div>

              <div className="pastors-page__profile-social-column">
                <p className="pastors-page__profile-social-title">Follow Ps Lillian</p>
                <div className="pastors-page__profile-social-links">
                  <a
                    href="https://www.facebook.com/pslillian"
                    target="_blank"
                    rel="noreferrer"
                    className="pastors-page__profile-social-link"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/lilly_gracewest/"
                    target="_blank"
                    rel="noreferrer"
                    className="pastors-page__profile-social-link"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Pastors;
