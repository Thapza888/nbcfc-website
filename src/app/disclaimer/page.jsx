"use client";
import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "../../components/Animations/Animations";

export default function DisclaimerPage() {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-10 md:py-16 flex justify-center items-start">
            <motion.div
                className="w-full nbcfc-card"
                initial={fadeInUp.initial}
                animate={fadeInUp.animate}
                transition={fadeInUp.transition}
            >
                <h1 className="nbcfc-heading text-center mb-6">Website Disclaimer</h1>
                <section className="mb-8">
                    <p className="nbcfc-text">
                        Welcome to the official website of New Beginnings Christian Family Church (NBCFC). By accessing or using this website, you acknowledge and agree to the terms of this disclaimer. NBCFC is committed to providing information, inspiration, and resources to our church family and visitors. However, all content is provided for general informational purposes only and is not intended as professional advice of any kind.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">No Professional Advice</h2>
                    <p className="nbcfc-text">
                        The content on this website—including sermons, articles, devotionals, and resources—does not constitute legal, medical, counseling, or other professional advice. For specific advice, please consult a qualified professional in the relevant field.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">Accuracy of Information</h2>
                    <p className="nbcfc-text">
                        While we strive to keep information up to date and accurate, NBCFC makes no warranties or representations regarding the completeness, reliability, or accuracy of any content. Any reliance you place on such information is strictly at your own risk.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">External Links</h2>
                    <p className="nbcfc-text">
                        Our website may contain links to external websites that are not provided or maintained by NBCFC. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external sites. NBCFC does not endorse or assume responsibility for any third-party content.
                    </p>
                </section>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">Limitation of Liability</h2>
                    <p className="nbcfc-text">
                        NBCFC, its pastors, staff, volunteers, and affiliates will not be liable for any loss or damage, direct or indirect, arising from the use of this website or reliance on any information provided herein.
                    </p>
                </section>
                <section>
                    <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
                    <p className="nbcfc-text">
                        If you have any questions or concerns about this disclaimer or the content on our website, please contact us at{' '}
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
