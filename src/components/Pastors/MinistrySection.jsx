// Programmer by Thapza
// Text-only ministry cards (no icons per brand guidelines)
import React from 'react';
import { motion } from 'framer-motion';

const ministries = [
  {
    id: 1,
    title: 'Supernatural Ministry International',
    description: 'Founded in 2020, dedicated to empowering lives through supernatural encounters with God.',
  },
  {
    id: 2,
    title: 'Heartbeat Woman',
    description: 'A ministry focused on women\'s empowerment, healing, and spiritual growth.',
  },
  {
    id: 3,
    title: 'Global Outreach',
    description: 'Spreading the gospel and making disciples across nations through missions and evangelism.',
  },
  {
    id: 4,
    title: 'Community Care',
    description: 'Serving our local community through practical support and spiritual guidance.',
  },
];

const MinistrySection = () => (
  <section id="ministries" className="ministry-section" aria-labelledby="ministries-heading">
    <div className="ministry-section__container">
      <motion.div
        className="ministry-section__header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="ministry-section__label">What We Do</span>
        <h2 id="ministries-heading" className="ministry-section__title">Our Ministries</h2>
        <p className="ministry-section__subtitle">
          Serving God and our community through various focused ministries
        </p>
      </motion.div>

      <div className="ministry-section__grid">
        {ministries.map((ministry, index) => (
          <motion.div
            key={ministry.id}
            className="ministry-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3 className="ministry-card__title">{ministry.title}</h3>
            <p className="ministry-card__description">{ministry.description}</p>
            <a href="/about" className="ministry-card__link" aria-label={`Learn more about ${ministry.title}`}>
              Learn more
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MinistrySection;
