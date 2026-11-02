'use client';

// LoginForm — email-only. Submits to /api/admin/auth/request. Identical
// response shape whether the email is allowed or not, so the form always
// shows the same confirmation copy.

import React, { useState } from 'react';

type Props = {
  configured: boolean;
  initialMessage: string | null;
};

export default function LoginForm({ configured, initialMessage }: Props) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<{ phase: 'idle' } | { phase: 'sending' } | { phase: 'sent' } | { phase: 'error'; message: string }>(
    initialMessage ? { phase: 'error', message: initialMessage } : { phase: 'idle' }
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState({ phase: 'sending' });
    try {
      const url = new URL('/api/admin/auth/request', window.location.origin);
      url.searchParams.set('email', email.trim());
      const res = await fetch(url.toString(), { method: 'GET' });
      const data = await res.json().catch(() => null) as { success?: boolean; sent?: boolean; error?: string } | null;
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
    <div style={{ width: 'min(440px, calc(100% - 2rem))', margin: '6rem auto' }}>
      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: 20,
          padding: 'clamp(1.5rem, 3vw, 2rem)',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display, Montserrat, system-ui)',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            margin: '0 0 0.5rem 0',
          }}
        >
          NBCFC admin sign in
        </h1>
        <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.5rem 0', lineHeight: 1.6, fontSize: '0.9375rem' }}>
          Enter your admin email. If it&rsquo;s recognised, you&rsquo;ll receive a single-use sign-in link.
        </p>

        {!configured ? (
          <div
            style={{
              background: 'rgba(199, 84, 80, 0.10)',
              border: '1px solid #c75450',
              color: '#c75450',
              borderRadius: 4,
              padding: '0.75rem 1rem',
              fontSize: '0.9375rem',
            }}
          >
            Admin login is not configured. Set <code>ADMIN_EMAILS</code> and <code>SESSION_SECRET</code> in environment variables.
          </div>
        ) : state.phase === 'sent' ? (
          <div
            style={{
              background: 'rgba(93, 156, 126, 0.18)',
              border: '1px solid var(--nbcfc-secondary)',
              color: 'var(--nbcfc-secondary)',
              borderRadius: 4,
              padding: '0.75rem 1rem',
              fontSize: '0.9375rem',
              lineHeight: 1.5,
            }}
            role="status"
            aria-live="polite"
          >
            If your email is registered as admin, a sign-in link is on its way. The link expires in 15 minutes.
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <label
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-body, Poppins, system-ui)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                }}
              >
                Admin email
              </span>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                style={{
                  fontSize: '1rem',
                  padding: '12px',
                  background: 'var(--input-bg)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--input-border)',
                  borderRadius: 4,
                }}
              />
            </label>
            {state.phase === 'error' && (
              <div
                style={{
                  marginTop: 12,
                  background: 'rgba(199, 84, 80, 0.10)',
                  border: '1px solid #c75450',
                  color: '#c75450',
                  borderRadius: 4,
                  padding: '0.75rem 1rem',
                  fontSize: '0.875rem',
                }}
                role="alert"
              >
                {state.message}
              </div>
            )}
            <button
              type="submit"
              disabled={state.phase === 'sending'}
              aria-busy={state.phase === 'sending'}
              style={{
                marginTop: 16,
                fontFamily: 'var(--font-display, Montserrat, system-ui)',
                fontWeight: 700,
                fontSize: '1rem',
                height: 48,
                borderRadius: 999,
                padding: '0 1.5rem',
                background: 'var(--nbcfc-primary-dim, #3a6f6f)',
                color: 'var(--nbcfc-on-primary, #fff)',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
              }}
            >
              {state.phase === 'sending' ? 'Sending link…' : 'Send sign-in link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
