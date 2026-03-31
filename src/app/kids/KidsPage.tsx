'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Baby, HeartPulse, Heart, Church, Clock, MapPin, Mail, Phone, MessageCircle, Star } from 'lucide-react';
import { LegoButton, LegoCard, StudDivider } from '../../components/Common/LegoComponents/LegoComponents';
import './Kids.css';

const FAQ_ITEMS = [
    {
        question: 'What ages are included in NBCFC Kids?',
        answer: 'NBCFC Kids welcomes children from 1 year through Grade 7. We group kids by similar ages so teaching and activities are always age-appropriate.',
    },
    {
        question: 'Can my child stay with me in the main service?',
        answer: 'Absolutely. While we design NBCFC Kids just for them, you are always welcome to keep your child with you in the auditorium.',
    },
    {
        question: 'How will you contact me if my child needs me?',
        answer: 'If your child needs you during the service, our team will contact you using the mobile number you provide at check-in.',
    },
    {
        question: 'Do you provide snacks?',
        answer: 'At times we may serve simple snacks. Allergies and dietary needs can be captured at check-in and our team will take special care of your child.',
    },
];

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } }
};

export default function KidsPage() {
    const [openFaqIndex, setOpenFaqIndex] = useState(0);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggleFaqIndex = (index: number) => {
        setOpenFaqIndex((prev) => (prev === index ? -1 : index));
    };

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="kids-page">
            {/* Hero Section */}
            <section id="top" className="kids-hero-section">
                <div className="kids-hero-bg-pattern"></div>
                <div className="kids-hero-container">
                    <div className="kids-hero-grid">
                        <div className="kids-hero-text">
                            <div className="kids-hero-badge">
                                <span>Welcome to Lego World</span>
                            </div>
                            <h1 className="kids-hero-title">
                                NBCFC Kids
                            </h1>
                            <div className="kids-hero-subtitle-box">
                                <p>A safe, fun, and faith-filled space for your little ones!</p>
                            </div>
                            <div className="kids-hero-buttons">
                                <LegoButton size="xl" color="yellow" onClick={() => scrollToSection('programs')}>
                                    Our Programs
                                </LegoButton>
                                <LegoButton size="xl" color="blue" onClick={() => scrollToSection('times')}>
                                    Join Us Sunday
                                </LegoButton>
                            </div>
                        </div>

                        <motion.div
                            className="kids-hero-image-wrapper"
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                        >
                            <div className="kids-hero-image-shadow"></div>
                            <img
                                src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1773232889/500090238_1081488930670505_8687612555472537811_n_gymldz.jpg"
                                alt="NBCFC Kids — a joyful, faith-filled environment for children"
                                className="kids-hero-image"
                            />
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                                className="kids-hero-float-block kids-hero-float-yellow"
                            ></motion.div>
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                                className="kids-hero-float-block kids-hero-float-green"
                            ></motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <StudDivider color="yellow" />

            {/* Age Groups Section */}
            <section id="age-groups" className="kids-age-section">
                <div className="kids-section-pattern"></div>
                <div className="kids-section-container">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                        variants={fadeIn}
                        className="kids-section-header"
                    >
                        <h2 className="kids-section-title">Age Groups at NBCFC Kids</h2>
                        <p className="kids-section-subtitle">
                            We design each environment so every child can meet God, build real friendships, and understand the Bible in a way that makes sense for their age.
                        </p>
                    </motion.div>

                    <div className="kids-age-grid">
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                            <LegoCard color="yellow" className="kids-age-card">
                                <div className="kids-age-card-header">
                                    <span className="kids-age-badge">AGES 3–4</span>
                                </div>
                                <div className="kids-age-card-body">
                                    <h3 className="kids-age-card-title">Fantastic Four Group</h3>
                                    <p className="kids-age-card-subtitle">(3–4 Years)</p>
                                    <p className="kids-age-card-desc">This ministry helps young children build a foundation of biblical values through stories, songs, and activities.</p>
                                    <span className="kids-age-card-tag">Sundays • Early childhood</span>
                                </div>
                            </LegoCard>
                        </motion.div>

                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.15 }}>
                            <LegoCard color="red" className="kids-age-card">
                                <div className="kids-age-card-header">
                                    <span className="kids-age-badge kids-age-badge--dark">AGES 5–6</span>
                                </div>
                                <div className="kids-age-card-body">
                                    <h3 className="kids-age-card-title">The Incredibles Group</h3>
                                    <p className="kids-age-card-subtitle">(5–6 Years)</p>
                                    <p className="kids-age-card-desc">This ministry offers interactive Bible stories, creative crafts, and fun activities in a safe environment.</p>
                                    <span className="kids-age-card-tag kids-age-card-tag--dark">Sundays • Foundation phase</span>
                                </div>
                            </LegoCard>
                        </motion.div>

                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.3 }}>
                            <LegoCard color="green" className="kids-age-card">
                                <div className="kids-age-card-header">
                                    <span className="kids-age-badge kids-age-badge--dark">AGES 7–8</span>
                                </div>
                                <div className="kids-age-card-body">
                                    <h3 className="kids-age-card-title">Avengers Group</h3>
                                    <p className="kids-age-card-subtitle">(7–8 Years)</p>
                                    <p className="kids-age-card-desc">This ministry focuses on making biblical stories and values relatable and enjoyable with interactive lessons.</p>
                                    <span className="kids-age-card-tag kids-age-card-tag--dark">Sundays • Junior primary</span>
                                </div>
                            </LegoCard>
                        </motion.div>
                    </div>

                    <div className="kids-teen-container">
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.45 }}>
                            <LegoCard color="yellow" className="kids-age-card kids-age-card--teen">
                                <div className="kids-age-card-header">
                                    <span className="kids-age-badge">AGES 9–12</span>
                                </div>
                                <div className="kids-age-card-body">
                                    <h3 className="kids-age-card-title">Teen Titans Go Group</h3>
                                    <p className="kids-age-card-subtitle">(9–12 Years)</p>
                                    <p className="kids-age-card-desc">This group helps older children build a strong foundation in biblical teachings, engaging them in meaningful discussions.</p>
                                    <span className="kids-age-card-tag">Sundays • Senior primary</span>
                                </div>
                            </LegoCard>
                        </motion.div>
                    </div>
                </div>
            </section>

            <StudDivider color="red" />

            {/* What a Sunday Looks Like */}
            <section id="sunday" className="kids-sunday-section">
                <div className="kids-section-container">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="kids-section-header">
                        <h2 className="kids-section-title kids-section-title--dark">What a Sunday Looks Like</h2>
                        <p className="kids-section-subtitle kids-section-subtitle--dark">
                            From check-in to pick-up, we have created a simple, safe process so you and your child feel confident every step of the way.
                        </p>
                    </motion.div>

                    <div className="kids-sunday-grid">
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                            <LegoCard color="red" className="kids-step-card">
                                <div className="kids-step-number">1</div>
                                <h3 className="kids-step-title">Check-In & Name Tag</h3>
                                <p className="kids-step-desc">Arrive 30 minutes before service so you and your child can check in, receive matching security tags, and get settled.</p>
                            </LegoCard>
                        </motion.div>

                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.12 }}>
                            <LegoCard color="yellow" className="kids-step-card">
                                <div className="kids-step-number kids-step-number--dark">2</div>
                                <h3 className="kids-step-title kids-step-title--dark">Big Group Fun</h3>
                                <p className="kids-step-desc kids-step-desc--dark">Kids experience praise & worship, a Bible story, games, and live teaching together.</p>
                            </LegoCard>
                        </motion.div>

                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.24 }}>
                            <LegoCard color="blue" className="kids-step-card">
                                <div className="kids-step-number">3</div>
                                <h3 className="kids-step-title">Small Groups</h3>
                                <p className="kids-step-desc">Kids break into smaller age groups to talk about the lesson and pray together.</p>
                            </LegoCard>
                        </motion.div>

                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.36 }}>
                            <LegoCard color="green" className="kids-step-card">
                                <div className="kids-step-number">4</div>
                                <h3 className="kids-step-title">Safe Pick-Up</h3>
                                <p className="kids-step-desc">You return with your security tag and our team checks your child out to you only.</p>
                            </LegoCard>
                        </motion.div>
                    </div>
                </div>
            </section>

            <StudDivider color="green" />

            {/* Safe, Secure & Fun */}
            <section id="safety" className="kids-safety-section">
                <div className="kids-section-pattern"></div>
                <div className="kids-section-container kids-section-container--narrow">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="kids-section-header">
                        <h2 className="kids-section-title kids-section-title--dark">Safe, Secure & Fun</h2>
                        <p className="kids-section-subtitle kids-section-subtitle--dark">
                            Your child's safety is our top priority. Our team works hard to create a secure environment where kids can experience God and have fun.
                        </p>
                    </motion.div>

                    <div className="kids-safety-card">
                        <div className="kids-safety-grid">
                            {[
                                { text: "We create a safe, energised environment for children aged 3–12 to experience the presence of God and the supernatural power of the Holy Spirit." },
                                { text: "Parents must check in their children upon arrival. Without this check-in, children will not be allowed into the children's service." },
                                { text: "Parents must present the sticker received during check-in to pick up their child. This ensures the safety of your child." },
                                { text: "Trained first aiders are always on standby to attend to any medical emergencies or needs your child may have." },
                                { text: "We have a camera system throughout the children's area to ensure the security and safety of every child at all times." },
                                { text: "All our Children's Church teachers undergo criminal background checks to ensure a safe and trusted learning environment." }
                            ].map((item, i) => (
                                <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: i * 0.08 }} className="kids-safety-item">
                                    <div className="kids-safety-icon">
                                        <Star size={16} fill="white" />
                                    </div>
                                    <p>{item.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <StudDivider color="blue" />

            {/* Programs Section */}
            <section id="programs" className="kids-programs-section">
                <div className="kids-section-container">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="kids-section-header">
                        <h2 className="kids-section-title kids-section-title--dark">
                            Care & Milestone Spaces
                            <span className="kids-title-underline"></span>
                        </h2>
                        <p className="kids-section-subtitle kids-section-subtitle--dark">
                            From your youngest to your most meaningful milestones — we have a dedicated space for every family.
                        </p>
                    </motion.div>

                    <div className="kids-programs-grid">
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                            <LegoCard color="yellow" studs className="kids-program-card">
                                <div className="kids-program-icon kids-program-icon--rotate-neg">
                                    <Baby size={32} />
                                </div>
                                <h3 className="kids-program-title">Family Room</h3>
                                <p className="kids-program-subtitle">(Ages 0–2)</p>
                                <div className="kids-program-image-wrapper">
                                    <img src="https://res.cloudinary.com/drto6ifro/image/upload/v1729326990/optimized_image_20_pyxg7t.webp" alt="Family Room" className="kids-program-image" />
                                </div>
                                <p className="kids-program-desc">The Family Room for children ages 0–2 is a welcoming space designed to accommodate the needs of our youngest attendees and their parents.</p>
                                <div className="kids-program-note">
                                    <HeartPulse size={20} />
                                    <span>The service is livestreamed into this room, so you can stay connected while attending to your little ones.</span>
                                </div>
                            </LegoCard>
                        </motion.div>

                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }}>
                            <LegoCard color="blue" studs className="kids-program-card">
                                <div className="kids-program-icon kids-program-icon--rotate-pos">
                                    <Heart size={32} fill="var(--lego-red)" />
                                </div>
                                <h3 className="kids-program-title kids-program-title--white">Nursery Room</h3>
                                <p className="kids-program-subtitle kids-program-subtitle--yellow">For Breastfeeding Mothers</p>
                                <div className="kids-program-image-wrapper">
                                    <img src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1774264598/Picture-for-thaza_cdx1ed.jpg" alt="Nursery Room" className="kids-program-image" />
                                </div>
                                <p className="kids-program-desc kids-program-desc--white">Our nursery room is a dedicated space for mothers who are still breastfeeding, offering a comfortable and private environment for feeding.</p>
                            </LegoCard>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Child Dedication Section */}
            <section id="child-dedication" className="kids-dedication-section">
                <div className="kids-section-container">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="kids-dedication-inner">
                        <div className="kids-dedication-content">
                            <div className="kids-dedication-icon">
                                <Church size={40} />
                            </div>
                            <span className="kids-dedication-badge">A Special Milestone</span>
                            <h2 className="kids-dedication-title">Child Dedication</h2>
                            <p className="kids-dedication-desc">
                                Child Dedication is a meaningful moment where parents publicly commit to raising their child in God's ways. Our pastors pray over your family, asking for God's guidance and blessing over your little one's life.
                            </p>
                            <button
                                className="kids-dedication-btn"
                                onClick={() => alert('Registrations are currently closed.')}
                            >
                                Register for Child Dedication
                            </button>
                        </div>
                        <div className="kids-dedication-image-wrapper">
                            <img
                                src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1772632493/484358941_1026354589517273_7501544510214573687_n_rib2ic.jpg"
                                alt="Child Dedication ceremony at NBCFC"
                                className="kids-dedication-image"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            <StudDivider color="blue" />

            {/* Service Times Section */}
            <section id="times" className="kids-times-section">
                <div className="kids-section-pattern"></div>
                <div className="kids-section-container kids-section-container--narrow">
                    <div className="kids-times-card">
                        <Clock size={64} className="kids-times-icon" />
                        <h2 className="kids-times-title">Join Us Every Sunday</h2>
                        <p className="kids-times-subtitle">Kids programs run during all our Sunday gatherings</p>
                        <div className="kids-times-grid">
                            <div className="kids-times-item">8:30 AM</div>
                            <div className="kids-times-item">10:30 AM</div>
                            <div className="kids-times-item">5:00 PM</div>
                        </div>
                        <p className="kids-times-tz">CAT (Central Africa Time)</p>
                    </div>
                </div>
            </section>

            <StudDivider color="green" />

            {/* Contact Section */}
            <section id="contact" className="kids-contact-section">
                <div className="kids-section-container">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="kids-section-header">
                        <h2 className="kids-section-title kids-section-title--dark">Get In Touch</h2>
                        <p className="kids-section-subtitle kids-section-subtitle--dark">
                            Have questions about our kids programs? We'd love to hear from you.
                        </p>
                    </motion.div>

                    <div className="kids-contact-grid">
                        <motion.a href="mailto:admin@nbcfc.org.za" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="kids-contact-card">
                            <div className="kids-contact-icon kids-contact-icon--red"><Mail size={24} /></div>
                            <p className="kids-contact-label">Email Us</p>
                            <p className="kids-contact-value">admin@nbcfc.org.za</p>
                        </motion.a>

                        <motion.a href="tel:+27824888582" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.1 }} className="kids-contact-card">
                            <div className="kids-contact-icon kids-contact-icon--blue"><Phone size={24} /></div>
                            <p className="kids-contact-label">Call Us</p>
                            <p className="kids-contact-value">+27 82 488 8582</p>
                        </motion.a>

                        <motion.a href="https://wa.me/27824888582" target="_blank" rel="noopener noreferrer" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }} className="kids-contact-card">
                            <div className="kids-contact-icon kids-contact-icon--green"><MessageCircle size={24} /></div>
                            <p className="kids-contact-label">WhatsApp</p>
                            <p className="kids-contact-value">Chat with us</p>
                        </motion.a>

                        <motion.a href="https://maps.google.com/?q=Cnr+Elim+and+Brabant+Street,+Freeway+Park,+Boksburg" target="_blank" rel="noopener noreferrer" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.3 }} className="kids-contact-card">
                            <div className="kids-contact-icon kids-contact-icon--yellow"><MapPin size={24} /></div>
                            <p className="kids-contact-label">Visit Us</p>
                            <p className="kids-contact-value">Cnr Elim & Brabant St</p>
                        </motion.a>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="kids-faq-section">
                <div className="kids-section-container">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="kids-section-header">
                        <h2 className="kids-section-title kids-section-title--dark">Questions Parents Ask</h2>
                    </motion.div>

                    <div className="kids-faq-list">
                        {FAQ_ITEMS.map((item, idx) => {
                            const isOpen = idx === openFaqIndex;
                            return (
                                <div className="kids-faq-item" key={item.question}>
                                    <button type="button" className="kids-faq-trigger" aria-expanded={isOpen} onClick={() => toggleFaqIndex(idx)}>
                                        <span className="kids-faq-question">{item.question}</span>
                                        <span className={`kids-faq-icon ${isOpen ? 'kids-faq-icon--open' : ''}`}>+</span>
                                    </button>
                                    <div className={`kids-faq-content ${isOpen ? 'kids-faq-content--open' : ''}`}>
                                        <p className="kids-faq-answer">{item.answer}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="kids-cta-section">
                <div className="kids-section-container kids-section-container--narrow">
                    <div className="kids-cta-card">
                        <h2 className="kids-cta-title">Ready for your child to love church?</h2>
                        <p className="kids-cta-text">We can't wait to welcome your family. Let us know you're coming and our team will be ready for you at check-in.</p>
                        <div className="kids-cta-buttons">
                            <LegoButton size="lg" color="yellow" onClick={() => scrollToSection('programs')}>Plan Your Kid's Visit</LegoButton>
                            <LegoButton size="lg" color="blue" href="/contact">Ask a Question</LegoButton>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
