import React from 'react';
import Link from 'next/link';
import '../../pages/SeriesDiscussionsSurvey/SeriesDiscussionsSurvey.css';
import Protected from '../../pages/SeriesDiscussionsSurvey/Protected';

export default function Page() {
  return (
    <Protected>
      <div className="series-survey-root">
        <div className="series-survey-container">
          <div className="series-survey-panel">
            <div className="series-survey-thankyou">
              <div className="series-survey-thankyou-icon" aria-hidden="true" style={{ background: '#6b7280' }}>✕</div>
              <h2>Survey Closed</h2>
              <p>
                Thank you for your interest in the Beyond Conference feedback survey.
                The survey period has now closed. We appreciate everyone who took the time
                to share their thoughts — your input helps us keep building meaningful
                experiences for our NBCFC family.
              </p>
              <p style={{ marginTop: '1.5rem' }}>
                Stay connected for updates on future events.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <Link
                  href="/events"
                  className="series-survey-submit"
                  style={{ display: 'inline-block', textDecoration: 'none' }}
                >
                  <span style={{
                    display: 'inline-flex',
                    padding: '0.85rem 2rem',
                    borderRadius: '999px',
                    background: '#314866',
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}>
                    Browse Events
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Protected>
  );
}
