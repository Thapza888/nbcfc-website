'use client';

import React, { useEffect, useState } from 'react';
import './NbcfcCares.css';

const CARE_LINKS = [
    {
        title: 'Prayer Request',
        description: 'Share your prayer needs and let our team pray with you.',
        href: 'https://nbcfc.churchcenter.com/people/forms/146048',
        buttonLabel: 'Submit a Prayer Request',
    },
    {
        title: 'Pastoral Care Request',
        description: 'Need a pastor to pray with you? Send us a request and we will reach out.',
        href: 'https://nbcfc.churchcenter.com/people/forms/358816',
        buttonLabel: 'Request Pastoral Care',
    },
    {
        title: 'Welfare Request',
        description: 'If you or your family need practical support, submit a welfare request.',
        href: 'https://nbcfc.churchcenter.com/people/forms/693056',
        buttonLabel: 'Submit Welfare Request',
        isWelfare: true,
    },
];

const ACTION_LINKS = [
    {
        title: 'Member Details Update',
        description: 'Keep your contact and family information current with us.',
        href: 'https://nbcfc.churchcenter.com/people/forms/229113',
        buttonLabel: 'Update Your Details',
    },
    {
        title: 'Legacy Team Sign Up',
        description: 'Join our Legacy Team and help shape the next generation.',
        href: 'https://nbcfc.churchcenter.com/people/forms/1167472',
        buttonLabel: 'Join the Legacy Team',
    },
    {
        title: 'Share Your Story',
        description: 'Tell us how God is moving in your life so we can celebrate with you.',
        href: 'https://nbcfc.churchcenter.com/people/forms/786174',
        buttonLabel: 'Share Your Story',
    },
];

const TESTIMONY_VIDEO_ID = 'ScMzIvxBSi4';

export default function NbcfcCares() {
    const [isPageReady, setIsPageReady] = useState(false);

    useEffect(() => {
        const raf = requestAnimationFrame(() => setIsPageReady(true));
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <div className={`nbcfc-cares${isPageReady ? ' nbcfc-cares--loaded' : ''}`}>
            <div className="nbcfc-cares__main">
                <section className="nbcfc-cares__hero" aria-label="NBCFC Cares">
                    <div className="nbcfc-cares__hero-bg" aria-hidden="true">
                        <img
                            src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1773230004/593607741_1235676475251749_3402250734083814410_n_ufx3pz.jpg"
                            alt="NBCFC Cares"
                            className="nbcfc-cares__hero-img"
                            loading="lazy"
                            decoding="async"
                        />
                        <div className="nbcfc-cares__hero-overlay" />
                    </div>

                    <div className="nbcfc-cares__hero-content">
                        <span className="nbcfc-cares__hero-eyebrow">NBCFC Cares</span>
                        <h1 className="nbcfc-cares__hero-title">We’re here to help.</h1>
                        <p className="nbcfc-cares__hero-subtitle">
                            Life can be challenging — we want you to know you don&apos;t have to walk through it alone. Choose a form below to connect with our team.
                        </p>
                    </div>
                </section>

                <section className="nbcfc-cares__section" aria-labelledby="nbcfc-cares-support-title">
                    <div className="nbcfc-cares__container">
                        <span className="nbcfc-cares__section-eyebrow">Support</span>
                        <h2 id="nbcfc-cares-support-title" className="nbcfc-cares__section-title">
                            Request prayer or care
                        </h2>
                        <span className="nbcfc-cares__accent-line" aria-hidden="true" />
                        <p className="nbcfc-cares__section-intro">
                            Our pastoral team and volunteers are ready to pray for you, provide encouragement, and support your practical needs.
                        </p>

                        <div className="nbcfc-cares__cards">
                            {CARE_LINKS.map((card) => (
                                <article
                                    key={card.title}
                                    className={`nbcfc-cares__card ${card.isWelfare ? 'nbcfc-cares__card--welfare' : ''}`}
                                >
                                    {card.isWelfare && (
                                        <div className="nbcfc-cares__card-image" aria-hidden="true">
                                            <img
                                                src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1773227718/625947307_1283278387158224_1991757199194853797_n_tbnx6r.jpg"
                                                alt="Welfare support"
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        </div>
                                    )}
                                    <div className="nbcfc-cares__card-body">
                                        <h3 className="nbcfc-cares__card-title">{card.title}</h3>
                                        <p className="nbcfc-cares__card-text">{card.description}</p>
                                        <a
                                            href={card.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="nbcfc-cares__card-btn"
                                        >
                                            {card.buttonLabel}
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="nbcfc-cares__section" aria-labelledby="nbcfc-cares-testimony-title">
                    <div className="nbcfc-cares__container">
                        <span className="nbcfc-cares__section-eyebrow">Stories</span>
                        <h2 id="nbcfc-cares-testimony-title" className="nbcfc-cares__section-title">
                            Real testimonies of God’s goodness
                        </h2>
                        <span className="nbcfc-cares__accent-line" aria-hidden="true" />
                        <p className="nbcfc-cares__section-intro">
                            Hear from people whose lives were changed when they reached out for help and experienced God’s love in a fresh way.
                        </p>

                        <div className="nbcfc-cares__video">
                            <iframe
                                width="560"
                                height="315"
                                src={`https://www.youtube.com/embed/${TESTIMONY_VIDEO_ID}`}
                                title="Testimony Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </section>

                <section className="nbcfc-cares__section" aria-labelledby="nbcfc-cares-action-title">
                    <div className="nbcfc-cares__container">
                        <span className="nbcfc-cares__section-eyebrow">Stay connected</span>
                        <h2 id="nbcfc-cares-action-title" className="nbcfc-cares__section-title">
                            Keep your information up to date
                        </h2>
                        <span className="nbcfc-cares__accent-line" aria-hidden="true" />
                        <p className="nbcfc-cares__section-intro">
                            Make sure we have the best way to stay in touch — whether it’s for updates, invitations, or caring support.
                        </p>

                        <div className="nbcfc-cares__cards nbcfc-cares__cards--split">
                            {ACTION_LINKS.map((card) => (
                                <article key={card.title} className="nbcfc-cares__card">
                                    <div className="nbcfc-cares__card-body">
                                        <h3 className="nbcfc-cares__card-title">{card.title}</h3>
                                        <p className="nbcfc-cares__card-text">{card.description}</p>
                                        <a
                                            href={card.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="nbcfc-cares__card-btn"
                                        >
                                            {card.buttonLabel}
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
