'use client';

import React, { useEffect, useRef, useState } from 'react';
import './NbcfcCares.css';

const CARE_LINKS = [
    {
        title: 'Prayer Request',
        description: 'Share your prayer needs and let our team pray with you.',
        href: 'https://nbcfc.churchcenter.com/people/forms/146048',
        buttonLabel: 'Submit a Prayer Request',
        image: 'https://res.cloudinary.com/drto6ifro/image/upload/q_auto:good,f_auto,w_600,c_fill,g_auto,ar_4:3/v1787665843/617355068_1271086311710765_2122453219748853760_n_vdgjm2.jpg',
    },
    {
        title: 'Pastoral Care Request',
        description: 'Need a pastor to pray with you? Send us a request and we will reach out.',
        href: 'https://nbcfc.churchcenter.com/people/forms/358816',
        buttonLabel: 'Request Pastoral Care',
        image: 'https://res.cloudinary.com/drto6ifro/image/upload/q_auto:good,f_auto,w_600,c_fill,g_auto,ar_4:3/v1787666296/711631883_1380591424093586_7211694038475310171_n_sl3z4v.jpg',
    },
    {
        title: 'Welfare Request',
        description: 'If you or your family need practical support, submit a welfare request.',
        href: 'https://nbcfc.churchcenter.com/people/forms/693056',
        buttonLabel: 'Submit Welfare Request',
        image: 'https://res.cloudinary.com/drto6ifro/image/upload/q_auto:good,f_auto,w_600,c_fill,g_auto,ar_4:3/v1787666422/486825604_10067863886561399_785189235181790526_n_g5gszz.jpg',
    },
];

const ACTION_LINKS = [
    {
        title: 'Member Details Update',
        description: 'Keep your contact and family information current with us.',
        href: 'https://nbcfc.churchcenter.com/people/forms/229113',
        buttonLabel: 'Update Your Details',
        image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/q_auto:good,f_auto,w_700,c_fill,g_auto,ar_4:5/v1787676705/769131198_2522723451538283_5005629643142223836_n_blhboq.jpg',
    },
    {
        title: 'Legacy Team Sign Up',
        description: 'Join our Legacy Team and help shape the next generation.',
        href: 'https://nbcfc.churchcenter.com/people/forms/1167472',
        buttonLabel: 'Join the Legacy Team',
        image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/q_auto:good,f_auto,w_700,c_fill,g_auto,ar_4:5/v1787728729/589558188_1229392672546796_5891631827946332705_n_mtn7cq.jpg',
    },
    {
        title: 'Share Your Story',
        description: 'Tell us how God is moving in your life so we can celebrate with you.',
        href: 'https://nbcfc.churchcenter.com/people/forms/786174',
        buttonLabel: 'Share Your Story',
        image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/q_auto:good,f_auto,w_700,c_fill,g_auto,ar_4:5/v1787729383/674195704_1345877227565006_6379486805084568981_n_v7uzhj.jpg',
    },
];

// Operation Giving Hope — Saturday 5 December 2026.
//
// Name, date and registration link are the client's. No time, venue, cost or
// capacity was supplied, so none is invented: the date is stated as given and
// the registration page — which is Church Center's, not ours — carries the
// rest. Registration is deliberately not re-implemented here.
const GIVING_HOPE = {
    title: 'Operation Giving Hope',
    weekday: 'Saturday',
    day: '05',
    month: 'December 2026',
    date: '2026-12-05',
    href: 'https://nbcfc.churchcenter.com/registrations/events/3990373',
};

// Reveal-on-scroll for the Operation Giving Hope band, and nothing else.
//
// Not the house `fadeUp` variant on purpose. That variant is seeded at
// `opacity: 0` in the server-rendered HTML, so anywhere JavaScript does not
// run the section it decorates is simply invisible — and this band carries a
// date and a registration link. Here the server renders the band fully
// visible; the client only *arms* it, and only while the band is still below
// the fold. Arming something a visitor can already see would flash it out and
// back in, so a band already in view is left alone. Under
// `prefers-reduced-motion: reduce` it is never armed at all — the CSS then
// has no hidden state to be in.
//
// Durations follow the motion spec: 300ms, standard easing, 40ms stagger.
function useBelowFoldReveal() {
    const ref = useRef(null);
    const [state, setState] = useState('off');

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        if (typeof IntersectionObserver === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (node.getBoundingClientRect().top < window.innerHeight) return;

        setState('ready');

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setState('in');
                    observer.disconnect();
                }
            },
            { rootMargin: '0px 0px -10% 0px' }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return [ref, state];
}

