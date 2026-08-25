'use client';

import React, { useState } from 'react';
import '../../pages/SeriesDiscussionsSurvey/SeriesDiscussionsSurvey.css';
import KidsChurchSurveyProtected from '../../pages/KidsChurchSurvey/Protected';

/* ═══════ NBCFC Brand Overrides ═══════
   Replaces Beyond Conference yellow/charcoal theme with
   NBCFC teal (#458787) + green (#5d9c7e) + dark teal (#3a6f6f) */
const NBCFC_STYLE = `
  .kids-church-survey.series-survey-root {
    --beyond-yellow: #458787;
    --beyond-yellow-dim: #3a6f6f;
    --beyond-teal: #5d9c7e;
    --beyond-teal-glow: rgba(69,135,135,0.35);
    --beyond-card-elevated: rgba(14,16,15,0.94);
    --beyond-border-accent: rgba(69,135,135,0.28);
  }
  .kids-church-survey.series-survey-root::after {
    background:
      radial-gradient(680px 420px at 92% 6%, rgba(69,135,135,0.09), transparent 58%),
      radial-gradient(560px 380px at 4% 88%, rgba(93,156,126,0.14), transparent 55%);
  }
  .kids-church-survey .series-survey-container {
    background: linear-gradient(135deg, rgba(69,135,135,0.42) 0%, rgba(255,255,255,0.06) 42%, rgba(93,156,126,0.32) 100%);
    box-shadow: 0 32px 80px rgba(0,0,0,0.55), 0 0 48px rgba(69,135,135,0.06);
  }
  .kids-church-survey .series-survey-eyebrow {
    background: rgba(69,135,135,0.08);
    border-color: rgba(69,135,135,0.22);
    color: #5d9c7e;
  }
  .kids-church-survey .series-survey-eyebrow::before {
    background: #5d9c7e;
    box-shadow: 0 0 10px rgba(93,156,126,0.65);
  }
  .kids-church-survey .series-survey-title-main {
    color: #458787;
    text-shadow: 0 0 40px rgba(69,135,135,0.22);
  }
  .kids-church-survey .series-survey-qblock::before {
    background: linear-gradient(180deg, #458787, #5d9c7e);
  }
  .kids-church-survey .series-survey-options label:hover {
    border-color: rgba(69,135,135,0.4);
    background: rgba(69,135,135,0.06);
  }
  .kids-church-survey .series-survey-options label:has(input:checked) {
    border-color: #458787;
    background: rgba(69,135,135,0.12);
    box-shadow: 0 0 0 1px rgba(69,135,135,0.14), inset 0 0 24px rgba(69,135,135,0.05);
  }
  .kids-church-survey .series-survey-options input[type="radio"] {
    accent-color: #458787;
  }
  .kids-church-survey .series-survey-qblock textarea:focus,
  .kids-church-survey .series-survey-input:focus {
    border-color: rgba(69,135,135,0.5);
    box-shadow: 0 0 0 3px rgba(69,135,135,0.15);
  }
  .kids-church-survey .series-survey-submit button {
    background: linear-gradient(135deg, #458787, #5d9c7e);
    color: #fff;
  }
  .kids-church-survey .series-survey-submit button:hover {
    opacity: 0.92;
    transform: translateY(-1px);
  }
  .kids-church-survey .series-survey-submit button:disabled {
    background: rgba(69,135,135,0.3);
    color: rgba(255,255,255,0.5);
  }
  .kids-church-survey .series-survey-scale-btn input:checked + span,
  .kids-church-survey .series-survey-scale-btn:has(input:checked) {
    border-color: #458787;
    background: rgba(69,135,135,0.15);
    color: #5d9c7e;
  }
  .kids-church-survey .series-survey-qblock:hover {
    border-color: rgba(69,135,135,0.2);
  }
  .kids-church-survey .series-survey-section-header h3 {
    color: #458787;
  }
  .kids-church-survey .series-survey-thankyou-icon {
    background: #458787;
  }
`;

/* ── Constants ── */

