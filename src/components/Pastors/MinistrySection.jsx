// Programmer by Thapza
// Text-only ministry cards (no icons per brand guidelines)
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const ministries = [
  {
    id: 1,
    title: 'Supernatural Ministry International',
    description: 'Founded in 2020, dedicated to empowering lives through supernatural encounters with God.',
    href: 'https://mysmi.tv/',
    external: true,
  },
  {
    id: 2,
    title: 'NBCFC Cares',
    description: 'Serving our local community through practical support and spiritual guidance.',
    href: '/nbcfc-cares',
    external: false,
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
        <h2 id="ministries-heading" className="ministry-section__title">How We Serve</h2>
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
            {ministry.external ? (
              <a
                href={ministry.href}
                className="ministry-card__link"
                aria-label={`Learn more about ${ministry.title}`}
                target="_blank"
                rel="noreferrer"
              >
                Learn more
              </a>
            ) : (
              <Link
                href={ministry.href}
                className="ministry-card__link"
                aria-label={`Learn more about ${ministry.title}`}
              >
                Learn more
              </Link>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MinistrySection;
