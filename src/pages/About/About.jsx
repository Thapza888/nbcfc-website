// Programmer by Thapza
'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Star, Smile, Lightbulb, Rocket, ChevronRight } from 'lucide-react';
import { fadeInUp, staggerContainer, fadeInLeft, fadeInRight } from '../../components/Animations/Animations';
import './About.css';

function About() {
  const culturePillars = [
    {
      title: "Love God",
      description: "We serve out of love, not duty. When you know God loves you no matter what, you'll serve Him out of love.",
      icon: Heart,
      verse: "Deut 6:5"
    },
    {
      title: "Love People",
      description: "All people are loved by Jesus. We make no apologies for being focused on reaching those far away from God.",
      icon: Users,
      verse: "1 Peter 4:8"
    },
    {
      title: "Pursue Excellence",
      description: "We always do the best with what we have. We're on time, engaged, and prepared. We don't do things halfway.",
      icon: Star,
      verse: "Daniel 6:3"
    },
    {
      title: "Choose Joy",
      description: "Joy is a choice in our lives. We refuse to be governed by situations, storms, and feelings.",
      icon: Smile,
      verse: "Phil 4:4"
    },
    {
      title: "Strive for Innovation",
      description: "We believe in approaching problems with innovative solutions and are always committed to improving processes.",
      icon: Lightbulb,
      verse: "Romans 12:2"
    },
    {
      title: "Empower Others",
      description: "It's not just about getting the job done; it's about involving as many people as you can. Leaders who attract leaders.",
      icon: Rocket,
      verse: "Exodus 18:17-18"
    }
  ];

  const leadership = [
    {
      id: "senior-pastor",
      name: "Pastor Name",
      role: "Senior Pastor",
      image: "https://via.placeholder.com/400x500/458787/ffffff?text=Pastor+Photo"
    },
    {
      id: "associate-pastor",
      name: "Pastor Name",
      role: "Associate Pastor",
      image: "https://via.placeholder.com/400x500/5d9c7e/ffffff?text=Pastor+Photo"
    },
    {
      id: "youth-pastor",
      name: "Pastor Name",
      role: "Youth Pastor",
      image: "https://via.placeholder.com/400x500/3a6f6f/ffffff?text=Pastor+Photo"
    }
  ];

  return (
    <div className="about">
      <motion.div 
        className="about__container container"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        {/* Hero Section */}
        <motion.section 
          className="about__hero"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <div className="about__hero-background">
            <motion.img
              src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1751467275/1E6A4271_m6kodl.webp"
              alt="NBCFC Community"
              className="about__hero-image"
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <div className="about__hero-overlay"></div>
          </div>
          
          <div className="about__hero-content">
            <motion.div 
              className="about__hero-text"
              variants={fadeInUp}
            >
              <h1 className="about__title" style={{color: 'var(--nbcfc-primary)'}}>
                About NBCFC
              </h1>
              <p className="about__subtitle">
                New Beginnings Christian Family Church is a vibrant church family helping people Encounter God, 
                Live in Freedom, Discover their Purpose & Make a Difference. Located in Boksburg, South Africa, 
                we are committed to spreading God's love and building meaningful relationships through faith, service, and fellowship.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Mission Section */}
        <motion.section className="about__mission" variants={fadeInUp}>
          <h2 className="about__section-title">Our Vision & Mission</h2>
          <div className="about__mission-content">
            <motion.div className="about__mission-text" variants={fadeInLeft}>
              <p className="about__mission-description">
                <strong>Our Vision: A church family helping people Encounter God, Live in Freedom, Discover their Purpose & Make a Difference.</strong>
              </p>
              <p className="about__mission-description">
                <strong>Our Mission: TO ACTIVATE THIS GENERATION IN THE SUPERNATURAL POWER OF GOD.</strong>
              </p>
              <p className="about__mission-description">
                We believe that God wants every person who encounters Him to live in the freedom that Jesus paid for on the cross, 
                discover their unique God-given purpose, and make a difference in society. God does not save us only to get us 
                into heaven, but so we can bring heaven down to earth.
              </p>
              <p className="about__mission-description">
                Our purpose is strongly driven by the great commission that Jesus gave us in Matthew 28:16-20 - to go and make 
                disciples of all nations, baptizing them and teaching them to obey everything He commanded. Through our Next Steps 
                program, small groups, and various ministries, we help individuals discover their faith and purpose.
              </p>
            </motion.div>
            <motion.div className="about__mission-image" variants={fadeInRight}>
              <img 
                src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1751467275/1E6A4271_m6kodl.webp" 
                alt="NBCFC Community" 
                loading="lazy"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* Culture Pillars Section */}
        <motion.section className="about__values" variants={fadeInUp}>
          <h2 className="about__section-title">Our Culture Pillars</h2>
          <p className="about__pillars-intro">
            At NBCFC, we believe that the dream team should not be governed by feelings, upbringing, or society's standards. 
            These six culture pillars dictate the behavior and identity of our teams.
          </p>
          <div className="about__values-grid">
            {culturePillars.map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div 
                  key={pillar.title}
                  className="about__value-card"
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="about__value-icon">
                    <IconComponent className="about__value-icon-svg" />
                  </div>
                  <h3 className="about__value-title">{pillar.title}</h3>
                  <p className="about__value-description">{pillar.description}</p>
                  <p className="about__value-verse">"{pillar.verse}"</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Leadership Section */}
        <motion.section className="about__leadership" variants={fadeInUp}>
          <h2 className="about__section-title">Our Leadership Team</h2>
          <div className="about__leadership-grid">
            {leadership.map((leader, index) => (
              <motion.div 
                key={leader.id}
                className="about__leader-card"
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="about__leader-image">
                  <img src={leader.image} alt={leader.name} loading="lazy" />
                </div>
                <h3 className="about__leader-name">{leader.name}</h3>
                <p className="about__leader-role">{leader.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Location & Contact Section */}
        <motion.section className="about__location" variants={fadeInUp}>
          <h2 className="about__section-title">Visit Us</h2>
          <div className="about__location-content">
            <motion.div className="about__location-info" variants={fadeInLeft}>
              <h3 className="about__location-title">Service Times</h3>
              <div className="about__service-times">
                <div className="about__service-time">
                  <strong>8:30 AM</strong>
                  <span>In-Person Service</span>
                </div>
                <div className="about__service-time">
                  <strong>10:30 AM</strong>
                  <span>In-Person & Online (YouTube & Facebook Live)</span>
                </div>
                <div className="about__service-time">
                  <strong>5:00 PM</strong>
                  <span>In-Person & Online (YouTube & Facebook Live)</span>
                </div>
              </div>
              <h3 className="about__location-title">Location</h3>
              <p className="about__address">
                5 Huckleberry Road, Freeway Park<br />
                Boksburg, South Africa 1459
              </p>
              <h3 className="about__location-title">Contact</h3>
              <p className="about__contact">
                <strong>Email:</strong> admin@nbcfc.org.za<br />
                <strong>Phone:</strong> 082 488 8582
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* History Section */}
        <motion.section className="about__history" variants={fadeInUp}>
          <h2 className="about__section-title">Our Story</h2>
          <div className="about__history-content">
            <motion.div className="about__history-text" variants={fadeInLeft}>
              <p>
                New Beginnings Christian Family Church (NBCFC) is a vibrant congregation located in Boksburg, South Africa. 
                We are a church family committed to helping people encounter God, live in freedom, discover their purpose, 
                and make a difference in their communities and beyond.
              </p>
              <p>
                Our journey has been marked by God's faithfulness and the dedication of our members to serve our community. 
                We offer multiple Sunday services at 8:30 AM, 10:30 AM, and 5:00 PM, with online services available via 
                YouTube and Facebook Live. Through our Next Steps program, small groups, NBCFC Kids, 418 Youth ministry, 
                and various outreach initiatives, we continue to make a positive impact in Boksburg and beyond.
              </p>
              <p>
                Located at 5 Huckleberry Road, Freeway Park, Boksburg, we welcome everyone to join us in experiencing 
                an EPIC encounter with God every Sunday.
              </p>
            </motion.div>
            <motion.div className="about__history-stats" variants={fadeInRight}>
              <div className="about__stat">
                <h3>3</h3>
                <p>Sunday Services</p>
              </div>
              <div className="about__stat">
                <h3>4</h3>
                <p>Next Steps</p>
              </div>
              <div className="about__stat">
                <h3>2</h3>
                <p>Online Services</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section className="about__cta" variants={fadeInUp}>
          <h2 className="about__cta-title">Join Our Dream Team</h2>
          <p className="about__cta-description">
            We'd love to have you be part of our family. Join us for one of our Sunday services at 8:30 AM, 10:30 AM, 
            or 5:00 PM. You can also join us online via YouTube and Facebook Live at 10:30 AM and 5:00 PM (CAT). 
            Start your journey with our Next Steps program or connect with one of our small groups.
          </p>
          <div className="about__cta-buttons">
            <motion.a 
              href="/visit" 
              className="about__cta-button about__cta-button--primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Visit This Sunday
            </motion.a>
            <motion.a 
              href="/next-steps" 
              className="about__cta-button about__cta-button--secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Next Steps
            </motion.a>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}

export default About;
