'use client';

import { BookOpen } from 'lucide-react';
import { EXPERIENCE_COMMUNITY_IMAGE, EXPERIENCE_WORSHIP_IMAGE, YOUTH_IMAGE_SIZES } from './constants';
import YouthFillImage from './YouthFillImage';

export default function YouthExperience() {
  return (
    <section id="experience" className="youth-418__section youth-418__section--elevated">
      <div className="youth-418__inner">
        <h2 className="youth-418__title-xl youth-418__title-center reveal-up">The Experience</h2>

        <div className="youth-418__bento">
          <div
            className="youth-418__bento-tile youth-418__bento-tile--large reveal-up"
            style={{ transitionDelay: '100ms' }}
          >
            <div className="youth-418__bento-media">
              <YouthFillImage
                src={EXPERIENCE_WORSHIP_IMAGE}
                alt="418 Youth worship and fun"
                sizes={YOUTH_IMAGE_SIZES.bentoLarge}
                quality={90}
                objectPosition="center 30%"
              />
            </div>
            <div className="youth-418__bento-overlay" aria-hidden="true" />
            <div className="youth-418__bento-content">
              <span className="youth-418__bento-tag">Fridays 7PM</span>
              <h3>Worship &amp; Fun</h3>
              <p>
                Music, games, crazy events, and nights you&apos;ll actually want to be at. No sign-up required — just
                show up.
              </p>
            </div>
          </div>

          <div
            className="youth-418__bento-tile youth-418__bento-tile--fit reveal-up"
            style={{ transitionDelay: '200ms' }}
          >
            <div className="youth-418__bento-media youth-418__bento-media--contain">
              <YouthFillImage
                src={EXPERIENCE_COMMUNITY_IMAGE}
                alt="418 Youth community"
                sizes={YOUTH_IMAGE_SIZES.bentoSmall}
                quality={90}
                objectFit="contain"
              />
            </div>
            <div className="youth-418__bento-overlay" aria-hidden="true" />
            <div className="youth-418__bento-content">
              <h3>Community</h3>
              <p>Real friendships and a crew that has your back.</p>
            </div>
          </div>

          <div className="youth-418__bento-growth reveal-up" style={{ transitionDelay: '300ms' }}>
            <div className="youth-418__bento-icon">
              <BookOpen aria-hidden="true" />
            </div>
            <div>
              <h3>Growth</h3>
              <p>
                Bible-based teaching and raw, honest discussions that meet you exactly where you are.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
