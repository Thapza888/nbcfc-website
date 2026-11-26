'use client';

// PledgeForm
//
// Five required fields + consent + honeypot. Submits to POST /api/pledge. On
// success, refreshes the public totals via a callback (handled by the section).
// Errors set aria-invalid + aria-describedby and keep focus on the failed field.
//
// There is no CAPTCHA. Spam control is the honeypot below, a same-origin check,
// per-IP and per-email rate limits on the server, and a duplicate window that
// stops a double-tap from counting twice.
//
// The honeypot field is rendered with `tabindex="-1"` and `aria-hidden`, and
// styled off-screen — bots fill it; humans never see it. A non-empty value
// causes the server to return `{success:true, ignored:true}` so the bot
// never learns anything.

import React, { useId, useRef, useState } from 'react';
import { formatRand } from '../../lib/pledge/format';
import type { CampaignProject } from '../../lib/pledge/campaign';
import styles from './PledgeForm.module.css';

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
  | { phase: 'error'; message: string; field?: keyof Fields | 'project' };

type Totals = {
  pledgedCents: number;
  receivedCents: number;
  goalCents: number;
  pledgeCount: number;
  receivedUpdatedAt: string | null;
};

type Props = {
  onTotals: (totals: Totals) => void;
  /**
   * The campaign's projects. When present the pledge must name one, and a
   * selector is rendered above the amounts. The section inside
   * `/new-building-project` passes nothing and behaves exactly as before.
   */
  projects?: CampaignProject[];
  /** Controlled selection. The pledge page owns it so a card can set it. */
  project?: string;
  onProjectChange?: (id: string) => void;
};

const EMPTY: Fields = { firstName: '', surname: '', email: '', monthlyCents: '', totalCents: '', consent: false };

export default function PledgeForm({ onTotals, projects, project, onProjectChange }: Props) {
  const formId = useId();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [state, setState] = useState<SubmissionState>({ phase: 'idle' });
  const firstErrorRef = useRef<HTMLInputElement | null>(null);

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
      ...(projects && projects.length > 0 ? { project } : {}),
      website: '',          // honeypot
    };

    try {
      const res = await fetch('/api/pledge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null) as
        { success?: boolean; ignored?: boolean; duplicate?: boolean; error?: string; field?: keyof Fields | 'project'; totals?: Totals; id?: string } | null;

      // `duplicate` means the server recognised a second press of the same
      // pledge inside its dedupe window: still a success, counted once.
      if (data?.success && data.id && data.totals) {
        const chosenProject = projects?.find((p) => p.id === project)?.name;
        onTotals(data.totals);
        setState({
          phase: 'success',
          message:
            `Thank you, ${fields.firstName}. Your pledge of ${formatRand(Number(fields.totalCents) * 100)}` +
            (chosenProject ? ` towards ${chosenProject}` : '') +
            ' is now part of the campaign.' +
            (data.duplicate ? ' You had already submitted this same pledge, so it is counted once.' : ''),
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
          {projects && projects.length > 0 && (
            <fieldset
              className={styles.projectFieldset}
              aria-invalid={state.phase === 'error' && state.field === 'project' ? true : undefined}
            >
              <legend className={styles.label}>
                Project<span className={styles.required}> *</span>
              </legend>
              <div className={styles.projectOptions}>
                {projects.map((p) => (
                  <label
                    key={p.id}
                    className={`${styles.projectOption}${project === p.id ? ` ${styles.projectOptionOn}` : ''}`}
                  >
                    <input
                      type="radio"
                      name="project"
                      value={p.id}
                      checked={project === p.id}
                      onChange={() => onProjectChange?.(p.id)}
                      className={styles.projectRadio}
                    />
                    <span className={styles.projectText}>
                      <span className={styles.projectIndex} aria-hidden="true">{p.index}</span>
                      <span className={styles.projectName}>{p.name}</span>
                    </span>
                    <span className={styles.projectTarget}>{formatRand(p.targetCents)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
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