const INITIAL_FORM = {
  childAgeGroup: '',
  attendanceFrequency: '',
  enjoyAttending: null,
  talksAboutLearning: null,
  spiritualGrowth: null,
  feelsSafe: null,
  teamCommunication: null,
  doingWell: '',
  areasToImprove: '',
  futureTopics: '',
  parentSupport: '',
  wantsResources: '',
  resourceTypes: [],
  additionalComments: '',
  interestedInServing: '',
  overallRating: null,
};

/* ── Sub-components ── */

function LikertScale({ label, name, value, onChange, questionNumber }) {
  const options = [
    { val: 1, label: 'Strongly Disagree' },
    { val: 2, label: '' },
    { val: 3, label: '' },
    { val: 4, label: '' },
    { val: 5, label: 'Strongly Agree' },
  ];

  return (
    <div className="series-survey-qblock">
      <label>
        {questionNumber}. {label}
      </label>
      <div className="series-survey-scale">
        {options.map((opt) => (
          <label
            key={opt.val}
            className={`series-survey-scale-btn${value === opt.val ? ' series-survey-scale-btn--active' : ''}`}
            style={value === opt.val ? { borderColor: 'var(--beyond-yellow)', background: 'rgba(255,230,0,0.12)', color: 'var(--beyond-yellow)' } : {}}
          >
            <input
              type="radio"
              name={name}
              value={opt.val}
              checked={value === opt.val}
              onChange={() => onChange(opt.val)}
            />
            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{opt.val}</span>
          </label>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--beyond-soft)', padding: '0 0.2rem' }}>
        <span>Strongly Disagree</span>
        <span>Strongly Agree</span>
      </div>
    </div>
  );
}

function RatingScale({ label, name, value, onChange, lowLabel, highLabel }) {
  return (
    <div className="series-survey-qblock">
      <label>{label}</label>
      <div className="series-survey-scale">
        {[1, 2, 3, 4, 5].map((val) => (
          <label
            key={val}
            className={`series-survey-scale-btn${value === val ? ' series-survey-scale-btn--active' : ''}`}
            style={value === val ? { borderColor: 'var(--beyond-yellow)', background: 'rgba(255,230,0,0.12)', color: 'var(--beyond-yellow)' } : {}}
          >
            <input
              type="radio"
              name={name}
              value={val}
              checked={value === val}
              onChange={() => onChange(val)}
            />
            <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>{'★'.repeat(val)}{'☆'.repeat(5 - val)}</span>
          </label>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--beyond-soft)', padding: '0 0.2rem' }}>
        <span>1 = {lowLabel || 'Needs Significant Improvement'}</span>
        <span>5 = {highLabel || 'Excellent'}</span>
      </div>
    </div>
  );
}

function RadioGroup({ label, name, options, value, onChange }) {
  return (
    <div className="series-survey-qblock">
      <label>{label}</label>
      <div className="series-survey-options">
        {options.map((opt) => (
          <label key={opt}>
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

function CheckboxGroup({ label, options, selected, onChange }) {
  const toggle = (opt) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((s) => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  return (
    <div className="series-survey-qblock">
      <label>{label}</label>
      <div className="series-survey-options">
        {options.map((opt) => (
          <label key={opt}>
            <input
              type="checkbox"
              checked={selected.includes(opt)}
              onChange={() => toggle(opt)}
              style={{ accentColor: 'var(--beyond-yellow)' }}
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

function TextArea({ label, name, placeholder, value, onChange }) {
  return (
    <div className="series-survey-qblock">
      <label htmlFor={name}>{label}</label>
      <textarea
        id={name}
        name={name}
        rows={3}
        placeholder={placeholder || 'Type your answer...'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginTop: '2rem', marginBottom: '0.75rem' }}>
      <h3 style={{
        fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
        fontSize: '1.1rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--beyond-yellow)',
        margin: 0,
      }}>
        {title}
      </h3>
      {subtitle && (
        <p style={{ color: 'var(--beyond-soft)', fontSize: '0.85rem', margin: '0.35rem 0 0' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── Main survey component ── */

function KidsChurchSurveyForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [showResources, setShowResources] = useState(false);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/kids-church-survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Submission failed');
      }
      setSubmitted(true);
    } catch (err) {
      setError(String(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="series-survey-root kids-church-survey">
        <style dangerouslySetInnerHTML={{ __html: NBCFC_STYLE }} />
        <div className="series-survey-container">
          <div className="series-survey-panel">
            <div className="series-survey-thankyou">
              <div className="series-survey-thankyou-icon" aria-hidden="true" style={{ background: 'var(--beyond-teal)' }}>
                ✓
              </div>
              <h2 style={{ color: 'var(--beyond-yellow)', fontFamily: 'var(--font-bebas-neue), Bebas Neue, Impact, sans-serif', fontSize: '2.5rem', textTransform: 'uppercase' }}>
                Thank You!
              </h2>
              <p style={{ color: 'var(--beyond-muted)', maxWidth: '28rem', margin: '0.5rem auto', lineHeight: 1.6 }}>
                Your feedback has been submitted successfully. We are grateful for your partnership in raising the next generation of Christ-followers.
              </p>
              <p style={{ color: 'var(--beyond-soft)', fontSize: '0.9rem', marginTop: '1rem' }}>
                Every response helps us serve your family and our Kids Church better.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="series-survey-root kids-church-survey">
      <style dangerouslySetInnerHTML={{ __html: NBCFC_STYLE }} />
      <div className="series-survey-container">
        <div className="series-survey-panel">
          {/* Hero */}
          <div className="series-survey-hero">
            <div className="series-survey-eyebrow">NBCFC KIDS CHURCH</div>
            <h1 className="series-survey-title">
              <span className="series-survey-title-main">Parent Feedback</span>
              <span className="series-survey-title-sub">Kids Church Survey</span>
            </h1>
            <p className="series-survey-desc" style={{ marginTop: '0.75rem' }}>
              Thank you for partnering with us as we help children grow in their relationship with Jesus.
              Your feedback helps us improve and serve your family better.
            </p>
          </div>

          <form className="series-survey-form" onSubmit={handleSubmit}>
            {/* ═══════ SECTION 1: PARENT INFORMATION ═══════ */}
            <SectionHeader title="Parent Information" />

            <RadioGroup
              label="Child's Age Group"
              name="childAgeGroup"
              options={['Toddler', 'Preschool', 'Foundation Phase', 'Intermediate Phase', 'Teen/Youth']}
              value={form.childAgeGroup}
              onChange={(v) => update('childAgeGroup', v)}
            />

            <RadioGroup
              label="How often does your child attend Kids Church?"
              name="attendanceFrequency"
              options={['Weekly', 'Twice a month', 'Monthly', 'Occasionally']}
              value={form.attendanceFrequency}
              onChange={(v) => update('attendanceFrequency', v)}
            />

            {/* ═══════ SECTION 2: EXPERIENCE & IMPACT ═══════ */}
            <SectionHeader
              title="Experience & Impact"
              subtitle="Rate the following statements from 1 (Strongly Disagree) to 5 (Strongly Agree)"
            />

            <LikertScale
              questionNumber={1}
              label="My child enjoys attending Kids Church."
              name="enjoyAttending"
              value={form.enjoyAttending}
              onChange={(v) => update('enjoyAttending', v)}
            />
            <LikertScale
              questionNumber={2}
              label="My child talks about what they learned in Kids Church at home."
              name="talksAboutLearning"
              value={form.talksAboutLearning}
              onChange={(v) => update('talksAboutLearning', v)}
            />
            <LikertScale
              questionNumber={3}
              label="I can see spiritual growth in my child through their involvement in Kids Church."
              name="spiritualGrowth"
              value={form.spiritualGrowth}
              onChange={(v) => update('spiritualGrowth', v)}
            />
            <LikertScale
              questionNumber={4}
              label="My child feels safe and cared for in Kids Church."
              name="feelsSafe"
              value={form.feelsSafe}
              onChange={(v) => update('feelsSafe', v)}
            />
            <LikertScale
              questionNumber={5}
              label="Our Kids Church team communicates clearly and effectively with parents."
              name="teamCommunication"
              value={form.teamCommunication}
              onChange={(v) => update('teamCommunication', v)}
            />

            {/* ═══════ SECTION 3: MINISTRY EVALUATION ═══════ */}
            <SectionHeader title="Ministry Evaluation" />

            <TextArea
              label="What area of Kids Church do you think we do particularly well?"
              name="doingWell"
              placeholder="Share what's working well..."
              value={form.doingWell}
              onChange={(v) => update('doingWell', v)}
            />
            <TextArea
              label="Which areas would you like us to improve on?"
              name="areasToImprove"
              placeholder="Tell us what we could do better..."
              value={form.areasToImprove}
              onChange={(v) => update('areasToImprove', v)}
            />
            <TextArea
              label="What topics would you like us to teach or focus on in future lessons?"
              name="futureTopics"
              placeholder="Suggest topics for our teaching..."
              value={form.futureTopics}
              onChange={(v) => update('futureTopics', v)}
            />

            {/* ═══════ SECTION 4: PARENT PARTNERSHIP ═══════ */}
            <SectionHeader title="Parent Partnership" />

            <TextArea
              label="How can we better support you in helping your child grow spiritually?"
              name="parentSupport"
              placeholder="Share how we can partner better with you..."
              value={form.parentSupport}
              onChange={(v) => update('parentSupport', v)}
            />

            <RadioGroup
              label="Would you be interested in receiving additional faith-building resources for families?"
              name="wantsResources"
              options={['Yes', 'No']}
              value={form.wantsResources}
              onChange={(v) => {
                update('wantsResources', v);
                setShowResources(v === 'Yes');
                if (v === 'No') update('resourceTypes', []);
              }}
            />

            {showResources && (
              <CheckboxGroup
                label="What type of resources would be helpful?"
                options={['Family Devotions', 'Worship Resources', 'Parenting Guidance', 'Prayer Resources', 'Bible Activities']}
                selected={form.resourceTypes}
                onChange={(v) => update('resourceTypes', v)}
              />
            )}

            {/* ═══════ SECTION 5: FINAL THOUGHTS ═══════ */}
            <SectionHeader title="Final Thoughts" />

            <TextArea
              label="Is there anything else you would like our Kids Church team to know?"
              name="additionalComments"
              placeholder="Any other thoughts or feedback..."
              value={form.additionalComments}
              onChange={(v) => update('additionalComments', v)}
            />

            <RadioGroup
              label="Would you be interested in serving on our Kids Church Dream Team to make a difference in the lives of the next generation?"
              name="interestedInServing"
              options={['Yes', 'No']}
              value={form.interestedInServing}
              onChange={(v) => update('interestedInServing', v)}
            />

            <RatingScale
              label="Overall Rating of Our Kids Church Ministry"
              name="overallRating"
              value={form.overallRating}
              onChange={(v) => update('overallRating', v)}
              lowLabel="Needs Significant Improvement"
              highLabel="Excellent"
            />

            {/* Error message */}
            {error && (
              <div style={{
                padding: '0.85rem 1rem',
                borderRadius: '10px',
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#fca5a5',
                fontSize: '0.9rem',
                textAlign: 'center',
              }}>
                {error}
              </div>
            )}

            {/* Submit button */}
            <div className="series-survey-submit">
              <button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </div>
          </form>

          <p style={{
            textAlign: 'center',
            color: 'var(--beyond-soft)',
            fontSize: '0.8125rem',
            marginTop: '1.5rem',
          }}>
            Thank you for taking the time to provide feedback. We value your input and are honoured to partner
            with you in raising the next generation of Christ-followers.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function KidsChurchSurveyPage() {
  return (
    <KidsChurchSurveyProtected>
      <KidsChurchSurveyForm />
    </KidsChurchSurveyProtected>
  );
}
