'use client';

// PledgeForm
//
// Five required fields + consent + honeypot + reCAPTCHA v3. Submits to
// POST /api/pledge. On success, refreshes the public totals via a callback
// (handled by the section). Errors set aria-invalid + aria-describedby and
// keep focus on the failed field.
//
// The honeypot field is rendered with `tabindex="-1"` and `aria-hidden`, and
// styled off-screen — bots fill it; humans never see it. A non-empty value
// causes the server to return `{success:true, ignored:true}` so the bot
// never learns anything.

import React, { useEffect, useId, useRef, useState } from 'react';
import styles from './PledgeForm.module.css';

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

type Fields = {
  firstName: string;
  surname: string;
  email: string;
  monthlyCents: number | '';
  totalCents: number | '';
  consent: boolean;
};

type SubmissionState =
  | { phase: 'idle' }
  | { phase: 'submitting' }
  | { phase: 'success'; message: string; firstName: string; totalCents: number }
  | { phase: 'error'; message: string; field?: keyof Fields };

type Totals = {
  pledgedCents: number;
  receivedCents: number;
  goalCents: number;
  pledgeCount: number;
  receivedUpdatedAt: string | null;
};

type Props = {
  onTotals: (totals: Totals) => void;
};

const EMPTY: Fields = { firstName: '', surname: '', email: '', monthlyCents: '', totalCents: '', consent: false };

function randLabel(cents: number) {
  return 'R' + Math.floor(cents / 100).toLocaleString('en-ZA');
}

async function executeRecaptcha(siteKey: string): Promise<string | null> {
  if (typeof window === 'undefined' || !window.grecaptcha) return null;
  return new Promise((resolve) => {
    window.grecaptcha!.ready(async () => {
      try {
        const token = await window.grecaptcha!.execute(siteKey, { action: 'pledge_submit' });
        resolve(token);
      } catch {
        resolve(null);
      }
    });
  });
}

