import React, { useState } from 'react';

const PASSWORD = 'NBCFC17';

export default function SeriesDiscussionsSurveyProtected({ children }) {
    const [entered, setEntered] = useState(false);
    const [input, setInput] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input === PASSWORD) {
            setEntered(true);
            setError('');
        } else {
            setError('Incorrect password.');
        }
    };

    if (entered) return children;

    return (
        <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-primary, #181c1f)' }}>
            <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.04)', padding: 32, borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }}>
                <h2 style={{ textAlign: 'center', marginBottom: 18 }}>Protected Page</h2>
                <input
                    type="password"
                    placeholder="Enter password"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    style={{ padding: 12, borderRadius: 8, border: '1px solid #ccc', width: 220, marginBottom: 12 }}
                />
                <button type="submit" style={{ padding: '10px 24px', borderRadius: 8, background: '#458787', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer', marginLeft: 8 }}>
                    Enter
                </button>
                {error && <div style={{ color: 'red', marginTop: 10, textAlign: 'center' }}>{error}</div>}
            </form>
        </div>
    );
}
