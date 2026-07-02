'use client';

import React from 'react';
import { eventFlyerAlt } from '../../lib/image-alt';
import './Easter.css';

export default function Easter() {
    return (
        <div className="easter">
            <section className="easter-hero" aria-label="Easter at NBCFC">
                <div className="easter-hero__container">
                    <div className="easter-hero__content">
                        <div className="easter-hero__badge">
                            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3v18M5.5 8.5l13 7M5.5 15.5l13-7"/>
                            </svg>
                            Easter 2026 at NBCFC
                        </div>

                        <h1 className="easter-hero__title">Easter at NBCFC</h1>

                        <p className="easter-hero__subtitle">
                            Experience the power of the cross and the joy of the resurrection.
                        </p>

                        <p className="easter-hero__text">
                            We'd love to welcome you, your family, and your friends this Easter weekend.
                        </p>

                        <div className="easter-hero__actions">
                            <a href="#easter-events" className="easter-btn easter-btn--primary">
                                View Events
                            </a>
                        </div>
                    </div>

                    <div className="easter-hero__video-wrapper" id="easter-video">
                        <div className="easter-video-frame">
                            <div className="easter-video-frame__glow"></div>
                            <div className="easter-video-frame__content">
                                <iframe
                                    className="easter-video-frame__video"
                                    src="https://www.youtube.com/embed/lSf1bin0em0?autoplay=1&mute=1&playsinline=1&loop=1&playlist=lSf1bin0em0"
                                    title="Easter at NBCFC Invite"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                />
                            </div>
                            <div className="easter-video-frame__decoration easter-video-frame__decoration--tl"></div>
                            <div className="easter-video-frame__decoration easter-video-frame__decoration--br"></div>
                        </div>
                        <p className="easter-hero__video-caption">Get a glimpse of Easter at NBCFC and invite someone with you.</p>
                    </div>
                </div>
            </section>

            {/* Easter Events Section with Artwork */}
            <section id="easter-events" className="easter-events">
                <div className="easter-events__inner">
                    <div className="easter-section-header">
                        <h2 className="easter-section-title">Easter Weekend Events</h2>
                        <p className="easter-section-subtitle">Join us for this special season of remembrance and celebration.</p>
                    </div>

                    <div className="easter-events__grid">
                        {/* Good Friday */}
                        <div className="easter-event-card easter-event-card--good-friday">
                            <div className="easter-event-card__image-wrapper">
                                <img 
                                    src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1773313579/GOOD_FRIDAY_2._03-04-26jpg.jpg_shttbp.jpg" 
                                    alt={eventFlyerAlt('Good Friday', 'A powerful reflection on the cross and the finished work of Jesus.')}
                                    className="easter-event-card__image"
                                />
                                <div className="easter-event-card__overlay">
                                    <span className="easter-event-card__date-badge">03 APRIL</span>
                                </div>
                            </div>
                            <div className="easter-event-card__content">
                                <h3 className="easter-event-card__title">Good Friday</h3>
                                <p className="easter-event-card__times">8:00 AM · 9:45 AM · 11:30 AM</p>
                                <p className="easter-event-card__desc">A powerful reflection on the cross and the finished work of Jesus.</p>
                            </div>
                        </div>

                        {/* Resurrection Sunday */}
                        <div className="easter-event-card easter-event-card--resurrection">
                            <div className="easter-event-card__image-wrapper">
                                <img 
                                    src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1773313580/1RESURRECTION_SUNDAY_05-04-26_FB_jpg.jpg_jntja9.jpg" 
                                    alt={eventFlyerAlt('Resurrection Sunday', 'Celebrate the resurrection of Jesus with us.')}
                                    className="easter-event-card__image"
                                />
                                <div className="easter-event-card__overlay">
                                    <span className="easter-event-card__date-badge">05 APRIL</span>
                                </div>
                            </div>
                            <div className="easter-event-card__content">
                                <h3 className="easter-event-card__title">Resurrection Sunday</h3>
                                <p className="easter-event-card__times">8:30 AM · 10:30 AM</p>
                                <p className="easter-event-card__desc">Celebrate the risen Jesus with worship, the Word, and a life-giving atmosphere.</p>
                            </div>
                        </div>
                    </div>

                    <p className="easter-events__note">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 6v6l4 2"/>
                        </svg>
                        <strong>No evening service on Easter Sunday.</strong>
                    </p>
                </div>
            </section>

            {/* What to Expect */}
            <section className="easter-expect">
                <div className="easter-expect__inner">
                    <div className="easter-expect__column">
                        <h2 className="easter-section-title">What to Expect</h2>
                        <ul className="easter-list">
                            <li>
                                <span className="easter-list__icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M9 18V5l12-2v13M9 18c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3zM21 16c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3z"/>
                                    </svg>
                                </span>
                                Live worship, powerful preaching, and a warm, faith-filled atmosphere.
                            </li>
                            <li>
                                <span className="easter-list__icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <path d="M12 6v6l4 2"/>
                                    </svg>
                                </span>
                                Services are approximately <strong>90 minutes</strong>.
                            </li>
                            <li>
                                <span className="easter-list__icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                        <circle cx="9" cy="7" r="4"/>
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                                    </svg>
                                </span>
                                Friendly team to help with parking, seating, and any questions.
                            </li>
                        </ul>
                    </div>

                    <div className="easter-expect__column">
                        <h3 className="easter-subheading">
                            <span className="easter-subheading__icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                    <circle cx="9" cy="7" r="4"/>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                                </svg>
                            </span>
                            For Your Family
                        </h3>
                        <ul className="easter-list">
                            <li>
                                <span className="easter-list__icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </span>
                                <strong>NBCFC Kids</strong> will be running special Easter services during every Good Friday and Easter Sunday service.
                            </li>
                            <li>
                                <span className="easter-list__icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                                    </svg>
                                </span>
                                A fun, safe, Jesus-centred environment so your children can enjoy Easter at their level while you're in the main service.
                            </li>
                            <li>
                                <span className="easter-list__icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                                        <polyline points="9 22 9 12 15 12 15 22"/>
                                    </svg>
                                </span>
                                Parents' room is available for little ones and parents who need a quieter space.
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="easter-faq">
                <div className="easter-faq__inner">
<div className="easter-section-header">
                        <h2 className="easter-section-title">FAQs</h2>
                        <p className="easter-section-subtitle">Here's what people ask us most about Easter at NBCFC.</p>
                    </div>

                    <div className="easter-faq__grid">
                        <div className="easter-faq-item">
                            <h3>Will there be an evening service?</h3>
                            <p>
                                For Easter Sunday we're focusing on our morning celebrations only. There will <strong>not</strong> be an evening service on Easter Sunday. You're welcome to join us at <strong>8:30 AM or 10:30 AM</strong>.
                            </p>
                        </div>

                        <div className="easter-faq-item">
                            <h3>Is there a dress code?</h3>
                            <p>
                                Come as you are. Some people dress up a bit for Easter, others come in jeans and sneakers. We care far more about <strong>you being here</strong> than what you're wearing.
                            </p>
                        </div>

                        <div className="easter-faq-item">
                            <h3>Is there a kids programme?</h3>
                            <p>
                                Yes. NBCFC Kids will be running special Easter services during every Good Friday and Easter Sunday service. Our team creates a safe, fun, Jesus-centred environment so your children can enjoy Easter at their level while you enjoy the main service.
                            </p>
                        </div>

                        <div className="easter-faq-item">
                            <h3>How long is each service?</h3>
                            <p>
                                Each Easter service is around <strong>90 minutes</strong> from start to finish. We start on time, honour your schedule, and create space for worship, the Word, and ministry.
                            </p>
                        </div>

                        <div className="easter-faq-item">
                            <h3>Can anyone come?</h3>
                            <p>
                                Absolutely. Whether you're part of the NBCFC family, visiting from out of town, or exploring church for the first time — <strong>you're welcome</strong>. Come alone, with friends, or bring your whole family.
                            </p>
                        </div>

                        <div className="easter-faq-item">
                            <h3>Can I be baptised over Easter?</h3>
                            <p>
                                We'll be baptizing people on Resurrection Sunday. If you'd like to be baptised, you can sign up by clicking this{' '}
                                <a className="easter-btn easter-btn--ghost" href="/baptism">
                                    Baptism
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="easter-cta">
                <div className="easter-cta__inner">
                    <h2 className="easter-section-title">Bring someone with you this Easter</h2>
                    <p className="easter-section-subtitle">A simple invitation can change a life. Pray, invite, and we'll do the rest.</p>

                    <div className="easter-cta__actions">
                        <a href="#easter-events" className="easter-btn easter-btn--cta">
                            View Easter Events
                        </a>
                        <a href="/contact" className="easter-btn easter-btn--outline-light">
                            Ask a Question
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