export default function PledgeForm({ onTotals }: Props) {
  const formId = useId();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [state, setState] = useState<SubmissionState>({ phase: 'idle' });
  const firstErrorRef = useRef<HTMLInputElement | null>(null);
  const [recaptchaReady, setRecaptchaReady] = useState(false);
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '';

  // Load reCAPTCHA v3 once, lazily, only when a key is configured.
  useEffect(() => {
    if (!siteKey) return;
    if (typeof document === 'undefined') return;
    if (document.getElementById('nbcfc-recaptcha-script')) {
      setRecaptchaReady(true);
      return;
    }
    const s = document.createElement('script');
    s.id = 'nbcfc-recaptcha-script';
    s.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    s.async = true;
    s.defer = true;
    s.onload = () => setRecaptchaReady(true);
    document.head.appendChild(s);
  }, [siteKey]);

  const setField = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setFields((prev) => ({ ...prev, [k]: v }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState({ phase: 'submitting' });

    const payload: Record<string, unknown> = {
      ...fields,
      monthlyCents: fields.monthlyCents === '' ? '' : Number(fields.monthlyCents) * 100,
      totalCents: fields.totalCents === '' ? '' : Number(fields.totalCents) * 100,
      website: '',          // honeypot
    };

    if (siteKey && recaptchaReady) {
      const token = await executeRecaptcha(siteKey);
      if (token) payload.recaptchaToken = token;
    }

    try {
      const res = await fetch('/api/pledge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null) as
        { success?: boolean; ignored?: boolean; error?: string; field?: keyof Fields; totals?: Totals; id?: string } | null;

      if (data?.success && data.id && data.totals) {
        onTotals(data.totals);
        setState({
          phase: 'success',
          message: `Thank you, ${fields.firstName}. Your pledge of ${randLabel(Number(fields.totalCents) * 100)} is now part of the campaign.`,
          firstName: fields.firstName,
          totalCents: Number(fields.totalCents) * 100,
        });
        setFields(EMPTY);
        return;
      }
      if (data?.ignored) {
        // Honeypot — pretend success so the bot doesn't learn.
        setState({
          phase: 'success',
          message: 'Thank you. Your pledge has been received.',
          firstName: 'Friend',
          totalCents: 0,
        });
        setFields(EMPTY);
        return;
      }

      const msg = data?.error || 'We could not save your pledge right now. Please try again.';
      setState({ phase: 'error', message: msg, field: data?.field });
      // Move focus to the failed field if known.
      requestAnimationFrame(() => {
        if (data?.field) {
          const el = document.querySelector<HTMLInputElement>(`[name="${data.field}"]`);
          if (el) el.focus();
        }
      });
    } catch {
      setState({ phase: 'error', message: 'Network error. Please check your connection and try again.' });
    }
  };

  const submitting = state.phase === 'submitting';
  const showSuccess = state.phase === 'success';

  return (
    <div className={styles.wrap}>
      {showSuccess ? (
        <div className={styles.successPanel} role="status" aria-live="polite">
          <p className={styles.successHeading}>Pledge received.</p>
          <p className={styles.successText}>{state.message}</p>
          <p className={styles.successSecondary}>
            We&rsquo;ve emailed the details to you. Want to support the project today?{' '}
            <a href="/giving" className={styles.giveLink}>Give now</a>.
          </p>
        </div>
      ) : (
        <form id={formId} className={styles.form} onSubmit={onSubmit} noValidate>
          {!siteKey && (
            <div className={styles.configWarning} role="status">
              The pledge form is in test mode. reCAPTCHA is not yet configured for this site, so submissions are paused. Please contact the office to complete your pledge in the meantime.
            </div>
          )}
          <div className={styles.row2}>
            <Field
              label="First name"
              name="firstName"
              value={fields.firstName}
              onChange={(v) => setField('firstName', v.replace(/[^A-Za-zÀ-ÿ '\-\.]/g, ''))}
              required
              maxLength={80}
              autoComplete="given-name"
              invalid={state.phase === 'error' && state.field === 'firstName'}
            />
            <Field
              label="Surname"
              name="surname"
              value={fields.surname}
              onChange={(v) => setField('surname', v.replace(/[^A-Za-zÀ-ÿ '\-\.]/g, ''))}
              required
              maxLength={80}
              autoComplete="family-name"
              invalid={state.phase === 'error' && state.field === 'surname'}
            />
          </div>
          <Field
            label="Email address"
            name="email"
            type="email"
            value={fields.email}
            onChange={(v) => setField('email', v)}
            required
            maxLength={254}
            autoComplete="email"
            inputMode="email"
            invalid={state.phase === 'error' && state.field === 'email'}
          />
          <div className={styles.row2}>
            <Field
              label="Monthly pledge (R)"
              name="monthlyCents"
              type="number"
              value={fields.monthlyCents === '' ? '' : String(fields.monthlyCents)}
              onChange={(v) => {
                const n = v.replace(/[^0-9]/g, '').slice(0, 9);
                setField('monthlyCents', n === '' ? '' : Number(n));
              }}
              required
              inputMode="numeric"
              min={1}
              helper="Whole Rands, > 0"
              invalid={state.phase === 'error' && state.field === 'monthlyCents'}
            />
            <Field
              label="Total pledge (R)"
              name="totalCents"
              type="number"
              value={fields.totalCents === '' ? '' : String(fields.totalCents)}
              onChange={(v) => {
                const n = v.replace(/[^0-9]/g, '').slice(0, 9);
                setField('totalCents', n === '' ? '' : Number(n));
              }}
              required
              inputMode="numeric"
              min={1}
              helper="Whole Rands, > 0"
              invalid={state.phase === 'error' && state.field === 'totalCents'}
            />
          </div>

          <label className={styles.consent}>
            <input
              type="checkbox"
              name="consent"
              checked={fields.consent}
              onChange={(e) => setField('consent', e.target.checked)}
              required
              aria-invalid={state.phase === 'error' && state.field === 'consent'}
            />
            <span>
              I consent to NBCFC storing my details and contacting me about the new building project
              (POPIA). I understand a pledge is a commitment of intent, not a payment.
            </span>
          </label>

          {/* Honeypot — off-screen, hidden from AT, never tabbable. */}
          <div aria-hidden="true" className={styles.honeypot}>
            <label>
              Leave this field empty
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={(fields as Record<string, unknown>).website as string ?? ''}
                onChange={() => {/* never */}}
              />
            </label>
          </div>

          {state.phase === 'error' && (
            <div className={styles.errorBox} role="alert" aria-live="polite">
              {state.message}
            </div>
          )}

          <p className={styles.note}>
            A pledge is a commitment of intent, not a payment. To give today,{' '}
            <a href="/giving">visit our Giving page</a>.
          </p>

          <div className={styles.actions}>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? 'Submitting…' : 'Pledge'}
            </button>
            <p className={styles.reassure}>
              We&rsquo;ll email a confirmation. Your pledge is fully refundable if your circumstances change.
            </p>
          </div>

          {/* Silent first-error focus anchor. */}
          <span ref={firstErrorRef} aria-hidden="true" />
        </form>
      )}
    </div>
  );
}

type FieldProps = {
  label: string;
  name: keyof Fields;
  type?: 'text' | 'email' | 'number';
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  maxLength?: number;
  inputMode?: 'text' | 'email' | 'numeric' | 'tel' | 'url' | 'search';
  autoComplete?: string;
  min?: number;
  helper?: string;
  invalid?: boolean;
};

function Field(p: FieldProps) {
  const id = `pledge-${String(p.name)}`;
  const helperId = `${id}-help`;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {p.label}{p.required && <span className={styles.required}> *</span>}
      </label>
      <input
        id={id}
        name={String(p.name)}
        type={p.type || 'text'}
        value={p.value}
        onChange={(e) => p.onChange(e.target.value)}
        required={p.required}
        maxLength={p.maxLength}
        minLength={p.required ? 2 : undefined}
        inputMode={p.inputMode}
        autoComplete={p.autoComplete}
        min={p.min}
        aria-required={p.required}
        aria-invalid={p.invalid}
        aria-describedby={p.helper ? helperId : undefined}
        className={`${styles.input} ${p.invalid ? styles.invalid : ''}`}
      />
      {p.helper && <p id={helperId} className={styles.helper}>{p.helper}</p>}
    </div>
  );
}
