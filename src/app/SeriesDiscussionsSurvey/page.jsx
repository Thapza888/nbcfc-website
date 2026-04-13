"use client";
import React, { useState } from 'react';


import '../../pages/SeriesDiscussionsSurvey/SeriesDiscussionsSurvey.css';
import Protected from '../../pages/SeriesDiscussionsSurvey/Protected';

const initialState = {
    years: '',
    attendedMarch: '',
    enjoyedSeries: '',
    helpful: '',
    enjoyMost: '',
    clear: '',
    improve: '',
    preferSeries: '',
    topics: '',
    recommend: '',
    website: '',
};


export default function Page() {
    const [form, setForm] = useState(initialState);
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            const res = await fetch('/api/survey-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const result = await res.json();
            if (res.ok && result.success) {
                setSubmitted(true);
            } else {
                setError(result.error || 'Failed to send. Please try again.');
            }
        } catch (err) {
            setError('Failed to send. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Protected>
            <div className="series-survey-root">
                <div className="series-survey-container">
                    <h1 className="series-survey-title">Series Discussions Survey</h1>
                    <p className="series-survey-desc">We value your feedback! Please take a moment to share your thoughts about our recent Easter sermon series, Who Is This Man?.</p>
                    {submitted ? (
                        <div className="series-survey-thankyou">Thank you for your feedback! 🙏</div>
                    ) : (
                        <form className="series-survey-form" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="website"
                                value={form.website}
                                onChange={handleChange}
                                autoComplete="off"
                                tabIndex={-1}
                                aria-hidden="true"
                                style={{ display: 'none' }}
                            />
                            {/* Q1 */}
                            <div className="series-survey-qblock">
                                <label>How long have you been a part of our church?</label>
                                <div className="series-survey-options">
                                    <label><input type="radio" name="years" value="I am brand new" checked={form.years === 'I am brand new'} onChange={handleChange} /> I am brand new</label>
                                    <label><input type="radio" name="years" value="1-5 Years" checked={form.years === '1-5 Years'} onChange={handleChange} /> 1-5 Years</label>
                                    <label><input type="radio" name="years" value="5-10 Years" checked={form.years === '5-10 Years'} onChange={handleChange} /> 5-10 Years</label>
                                    <label><input type="radio" name="years" value="Longer than 10 years" checked={form.years === 'Longer than 10 years'} onChange={handleChange} /> Longer than 10 years</label>
                                </div>
                            </div>
                            {/* Q2 */}
                            <div className="series-survey-qblock">
                                <label>Did you attend one of our church services in March?</label>
                                <div className="series-survey-options">
                                    <label><input type="radio" name="attendedMarch" value="Yes" checked={form.attendedMarch === 'Yes'} onChange={handleChange} /> Yes</label>
                                    <label><input type="radio" name="attendedMarch" value="No" checked={form.attendedMarch === 'No'} onChange={handleChange} /> No</label>
                                </div>
                            </div>
                            {/* If attendedMarch is No, show early exit */}
                            {form.attendedMarch === 'No' ? (
                                <div className="series-survey-qblock">
                                    <p>Thank you for your response! We invite you to join us for an upcoming Sunday service.</p>
                                    <div className="series-survey-submit">
                                        <button type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit Response'}</button>
                                        <a href="/visit" className="series-survey-visit-btn">Visit Us</a>
                                    </div>
                                </div>
                            ) : null}
                            {/* If attendedMarch is Yes, show the rest of the survey */}
                            {form.attendedMarch === 'Yes' && (
                                <>
                                    {/* Q3 */}
                                    <div className="series-survey-qblock">
                                        <label>Did you enjoy the recent sermon series, Who Is This Man?</label>
                                        <div className="series-survey-options">
                                            <label><input type="radio" name="enjoyedSeries" value="Yes, it was good" checked={form.enjoyedSeries === 'Yes, it was good'} onChange={handleChange} /> Yes, it was good</label>
                                            <label><input type="radio" name="enjoyedSeries" value="It was okay" checked={form.enjoyedSeries === 'It was okay'} onChange={handleChange} /> It was okay</label>
                                            <label><input type="radio" name="enjoyedSeries" value="Not really" checked={form.enjoyedSeries === 'Not really'} onChange={handleChange} /> Not really</label>
                                        </div>
                                    </div>
                                    {/* If Not really, skip to improvement */}
                                    {form.enjoyedSeries !== 'Not really' && (
                                        <>
                                            {/* Q4 */}
                                            <div className="series-survey-qblock">
                                                <label>Was this sermon series helpful to your relationship with God?</label>
                                                <div className="series-survey-options">
                                                    <label><input type="radio" name="helpful" value="Extremely helpful" checked={form.helpful === 'Extremely helpful'} onChange={handleChange} /> Extremely helpful</label>
                                                    <label><input type="radio" name="helpful" value="Helpful" checked={form.helpful === 'Helpful'} onChange={handleChange} /> Helpful</label>
                                                    <label><input type="radio" name="helpful" value="A little helpful" checked={form.helpful === 'A little helpful'} onChange={handleChange} /> A little helpful</label>
                                                    <label><input type="radio" name="helpful" value="Not helpful" checked={form.helpful === 'Not helpful'} onChange={handleChange} /> Not helpful</label>
                                                </div>
                                            </div>
                                            {/* Q5 removed per request */}
                                        </>
                                    )}
                                    {/* Q6 */}
                                    <div className="series-survey-qblock">
                                        <label>Did you feel the teaching was easy to understand and practical to apply?</label>
                                        <div className="series-survey-options">
                                            <label><input type="radio" name="clear" value="Yes, very clear and practical" checked={form.clear === 'Yes, very clear and practical'} onChange={handleChange} /> Yes, very clear and practical</label>
                                            <label><input type="radio" name="clear" value="Mostly clear" checked={form.clear === 'Mostly clear'} onChange={handleChange} /> Mostly clear</label>
                                            <label><input type="radio" name="clear" value="Somewhat unclear" checked={form.clear === 'Somewhat unclear'} onChange={handleChange} /> Somewhat unclear</label>
                                            <label><input type="radio" name="clear" value="Not clear" checked={form.clear === 'Not clear'} onChange={handleChange} /> Not clear</label>
                                        </div>
                                    </div>
                                    {/* Q7 */}
                                    <div className="series-survey-qblock">
                                        <label>What can we improve or do better in future sermon series?</label>
                                        <textarea name="improve" value={form.improve} onChange={handleChange} rows={2} placeholder="Your answer..." />
                                    </div>
                                    {/* Q8 */}
                                    <div className="series-survey-qblock">
                                        <label>Do you enjoy having sermon series on Sundays?</label>
                                        <div className="series-survey-options">
                                            <label><input type="radio" name="preferSeries" value="Yes, I prefer sermon series" checked={form.preferSeries === 'Yes, I prefer sermon series'} onChange={handleChange} /> Yes, I prefer sermon series</label>
                                            <label><input type="radio" name="preferSeries" value="I enjoy both series and stand-alone messages" checked={form.preferSeries === 'I enjoy both series and stand-alone messages'} onChange={handleChange} /> I enjoy both series and stand-alone messages</label>
                                            <label><input type="radio" name="preferSeries" value="I prefer stand-alone messages" checked={form.preferSeries === 'I prefer stand-alone messages'} onChange={handleChange} /> I prefer stand-alone messages</label>
                                        </div>
                                    </div>
                                    {/* Q9 */}
                                    <div className="series-survey-qblock">
                                        <label>What topics or sermon series would you love to hear about on a Sunday in the future?</label>
                                        <textarea name="topics" value={form.topics} onChange={handleChange} rows={2} placeholder="Your answer..." />
                                    </div>
                                    {/* Q10 */}
                                    <div className="series-survey-qblock">
                                        <label>Would you recommend a series like this to a friend, partner or family member?</label>
                                        <div className="series-survey-options">
                                            <label><input type="radio" name="recommend" value="Definitely" checked={form.recommend === 'Definitely'} onChange={handleChange} /> Definitely</label>
                                            <label><input type="radio" name="recommend" value="Maybe" checked={form.recommend === 'Maybe'} onChange={handleChange} /> Maybe</label>
                                            <label><input type="radio" name="recommend" value="Not sure" checked={form.recommend === 'Not sure'} onChange={handleChange} /> Not sure</label>
                                            <label><input type="radio" name="recommend" value="No" checked={form.recommend === 'No'} onChange={handleChange} /> No</label>
                                        </div>
                                    </div>
                                    <div className="series-survey-submit">
                                        <button type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</button>
                                    </div>
                                </>
                            )}
                            {error && <div style={{ color: '#c62828', marginTop: 12, fontWeight: 600 }}>{error}</div>}
                            {/* If attendedMarch is No, don't show the rest */}
                            {form.attendedMarch === 'No' && null}
                            {/* Only show submit button at the end for full survey */}
                        </form>
                    )}
                </div>
            </div>
        </Protected>
    );
}
