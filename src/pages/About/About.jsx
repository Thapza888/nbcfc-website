// Programmer by Thapza
'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeInLeft, fadeInRight } from '../../components/Animations/Animations';
import './About.css';

function About() {
  const culturePillars = [
    {
      title: "Love God",
      description: "We serve out of love, not duty. When you know God loves you no matter what, you'll serve Him out of love.",
      icon: "❤️",
      verse: "Deut 6:5"
    },
    {
      title: "Love People",
      description: "All people are loved by Jesus. We make no apologies for being focused on reaching those far away from God.",
      icon: "🤝",
      verse: "1 Peter 4:8"
    },
    {
      title: "Pursue Excellence",
      description: "We always do the best with what we have. We're on time, engaged, and prepared. We don't do things halfway.",
      icon: "⭐",
      verse: "Daniel 6:3"
    },
    {
      title: "Choose Joy",
      description: "Joy is a choice in our lives. We refuse to be governed by situations, storms, and feelings.",
      icon: "😊",
      verse: "Phil 4:4"
    },
    {
      title: "Strive for Innovation",
      description: "We believe in approaching problems with innovative solutions and are always committed to improving processes.",
      icon: "💡",
      verse: "Romans 12:2"
    },
    {
      title: "Empower Others",
      description: "It's not just about getting the job done; it's about involving as many people as you can. Leaders who attract leaders.",
      icon: "🚀",
      verse: "Exodus 18:17-18"
    }
  ];

  const leadership = [
    {
      name: "Pastor John Smith",
      role: "Senior Pastor",
      image: "https://res.cloudinary.com/dzqygyvhx/image/upload/v1751467275/1E6A4271_m6kodl.webp"
    },
    {
      name: "Pastor Sarah Johnson",
      role: "Associate Pastor",
      image: "https://res.cloudinary.com/dzqygyvhx/image/upload/v1751467275/1E6A4271_m6kodl.webp"
    },
    {
      name: "Pastor Michael Davis",
      role: "Youth Pastor",
      image: "https://res.cloudinary.com/dzqygyvhx/image/upload/v1751467275/1E6A4271_m6kodl.webp"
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
        <motion.section className="about__hero" variants={fadeInUp}>
          <h1 className="about__title">About NBCFC</h1>
          <p className="about__subtitle">
            New Birth Christian Fellowship Church is a vibrant community dedicated to spreading God's love 
            and building meaningful relationships through faith, service, and fellowship.
          </p>
        </motion.section>

        {/* Mission Section */}
        <motion.section className="about__mission" variants={fadeInUp}>
          <div className="about__mission-content">
            <motion.div className="about__mission-text" variants={fadeInLeft}>
              <h2 className="about__section-title">Our Mission</h2>
              <p className="about__mission-description">
                <strong>TO ACTIVATE THIS GENERATION IN THE SUPERNATURAL POWER OF GOD.</strong>
              </p>
              <p className="about__mission-description">
                We believe that God wants every person who encounters Him to live in the freedom that Jesus paid for on the cross, 
                discover their unique God-given purpose, and make a difference in society! God does not save us only to get us 
                into heaven, but so we can bring heaven down to earth.
              </p>
              <p className="about__mission-description">
                Our purpose is strongly driven by the great commission that Jesus gave us in Matthew 28:16-20 - to go and make 
                disciples of all nations, baptizing them and teaching them to obey everything He commanded.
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
            {culturePillars.map((pillar, index) => (
              <motion.div 
                key={pillar.title}
                className="about__value-card"
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="about__value-icon">{pillar.icon}</div>
                <h3 className="about__value-title">{pillar.title}</h3>
                <p className="about__value-description">{pillar.description}</p>
                <p className="about__value-verse">"{pillar.verse}"</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Leadership Section */}
        <motion.section className="about__leadership" variants={fadeInUp}>
          <h2 className="about__section-title">Our Leadership Team</h2>
          <div className="about__leadership-grid">
            {leadership.map((leader, index) => (
              <motion.div 
                key={leader.name}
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

        {/* History Section */}
        <motion.section className="about__history" variants={fadeInUp}>
          <h2 className="about__section-title">Our Story</h2>
          <div className="about__history-content">
            <motion.div className="about__history-text" variants={fadeInLeft}>
              <p>
                Founded in 1995, NBCFC began as a small group of believers who wanted to create a church 
                that truly reflected the love and teachings of Jesus Christ. Over the years, we have grown 
                from a handful of members to a thriving community of over 500 active members.
              </p>
              <p>
                Our journey has been marked by God's faithfulness and the dedication of our members to serve 
                our community. We have established various ministries, outreach programs, and community 
                initiatives that continue to make a positive impact in our city.
              </p>
            </motion.div>
            <motion.div className="about__history-stats" variants={fadeInRight}>
              <div className="about__stat">
                <h3>500+</h3>
                <p>Active Members</p>
              </div>
              <div className="about__stat">
                <h3>25+</h3>
                <p>Years of Service</p>
              </div>
              <div className="about__stat">
                <h3>15+</h3>
                <p>Ministries</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section className="about__cta" variants={fadeInUp}>
          <h2 className="about__cta-title">Join Our Dream Team</h2>
          <p className="about__cta-description">
            We'd love to have you be part of our family. Come visit us this Sunday or join one of our small groups 
            and discover how you can make a difference in our community.
          </p>
          <div className="about__cta-buttons">
            <motion.a 
              href="/events" 
              className="about__cta-button about__cta-button--primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Visit This Sunday
            </motion.a>
            <motion.a 
              href="/groups" 
              className="about__cta-button about__cta-button--secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join a Small Group
            </motion.a>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}

export default About;
