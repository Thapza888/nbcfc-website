import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Payment Successful • NBCFC',
    description: 'Thank you for your generous gift to NBCFC.',
};

export default function PaymentReturnPage() {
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
                border: '2px solid #22c55e',
                borderRadius: '1rem',
                padding: '3rem 2.5rem',
                maxWidth: '520px',
                width: '100%',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}>
                {/* Success icon */}
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: '#22c55e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    fontSize: '2.5rem',
                    boxShadow: '0 8px 24px rgba(34,197,94,0.35)',
                }}>
                    ✓
                </div>

                <h1 style={{
                    color: '#22c55e',
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    marginBottom: '0.75rem',
                    lineHeight: 1.2,
                }}>
                    Payment Successful!
                </h1>

                <p style={{
                    color: 'var(--text-secondary, #94a3b8)',
                    fontSize: '1.05rem',
                    lineHeight: 1.7,
                    marginBottom: '0.5rem',
                }}>
                    Thank you for your generous gift to <strong style={{ color: 'var(--text-primary, #f1f5f9)' }}>New Beginnings Christian Family Church</strong>.
                </p>

                <p style={{
                    color: 'var(--text-secondary, #94a3b8)',
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    marginBottom: '2rem',
                }}>
                    Your giving makes a difference. A confirmation receipt will be sent to your email address.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link
                        href="/"
                        style={{
                            background: '#22c55e',
                            color: '#fff',
                            padding: '0.75rem 1.75rem',
                            borderRadius: 'var(--radius-control)',
                            fontWeight: 700,
                            textDecoration: 'none',
                            fontSize: '0.95rem',
                            boxShadow: '0 4px 0 #16a34a',
                            display: 'inline-block',
                        }}
                    >
                        Back to Home
                    </Link>
                    <Link
                        href="/giving"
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
                        Give Again
                    </Link>
                </div>
            </div>
        </div>
    );
}
