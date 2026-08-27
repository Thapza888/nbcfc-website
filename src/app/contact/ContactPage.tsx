'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, Send, CheckCircle2, ArrowRight } from 'lucide-react';

const CLD = 'https://res.cloudinary.com/dzqygyvhx/image/upload';
const CONTACT_HERO_PUBLIC_ID = process.env.NEXT_PUBLIC_CONTACT_HERO_IMAGE?.trim() || 'v1780314870/IMG_1998_sgpjbb.jpg';

function contactHeroUrl(width: number) {
    if (CONTACT_HERO_PUBLIC_ID.startsWith('http')) return CONTACT_HERO_PUBLIC_ID;
    return `${CLD}/f_auto,q_auto:best,c_fill,g_auto:faces,w_${width},dpr_auto/${CONTACT_HERO_PUBLIC_ID}`;
}

const CONTACT_HERO_SRC = contactHeroUrl(1920);
const CONTACT_HERO_SRC_SET = [640, 960, 1280, 1920].map((w) => `${contactHeroUrl(w)} ${w}w`).join(', ');

const PRAYER_FORM_URL = 'https://nbcfc.churchcenter.com/people/forms/146048';

export default function ContactPage() {
    const [mounted, setMounted] = useState(false);
    const [isPrayer, setIsPrayer] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', message: '', anonymous: false });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => setMounted(true), []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        const checked = (e.target as HTMLInputElement).checked;
        setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const switchTab = (prayer: boolean) => {
        setIsPrayer(prayer);
        setSubmitted(false);
        setIsSubmitting(false);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isPrayer) return;

        if (form.message.trim().length < 15) {
            alert('Please provide a message of at least 15 characters.');
            return;
        }
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/contact-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    message: form.message,
                    subject: 'General Inquiry',
                }),
            });

            const raw = await res.text();
            let json: { success?: boolean; error?: string } = {};
            if (raw) {
                try {
                    json = JSON.parse(raw) as { success?: boolean; error?: string };
                } catch {
                    json = { success: false, error: raw.slice(0, 200) };
                }
            }

            if (res.ok && json.success) {
                setSubmitted(true);
            } else {
                const message =
                    json.error ||
                    (res.status === 401
                        ? 'This form is not authorized to send from the browser. Contact the site admin.'
                        : `Failed to send message (${res.status}). Please try again or email admin@nbcfc.org.za.`);
                console.error('Contact send failed', { status: res.status, body: json, raw: raw.slice(0, 500) });
                alert(message);
            }
        } catch (err) {
            console.error('Contact submit error', err);
            alert('Failed to send message. Please check your connection and try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setSubmitted(false);
        setForm({ name: '', email: '', message: '', anonymous: false });
    };

    if (!mounted) return null;

    return (
        <div className="contact contact--modern">
            <div className="contact__main">
                <section className="contact__hero" aria-label="Contact us">
                    <div className="contact__hero-bg" aria-hidden="true">
                        <img src={CONTACT_HERO_SRC} srcSet={CONTACT_HERO_SRC_SET} sizes="100vw" alt="" className="contact__hero-img" fetchPriority="high" decoding="async" />
                    </div>
                    <div className="contact__hero-overlay" aria-hidden="true" />
                    <motion.div className="contact__hero-content" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
                        <div className="contact__hero-copy">
                            <span className="contact__hero-eyebrow">Get in Touch</span>
                            <h1 className="contact__hero-title">Contact Us</h1>
                            <p className="contact__hero-subtitle">
                                We&apos;d love to hear from you. Whether you have a question, need prayer, or want to get involved — we&apos;re here to help.
                            </p>
                        </div>
                    </motion.div>
                </section>

                <div className="contact__container">
                    <section className="contact__section contact__section--split" id="contact-details">
                        <div className="contact__split-grid contact__split-grid--modern">
                            
                            {/* Left Column: Form */}
                            <div className="contact__split-form contact__split-form--modern">
                                <AnimatePresence mode="wait">
                                    {submitted ? (
                                        <motion.div 
                                            key="success"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            className="contact__success-card"
                                        >
                                            <div className="contact__success-icon">
                                                <CheckCircle2 size={48} />
                                            </div>
                                            <h2>Thank you for reaching out!</h2>
                                            <p>
                                                Our leadership team will review your message and reach back to you shortly.
                                            </p>
                                            <button type="button" onClick={resetForm} className="contact__reset-btn">
                                                Send Another Message
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="form"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            className="contact__form-card"
                                        >
                                            <div className="contact__form-toggle">
                                                <button 
                                                    type="button"
                                                    className={`contact__toggle-btn ${!isPrayer ? 'active' : ''}`}
                                                    onClick={() => switchTab(false)}
                                                >
                                                    General Inquiry
                                                </button>
                                                <button 
                                                    type="button"
                                                    className={`contact__toggle-btn ${isPrayer ? 'active' : ''}`}
                                                    onClick={() => switchTab(true)}
                                                >
                                                    Prayer Request
                                                </button>
                                            </div>

                                            <h2 className="contact__form-title">
                                                {isPrayer ? 'How can we pray with you?' : 'Send us a message'}
                                            </h2>

                                            {isPrayer ? (
                                                <div className="contact__prayer-panel">
                                                    <p className="contact__prayer-intro">
                                                        Submit your prayer request securely through our Planning Center form.
                                                        Our pastoral team will pray with you.
                                                    </p>
                                                    <a
                                                        href={PRAYER_FORM_URL}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="contact__prayer-cta"
                                                    >
                                                        Submit Prayer Request <ArrowRight size={18} />
                                                    </a>
                                                </div>
                                            ) : (
                                                <form onSubmit={handleSubmit} className="contact__modern-form">
                                                    <div className="contact__input-group">
                                                        <input
                                                            type="text"
                                                            id="name"
                                                            name="name"
                                                            value={form.name}
                                                            onChange={handleChange}
                                                            required
                                                            placeholder=" "
                                                        />
                                                        <label htmlFor="name">Your Name</label>
                                                    </div>
                                                    <div className="contact__input-group">
                                                        <input
                                                            type="email"
                                                            id="email"
                                                            name="email"
                                                            value={form.email}
                                                            onChange={handleChange}
                                                            required
                                                            placeholder=" "
                                                        />
                                                        <label htmlFor="email">Email Address</label>
                                                    </div>
                                                    <div className="contact__input-group">
                                                        <textarea
                                                            id="message"
                                                            name="message"
                                                            value={form.message}
                                                            onChange={handleChange}
                                                            required
                                                            rows={4}
                                                            placeholder=" "
                                                        />
                                                        <label htmlFor="message">Your Message (min 15 chars)</label>
                                                    </div>

                                                    <button
                                                        type="submit"
                                                        className={`contact__modern-submit ${isSubmitting ? 'submitting' : ''}`}
                                                        disabled={isSubmitting}
                                                    >
                                                        {isSubmitting ? (
                                                            <>
                                                                <svg className="contact__spinner" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="31.4 31.4" />
                                                                </svg>
                                                                Sending...
                                                            </>
                                                        ) : (
                                                            <>Send Message <Send size={18} /></>
                                                        )}
                                                    </button>
                                                </form>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Right Column: Cards */}
                            <div className="contact__split-info contact__split-info--modern">
                                <div className="contact__glass-card">
                                    <div className="contact__glass-icon"><MapPin size={24} /></div>
                                    <div className="contact__glass-content">
                                        <h3>Visit Us</h3>
                                        <p>5 Huckleberry Road, Freeway Park, Boksburg, 1459, South Africa</p>
                                    </div>
                                </div>
                                <div className="contact__glass-card">
                                    <div className="contact__glass-icon"><Phone size={24} /></div>
                                    <div className="contact__glass-content">
                                        <h3>Contact Details</h3>
                                        <p>Phone/WhatsApp: +27 82 488 8582</p>
                                        <p>Email: admin@nbcfc.org.za</p>
                                    </div>
                                </div>
                                <div className="contact__glass-card">
                                    <div className="contact__glass-icon"><Clock size={24} /></div>
                                    <div className="contact__glass-content">
                                        <h3>Service Times</h3>
                                        <p>Sunday: 08:30 AM, 10:30 AM & 5:00 PM</p>
                                        <p>Friday (418 Youth): 7:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="contact__section contact__section--map">
                        <div className="contact__modern-map-wrap">
                            <iframe
                                title="NBCFC Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.432!2d28.2301!3d-26.2165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95131b2a6b3c1b%3A0x0!2s5+Huckleberry+Rd%2C+Freeway+Park%2C+Boksburg%2C+1459!5e0!3m2!1sen!2sza!4v1700000000000!5m2!1sen!2sza"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="contact__modern-map-iframe"
                            />
                            <a 
                                href="https://www.google.com/maps/search/?api=1&query=5+Huckleberry+Road+Freeway+Park+Boksburg+South+Africa" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="contact__modern-map-btn"
                            >
                                Get Directions <ArrowRight size={18} />
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}