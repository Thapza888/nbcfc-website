'use client';

import React from 'react';
import { motion } from 'framer-motion';
import './KidsScriptureSplit.css';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const KIDS_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto:best,w_1200,c_limit/v1779195048/IMG_9983_gqyd49.jpg';

export default function KidsScriptureSplit() {
  return (
    <section className="kids-scripture-split" aria-labelledby="kids-scripture-quote">
      <div className="kids-scripture-split__grid">
        <motion.div
          className="kids-scripture-split__panel kids-scripture-split__panel--image"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeIn}
        >
          <img
            src={KIDS_IMAGE}
            alt="Children playing on spring riders at the NBCFC Kids outdoor play area"
            className="kids-scripture-split__panel-image"
            loading="lazy"
            decoding="async"
          />
        </motion.div>

        <motion.div
          className="kids-scripture-split__panel kids-scripture-split__panel--verse"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeIn}
          transition={{ delay: 0.1 }}
        >
          <div className="kids-scripture-split__card">
            <blockquote className="kids-scripture-split__quote" id="kids-scripture-quote">
              <p>
                I have no greater joy than to hear that my children are walking in the truth.
              </p>
            </blockquote>
            <footer className="kids-scripture-split__card-footer">
              <cite className="kids-scripture-split__ref">3 John 1:4</cite>
              <div className="kids-scripture-split__studs" aria-hidden="true">
                <span className="kids-scripture-split__stud kids-scripture-split__stud--yellow" />
                <span className="kids-scripture-split__stud kids-scripture-split__stud--green" />
                <span className="kids-scripture-split__stud kids-scripture-split__stud--blue" />
                <span className="kids-scripture-split__stud kids-scripture-split__stud--red" />
              </div>
            </footer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
