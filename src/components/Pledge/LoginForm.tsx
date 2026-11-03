'use client';

// LoginForm — email + password.
//
// This replaced the magic-link form. A password is submitted in a normal POST
// and the session cookie comes back on that same response, so nothing depends
// on an emailed URL surviving a mail scanner or on a SameSite=Strict cookie
// surviving a cross-site navigation. Those two things are exactly what broke
// the previous flow.
//
// The endpoint returns one message for both a wrong address and a wrong
// password, so this form never learns which was wrong and neither can a user.
//
// On success we do a full navigation rather than a client-side route change:
// the cookie is HttpOnly and was just set by this response, and a hard
// navigation guarantees the server sees it on the next request.

import React, { useId, useState } from 'react';
import styles from './LoginForm.module.css';

type Props = {
  configured: boolean;
  initialMessage: string | null;
};

type Phase =
  | { phase: 'idle' }
  | { phase: 'submitting' }
  | { phase: 'error'; message: string };

export default function LoginForm({ configured, initialMessage }: Props) {
  const uid = useId();
  const emailId = `${uid}-email`;
  const passwordId = `${uid}-password`;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [state, setState] = useState<Phase>(
    initialMessage ? { phase: 'error', message: initialMessage } : { phase: 'idle' }
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.phase === 'submitting') return;
    setState({ phase: 'submitting' });

    try {
      const res = await fetch('/api/admin/auth/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string }
        | null;

      if (res.ok && data?.success) {
        // Clear the password from memory before leaving the page.
        setPassword('');
        window.location.assign('/admin/pledge');
        return;
      }

      setState({
        phase: 'error',
        message: data?.error || 'Could not sign in. Please try again.',
      });
      setPassword('');
    } catch {
      setState({ phase: 'error', message: 'Network error. Please try again.' });
    }
  };

  const busy = state.phase === 'submitting';
  const hasError = state.phase === 'error';

  return (
    <div className={styles.shell}>
      <div className={styles.card}>
        <h1 className={styles.title}>NBCFC admin sign in</h1>
        <p className={styles.intro}>
          Sign in with your admin email address and password.
        </p>

        {!configured ? (
          <div className={`${styles.notice} ${styles.noticeDanger}`} role="alert">
            Admin sign-in is not configured. Set{' '}
            <code className={styles.code}>ADMIN_PASSWORD_HASHES</code> and{' '}
            <code className={styles.code}>SESSION_SECRET</code> in the environment.
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor={emailId}>
                  Admin email
                </label>
                <input
                  id={emailId}
                  className={styles.input}
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  disabled={busy}
                  aria-invalid={hasError || undefined}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={passwordId}>
                  Password
                </label>
                <div className={styles.inputWrap}>
                  <input
                    id={passwordId}
                    className={styles.input}
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    disabled={busy}
                    aria-invalid={hasError || undefined}
                  />
                  <button
                    type="button"
                    className={styles.toggle}
                    onClick={() => setShowPassword((v) => !v)}
                    aria-pressed={showPassword}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    disabled={busy}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
            </div>

            {hasError && (
              <div className={`${styles.notice} ${styles.noticeDanger} ${styles.error}`} role="alert">
                {state.message}
              </div>
            )}

            <button type="submit" className={styles.submit} disabled={busy} aria-busy={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
