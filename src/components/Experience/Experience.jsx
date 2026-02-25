// Programmer by Thapza
'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Zap, Calendar, Heart, Star, Shield, Globe } from 'lucide-react';
import { staggerContainer } from '../Animations/Animations';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};
import './Experience.css';

function Experience() {
  const experiences = [
    {
      id: 1,
      title: "Small Groups",
      description: "Connect with others in meaningful relationships and grow together in faith.",
      link: "Join a Group",
      href: "/groups",
      icon: Users,
      gradient: "from-emerald-400 to-teal-500",
      pattern: "geometric-1",
      stats: "50+ Groups",
      category: "Community"
    },
    {
      id: 2,
      title: "Growth Track",
      description: "Take your faith journey to the next level with our comprehensive programs.",
      link: "Get Started",
      href: "/next-steps",
      icon: Zap,
      gradient: "from-cyan-400 to-blue-500",
      pattern: "geometric-2",
      stats: "Every Sundays",
      category: "Growth"
    },
    {
      id: 3,
      title: "Events",
      description: "Join us for worship, conferences, and community events throughout the year.",
      link: "See Events",
      href: "/events",
      icon: Calendar,
      gradient: "from-teal-400 to-emerald-500",
      pattern: "geometric-3",
      stats: "Weekly Events",
      category: "Worship"
    },
    {
      id: 4,
      title: "New Here?",
      description: "Discover what makes NBCFC special and find your place in our community.",
      link: "Learn More",
      href: "/about",
      icon: Heart,
      gradient: "from-green-400 to-teal-500",
      pattern: "geometric-4",
      stats: "Welcome Gift",
      category: "Welcome"
    }
  ];

  const features = [
    { icon: Star, text: "Encounter God" },
    { icon: Zap, text: "Live in Freedom" },
    { icon: Heart, text: "Discover Your Purpose" },
    { icon: Globe, text: "Make a Difference" }
  ];

  return (
    <motion.section 
      className="experience experience--robust"
      initial="initial"
      animate="animate"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
      variants={staggerContainer}
    >
      <div className="experience-container">
        <motion.div
          className="experience-header"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="experience-header-text">
            <h2 className="experience-title" style={{color: 'var(--nbcfc-primary)'}}>Find Your Place at NBCFC</h2>
            <p className="experience-subtitle">
              No matter where you are in your faith journey, become a part of all God is doing through NBCFC.
            </p>
            
            <div className="experience-features">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <motion.div 
                    key={index}
                    className="experience-feature"
                    variants={fadeInUp}
                    initial="initial"
                    animate="animate"
  
                  >
                    <IconComponent size={20} />
                    <span>{feature.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="experience-content">
          <motion.div
          className="experience-grid experience-grid--robust"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
        >
            {experiences.map((exp, index) => {
              const IconComponent = exp.icon;
              return (
                <motion.div
                  key={exp.id}
                  className={`experience-card experience-card--robust experience-card--${exp.pattern}`}
                  aria-label={`${exp.title} — ${exp.description}`}
                  whileHover={{ y: -8, boxShadow: '0 25px 50px rgba(0,0,0,0.35)' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  custom={index}
                >
                  <div className="experience-card-bg">
                    <div className={`experience-card-gradient bg-gradient-to-br ${exp.gradient}`}></div>
                    <div className="experience-card-pattern"></div>
                  </div>
                  
                  <div className="experience-card-content">
                    <div className="experience-card-header">
                      <div className="experience-card-icon">
                        <IconComponent size={32} />
                      </div>
                      <div className="experience-card-category">{exp.category}</div>
                    </div>
                    
                    <div className="experience-card-body">
                      <h3 className="experience-card-title">{exp.title}</h3>
                      <p className="experience-card-description">{exp.description}</p>
                      <div className="experience-card-stats">{exp.stats}</div>
                    </div>
                    
                    <div className="experience-card-footer">
                      <Link href={exp.href} className="experience-card-cta">
                        {exp.link} <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                  
                  <div className="experience-card-glow"></div>
                  <div className="experience-card-border"></div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          className="experience-cta"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="experience-cta-content">
            <h3 className="experience-cta-title">Join Our Community Today</h3>
            <p className="experience-cta-description">
              Join thousands of people who have found their home at NBCFC
            </p>
            <div className="experience-cta-buttons">
              <motion.a 
                href="/locations" 
                className="view-locations-btn view-locations-btn--primary" 
                aria-label="View locations near you"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Find a Location
              </motion.a>
              <motion.a 
                href="/contact" 
                className="view-locations-btn view-locations-btn--secondary" 
                aria-label="Contact us for more information"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Experience;