"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../components/Animations/Animations';

export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-10 md:py-16 flex justify-center items-start">
            <motion.div
                className="w-full nbcfc-card"
                initial={fadeInUp.initial}
                animate={fadeInUp.animate}
                transition={fadeInUp.transition}
            >
                <h1 className="nbcfc-heading text-center mb-6">Privacy Policy</h1>
                <section className="mb-8">
                    <p className="nbcfc-text">
                        NBCFC (New Beginnings Christian Family Church) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or interact with our ministry online.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">Information We Collect</h2>
                    <p className="nbcfc-text">
                        We may collect personal information you voluntarily provide to us, such as your name, email address, phone number, or other details when you fill out forms, register for events, subscribe to newsletters, or contact us. We may also collect non-personal information automatically, such as browser type, device, and usage data through cookies and analytics tools.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">How We Use Your Information</h2>
                    <p className="nbcfc-text">
                        We use your information to communicate with you, provide ministry updates, process registrations or donations, respond to inquiries, and improve our website and services. We do not sell or rent your personal information to third parties.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">Sharing Your Information</h2>
                    <p className="nbcfc-text">
                        We may share your information with trusted service providers who assist us in operating our website or conducting ministry activities, provided they agree to keep your information confidential. We may also disclose information if required by law or to protect our rights and safety.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">Cookies & Analytics</h2>
                    <p className="nbcfc-text">
                        Our website may use cookies and analytics tools to enhance your experience and analyze site usage. You can adjust your browser settings to refuse cookies, but some features may not function properly.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">Children's Privacy</h2>
                    <p className="nbcfc-text">
                        We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us so we can remove it.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">Your Choices</h2>
                    <p className="nbcfc-text">
                        You may opt out of receiving communications from us at any time by following the unsubscribe instructions in our emails or contacting us directly.
                    </p>
                </section>
                <section>
                    <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
                    <p className="nbcfc-text">
                        If you have any questions about this Privacy Policy or how your information is handled, please contact us at{' '}
                        <a
                            href="mailto:info@nbcfc.org.za"
                            className="text-nbcfc-primary underline transition-colors duration-200 hover:text-nbcfc-secondary"
                        >
                            info@nbcfc.org.za
                        </a>.
                    </p>
                </section>
            </motion.div>
        </div>
    );
}
