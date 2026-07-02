// Programmer by Thapza
import React from 'react';
import { motion } from 'framer-motion';
import { pastorPhotoAlt } from '../../lib/image-alt';

const PastorCard = ({ pastor, index, isReversed }) => (
  <motion.div
    className={`pastor-card ${isReversed ? 'pastor-card--reversed' : ''}`}
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.7, delay: index * 0.2 }}
  >
    <div className="pastor-card__image-container">
      <motion.div
        className="pastor-card__image-wrapper"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        <img
          src={pastor.image}
          alt={pastorPhotoAlt(pastor.name)}
          className="pastor-card__image"
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={index === 0 ? 'high' : undefined}
        />
        <div className="pastor-card__image-overlay" aria-hidden="true" />
      </motion.div>
      <div className="pastor-card__decoration" aria-hidden="true" />
    </div>

    <div className="pastor-card__content">
      {pastor.title && (
        <motion.span
          className="pastor-card__title"
          initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {pastor.title}
        </motion.span>
      )}

      <motion.h3
        className="pastor-card__name"
        initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {pastor.name}
      </motion.h3>

      <motion.p
        className="pastor-card__description"
        initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {pastor.description}
      </motion.p>

      {pastor.highlights && pastor.highlights.length > 0 && (
        <motion.ul
          className="pastor-card__highlights"
          initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {pastor.highlights.map((highlight, i) => (
            <li key={i} className="pastor-card__highlight">
              <span className="pastor-card__highlight-marker" aria-hidden="true">✦</span>
              {highlight}
            </li>
          ))}
        </motion.ul>
      )}

      {pastor.socials && pastor.socials.length > 0 && (
        <motion.div
          className="pastor-card__socials"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          {pastor.socials.map((social) => (
            <motion.a
              key={social.platform}
              href={social.url}
              className="pastor-card__social-link"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              aria-label={social.platform}
            >
              {social.label || social.platform}
            </motion.a>
          ))}
        </motion.div>
      )}
    </div>
  </motion.div>
);

export default PastorCard;
