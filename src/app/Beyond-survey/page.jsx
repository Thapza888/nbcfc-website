"use client";

import React, { useState } from 'react';
import '../../pages/SeriesDiscussionsSurvey/SeriesDiscussionsSurvey.css';
import Protected from '../../pages/SeriesDiscussionsSurvey/Protected';

const RATING_OPTIONS = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

const RATING_AREAS = [
  { key: 'ratingWorship', label: 'Worship Experience' },
  { key: 'ratingAtmosphere', label: 'Conference Atmosphere' },
  { key: 'ratingFriendliness', label: 'Friendliness of the Team' },
  { key: 'ratingCleanliness', label: 'Cleanliness of Facilities' },
  { key: 'ratingAudioVisual', label: 'Audio & Visual Experience' },
];

const initialState = {
  attendedConference: '',
  sessionsAttended: '',
  overallRating: '',
  inviteLikelihood: '',
  mostImpactedSession: '',
  ratingWorship: '',
  ratingAtmosphere: '',
  ratingFriendliness: '',
  ratingCleanliness: '',
  ratingAudioVisual: '',
  infoCommunicated: '',
  improvements: '',
  speakersTopics: '',
  website: '',
};

const CLOSING_MESSAGE =
  'Thank you for taking the time to share your thoughts. Your feedback will help us continue pursuing excellence as we create environments where people can encounter Jesus, grow in their faith, and build meaningful community. We look forward to seeing you at next year\'s conference!';

