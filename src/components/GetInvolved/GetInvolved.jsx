'use client';

import React from 'react';
import './GetInvolved.css';

function GetInvolved() {
  return (
    <section className="get-involved">
      <div className="get-involved__container container">
        <h2 className="get-involved__title" style={{color: 'var(--nbcfc-primary)'}}>Next Gen Programs</h2>
        <p className="get-involved__subtitle">Discover programs designed to nurture and grow every member of your family.</p>

        <div className="get-involved__cards">
          <div className="get-involved__card">
            <img src="https://res.cloudinary.com/dzqygyvhx/image/upload/v1756124306/1E6A9198_dpbrnd.webp" alt="NBCFC Kids" className="get-involved__card-image" />
            <h3 className="get-involved__card-title" style={{color: 'var(--nbcfc-primary)'}}>NBCFC Kids</h3>
            <p className="get-involved__card-description">
              Discover programs designed to nurture and grow every member of your family, starting with our children's ministry.
            </p>
            <a href="/kids" className="get-involved__card-link">Learn more &gt;</a>
          </div>
          <div className="get-involved__card">
            <img src="https://res.cloudinary.com/drto6ifro/image/upload/v1745498303/GetAttachmentThumbnail_1_rdpn51.webp" alt="Youth Ministry" className="get-involved__card-image" />
            <h3 className="get-involved__card-title" style={{color: 'var(--nbcfc-primary)'}}>418 Youth</h3>
            <p className="get-involved__card-description">
              Our 418 Youth ministry creates an environment where young people can discover their identity in Christ.
            </p>
            <a href="/youth" className="get-involved__card-link">Learn more &gt;</a>
          </div>
          <div className="get-involved__card">
            <img src="https://i.postimg.cc/kM8LhMzv/462363372-916810987138301-2659008846119291521-n.jpg" alt="Connect With Us" className="get-involved__card-image" />
            <h3 className="get-involved__card-title" style={{color: 'var(--nbcfc-primary)'}}>Stay Connected</h3>
            <p className="get-involved__card-description">Questions? Reach out — our team is ready to help you get connected.</p>
            <div className="get-involved__social-links">
              <a
                href="https://wa.me/"
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open WhatsApp chat"
              >WhatsApp</a>
              <a href="/chat" className="social-link" aria-label="Chat with Genesis Bot">Chat with Genesis Bot</a>
              <a href="/contact" className="social-link" aria-label="Contact the pastoral team">Pastoral Team</a>
            </div>
          </div>
        </div>

        <div className="get-involved__cta">
          <h3 style={{color: 'var(--nbcfc-primary)'}}>Follow Our Journey</h3>
          <p>Stay updated with our latest events, sermons, and community news.</p>
          <div className="social-media">
            <a href="#" className="social-btn instagram">Follow on Instagram</a>
            <a href="#" className="social-btn facebook">Follow on Facebook</a>
            <a href="https://www.youtube.com/@NBCFConline" className="social-btn youtube">Follow on YouTube</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GetInvolved;
