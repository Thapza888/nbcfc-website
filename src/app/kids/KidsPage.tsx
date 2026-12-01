'use client';

import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Baby, HeartPulse, Heart, Church, MessageCircle, Star, Clock } from 'lucide-react';
import { LegoButton, LegoCard, StudDivider } from '../../components/Common/LegoComponents/LegoComponents';
import KidsScriptureSplit from '../../components/Kids/KidsScriptureSplit';
import KidsFloatingPromo from '../../components/Kids/KidsFloatingPromo';
import KidsAmbientLego from '../../components/Kids/KidsAmbientLego';
import { cldHeroSrc, cldSrcSet, cldImage } from '../../lib/hero-image';
import '../../pages/Kids/Kids.css';

const KIDS_WHATSAPP_URL = 'https://wa.me/27824888582?text=Hi';

/*
  Cloudinary sources for this route, kept as raw delivery URLs so the house
  helpers in `src/lib/hero-image.js` apply the transform.

  Why this matters here more than anywhere else on the site: the hero was a
  raw delivery URL, so the browser fetched the **upload at 911 KB** (2048x1365)
  to paint a box that is at most 500 CSS px wide (`.kids-hero-image-wrapper`).
  /kids measured the worst LCP of any route — 9.47s — and a single 911 KB JPEG
  on a throttled connection is most of that.

  The helpers emit `f_auto` + `q_auto:good`. That pair is deliberate and was
  measured, not assumed: on this asset `q_auto:best` returns the *source* format,
  so it stays JPEG at 233 KB (w_960) and 352 KB (w_1280), while `q_auto:good`
  returns 130 KB and 182 KB — WebP at the larger step. Same picture, roughly half
  the bytes, because of one token.
*/
const KIDS_HERO_IMAGE =
    'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779190854/IMG_9982_i7vf5l.jpg';
const KIDS_FAMILY_ROOM_IMAGE =
    'https://res.cloudinary.com/drto6ifro/image/upload/v1729326990/optimized_image_20_pyxg7t.webp';
const KIDS_NURSERY_ROOM_IMAGE =
    'https://res.cloudinary.com/dzqygyvhx/image/upload/v1774264598/Picture-for-thaza_cdx1ed.jpg';
/* Strip the hand-written `f_auto,q_auto:best,c_limit,w_1200` segment: the
   helpers decline to rewrite a URL that already carries a transform, so leaving
   it would yield a srcSet of five identical URLs under five different width
   descriptors — a lie the browser would act on. */
const KIDS_DEDICATION_IMAGE =
    'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779266299/1E6A8157_n8rfn1.jpg';

/* Card imagery never needs the full-bleed hero ladder. */
const CARD_WIDTHS = [400, 640, 800];
/* Same treatment as everything else on this route: the hand-written transform
   segment comes off, because the helpers decline to rewrite a URL that already
   carries one. Left in place, this image would have stayed on `q_auto:best`
   (source format) and outside the srcSet contract while its siblings moved. */
const KIDS_CONTACT_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1779195066/1E6A7952_g23upd.jpg';

