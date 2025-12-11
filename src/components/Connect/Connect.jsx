import React from 'react';
import './Connect.css';

function Connect() {
  return (
    <section className="connect">
      <div className="connect-container">
        <div className="connect-content">
          <h2 className="connect-title" style={{color: 'var(--nbcfc-primary)'}}>New Sermon Series</h2>
          <p className="connect-subtitle">
            Experience powerful teaching and worship every weekend at NBCFC. Join us for an EPIC encounter with God.
          </p>
        </div>

        <div className="connect-banner">
          <div className="connect-banner-content">
            <div className="washed-text">
              <h1>NEW</h1>
              <p className="available-now" style={{color: 'var(--nbcfc-secondary)'}}>SERMON SERIES</p>
            </div>
            <div className="banner-description">
              <h3 className="sermon-title">Encounter God</h3>
              <p className="sermon-description">Experience powerful teaching and worship every weekend at NBCFC. Join us for an EPIC encounter with God.</p>
              <div className="sermon-actions">
                <a href="/sermons" className="sermon-btn primary">Watch Now</a>
                <a href="/events" className="sermon-btn secondary">Join This Sunday</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Connect;
