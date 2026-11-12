'use client';

import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cldImage, cldSrcSet } from '../../lib/hero-image';
import './KidsScriptureSplit.css';

/* Raw delivery URL until now, so scrolling to this panel fetched the **309 KB**
   upload to paint a box that is at most 600 CSS px wide. Measured against the
   same asset, w_768 is 63 KB — the panel is `object-fit: contain` inside a
   1200px-max grid, so the bytes bought nothing anyone can see. */
const KIDS_IMAGE =
  'https://res.cloudinary.com/drto6ifro/image/upload/v1786537294/762937620_1582391193520518_8372197982117121348_n_vmlec1.jpg';

export default function KidsScriptureSplit() {
  /* Same gate as the parent route: when motion is reduced the hidden state is
     the visible state, so the reveal has nothing to animate. */
  const reduceMotion = useReducedMotion();
  const fadeIn = useMemo(
    () =>
      reduceMotion
        ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0, transition: { duration: 0 } } }
        : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } },
    [reduceMotion],
  );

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
            src={cldImage(KIDS_IMAGE, 900)}
            srcSet={cldSrcSet(KIDS_IMAGE, [600, 900, 1200])}
            /* One column below 768; half of a 1200px-max grid above it. */
            sizes="(max-width: 767px) 100vw, 600px"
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
