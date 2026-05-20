'use client';

import React from 'react';
import './KidsAmbientLego.css';

/**
 * Decorative floating LEGO-style shapes — very subtle, background only.
 * tone: matches section background so bricks stay light on the eye.
 */
export default function KidsAmbientLego({ tone = 'blue' }) {
  return (
    <div className={`kids-ambient-lego kids-ambient-lego--tone-${tone}`} aria-hidden="true">
      <span className="kids-ambient-lego__brick kids-ambient-lego__brick--w1" />
      <span className="kids-ambient-lego__brick kids-ambient-lego__brick--w2" />
      <span className="kids-ambient-lego__stud kids-ambient-lego__stud--s1" />
      <span className="kids-ambient-lego__stud kids-ambient-lego__stud--s2" />
      <span className="kids-ambient-lego__stud kids-ambient-lego__stud--s3" />
    </div>
  );
}
