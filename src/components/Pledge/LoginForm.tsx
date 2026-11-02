'use client';

// LoginForm — email only. Posts to /api/admin/auth/request.
//
// The response is identical whether or not the address is on the allow-list, so
// the form always shows the same confirmation copy and the endpoint never
// becomes an oracle for who has admin access.

import React, { useState } from 'react';
import styles from './LoginForm.module.css';

type Props = {
  configured: boolean;
  initialMessage: string | null;
};

type Phase =
  | { phase: 'idle' }
  | { phase: 'sending' }
  | { phase: 'sent' }
  | { phase: 'error'; message: string };

export default function LoginForm({ configured, initialMessage }: Props) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<Phase>(
    initialMessage ? { phase: 'error', message: initialMessage } : { phase: 'idle' }
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState({ phase: 'sending' });
    try {
      const url = new URL('/api/admin/auth/request', window.location.origin);
      url.searchParams.set('email', email.trim());
      const res = await fetch(url.toString(), { method: 'GET', cache: 'no-store' });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string }
        | null;
      if (res.ok && data?.success) {
        setState({ phase: 'sent' });
      } else {
        setState({ phase: 'error', message: data?.error || 'Could not sign in. Please try again.' });
      }
    } catch {
      setState({ phase: 'error', message: 'Network error. Please try again.' });
    }
  };

  return (
    <div className={styles.shell}>
      <div className={styles.card}>
        <h1 className={styles.title}>NBCFC admin sign in</h1>
        <p className={styles.intro}>
          Enter your admin email. If it&rsquo;s recognised, you&rsquo;ll receive a single-use
          sign-in link that expires in 15 minutes.
        </p>

        {!configured ? (
          <div className={`${styles.notice} ${styles.noticeDanger}`} role="alert">
            Admin login is not configured. Set <code className={styles.code}>ADMIN_EMAILS</code> and{' '}
            <code className={styles.code}>SESSION_SECRET</code> in the environment.
          </div>
        ) : state.phase === 'sent' ? (
          <div className={`${styles.notice} ${styles.noticeSuccess}`} role="status" aria-live="polite">
            If that address is registered as admin, a sign-in link is on its way. The link is
            single-use and expires in 15 minutes.
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <label className={styles.field}>
              <span className={styles.label}>Admin email</span>
              <input
                className={styles.input}
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                aria-label="Admin email"
              />
            </label>

            {state.phase === 'error' && (
              <div className={`${styles.notice} ${styles.noticeDanger} ${styles.error}`} role="alert">
                {state.message}
              </div>
            )}

            <button
              type="submit"
              className={styles.submit}
              disabled={state.phase === 'sending'}
              aria-busy={state.phase === 'sending'}
            >
              {state.phase === 'sending' ? 'Sending link…' : 'Send sign-in link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
