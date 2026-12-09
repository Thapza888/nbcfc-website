'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MapPin, Clock, Send, CheckCircle2, ArrowRight, Mail, CalendarClock } from 'lucide-react';

const CLD = 'https://res.cloudinary.com/dzqygyvhx/image/upload';

/* The contact hero photograph is a real moment from NBCFC's own community
   (posted to their Instagram in December 2026), re-hosted under /public rather
   than hot-linked — a social CDN image is never embedded directly. The original
   is 3276x4096; these are its web sizes, AVIF first, then WebP, then JPEG.
   Setting NEXT_PUBLIC_CONTACT_HERO_IMAGE (a Cloudinary id or a full URL) still
   overrides it, so the previous pipeline stays available. */
const CONTACT_HERO_OVERRIDE = process.env.NEXT_PUBLIC_CONTACT_HERO_IMAGE?.trim() || '';
const CONTACT_HERO_SIZE_RULE = '(max-width: 880px) 100vw, 46vw';
const CONTACT_HERO_LOCAL = '/images/contact-hero-community';

/* Ways to reach the church, kept in step with the mobile menu (Header.jsx) so
   the number can never read two different ways. The WhatsApp entry carries the
   word, the glyph AND the brand green on purpose: someone tapping it should know
   it opens WhatsApp, not a phone call. */
const WHATSAPP_DISPLAY = '+27 82 488 8582';
const WHATSAPP_URL = 'https://wa.me/27824888582?text=Hi%20NBCFC';
const CONTACT_EMAIL = 'admin@nbcfc.org.za';

/* Office hours are the same ones /visit publishes (its `OFFICE_HOURS`), so the
   two pages can never drift apart. */
const OFFICE_HOURS = { label: 'Monday to Thursday', note: '8:00 AM – 4:00 PM' };

const FAQS: { q: string; a: React.ReactNode }[] = [
    {
        q: 'What are your service times?',
        a: 'Sundays at 8:30 AM, 10:30 AM and 5:00 PM, and 418 Youth on Fridays at 7:00 PM. The 10:30 AM and 5:00 PM services also stream live online.',
    },
    {
        q: 'Where are you, and where can I park?',
        a: 'We meet at 5 Huckleberry Road, Freeway Park, Boksburg. Parking is free and on-site, and our team will guide you in.',
    },
    {
        q: 'How do I submit a prayer request?',
        a: 'Use the Prayer Request tab at the top of this page. It goes straight to our pastoral team through a private Planning Center form.',
    },
    {
        q: 'How do I give?',
        a: (<>You can give online any time from our <Link href="/giving">Giving page</Link>.</>),
    },
    {
        q: 'How soon will I hear back?',
        a: 'Our office is open Monday to Thursday, 8:00 AM to 4:00 PM. We usually reply within one working day.',
    },
];

