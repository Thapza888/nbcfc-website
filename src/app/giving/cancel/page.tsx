import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Payment Cancelled • NBCFC',
    description: 'Your payment was cancelled. Return to giving anytime.',
};

export default function PaymentCancelPage() {
    return (
        <div style={{
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '3rem 1.5rem',
            background: 'var(--bg-primary, #0f172a)',
        }}>
            <div style={{
                background: 'var(--bg-secondary, #1e293b)',
                border: '2px solid #f59e0b',
                borderRadius: '1rem',
                padding: '3rem 2.5rem',
                maxWidth: '520px',
                width: '100%',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}>
                {/* Cancel icon */}
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: '#f59e0b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    fontSize: '2.5rem',
                    boxShadow: '0 8px 24px rgba(245,158,11,0.35)',
                }}>
                    ✕
                </div>

                <h1 style={{
                    color: '#f59e0b',
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    marginBottom: '0.75rem',
                    lineHeight: 1.2,
                }}>
                    Payment Cancelled
                </h1>

                <p style={{
                    color: 'var(--text-secondary, #94a3b8)',
                    fontSize: '1.05rem',
                    lineHeight: 1.7,
                    marginBottom: '0.5rem',
                }}>
                    Your payment was cancelled and <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>no charge</strong> was made to your account.
                </p>

                <p style={{
                    color: 'var(--text-secondary, #94a3b8)',
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    marginBottom: '2rem',
                }}>
                    If this was a mistake, you can return to the giving page and try again anytime. Your generosity matters.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link
                        href="/giving"
                        style={{
                            background: '#f59e0b',
                            color: '#fff',
                            padding: '0.75rem 1.75rem',
                            borderRadius: 'var(--radius-control)',
                            fontWeight: 700,
                            textDecoration: 'none',
                            fontSize: '0.95rem',
                            boxShadow: '0 4px 0 #d97706',
                            display: 'inline-block',
                        }}
                    >
                        Try Again
                    </Link>
                    <Link
                        href="/"
                        style={{
                            background: 'transparent',
                            color: 'var(--text-secondary, #94a3b8)',
                            padding: '0.75rem 1.75rem',
                            borderRadius: 'var(--radius-control)',
                            fontWeight: 600,
                            textDecoration: 'none',
                            fontSize: '0.95rem',
                            border: '2px solid var(--border-color, #334155)',
                            display: 'inline-block',
                        }}
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