function RatingTable({ form, onChange }) {
  return (
    <div className="series-survey-rating-wrap">
      <table className="series-survey-rating-table">
        <thead>
          <tr>
            <th scope="col">Area</th>
            {RATING_OPTIONS.map((option) => (
              <th key={option} scope="col">{option}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RATING_AREAS.map(({ key, label }) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              {RATING_OPTIONS.map((option) => (
                <td key={option}>
                  <label className="series-survey-rating-cell">
                    <span className="sr-only">{label} — {option}</span>
                    <input
                      type="radio"
                      name={key}
                      value={option}
                      checked={form[key] === option}
                      onChange={onChange}
                      required={form.attendedConference === 'Yes'}
                    />
                  </label>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/survey-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, surveyType: 'beyond-conference' }),
      });
      const result = await res.json();

      if (res.ok && result.success) {
        setSubmitted(true);
      } else {
        setError(result.error || 'Failed to send. Please try again.');
      }
    } catch {
      setError('Failed to send. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const attended = form.attendedConference === 'Yes';
  const declined = form.attendedConference === 'No';

  return (
    <Protected>
      <div className="series-survey-root">
        <div className="series-survey-container">
          <div className="series-survey-panel">
          {submitted ? (
            <div className="series-survey-thankyou">
              <div className="series-survey-thankyou-icon" aria-hidden="true">✓</div>
              <h2>{declined ? 'Thank You' : 'We Received Your Feedback'}</h2>
              <p>{declined ? 'Thank you for your answer.' : CLOSING_MESSAGE}</p>
            </div>
          ) : (
            <>
              <header className="series-survey-hero">
                <span className="series-survey-eyebrow">Beyond Conference 2026</span>
                <h1 className="series-survey-title">
                  <span className="series-survey-title-main">Beyond</span>
                  <span className="series-survey-title-sub">Feedback Survey</span>
                </h1>
                <p className="series-survey-desc">
                  Thank you for being part of <strong>Beyond Conference</strong>. Your honest feedback
                  helps us keep building nights of worship, teaching, and community that truly serve
                  our NBCFC family.
                </p>
                <div className="series-survey-meta">
                  <span>~5 minutes</span>
                </div>
              </header>

              <form className="series-survey-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  autoComplete="off"
                  tabIndex={-1}
                  aria-hidden="true"
                  style={{ display: 'none' }}
                />

                {/* Q1 */}
                <div className="series-survey-qblock">
                  <label>1. Did you attend Beyond Conference?</label>
                  <div className="series-survey-options series-survey-options--inline">
                    <label>
                      <input
                        type="radio"
                        name="attendedConference"
                        value="Yes"
                        checked={form.attendedConference === 'Yes'}
                        onChange={handleChange}
                        required
                      />
                      Yes
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="attendedConference"
                        value="No"
                        checked={form.attendedConference === 'No'}
                        onChange={handleChange}
                        required
                      />
                      No
                    </label>
                  </div>
                </div>

                {declined && (
                  <div className="series-survey-qblock">
                    <p>Thank you for your answer.</p>
                    <div className="series-survey-submit">
                      <button type="submit" disabled={submitting}>
                        {submitting ? 'Submitting…' : 'Submit'}
                      </button>
                    </div>
                  </div>
                )}

                {attended && (
                  <>
                    {/* Q2 */}
                    <div className="series-survey-qblock">
                      <label>2. Did you attend:</label>
                      <div className="series-survey-options">
                        {[
                          'Every session',
                          'Most sessions',
                          'Only one or two sessions',
                          'I watched online only',
                        ].map((option) => (
                          <label key={option}>
                            <input
                              type="radio"
                              name="sessionsAttended"
                              value={option}
                              checked={form.sessionsAttended === option}
                              onChange={handleChange}
                              required
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Q3 */}
                    <div className="series-survey-qblock">
                      <label>3. Overall, how would you rate this year&apos;s conference?</label>
                      <div className="series-survey-options">
                        {[
                          { value: '1', label: '1 – Poor' },
                          { value: '2', label: '2 – Fair' },
                          { value: '3', label: '3 – Good' },
                          { value: '4', label: '4 – Very Good' },
                          { value: '5', label: '5 – Excellent' },
                        ].map(({ value, label }) => (
                          <label key={value}>
                            <input
                              type="radio"
                              name="overallRating"
                              value={value}
                              checked={form.overallRating === value}
                              onChange={handleChange}
                              required
                            />
                            {label}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Q4 */}
                    <div className="series-survey-qblock">
                      <label htmlFor="inviteLikelihood">4. How likely are you to invite someone else next year?</label>
                      <p className="series-survey-helper">Scale of 1–10</p>
                      <div className="series-survey-scale" role="group" aria-label="Likelihood to invite someone next year">
                        {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((value) => (
                          <label key={value} className="series-survey-scale-btn">
                            <input
                              type="radio"
                              name="inviteLikelihood"
                              value={value}
                              checked={form.inviteLikelihood === value}
                              onChange={handleChange}
                              required
                            />
                            <span>{value}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Q5 */}
                    <div className="series-survey-qblock">
                      <label htmlFor="mostImpactedSession">5. Which session impacted you the most?</label>
                      <input
                        id="mostImpactedSession"
                        type="text"
                        name="mostImpactedSession"
                        value={form.mostImpactedSession}
                        onChange={handleChange}
                        className="series-survey-input"
                        placeholder="Your answer…"
                        required
                      />
                    </div>

                    {/* Q6 */}
                    <div className="series-survey-qblock">
                      <label>6. Please rate the following:</label>
                      <RatingTable form={form} onChange={handleChange} />
                    </div>

                    {/* Q7 */}
                    <div className="series-survey-qblock">
                      <label>7. Was all the information you needed communicated clearly?</label>
                      <div className="series-survey-options series-survey-options--inline">
                        {['Yes', 'Mostly', 'No'].map((option) => (
                          <label key={option}>
                            <input
                              type="radio"
                              name="infoCommunicated"
                              value={option}
                              checked={form.infoCommunicated === option}
                              onChange={handleChange}
                              required
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Q8 */}
                    <div className="series-survey-qblock">
                      <label htmlFor="improvements">8. What could we improve for next year&apos;s conference?</label>
                      <textarea
                        id="improvements"
                        name="improvements"
                        value={form.improvements}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Your answer…"
                        required
                      />
                    </div>

                    {/* Q9 */}
                    <div className="series-survey-qblock">
                      <label htmlFor="speakersTopics">9. Are there any speakers or topics you&apos;d love to hear next year?</label>
                      <textarea
                        id="speakersTopics"
                        name="speakersTopics"
                        value={form.speakersTopics}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Your answer…"
                        required
                      />
                    </div>

                    <div className="series-survey-submit">
                      <button type="submit" disabled={submitting}>
                        {submitting ? 'Submitting…' : 'Submit Feedback'}
                      </button>
                    </div>
                  </>
                )}

                {error && <div className="series-survey-error">{error}</div>}
              </form>
            </>
          )}
          </div>
        </div>
      </div>
    </Protected>
  );
}
