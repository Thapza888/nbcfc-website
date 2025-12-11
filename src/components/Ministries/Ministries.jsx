'use client';

import React from 'react';
import './Ministries.css';

function Ministries() {
  const ministries = [
    {
      id: 1,
      title: "Dream Team",
      description: "Serve others and make a difference in our community through various ministries.",
      color: "nbcfc-gradient-1",
      link: "Join Dream Team"
    },
    {
      id: 2,
      title: "NBCFC Cares",
      description: "Serve our community and make a difference through outreach programs.",
      color: "nbcfc-gradient-2",
      link: "Learn More"
    },
    {
      id: 3,
      title: "Supernatural Bible Institute",
      description: "Deepen your understanding of God's Word through our Bible institute.",
      color: "nbcfc-gradient-3",
      link: "Enroll Now"
    },
    {
      id: 4,
      title: "Give",
      description: "Support our mission and help us reach more people with the love of God.",
      color: "nbcfc-gradient-4",
      link: "Give Now"
    },
    {
      id: 5,
      title: "Request Prayer",
      description: "Submit your prayer requests and let our community intercede for your needs.",
      color: "nbcfc-gradient-5",
      link: "Submit Request"
    },
    {
      id: 6,
      title: "View Disclaimer PDF",
      description: "Access our disclaimer and privacy policy documents for event attendance and data protection.",
      color: "nbcfc-gradient-6",
      link: "View PDF"
    }
  ];

  return (
    <section className="ministries">
      <div className="ministries-container">
        <div className="ministries-header">
          <h2 className="ministries-title" style={{color: 'var(--nbcfc-primary)'}}>Get Involved</h2>
          <p className="ministries-subtitle">
            Discover ways to connect, serve, and grow with NBCFC. From ministry opportunities to important resources.
          </p>
        </div>

        <div className="ministries-grid">
          {ministries.map((ministry) => (
            <a
              key={ministry.id}
              href="#"
              className={`ministry-card ${ministry.color}`}
              aria-label={`${ministry.title} — ${ministry.description}`}
            >
              <div className="ministry-content">
                <h3 className="ministry-title">{ministry.title}</h3>
                <p className="ministry-description">{ministry.description}</p>
                <span className="ministry-link" aria-hidden="true">{ministry.link}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Ministries;
