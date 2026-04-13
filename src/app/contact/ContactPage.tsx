
'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const animationProps = useMemo(() => {
        return mounted ? {} : { style: { opacity: 0, transform: 'translateY(40px)' } };
    }, [mounted]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            const res = await fetch('/api/contact-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const json = await res.json();
            if (json.success) {
                setSubmitted(true);
                setForm({ name: '', email: '', subject: '', message: '' });
            } else {
                console.error('Contact send failed', json);
                alert('Failed to send message. Please try again later.');
            }
        } catch (err) {
            console.error('Contact submit error', err);
            alert('Failed to send message. Please check your connection and try again.');
        }
    };


    return (
        <div className="contact">
            <div className="contact__main">
                <section className="contact__hero" aria-label="Contact us">
                    <div className="contact__hero-bg" aria-hidden="true">
                        <img
                            src="https://i.postimg.cc/ZmDZnCL2/462363372-916810987138301-2659008846119291521-n.jpg"
                            alt="Contact NBCFC"
                            className="contact__hero-img"
                        />
                    </div>
                    <div className="contact__hero-overlay" aria-hidden="true" />
                    <motion.div
                        className="contact__hero-content"
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
                            <span className="contact__hero-eyebrow" style={{ alignSelf: 'flex-start', marginBottom: 18 }}>
                                Get in Touch
                            </span>
                            <h1 className="contact__hero-title">Contact Us</h1>
                            <p className="contact__hero-subtitle">
                                We&apos;d love to hear from you. Whether you have a question, need prayer, or want to get involved — we&apos;re here to help.
                            </p>
                        </div>
                    </motion.div>
                </section>

                <div className="contact__container">
                    <section className="contact__section contact__section--cards" {...animationProps}>
                        <span className="contact__section-eyebrow">We&apos;d love to meet you</span>
                        <h2 className="contact__section-title" style={{ textAlign: 'center', width: '100%' }}>Get Connected</h2>
                        <p className="contact__section-intro" style={{ textAlign: 'center', width: '100%', marginBottom: '2.5rem' }}>
                            Ready to join our community? Choose how you&apos;d like to connect.
                        </p>
                        <div className="contact__cards">
                            <div className="contact__card">
                                <h3 className="contact__card-title">Visit Us</h3>
                                <p className="contact__card-text">
                                    Come experience NBCFC in person. We&apos;re in Freeway Park, Boksburg, and welcome visitors every Sunday.
                                </p>
                                <a
                                    className="contact__card-btn"
                                    href="https://www.google.com/maps/search/?api=1&query=5+Huckleberry+Road+Freeway+Park+Boksburg+South+Africa"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Get Directions →
                                </a>
                            </div>

                            <div className="contact__card">
                                <h3 className="contact__card-title">Contact Us</h3>
                                <p className="contact__card-text">
                                    Have questions? Need prayer? Want to get involved? We&apos;re here to help and would love to connect with you.
                                </p>
                                <a className="contact__card-btn" href="#contact-details">
                                    See contact details →
                                </a>
                            </div>

                            <div className="contact__card">
                                <h3 className="contact__card-title">Follow Us</h3>
                                <p className="contact__card-text">
                                    Stay connected through our social channels and YouTube for the latest updates and content.
                                </p>
                                <a
                                    className="contact__card-btn"
                                    href="https://www.youtube.com/@NBCFConline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    YouTube Channel →
                                </a>
                            </div>
                        </div>
                    </section>

                    <section id="contact-details" className="contact__section" {...animationProps}>
                        <span className="contact__section-eyebrow">Reach Out</span>
                        <h2 className="contact__section-title">Contact Details</h2>
                        <p className="contact__section-intro">
                            Reach us by email, WhatsApp, or visit our campus in Boksburg.
                        </p>

                        <div className="contact__whatsapp-chatbot" role="region" aria-label="WhatsApp Chatbot">
                            <span className="contact__whatsapp-label">WhatsApp Chatbot:</span>
                            <a
                                className="contact__whatsapp-number"
                                href="https://wa.me/27824888582"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                +27 82 488 8582
                            </a>
                            <p className="contact__whatsapp-instruction">
                                Text <strong>Hi</strong> to this number to get in contact with us.
                            </p>
                        </div>

                        <div className="contact__details-block">
                            <div className="contact__details-row">
                                <span className="contact__details-label">Email</span>
                                <a className="contact__details-link" href="mailto:admin@nbcfc.org.za">
                                    admin@nbcfc.org.za
                                </a>
                            </div>
                            <div className="contact__details-row">
                                <span className="contact__details-label">WhatsApp</span>
                                <a
                                    className="contact__details-link"
                                    href="https://wa.me/27824888582"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    +27 82 488 8582
                                </a>
                            </div>
                            <div className="contact__details-row">
                                <span className="contact__details-label">Address</span>
                                <span>5 Huckleberry Road, Freeway Park, Boksburg, 1459</span>
                            </div>
                        </div>
                    </section>

                    <section className="contact__section contact__section--form" {...animationProps}>
                        <span className="contact__section-eyebrow">We&apos;re listening</span>
                        <h2 className="contact__section-title">Send a Message</h2>
                        <p className="contact__section-intro">
                            Fill out the form below and we&apos;ll get back to you as soon as we can.
                        </p>

                        <div className="contact__form-wrap">
                            {submitted ? (
                                <div className="contact__form-success">
                                    <p>Thanks! We received your message and will get back to you soon.</p>
                                </div>
                            ) : (
                                <form className="contact__form" onSubmit={handleSubmit} noValidate>
                                    <div className="contact__form-grid">
                                        <div className="contact__form-row">
                                            <label htmlFor="contact-name" className="contact__form-label">
                                                Name
                                            </label>
                                            <input
                                                id="contact-name"
                                                name="name"
                                                type="text"
                                                value={form.name}
                                                onChange={handleChange}
                                                className="contact__form-input"
                                                placeholder="Your name"
                                                required
                                                autoComplete="name"
                                            />
                                        </div>
                                        <div className="contact__form-row">
                                            <label htmlFor="contact-email" className="contact__form-label">
                                                Email
                                            </label>
                                            <input
                                                id="contact-email"
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                className="contact__form-input"
                                                placeholder="your@email.com"
                                                required
                                                autoComplete="email"
                                            />
                                        </div>
                                    </div>
                                    <div className="contact__form-row">
                                        <label htmlFor="contact-subject" className="contact__form-label">
                                            Subject
                                        </label>
                                        <input
                                            id="contact-subject"
                                            name="subject"
                                            type="text"
                                            value={form.subject}
                                            onChange={handleChange}
                                            className="contact__form-input"
                                            placeholder="e.g. Prayer request, Question, Get involved"
                                        />
                                    </div>
                                    <div className="contact__form-row">
                                        <label htmlFor="contact-message" className="contact__form-label">
                                            Message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            className="contact__form-textarea"
                                            placeholder="Your message…"
                                            rows={5}
                                            value={form.message}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="contact__form-submit">
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </section>

                    <section className="contact__section" {...animationProps}>
                        <span className="contact__section-eyebrow">We&apos;re in Boksburg</span>
                        <h2 className="contact__section-title">Find Us</h2>
                        <div className="contact__map-wrap">
                            <iframe
                                title="NBCFC Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.432!2d28.2301!3d-26.2165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95131b2a6b3c1b%3A0x0!2s5+Huckleberry+Rd%2C+Freeway+Park%2C+Boksburg%2C+1459!5e0!3m2!1sen!2sza!4v1700000000000!5m2!1sen!2sza"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="contact__map-iframe"
                            />
                        </div>
                    </section>

                    <section className="contact__section contact__section--quick" {...animationProps}>
                        <span className="contact__section-eyebrow">Keep Exploring</span>
                        <h2 className="contact__section-title">Explore NBCFC</h2>
                        <div className="contact__quick-links">
                            <a className="contact__quick-link" href="/about">
                                About NBCFC
                            </a>
                            <a className="contact__quick-link" href="/giving">
                                Give Online
                            </a>
                            <a className="contact__quick-link" href="/events">
                                Events
                            </a>
                            <a className="contact__quick-link" href="/streaming">
                                Watch Live
                            </a>
                            <a className="contact__quick-link" href="/growth-track">
                                Growth Track
                            </a>
                            <a className="contact__quick-link" href="/small-groups">
                                Small Groups
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
