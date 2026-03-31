'use client';

import React from 'react';
import './NbcfcCares.css';

// SVG Icons
const HeartIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
);

const PrayerIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v1a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
        <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
        <line x1="12" y1="19" x2="12" y2="22" />
    </svg>
);

const UsersIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

const GiftIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
);

const EditIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
);

const StoryIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
);

const TestifyIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);

const VideoIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
);

const CARE_LINKS = [
    {
        title: 'Prayer Request',
        description: 'Share your prayer needs and let our team pray with you.',
        href: 'https://nbcfc.churchcenter.com/people/forms/146048',
        buttonLabel: 'Submit a Prayer Request',
        icon: <PrayerIcon />,
        hasImage: true,
    },
    {
        title: 'Pastoral Care Request',
        description: 'Need a pastor to pray with you? Send us a request and we will reach out.',
        href: 'https://nbcfc.churchcenter.com/people/forms/358816',
        buttonLabel: 'Request Pastoral Care',
        icon: <UsersIcon />,
    },
    {
        title: 'Welfare Request',
        description: 'If you or your family need practical support, submit a welfare request.',
        href: 'https://nbcfc.churchcenter.com/people/forms/693056',
        buttonLabel: 'Submit Welfare Request',
        icon: <GiftIcon />,
    },
];

const ACTION_LINKS = [
    {
        title: 'Member Details Update',
        description: 'Keep your contact and family information current with us.',
        href: 'https://nbcfc.churchcenter.com/people/forms/229113',
        buttonLabel: 'Update Your Details',
        icon: <EditIcon />,
    },
    {
        title: 'Legacy Team Sign Up',
        description: 'Join our Legacy Team and help shape the next generation.',
        href: 'https://nbcfc.churchcenter.com/people/forms/1167472',
        buttonLabel: 'Join the Legacy Team',
        icon: <TestifyIcon />,
    },
    {
        title: 'Share Your Story',
        description: 'Tell us how God is moving in your life so we can celebrate with you.',
        href: 'https://nbcfc.churchcenter.com/people/forms/786174',
        buttonLabel: 'Share Your Story',
        icon: <StoryIcon />,
    },
];

export default function NbcfcCares() {
    return (
        <div className="nbcfc-cares">
            {/* Hero Section */}
            <section className="nbcfc-cares__hero" aria-label="NBCFC Cares">
                <div className="nbcfc-cares__hero-bg">
                    <img
                        src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1773230004/593607741_1235676475251749_3402250734083814410_n_ufx3pz.jpg"
                        alt="NBCFC Community"
                        className="nbcfc-cares__hero-img"
                        loading="eager"
                        decoding="async"
                    />
                    <div className="nbcfc-cares__hero-overlay" />
                </div>

                <div className="nbcfc-cares__hero-content">
                    <span className="nbcfc-cares__hero-eyebrow">
                        <HeartIcon />
                        NBCFC Cares
                    </span>
                    <h1 className="nbcfc-cares__hero-title">We're here to help.</h1>
                    <p className="nbcfc-cares__hero-subtitle">
                        Life can be challenging — we want you to know you don't have to walk through it alone. Choose a form below to connect with our team.
                    </p>
                </div>
            </section>

            {/* Care Support Section */}
            <section className="nbcfc-cares__section" aria-labelledby="nbcfc-cares-support-title">
                <div className="nbcfc-cares__container">
                    <div className="nbcfc-cares__section-header">
                        <span className="nbcfc-cares__section-eyebrow">Support</span>
                        <h2 id="nbcfc-cares-support-title" className="nbcfc-cares__section-title">
                            Request prayer or care

                        </h2>
                        <span className="nbcfc-cares__accent-line" />
                        <p className="nbcfc-cares__section-intro">
                            Our pastoral team and volunteers are ready to pray for you, provide encouragement, and support your practical needs.
                        </p>
                    </div>

                    <div className="nbcfc-cares__cards">
                        {CARE_LINKS.map((card) => (
                            <article key={card.title} className="nbcfc-cares__card">
                                {card.hasImage && (
                                    <div className="nbcfc-cares__card-image">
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

            {/* Stay Connected Section */}
            <section className="nbcfc-cares__section" aria-labelledby="nbcfc-cares-action-title">
                <div className="nbcfc-cares__container">
                    <div className="nbcfc-cares__section-header">
                        <span className="nbcfc-cares__section-eyebrow">Stay Connected</span>
                        <h2 id="nbcfc-cares-action-title" className="nbcfc-cares__section-title">
                            Keep your information up to date
                        </h2>
                        <span className="nbcfc-cares__accent-line" />
                        <p className="nbcfc-cares__section-intro">
                            Make sure we have the best way to stay in touch — whether it's for updates, invitations, or caring support.
                        </p>
                    </div>

                    <div className="nbcfc-cares__cards">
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

            {/* CTA Banner */}
            <div className="nbcfc-cares__container">
                <div className="nbcfc-cares__cta">
                    <div className="nbcfc-cares__cta-content">
                        <h3 className="nbcfc-cares__cta-title">You are not alone</h3>
                        <p className="nbcfc-cares__cta-text">
                            Whatever you're going through, we're here for you. Reach out anytime.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
