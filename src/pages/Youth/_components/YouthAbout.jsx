'use client';

import { ABOUT_IMAGE, YOUTH_IMAGE_SIZES } from '../_constants';
import YouthFillImage from './YouthFillImage';

export default function YouthAbout() {
  return (
    <section id="about" className="youth-418__section youth-418__section--alt">
      <div className="youth-418__inner youth-418__about-grid">
        <div className="youth-418__about-photo reveal-up">
          <div className="youth-418__about-photo-frame">
            <YouthFillImage
              src={ABOUT_IMAGE}
              alt="418 Youth community"
              sizes={YOUTH_IMAGE_SIZES.about}
              quality={90}
              objectPosition="center 40%"
            />
          </div>
          <div className="youth-418__about-badge" aria-hidden="true">
            YOU
            <br />
            BELONG
            <br />
            HERE
          </div>
        </div>

        <div className="reveal-up">
          <p className="youth-418__eyebrow">Our Foundation</p>
          <h2 className="youth-418__title-xl">
            Rooted In <br />
            Luke 4:18
          </h2>
          <div className="youth-418__body-stack youth-418__lead" style={{ marginTop: '2rem' }}>
            <p>
              418 Youth is the youth ministry of NBCFC. We embrace Christ&apos;s mission to bring freedom and
              transformation. We create a safe, fun environment where teenagers can be themselves, ask big questions, and
              grow in their relationship with Jesus.
            </p>
            <p>
              Whether you&apos;re new to faith or have been following Jesus for years, you belong here. We worship, study
              the Bible, hang out, and do life together — so you never have to walk alone.
            </p>
          </div>

          <blockquote className="youth-418__quote">
            <p>
              &ldquo;The Spirit of the Lord is upon me, because he has anointed me to proclaim good news... to set at
              liberty those who are oppressed.&rdquo;
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
