'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Heart,
  Droplets,
  Users,
  UserCheck,
  MessageCircle,
  BookOpen,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import './NewBelievers.css';

function getPlanningCenterEmbedSrc() {
  const direct = process.env.NEXT_PUBLIC_NEW_BELIEVERS_FORM_EMBED_URL;
  const formId = process.env.NEXT_PUBLIC_NEW_BELIEVERS_FORM_ID;
  if (typeof direct === 'string' && direct.trim()) {
    const u = direct.trim();
    return u.includes('/embed') ? u : `${u.replace(/\/$/, '')}/embed`;
  }
  if (typeof formId === 'string' && formId.trim()) {
    return `https://nbcfc.churchcenter.com/people/forms/${formId.trim()}/embed`;
  }
  return null;
}

const WHATSAPP_SAVE_HREF =
  process.env.NEXT_PUBLIC_NEW_BELIEVERS_WHATSAPP_SAVE_URL ||
  'https://wa.me/27824888582?text=SAVE';

const SERMON_VIDEO_ID = process.env.NEXT_PUBLIC_NEW_BELIEVERS_SERMON_YOUTUBE_ID?.trim() || '';

const GOOD_NEWS_PDF = process.env.NEXT_PUBLIC_GOOD_NEWS_BOOKLET_PDF_URL?.trim() || '';

const NEXT_STEPS = [
  {
    title: 'Get baptized',
    description: 'Take the next step of obedience in water baptism—a public declaration of your faith in Jesus.',
    href: '/baptism',
    icon: Droplets,
  },
  {
    title: 'Join a group',
    description: 'Find community in a connect or small group and grow with others.',
    href: '/groups',
    icon: Users,
  },
  {
    title: 'Become a member',
    description: 'Walk the Growth Track to discover your purpose and officially connect with NBCFC.',
    href: '/growth-track',
    icon: UserCheck,
  },
];

