// Programmer: Thapza
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, 
  Heart, 
  Tv, 
  Facebook, 
  Instagram, 
  Youtube, 
  Users, 
  ArrowRight,
  Compass
} from 'lucide-react';
import './Pastors.css';

const COMBINED_PASTORS_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1773840001/1E6A1663.jpg_woaaoe.jpg';

const SENIOR_PASTORS_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/q_auto,f_auto,w_1200,c_limit/v1786611340/WhatsApp_Image_2026-08-12_at_14.47.20_1_jlbtyx.jpg';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }
  }
};

function Pastors() {
  const [activeTab, setActiveTab] = useState<'founders' | 'senior'>('senior');
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsPageReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`pastor-landing${isPageReady ? ' pastor-landing--ready' : ''}`}>
      
      {/* ==================== HERO SECTION (PREMIUM FULL-WIDTH LOOK) ==================== */}
      <section className="pastor-hero" aria-label="Church Leadership">
        <div className="pastor-hero__glow" />
        <div className="pastor-hero__container">
          <motion.div 
            className="pastor-hero__content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pastor-hero__badge">
              <span>NBCFC Leadership</span>
            </div>
            <h1 className="pastor-hero__title">
              Our <span className="pastor-hero__title-accent">Pastors</span>
            </h1>
            <p className="pastor-hero__subtitle">
              Guided by legacy, walking in vision, and shepherding with unconditional love. Meet the voices behind the revival at NBCFC.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================== PREMIUM SEGMENTED SWITCHER (MOBILE-FIRST) ==================== */}
      <section className="pastor-switcher-section">
        <div className="pastor-switcher__container">
          <div className="pastor-switcher">
            <button 
              type="button"
              className={`pastor-switcher__btn ${activeTab === 'senior' ? 'pastor-switcher__btn--active' : ''}`}
              onClick={() => setActiveTab('senior')}
            >
              <Users size={16} />
              <span>Senior Pastors</span>
              {activeTab === 'senior' && <motion.div layoutId="switcher-glow" className="pastor-switcher__pill-glow" />}
            </button>
            <button 
              type="button"
              className={`pastor-switcher__btn ${activeTab === 'founders' ? 'pastor-switcher__btn--active' : ''}`}
              onClick={() => setActiveTab('founders')}
            >
              <Award size={16} />
              <span>Founders</span>
              {activeTab === 'founders' && <motion.div layoutId="switcher-glow" className="pastor-switcher__pill-glow" />}
            </button>
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT WITH ANIMATE PRESENCE ==================== */}
      <main className="pastor-content">
        <div className="pastor-content__container">
          <AnimatePresence mode="wait">
            
            {/* SENIOR PASTORS TAB VIEW */}
            {activeTab === 'senior' && (
              <motion.div
                key="senior"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={cardVariants}
                className="pastor-card-premium"
              >
                <div className="pastor-card-premium__grid">
                  
                  {/* Photo Workspace */}
                  <div className="pastor-card-premium__image-area">
                    <div className="pastor-card-premium__image-container">
                      <img 
                        src={SENIOR_PASTORS_IMAGE} 
                        alt="Ps Nicky & Ps Tyneal van der Westhuizen" 
                        className="pastor-card-premium__image"
                        loading="eager"
                      />
                      <div className="pastor-card-premium__image-overlay" />
                    </div>
                    

                  </div>

                  {/* Profile Copy Workspace */}
                  <div className="pastor-card-premium__details">
                    <span className="pastor-badge-pill">Senior Pastors</span>
                    <h2 className="pastor-premium-title">Ps Nicky &amp; Ps Tyneal van der Westhuizen</h2>
                    
                    <p className="pastor-premium-intro">
                      As the Senior Pastors of NBCFC, Ps Nicky and Ps Tyneal provide dynamic, visionary leadership that guides our church community. 
                    </p>
                    <p className="pastor-premium-bio">
                      With a deep commitment to spiritual excellence, prophetic clarity, and pastoral care, they shepherd NBCFC with wisdom, compassion, and a passion for seeing every believer grow in their faith, encounter revival, and step boldly into their divine calling.
                    </p>

                    {/* Highly polished interactive items grid */}
                    <div className="pastor-features-grid">
                      <div className="pastor-feature-item">
                        <div className="pastor-feature-item__icon-box">
                          <Compass size={18} />
                        </div>
                        <div className="pastor-feature-item__text-box">
                          <h4>Visionary Direction</h4>
                          <p>Guiding our faith community with prophetic depth, integrity, and grace.</p>
                        </div>
                      </div>

                      <div className="pastor-feature-item">
                        <div className="pastor-feature-item__icon-box">
                          <Heart size={18} />
                        </div>
                        <div className="pastor-feature-item__text-box">
                          <h4>Discipleship &amp; Care</h4>
                          <p>Committed to training and equipping believers to live victoriously every day.</p>
                        </div>
                      </div>
                    </div>




                  </div>

                </div>
              </motion.div>
            )}

            {/* FOUNDERS TAB VIEW */}
            {activeTab === 'founders' && (
              <motion.div
                key="founders"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={cardVariants}
                className="pastor-card-premium"
              >
                <div className="pastor-card-premium__grid">
                  
                  {/* Photo Workspace */}
                  <div className="pastor-card-premium__image-area">
                    <div className="pastor-card-premium__image-container">
                      <img 
                        src={COMBINED_PASTORS_IMAGE} 
                        alt="Dr Nicky & Ps Lillian van der Westhuizen" 
                        className="pastor-card-premium__image"
                        loading="lazy"
                      />
                      <div className="pastor-card-premium__image-overlay" />
                    </div>
                    

                  </div>

                  {/* Profile Copy Workspace */}
                  <div className="pastor-card-premium__details">
                    <span className="pastor-badge-pill pastor-badge-pill--founders">Founders</span>
                    <h2 className="pastor-premium-title">Dr Nicky &amp; Ps Lillian van der Westhuizen</h2>
                    
                    <p className="pastor-premium-intro">
                      With over 26 years of dedicated full-time ministry, Dr Nicky and Ps Lillian carry a profound mantle for teaching, healing, and global revival.
                    </p>
                    <p className="pastor-premium-bio">
                      As the Founders of NBCFC, they have established a legacy marked by structural excellence, deep spiritual encounters, and the move of the Holy Spirit. Ps Lillian leads 'Heartbeat Woman', championing women's empowerment with profound spiritual insight and deep pastoral grace.
                    </p>

                    {/* SMI TV Platform Integration */}
                    <div className="pastor-smi-card">
                      <div className="pastor-smi-card__header">
                        <Tv size={20} className="pastor-smi-card__icon" />
                        <div>
                          <h3>Supernatural Ministries International</h3>
                          <p>Reaching millions globally via Mysmi.tv</p>
                        </div>
                      </div>
                      <a 
                        href="https://mysmi.tv/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="pastor-smi-card__btn"
                      >
                        <span>Visit Mysmi Website</span>
                        <ArrowRight size={14} />
                      </a>
                    </div>

                    {/* Professional Social Columns */}
                    <div className="pastor-socials-premium">
                      <div className="pastor-social-col">
                        <h4>Follow Dr Nicky</h4>
                        <div className="pastor-social-row">
                          <a href="https://www.facebook.com/psnicky/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} /></a>
                          <a href="https://www.instagram.com/nickyvanderwesthuizen_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
                          <a href="https://www.youtube.com/@NickyvanderWesthuizen" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
                        </div>
                      </div>
                      <div className="pastor-social-col">
                        <h4>Follow Ps Lillian</h4>
                        <div className="pastor-social-row">
                          <a href="https://www.facebook.com/pslillian" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} /></a>
                          <a href="https://www.instagram.com/lilly_gracewest/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
                        </div>
                      </div>
                    </div>


                  </div>

                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

    </div>
  );
}

export default Pastors;
