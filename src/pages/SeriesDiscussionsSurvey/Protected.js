'use client';

import React, { useEffect, useState } from 'react';
import {
  isBeyondSurveyOpen,
  BEYOND_SURVEY_OPEN_LABEL,
} from '../../lib/beyondSurveySchedule';

export default function BeyondSurveyProtected({ children }) {
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isBeyondSurveyOpen()) {
      return;
    }

    fetch('/api/beyond-survey-preview', {
      method: 'GET',
      credentials: 'same-origin',
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error('Not authorized');
        }
        const json = await res.json();
        if (json.success) {
          setAuthorized(true);
        }
      })
      .catch(() => {
        setAuthorized(false);
      });
  }, []);

  if (isBeyondSurveyOpen() || authorized) {
    return <>{children}</>;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/beyond-survey-preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setAuthorized(true);
        setPassword('');
        return;
      }

      setError(json.error || 'Incorrect password. Please try again.');
    } catch {
      setError('Unable to verify password. Please try again.');
    }
  };

  return (
    <div className="series-survey-root">
      <div className="series-survey-container">
        <div className="series-survey-panel">
          <div className="series-survey-blocked-notification">
            <div className="notification-icon">⊗</div>
            <h2>Beyond Conference Survey Not Yet Open</h2>
            <p>
              Thank you for your interest! The feedback survey will open on{' '}
              <strong>{BEYOND_SURVEY_OPEN_LABEL}</strong>, after the final evening of Beyond Conference.
            </p>
            <p>
              If you are an admin or preview user, enter the preview password below to access the survey.
            </p>
            <form onSubmit={handleSubmit} className="series-survey-password-form">
              <label htmlFor="beyond-survey-password">Preview Password</label>
              <input
                id="beyond-survey-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
              />
              <div className="series-survey-submit">
                <button type="submit">Unlock Survey</button>
              </div>
              {error && <div className="series-survey-error">{error}</div>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
