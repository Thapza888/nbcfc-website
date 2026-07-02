'use client';

import Image from 'next/image';
import { pastorPhotoAlt } from '../../lib/image-alt';
import { LEADERS_IMAGE, YOUTH_IMAGE_SIZES } from './constants';

export default function YouthLeadership() {
  return (
    <section
      id="leadership"
      className="youth-418__section youth-418__section--elevated"
      aria-labelledby="youth-leadership-heading"
    >
      <div className="youth-418__inner youth-418__leadership-row reveal-up">
        <div className="youth-418__leadership-copy">
          <h2 id="youth-leadership-heading" className="youth-418__title-lg">
            Led By The Best
          </h2>
          <p className="youth-418__lead" style={{ marginTop: '1rem' }}>
            Under the leadership of{' '}
            <span className="youth-418__highlight">Ps Tshepiso &amp; Khanyi Malahlela</span>, 418 Youth is committed to
            seeing the next generation activated in the supernatural power of God.
          </p>
        </div>
        <div className="youth-418__leadership-aside">
          <div className="youth-418__leadership-label">
            <p className="youth-418__leadership-name">Ps Tshepiso &amp; Khanyi</p>
            <p className="youth-418__leadership-role">418 Youth Pastors</p>
          </div>
          <div className="youth-418__avatar">
            <Image
              src={LEADERS_IMAGE}
              alt={`${pastorPhotoAlt('Ps Tshepiso Malahlela')} and ${pastorPhotoAlt('Ps Khanyi Malahlela')} — 418 Youth pastors`}
              width={320}
              height={320}
              quality={92}
              sizes={YOUTH_IMAGE_SIZES.avatar}
              className="youth-418__avatar-img"
              style={{ objectPosition: 'center 20%' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
