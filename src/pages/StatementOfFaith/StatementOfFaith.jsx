// Programmer by Thapza
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../components/Animations/Animations';
import Link from 'next/link';
import './StatementOfFaith.css';

const SECTIONS = [
  {
    id: 'scriptures',
    title: 'The Scriptures',
    body: 'The Scriptures, both Old and New Testament, are the inspired, infallible revelation of God to man and the authority of faith and Godly conduct.',
  },
  {
    id: 'trinity',
    title: 'The Trinity',
    body: 'There is one God, eternally existent in three persons: Father, Son, and Holy Spirit.',
  },
  {
    id: 'jesus-christ',
    title: 'Jesus Christ',
    body: 'We believe that Jesus Christ was begotten of the Father, conceived by the Holy Spirit, born of the Virgin Mary and is true God and true man.',
  },
  {
    id: 'salvation',
    title: 'Salvation',
    body: 'Mankind was spiritually separated from God because of sin. God does not wish that any should perish, but that all should repent. Salvation is by faith in Jesus Christ alone and not by works. We believe that the Lord Jesus Christ appointed two ordinances – Baptism in water and Communion – to be observed as acts of obedience and as perpetual witnesses to the cardinal facts of the Christian faith.',
  },
  {
    id: 'church-authority',
    title: 'Church and Authority',
    body: 'We believe in the principle of being in authority because you are under authority. As such, it is understood that membership shall be subject to submission to authority in matters pertaining to church governance, doctrine, and personal behavior. The Church is the representative of Jesus on earth and is to carry out the Great Commission. The Church is a body of believers brought together by the Holy Spirit as a visible part of His church and the one body of Christ.',
  },
  {
    id: 'divine-healing',
    title: 'Divine Healing',
    body: 'We believe that divine healing was provided for in the Old and New Testament and is an integral part of the Gospel.',
  },
  {
    id: 'heaven',
    title: 'Heaven',
    body: 'We believe heaven is the dwelling place for those who believe in the gospel of Jesus Christ and have passed from this life. Everyone who has trusted in the finished work of Christ will live with Him forever.',
  },
  {
    id: 'marriage',
    title: 'Marriage',
    body: "We believe God has ordained that marriage be between one man and one woman, as clearly conveyed in God's inerrant Scriptures. We believe in heterosexual relationships between a natural man and a natural woman within the confines of lawful matrimony.",
  },
  {
    id: 'great-commission',
    title: 'The Great Commission',
    body: 'We believe in obeying the statement made by Jesus found in Matthew 28, verses 19-20, which is "Go therefore and make disciples of all the nations".',
    verse: 'Go therefore and make disciples of all the nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all things that I have commanded you. — Matthew 28:19-20',
  },
  {
    id: 'holy-spirit',
    title: 'The Holy Spirit',
    body: 'We believe in the baptism in the Holy Spirit, empowering and equipping believers for service, with the accompanying supernatural gifts of the Holy Spirit; and in fellowship with the Holy Spirit. We believe in the divinely ordained ministries of Apostle, Prophet, Evangelist, Pastor, and Teacher.',
  },
];

export default function StatementOfFaith() {
  return (
    <div className="statement-of-faith">
      <motion.article
        className="statement-of-faith__container container"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
        aria-labelledby="statement-heading"
      >
        <header className="statement-of-faith__header">
          <motion.h1 id="statement-heading" className="statement-of-faith__title" variants={fadeInUp}>
            Statement of Faith
          </motion.h1>
          <motion.p className="statement-of-faith__subtitle" variants={fadeInUp}>
            Learn about the core beliefs that guide our faith and practice at NBCFC
          </motion.p>
        </header>

        <div className="statement-of-faith__sections">
          {SECTIONS.map((section, i) => (
            <motion.section
              key={section.id}
              id={section.id}
              className="statement-of-faith__section"
              variants={fadeInUp}
            >
              <h2 className="statement-of-faith__section-title">{section.title}</h2>
              <p className="statement-of-faith__section-body">{section.body}</p>
              {section.verse && (
                <blockquote className="statement-of-faith__verse" cite="https://www.bible.com/bible/59/MAT.28.19-20">
                  {section.verse}
                </blockquote>
              )}
            </motion.section>
          ))}
        </div>

        <motion.footer className="statement-of-faith__cta" variants={fadeInUp}>
          <h2 className="statement-of-faith__cta-title">Join Us in Faith</h2>
          <p className="statement-of-faith__cta-text">
            Experience the power and presence of God in every area of life at New Beginning Christian Family Church.
          </p>
          <div className="statement-of-faith__cta-buttons">
            <Link href="/visit" className="statement-of-faith__cta-btn statement-of-faith__cta-btn--primary">
              Plan Your Visit
            </Link>
            <Link href="/contact" className="statement-of-faith__cta-btn statement-of-faith__cta-btn--secondary">
              Contact Us
            </Link>
          </div>
        </motion.footer>
      </motion.article>
    </div>
  );
}
