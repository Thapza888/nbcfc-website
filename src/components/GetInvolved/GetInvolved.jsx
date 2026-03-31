'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './GetInvolved.css';

// Memoized Card Component for better performance
const ProgramCard = memo(function ProgramCard({ imageUrl, title, description, href, alt }) {
  return (
    <div className="get-involved__card">
      <Image
        src={imageUrl}
        alt={alt}
        className="get-involved__card-image"
        width={1200}
        height={800}
        sizes="(max-width: 768px) 100vw, 50vw"
        loading="lazy"
      />
      <h3 className="get-involved__card-title">{title}</h3>
      <p className="get-involved__card-description">{description}</p>
      <Link href={href} className="get-involved__card-link">
        Learn more
      </Link>
    </div>
  );
});

// Memoized Social Button Component
const SocialButton = memo(function SocialButton({ href, className, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`social-btn ${className}`}
    >
      {children}
    </a>
  );
});

function GetInvolved() {
  return (
    <section className="get-involved">
      <div className="get-involved__container container">
        <h2 className="get-involved__title">Next Gen Programs</h2>
        <p className="get-involved__subtitle">
          Discover programs designed to nurture and grow every member of your family.
        </p>

        <div className="get-involved__cards">
          <ProgramCard
            imageUrl="https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1200/v1756124306/1E6A9198_dpbrnd.webp"
            alt="NBCFC Kids ministry"
            title="NBCFC Kids"
            description="Discover programs designed to nurture and grow every member of your family, starting with our children's ministry."
            href="/kids"
          />
          <ProgramCard
            imageUrl="https://res.cloudinary.com/dzqygyvhx/image/upload/f_auto,q_auto,w_1200/v1773232878/518306714_1117486480404083_228670603915786544_n_fvmkgp.jpg"
            alt="418 Youth ministry"
            title="418 Youth"
            description="Our 418 Youth ministry creates an environment where young people can discover their identity in Christ."
            href="/youth"
          />
        </div>

        <div className="get-involved__cta">
          <h3 className="get-involved__cta-title">Follow Our Journey</h3>
          <p>Stay updated with our latest events, sermons, and community news.</p>

          <div className="social-media">
            <SocialButton
              href="https://www.instagram.com/Nbcfc/"
              className="instagram"
            >
              Follow on Instagram
            </SocialButton>
            <SocialButton
              href="https://www.facebook.com/nbcfccitychurch"
              className="facebook"
            >
              Follow on Facebook
            </SocialButton>
            <SocialButton
              href="https://www.youtube.com/@NBCFConline"
              className="youtube"
            >
              Follow on YouTube
            </SocialButton>
          </div>

          <div className="get-involved__stay-connected">
            <h4>Stay Connected</h4>
            <p>Questions? Reach out — our team is ready to help you get connected.</p>
            <Link href="/contact#contact-details" className="social-btn instagram">
              Stay Connected
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GetInvolved;