function WhatsAppIcon({ size = 20, className = '' }: { size?: number; className?: string }) {
    return (
        <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

function cloudinaryHeroUrl(width: number) {
    if (CONTACT_HERO_OVERRIDE.startsWith('http')) return CONTACT_HERO_OVERRIDE;
    return `${CLD}/f_auto,q_auto:best,c_fill,g_auto:faces,w_${width},dpr_auto/${CONTACT_HERO_OVERRIDE}`;
}

const CONTACT_HERO_CLOUDINARY_SRC = CONTACT_HERO_OVERRIDE ? cloudinaryHeroUrl(1280) : '';
const CONTACT_HERO_CLOUDINARY_SRC_SET = CONTACT_HERO_OVERRIDE
    ? [640, 960, 1280, 1920].map((w) => `${cloudinaryHeroUrl(w)} ${w}w`).join(', ')
    : '';

const PRAYER_FORM_URL = 'https://nbcfc.churchcenter.com/people/forms/146048';

export default function ContactPage() {
    const [isPrayer, setIsPrayer] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', message: '', anonymous: false });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const reduceMotion = useReducedMotion();

    const toggleFaq = (index: number) => {
        setOpenFaq((prev) => (prev === index ? null : index));
    };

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

    return (
        <div className="contact contact--modern">
            <div className="contact__main">
                <section className="contact__hero" aria-label="Contact us">
                    <div className="contact__hero-inner">
                        <motion.div
                            className="contact__hero-panel"
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.7, ease: 'easeOut' }}
                        >
                            <h1 className="contact__hero-title">Contact Us</h1>
                            <p className="contact__hero-subtitle">
                                We&apos;d love to hear from you. Whether you have a question, need prayer, or want to get involved — we&apos;re here to help.
                            </p>

                            {/* Ways to reach us, in the hero itself — the fastest
                                path to the church is the first thing on the page,
                                not a section below it. WhatsApp leads and is
                                dressed as WhatsApp: house green, the glyph and the
                                word, so it is obvious before the tap, not after. */}
                            <div className="contact__quick" role="group" aria-label="Quick ways to contact us">
                                <a
                                    className="contact__quick-item contact__quick-item--whatsapp"
                                    href={WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <span className="contact__quick-icon"><WhatsAppIcon size={22} /></span>
                                    <span className="contact__quick-text">
                                        <span className="contact__quick-label">WhatsApp</span>{' '}
                                        <span className="contact__quick-value">{WHATSAPP_DISPLAY}</span>
                                    </span>
                                </a>
                                <a
                                    className="contact__quick-item"
                                    href={`mailto:${CONTACT_EMAIL}`}
                                >
                                    <span className="contact__quick-icon"><Mail size={20} /></span>
                                    <span className="contact__quick-text">
                                        <span className="contact__quick-label">Email</span>{' '}
                                        <span className="contact__quick-value">{CONTACT_EMAIL}</span>
                                    </span>
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            className="contact__hero-media"
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.7, ease: 'easeOut', delay: reduceMotion ? 0 : 0.12 }}
                        >
                            {CONTACT_HERO_OVERRIDE ? (
                                <img
                                    src={CONTACT_HERO_CLOUDINARY_SRC}
                                    srcSet={CONTACT_HERO_CLOUDINARY_SRC_SET}
                                    sizes={CONTACT_HERO_SIZE_RULE}
                                    alt=""
                                    className="contact__hero-img"
                                    fetchPriority="high"
                                    decoding="async"
                                />
                            ) : (
                                <picture>
                                    <source
                                        type="image/avif"
                                        srcSet={`${CONTACT_HERO_LOCAL}-768.avif 768w, ${CONTACT_HERO_LOCAL}.avif 1200w`}
                                        sizes={CONTACT_HERO_SIZE_RULE}
                                    />
                                    <source
                                        type="image/webp"
                                        srcSet={`${CONTACT_HERO_LOCAL}-768.webp 768w, ${CONTACT_HERO_LOCAL}.webp 1200w`}
                                        sizes={CONTACT_HERO_SIZE_RULE}
                                    />
                                    <img
                                        src={`${CONTACT_HERO_LOCAL}.jpg`}
                                        srcSet={`${CONTACT_HERO_LOCAL}-768.jpg 768w, ${CONTACT_HERO_LOCAL}.jpg 1200w`}
                                        sizes={CONTACT_HERO_SIZE_RULE}
                                        alt=""
                                        className="contact__hero-img"
                                        fetchPriority="high"
                                        decoding="async"
                                    />
                                </picture>
                            )}
                        </motion.div>
                    </div>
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
                                                <>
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
                                                <p className="contact__form-note">We usually reply within one working day.</p>
                                                </>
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
                                    <div className="contact__glass-icon"><Clock size={24} /></div>
                                    <div className="contact__glass-content">
                                        <h3>Service Times</h3>
                                        <p>Sunday: 08:30 AM, 10:30 AM & 5:00 PM</p>
                                        <p>Friday (418 Youth): 7:00 PM</p>
                                    </div>
                                </div>
                                <div className="contact__glass-card">
                                    <div className="contact__glass-icon"><CalendarClock size={24} /></div>
                                    <div className="contact__glass-content">
                                        <h3>Office Hours</h3>
                                        <p>{OFFICE_HOURS.label}</p>
                                        <p>{OFFICE_HOURS.note}</p>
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

                    <section className="contact__section contact__section--faq" id="faq">
                        <div className="contact__section-head contact__section-head--center">
                            <h2 className="contact__section-title">Common Questions</h2>
                        </div>
                        <div className="contact__faq-list" role="list">
                            {FAQS.map((faq, index) => (
                                <div
                                    key={faq.q}
                                    className={`contact__faq-item ${openFaq === index ? 'contact__faq-item--open' : ''}`}
                                    role="listitem"
                                >
                                    <button
                                        type="button"
                                        className="contact__faq-question"
                                        onClick={() => toggleFaq(index)}
                                        aria-expanded={openFaq === index}
                                        aria-controls={`contact-faq-answer-${index}`}
                                        id={`contact-faq-question-${index}`}
                                    >
                                        <span>{faq.q}</span>
                                        <span className="contact__faq-icon" aria-hidden="true">
                                            {openFaq === index ? '−' : '+'}
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {openFaq === index && (
                                            <motion.div
                                                id={`contact-faq-answer-${index}`}
                                                className="contact__faq-answer"
                                                role="region"
                                                aria-labelledby={`contact-faq-question-${index}`}
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
                                            >
                                                <p>{faq.a}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                        <p className="contact__faq-more">
                            Planning your first visit? See <Link href="/visit">what to expect</Link>.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}