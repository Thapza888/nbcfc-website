'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './NewBelieversGate.css';

export default function NewBelieversGate() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/new-believers-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        window.location.reload();
        return;
      }

      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Incorrect password. Please try again.');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="newbelievers-gate">
      <div className="newbelievers-gate__card">
        <span className="newbelievers-gate__eyebrow">NBCFC</span>
        <h1 className="newbelievers-gate__title">New Believers</h1>
        <p className="newbelievers-gate__text">
          This page is for our church team and invited guests. Enter the password to continue.
        </p>

        <form className="newbelievers-gate__form" onSubmit={handleSubmit}>
          <label className="newbelievers-gate__label" htmlFor="newbelievers-password">
            Password
          </label>
          <input
            id="newbelievers-password"
            type="password"
            className="newbelievers-gate__input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            disabled={loading}
          />
          {error ? (
            <p className="newbelievers-gate__error" role="alert">
              {error}
            </p>
          ) : null}
          <button type="submit" className="newbelievers-gate__submit" disabled={loading}>
            {loading ? 'Checking…' : 'Enter'}
          </button>
        </form>

        <Link href="/" className="newbelievers-gate__home">
          Back to home
        </Link>
      </div>
    </div>
  );
}
