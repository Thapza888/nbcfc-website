// Programmer by Thapza
import React from 'react';
import { motion } from 'framer-motion';
import PastorCard from './PastorCard';

const pastorsData = [
  {
    id: 'senior-pastor',
    name: 'Dr Nicky van der Westhuizen',
    title: '',
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1751183610/1E6A0774_czd4eo.jpg',
    description: 'With over 26 years of dedicated ministry, Dr Nicky brings powerful teachings, a healing ministry, and an unquenchable passion for revival. His commitment to spreading the gospel has touched countless lives.',
    highlights: [
      'Founded Supernatural Ministry International in 2020',
      'Dedicated to empowering lives in the Supernatural',
      '26+ years in full-time ministry',
    ],
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/psnicky/', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/nickyvanderwesthuizen_/', label: 'Instagram' },
      { platform: 'youtube', url: 'https://www.youtube.com/@NickyvanderWesthuizen', label: 'YouTube' },
    ],
  },
  {
    id: 'associate-pastor',
    name: 'Ps Lillian van der Westhuizen',
    title: '',
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1751108480/1E6A1663_lqpgqb.jpg',
    description: 'Ps Lillian is passionate about women\'s empowerment and leads the Heartbeat Woman ministry. Her compassionate leadership and deep spiritual insight have been instrumental in building a nurturing NBCFC family.',
    highlights: [
      'Leads Heartbeat Woman ministry',
      'Specializes in women\'s empowerment',
      'Dynamic leadership with deep spiritual insight',
    ],
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/pslillian', label: 'Facebook' },
      { platform: 'instagram', url: 'https://www.instagram.com/lilly_gracewest/', label: 'Instagram' },
    ],
  },
  {
    id: 'ceo',
    name: 'Nicky van der Westhuizen',
    title: '',
    image: 'https://res.cloudinary.com/dzqygyvhx/image/upload/v1751108353/1E6A1823_e56asl.jpg',
    description: 'Leading with vision and excellence in operations and strategy, supporting the church\'s mission to Encounter God, Live in Freedom, Discover Purpose and Make a Difference.',
    highlights: [
      'Strategic leadership and operations',
      'Committed to bringing heaven down to earth',
    ],
    socials: [],
  },
];

const PastorSection = () => (
  <section id="pastors" className="pastor-section" aria-labelledby="pastors-heading">
    <h2 id="pastors-heading" className="pastor-section__title--sr-only">Our Pastors</h2>
    <div className="pastor-section__container">
      <div className="pastor-section__cards">
        {pastorsData.map((pastor, index) => (
          <PastorCard
            key={pastor.id}
            pastor={pastor}
            index={index}
            isReversed={index % 2 !== 0}
          />
        ))}
      </div>

      <motion.div
        className="pastor-section__quote"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <blockquote className="pastor-section__quote-text">
          &ldquo;Together, we are dedicated to spreading the gospel and empowering believers globally through dynamic leadership and deep spiritual insight.&rdquo;
        </blockquote>
        <cite className="pastor-section__quote-author">
          — Dr Nicky & Ps Lillian
        </cite>
      </motion.div>
    </div>
  </section>
);

export default PastorSection;