export default function NbcfcCares() {
    const [givingHopeRef, givingHopeReveal] = useBelowFoldReveal();

    return (
        <div className="nbcfc-cares">
            {/* ── Hero: editorial split ── */}
            <section className="nbcfc-cares__hero" aria-label="NBCFC Cares">
                <div className="nbcfc-cares__hero-inner">
                    <div className="nbcfc-cares__hero-copy">
                        <span className="nbcfc-cares__hero-eyebrow">NBCFC Cares</span>
                        <h1 className="nbcfc-cares__hero-title">We’re here to help.</h1>
                        <p className="nbcfc-cares__hero-subtitle">
                            Life can be challenging — we want you to know you don’t have to walk through it alone. Choose a form below to connect with our team.
                        </p>
                        <a href="#care-support" className="nbcfc-cares__hero-cta">
                            Find Support
                        </a>
                    </div>
                    <div className="nbcfc-cares__hero-media">
                        <div className="nbcfc-cares__hero-media-frame">
                            <img
                                src="https://res.cloudinary.com/drto6ifro/image/upload/q_auto:good,f_auto,w_1000,c_limit/v1787665495/592452945_1235676521918411_1724630355065820412_n_mokuhn.jpg"
                                alt="NBCFC Cares community"
                                className="nbcfc-cares__hero-media-img"
                                loading="eager"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Care Support: numbered editorial list ── */}
            <section id="care-support" className="nbcfc-cares__section" aria-labelledby="nbcfc-cares-support-title">
                <div className="nbcfc-cares__container">
                    <div className="nbcfc-cares__section-header">
                        <span className="nbcfc-cares__section-eyebrow">Support</span>
                        <h2 id="nbcfc-cares-support-title" className="nbcfc-cares__section-title">
                            Request prayer or care
                        </h2>
                        <p className="nbcfc-cares__section-intro">
                            Our pastoral team and volunteers are ready to pray for you, provide encouragement, and support your practical needs.
                        </p>
                    </div>

                    <div className="nbcfc-cares__list">
                        {CARE_LINKS.map((item) => (
                            <article key={item.title} className="nbcfc-cares__list-row">
                                <span className="nbcfc-cares__list-mark" aria-hidden="true" />
                                <div className="nbcfc-cares__list-media">
                                    {item.image ? (
                                        <img src={item.image} alt={item.title} className="nbcfc-cares__list-img" loading="lazy" decoding="async" />
                                    ) : (
                                        <div className="nbcfc-cares__list-placeholder" />
                                    )}
                                </div>
                                <div className="nbcfc-cares__list-body">
                                    <h3 className="nbcfc-cares__list-title">{item.title}</h3>
                                    <p className="nbcfc-cares__list-text">{item.description}</p>
                                </div>
                                <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="nbcfc-cares__list-btn"
                                    aria-label={item.buttonLabel}
                                >
                                    <span>{item.buttonLabel}</span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Stay Connected: bento grid ── */}
            {/* id="share-your-story" is the deep-link target the homepage's
                Stay Connected block points at, so the click lands here. */}
            <section
                id="share-your-story"
                className="nbcfc-cares__section nbcfc-cares__section--bento"
                aria-labelledby="nbcfc-cares-action-title"
            >
                <div className="nbcfc-cares__container">
                    <div className="nbcfc-cares__section-header">
                        <span className="nbcfc-cares__section-eyebrow">Stay Connected</span>
                        <h2 id="nbcfc-cares-action-title" className="nbcfc-cares__section-title">
                            Keep your information up to date
                        </h2>
                        <p className="nbcfc-cares__section-intro">
                            Make sure we have the best way to stay in touch — whether it’s for updates, invitations, or caring support.
                        </p>
                    </div>

                    <div className="nbcfc-cares__bento">
                        {ACTION_LINKS.map((item, i) => (
                            <article key={item.title} className={`nbcfc-cares__bento-tile nbcfc-cares__bento-tile--${i + 1}`}>
                                <div className="nbcfc-cares__bento-media">
                                    {item.image ? (
                                        <img src={item.image} alt={item.title} className="nbcfc-cares__bento-img" loading="lazy" decoding="async" />
                                    ) : (
                                        <div className="nbcfc-cares__bento-placeholder" />
                                    )}
                                </div>
                                <div className="nbcfc-cares__bento-body">
                                    <h3 className="nbcfc-cares__bento-title">{item.title}</h3>
                                    <p className="nbcfc-cares__bento-text">{item.description}</p>
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="nbcfc-cares__bento-btn"
                                        aria-label={item.buttonLabel}
                                    >
                                        {item.buttonLabel}
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Operation Giving Hope: date monument ── */}
            {/* Sits between Stay Connected and the closing banner deliberately.
                The event is what care leads to, not a gate in front of it, so
                the prayer, pastoral and welfare paths keep the top of the page;
                and "You are not alone" keeps the last word. */}
            <section
                id="giving-hope"
                ref={givingHopeRef}
                data-reveal={givingHopeReveal}
                className="nbcfc-cares__ogh"
                aria-labelledby="nbcfc-cares-ogh-title"
            >
                <div className="nbcfc-cares__container">
                    <div className="nbcfc-cares__ogh-grid">
                        {/* Whitespace-only text between flex items is not
                            rendered, so these separators are invisible but
                            leave the element's text content readable:
                            "Saturday 05 December 2026". */}
                        <time className="nbcfc-cares__ogh-date" dateTime={GIVING_HOPE.date}>
                            <span className="nbcfc-cares__ogh-weekday">{GIVING_HOPE.weekday}</span>{' '}
                            <span className="nbcfc-cares__ogh-day">{GIVING_HOPE.day}</span>{' '}
                            <span className="nbcfc-cares__ogh-month">{GIVING_HOPE.month}</span>
                        </time>

                        <div className="nbcfc-cares__ogh-body">
                            <h2 id="nbcfc-cares-ogh-title" className="nbcfc-cares__ogh-title">
                                {GIVING_HOPE.title}
                            </h2>
                            <p className="nbcfc-cares__ogh-text">
                                Our outreach on Saturday 5 December 2026 — registration is open now on Church Center.
                            </p>
                            <div className="nbcfc-cares__ogh-action">
                                <a
                                    href={GIVING_HOPE.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="nbcfc-cares__ogh-btn"
                                    aria-describedby="nbcfc-cares-ogh-note"
                                >
                                    Register now
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                                <p id="nbcfc-cares-ogh-note" className="nbcfc-cares__ogh-note">
                                    Opens Church Center in a new tab.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <div className="nbcfc-cares__container">
                <div className="nbcfc-cares__cta">
                    <div className="nbcfc-cares__cta-content">
                        <h3 className="nbcfc-cares__cta-title">You are not alone</h3>
                        <p className="nbcfc-cares__cta-text">
                            Whatever you’re going through, we’re here for you. Reach out anytime.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}