export default function NewBelievers() {
  const [ready, setReady] = useState(false);
  const embedSrc = getPlanningCenterEmbedSrc();

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className={`newbelievers${ready ? ' newbelievers--loaded' : ''}`}>
      <div className="newbelievers__main">
      <section className="newbelievers__hero" aria-labelledby="newbelievers-hero-title">
        <div className="newbelievers__hero-bg" aria-hidden="true">
          <img
            src="https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,c_fill,w_1920/v1772988826/611992520_1260425426110187_1785263160865154572_n_cgzvpn.jpg"
            alt=""
            className="newbelievers__hero-img"
          />
        </div>
        <div className="newbelievers__hero-overlay" aria-hidden="true" />
        <div className="newbelievers__hero-content">
          <span className="newbelievers__hero-eyebrow">New Believers</span>
          <h1 id="newbelievers-hero-title" className="newbelievers__hero-title">
            I have decided
          </h1>
          <p className="newbelievers__hero-subtitle">
            All of heaven is celebrating with you. If you have just prayed to receive Jesus—or you are coming back to
            Him—we want to walk with you. Tell us below so we can celebrate and help you take your next steps.
          </p>
        </div>
      </section>

      <section className="newbelievers__section" aria-labelledby="newbelievers-intro-title">
        <div className="newbelievers__container">
          <div className="newbelievers__intro-card">
            <Heart className="newbelievers__intro-icon" aria-hidden />
            <h2 id="newbelievers-intro-title" className="newbelievers__section-title">
              Welcome home
            </h2>
            <p className="newbelievers__section-text">
              Choosing to follow Jesus is the most important decision you will ever make. The prayer you prayed has
              connected you to God through Jesus Christ. We would love to connect with you, pray for you, and help you
              grow—starting with the form below.
            </p>
          </div>
        </div>
      </section>

      <section className="newbelievers__section newbelievers__section--form" aria-labelledby="newbelievers-form-title">
        <div className="newbelievers__container newbelievers__container--narrow">
          <span className="newbelievers__section-eyebrow">Connect</span>
          <h2 id="newbelievers-form-title" className="newbelievers__section-title">
            New believers form
          </h2>
          <p className="newbelievers__section-text newbelievers__section-text--center">
            If you prayed the salvation prayer or you are recommitting your life to Christ, let us know using our secure
            Planning Center form.
          </p>

          {embedSrc ? (
            <div className="newbelievers__embed-wrap">
              <iframe
                title="New believers — Planning Center form"
                src={embedSrc}
                className="newbelievers__embed"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="newbelievers__embed-fallback">
              <p className="newbelievers__section-text">
                The online form will appear here once your team adds the Planning Center embed in environment variables
                (see <code className="newbelievers__code">NEXT_PUBLIC_NEW_BELIEVERS_FORM_ID</code> or{' '}
                <code className="newbelievers__code">NEXT_PUBLIC_NEW_BELIEVERS_FORM_EMBED_URL</code>).
              </p>
              <Link href="/contact" className="newbelievers__cta newbelievers__cta--primary">
                Contact NBCFC
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="newbelievers__section newbelievers__section--whatsapp" aria-labelledby="newbelievers-wa-title">
        <div className="newbelievers__container newbelievers__container--narrow">
          <div className="newbelievers__wa-card">
            <MessageCircle className="newbelievers__wa-icon" aria-hidden />
            <h2 id="newbelievers-wa-title" className="newbelievers__wa-title">
              WhatsApp &quot;SAVE&quot;
            </h2>
            <p className="newbelievers__section-text">
              Message our church number with the word <strong>SAVE</strong> to receive devotional content and follow-up
              resources on WhatsApp (including the Good News journey where configured).
            </p>
            <a
              href={WHATSAPP_SAVE_HREF}
              className="newbelievers__cta newbelievers__cta--whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden />
              Open WhatsApp — type SAVE
            </a>
            <p className="newbelievers__fine-print">
              Church teams: confirm the SAVE auto-reply sends the <strong>new</strong> devotion PDF, and supply that PDF
              to whoever manages the SAVE line so guests always get the updated version.
            </p>
          </div>
        </div>
      </section>

      <section className="newbelievers__section" aria-labelledby="newbelievers-sermon-title">
        <div className="newbelievers__container">
          <span className="newbelievers__section-eyebrow">Watch</span>
          <h2 id="newbelievers-sermon-title" className="newbelievers__section-title">
            A message for you
          </h2>
          <p className="newbelievers__section-text newbelievers__section-text--center">
            Here is a message picked to encourage new believers in their first steps with Jesus.
          </p>

          {SERMON_VIDEO_ID ? (
            <div className="newbelievers__video-shell">
              <div className="newbelievers__video-ratio">
                <iframe
                  title="Sermon for new believers"
                  src={`https://www.youtube-nocookie.com/embed/${SERMON_VIDEO_ID}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="newbelievers__video"
                  loading="lazy"
                />
              </div>
            </div>
          ) : (
            <div className="newbelievers__video-fallback">
              <BookOpen className="newbelievers__fallback-icon" aria-hidden />
              <p className="newbelievers__section-text">
                Set <code className="newbelievers__code">NEXT_PUBLIC_NEW_BELIEVERS_SERMON_YOUTUBE_ID</code> to a YouTube
                video ID to embed your chosen sermon, or browse recent messages below.
              </p>
              <Link href="/sermons" className="newbelievers__cta newbelievers__cta--outline">
                Browse sermons
                <ExternalLink size={16} aria-hidden />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="newbelievers__section newbelievers__section--steps" aria-labelledby="newbelievers-steps-title">
        <div className="newbelievers__container">
          <span className="newbelievers__section-eyebrow">Next steps</span>
          <h2 id="newbelievers-steps-title" className="newbelievers__section-title">
            Grow with us
          </h2>
          <p className="newbelievers__section-text newbelievers__section-text--center">
            We want to help you grow in God. Here are practical steps you can take right away.
          </p>
          <ul className="newbelievers__steps-grid">
            {NEXT_STEPS.map(({ title, description, href, icon: Icon }) => (
              <li key={href} className="newbelievers__step-card">
                <div className="newbelievers__step-icon-wrap" aria-hidden>
                  <Icon size={22} />
                </div>
                <h3 className="newbelievers__step-title">{title}</h3>
                <p className="newbelievers__step-desc">{description}</p>
                <Link href={href} className="newbelievers__step-link">
                  Learn more
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="newbelievers__section newbelievers__section--booklet" aria-labelledby="newbelievers-book-title">
        <div className="newbelievers__container newbelievers__container--narrow">
          <Sparkles className="newbelievers__book-icon" aria-hidden />
          <h2 id="newbelievers-book-title" className="newbelievers__section-title">
            Good News booklet
          </h2>
          <p className="newbelievers__section-text">
            We use the <strong>Good News</strong> booklet to help brand-new believers understand their new life in
            Christ. When the final PDF is ready, you will be able to download it here; until then, use WhatsApp SAVE for
            devotions where available.
          </p>
          {GOOD_NEWS_PDF ? (
            <a href={GOOD_NEWS_PDF} className="newbelievers__cta newbelievers__cta--outline" target="_blank" rel="noopener noreferrer">
              Download Good News (PDF)
              <ExternalLink size={16} aria-hidden />
            </a>
          ) : null}
        </div>
      </section>
      </div>
    </div>
  );
}
