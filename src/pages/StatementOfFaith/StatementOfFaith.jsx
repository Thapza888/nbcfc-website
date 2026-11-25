// Programmer by Thapza
'use client';

// Statement of Faith — editorial layout.
//
// No entrance animation: the old framer-motion fade held the first paint back
// to ~3.2s on a throttled phone, and a page of doctrinal text has nothing to
// gain from arriving late. The only script here is the index scroll-spy.

import React, { useEffect, useState } from 'react';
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

const pad = (n) => String(n).padStart(2, '0');

export default function StatementOfFaith() {
  const [active, setActive] = useState(SECTIONS[0].id);

  // Which belief is the reader standing in? Computed from live geometry rather
  // than a stored scroll offset, so it stays correct when the index wraps on a
  // phone and the sections change height.
  //
  // One scroll listener, coalesced to a frame, instead of an IntersectionObserver:
  // a jump straight to the foot of the page crossed no threshold, so the last
  // belief never lit up. Ten rect reads per frame is cheaper than that bug.
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= 160) current = el.id;
      }
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atEnd) current = els[els.length - 1].id;
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div className="statement-of-faith">
      <header className="sof__masthead">
        <div className="sof__shell">
          <p className="sof__eyebrow">{SECTIONS.length} beliefs</p>
          <h1 id="statement-heading" className="sof__title">
            Statement of Faith
          </h1>
          <p className="sof__lede">
            Learn about the core beliefs that guide our faith and practice at NBCFC
          </p>
        </div>
      </header>

      <div className="sof__shell sof__layout">
        <nav className="sof__index" aria-label="Statement of faith sections">
          <ol>
            {SECTIONS.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={active === section.id ? 'location' : undefined}
                >
                  <span className="sof__index-num" aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="sof__article" aria-labelledby="statement-heading">
          {SECTIONS.map((section, i) => (
            <section key={section.id} id={section.id} className="sof__section">
              <h2 className="sof__section-title">
                <span className="sof__num" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                {section.title}
              </h2>
              <p className="sof__body">{section.body}</p>
              {section.verse && (
                <blockquote
                  className="sof__verse"
                  cite="https://www.bible.com/bible/59/MAT.28.19-20"
                >
                  {section.verse}
                </blockquote>
              )}
            </section>
          ))}

          <footer className="sof__cta">
            <div>
              <h2 className="sof__cta-title">Join Us in Faith</h2>
              <p className="sof__cta-text">
                Experience the power and presence of God in every area of life at New
                Beginning Christian Family Church.
              </p>
            </div>
            <div className="sof__cta-actions">
              <Link href="/visit" className="sof__btn sof__btn--primary">
                Plan Your Visit
              </Link>
              <Link href="/contact" className="sof__btn sof__btn--secondary">
                Contact Us
              </Link>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