/*
    `prefers-reduced-motion` on this route. Two kinds of animation, and each is
    gated explicitly rather than left to a config default:

      • 19 `whileInView` reveals sharing one variants object. It is built per
        render from `useReducedMotion()` instead of being a module constant, so
        when motion is reduced the hidden state *is* the visible state — no
        transform, no fade, nothing moves.
      • The hero image's `scale` and the two decorative float blocks, which are
        `repeat: Infinity` — an indefinite loop with no end state, which is
        exactly what the media query exists to stop.

    House pattern, not invented here: `WhatsHappening.jsx` and
    `PledgeSection.tsx` both gate on `useReducedMotion()` the same way.
*/
export default function KidsPage() {
    const reduceMotion = useReducedMotion();
    const fadeIn = useMemo(
        () => reduceMotion
            ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0, transition: { duration: 0 } } }
            : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } } },
        [reduceMotion],
    );

    return (
        <div className="kids-page">
            {/* Hero Section */}
            <section id="top" className="kids-hero-section">
                <div className="kids-hero-bg-pattern"></div>
                <div className="kids-hero-container">
                    <div className="kids-hero-grid">
                        <div className="kids-hero-text">
                            <h1 className="kids-hero-title">
                                NBCFC Kids
                            </h1>
                            <div className="kids-hero-subtitle-box">
                                <p>A safe, fun, and faith-filled space for your little ones!</p>
                            </div>
                        </div>

                        <motion.div
                            className="kids-hero-image-wrapper"
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                            transition={reduceMotion ? undefined : { duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                        >
                            <div className="kids-hero-image-shadow"></div>
                            {/* The one image on this route that is above the fold, so the one
                                that stays eager and carries `fetchPriority="high"`. The other
                                images in this file are `loading="lazy"` — and that distinction is
                                load-bearing, not stylistic: measured on this page, an eager
                                <img> gets a `<link rel=preload as=image>` in the head and a lazy
                                one does not. Six content images were competing with the LCP
                                element; two remain, and both are the floating-promo cutouts that
                                live in KidsFloatingPromo.

                                `sizes` is not `100vw`: `.kids-hero-image-wrapper` caps the box at
                                500px. The ladder is 480/768/1024/1440/1920, so a 375px phone at
                                2x needs 750 and takes the **768** candidate (94 KB) where it
                                previously took the 911 KB upload, and a 500px desktop box at 1x
                                takes **480** (47 KB). */}
                            <img
                                src={cldHeroSrc(KIDS_HERO_IMAGE)}
                                srcSet={cldSrcSet(KIDS_HERO_IMAGE)}
                                sizes="(max-width: 540px) 100vw, 500px"
                                alt="NBCFC Kids — a joyful, faith-filled environment for children"
                                className="kids-hero-image"
                                fetchPriority="high"
                                decoding="async"
                            />
                            {/* The two decorative float blocks. `repeat: Infinity`
                                is the specific thing this gate exists for — it has
                                no end state a visitor can reach — so it is gated on
                                `reduceMotion` directly rather than left to be caught
                                by a wrapper. */}
                            <motion.div
                                animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                                transition={reduceMotion ? undefined : { repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                                className="kids-hero-float-block kids-hero-float-yellow"
                            ></motion.div>
                            <motion.div
                                animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
                                transition={reduceMotion ? undefined : { repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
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
                <KidsAmbientLego tone="blue" />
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

            <KidsScriptureSplit />

            <StudDivider color="blue" />

            {/* Check-In Times */}
            <section id="check-in-times" className="kids-times-section" aria-labelledby="kids-times-heading">
                <div className="kids-section-container">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                        variants={fadeIn}
                        className="kids-times-card"
                    >
                        <Clock size={48} className="kids-times-icon" aria-hidden="true" />
                        <h2 id="kids-times-heading" className="kids-times-title">
                            Check-In Times
                        </h2>
                        <p className="kids-times-subtitle">
                            NBCFC Kids is open every Sunday. Arrive a few minutes early so your child can check in, receive a matching security tag, and get settled.
                        </p>
                        <div className="kids-times-grid" role="list" aria-label="Sunday check-in times">
                            <div className="kids-times-item" role="listitem">
                                <span className="kids-times-item-service">AM</span>
                                <span className="kids-times-item-open">8:00 AM</span>
                            </div>
                            <div className="kids-times-item" role="listitem">
                                <span className="kids-times-item-service">AM</span>
                                <span className="kids-times-item-open">10:10 AM</span>
                            </div>
                            <div className="kids-times-item" role="listitem">
                                <span className="kids-times-item-service">PM</span>
                                <span className="kids-times-item-open">4:30 PM</span>
                            </div>
                        </div>
                        <span className="kids-times-tz">SAST · Sundays</span>
                        <div className="kids-times-notice">
                            <span className="kids-times-notice-label">Festive season</span>
                            <p className="kids-times-notice-text">
                                NBCFC Kids closes for the festive season on <strong>Sunday 13 December 2026</strong>. The
                                reopening date will be announced here.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            <StudDivider color="red" />

            {/* What a Sunday Looks Like */}
            <section id="sunday" className="kids-sunday-section">
                <KidsAmbientLego tone="light" />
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
                                <p className="kids-step-desc">Arrive a little early so you and your child can check in, receive matching security tags, and get settled.</p>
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
                <KidsAmbientLego tone="yellow" />
                <div className="kids-section-container kids-section-container--narrow">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeIn} className="kids-section-header">
                        <h2 className="kids-section-title kids-section-title--dark">Safe, Secure & Fun</h2>
                        <p className="kids-section-subtitle kids-section-subtitle--dark">
                            Your child’s safety is our top priority. Our team works hard to create a secure environment where kids can experience God and have fun.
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
                            Our Spaces at NBCFC Kids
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
                                    <img
                                        src={cldImage(KIDS_FAMILY_ROOM_IMAGE, 800)}
                                        srcSet={cldSrcSet(KIDS_FAMILY_ROOM_IMAGE, CARD_WIDTHS)}
                                        sizes="(max-width: 640px) 100vw, 400px"
                                        alt="Family Room"
                                        className="kids-program-image"
                                        loading="lazy"
                                        decoding="async"
                                    />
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
                                    <img
                                        src={cldImage(KIDS_NURSERY_ROOM_IMAGE, 800)}
                                        srcSet={cldSrcSet(KIDS_NURSERY_ROOM_IMAGE, CARD_WIDTHS)}
                                        sizes="(max-width: 640px) 100vw, 400px"
                                        alt="Nursery Room"
                                        className="kids-program-image"
                                        loading="lazy"
                                        decoding="async"
                                    />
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
                                Child Dedication is a meaningful moment where parents publicly commit to raising their child in God’s ways. Our pastors pray over your family, asking for God’s guidance and blessing over your little one’s life.
                            </p>
                            <p className="kids-dedication-status">
                                Registration is closed for now — the next Child Dedication date will be announced here.
                            </p>
                        </div>
                        <div className="kids-dedication-image-wrapper">
                            <img
                                src={cldImage(KIDS_DEDICATION_IMAGE, 1080)}
                                srcSet={cldSrcSet(KIDS_DEDICATION_IMAGE, [540, 768, 1080])}
                                sizes="(max-width: 540px) 100vw, 540px"
                                alt="Family celebrating child dedication at NBCFC"
                                className="kids-dedication-image"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            <StudDivider color="green" />

            {/* Get in touch */}
            <section id="contact" className="kids-contact-section" aria-labelledby="kids-contact-heading">
                <div className="kids-contact-split">
                    <motion.div
                        className="kids-contact-split__panel kids-contact-split__panel--content"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-60px' }}
                        variants={fadeIn}
                    >
                        <div className="kids-get-in-touch">
                            <h2 id="kids-contact-heading" className="kids-section-title kids-section-title--dark kids-get-in-touch__title">
                                Get In Touch
                            </h2>
                            <p className="kids-section-subtitle kids-section-subtitle--dark kids-get-in-touch__lede">
                                Questions about NBCFC Kids, check-in, or your first visit? Chat with us on WhatsApp — we are happy to help.
                            </p>
                            <a
                                href={KIDS_WHATSAPP_URL}
                                className="kids-get-in-touch__phone"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Open NBCFC Kids WhatsApp chatbot"
                            >
                                <span className="kids-get-in-touch__phone-icon" aria-hidden="true">
                                    <MessageCircle size={28} />
                                </span>
                                <span className="kids-get-in-touch__phone-text">
                                    <span className="kids-get-in-touch__phone-label">WhatsApp chatbot</span>
                                    <span className="kids-get-in-touch__phone-number">+27 82 488 8582</span>
                                </span>
                            </a>
                            <p className="kids-get-in-touch__hint">Text <strong>Hi</strong> to start a conversation.</p>
                            <div className="kids-get-in-touch__actions">
                                <LegoButton size="lg" color="blue" href="/contact">
                                    Get in touch
                                </LegoButton>
                                <LegoButton size="lg" color="green" href="/kids-church-survey">
                                    Kids Church Survey
                                </LegoButton>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        className="kids-contact-split__panel kids-contact-split__panel--image"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-60px' }}
                        variants={fadeIn}
                        transition={{ delay: 0.1 }}
                    >
                        <img
                            src={cldImage(KIDS_CONTACT_IMAGE, 1200)}
                            srcSet={cldSrcSet(KIDS_CONTACT_IMAGE, [540, 800, 1200])}
                            /* `.kids-contact-split` is one column below 768 and two above,
                               inside a 1200px container. */
                            sizes="(max-width: 767px) 100vw, 600px"
                            alt="NBCFC Kids outdoor playground with slides and play structures"
                            className="kids-contact-split__image"
                            loading="lazy"
                            decoding="async"
                        />
                    </motion.div>
                </div>
            </section>
            <KidsFloatingPromo />
        </div>
    );
}
