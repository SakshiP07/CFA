import React from 'react';
import './Feedback.css';

const Feedback = () => {
    const [submitted, setSubmitted] = React.useState(false);
    const [feedback, setFeedback] = React.useState('');

    const handleSubmit = () => {
        if (!feedback.trim()) return;
        setSubmitted(true);
        // Here you would normally send data to backend
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h1>Feedback</h1>
            {submitted ? (
                <div style={{
                    padding: '2rem',
                    backgroundColor: '#d1fae5',
                    borderRadius: '8px',
                    textAlign: 'center',
                    color: '#065f46',
                    marginTop: '2rem'
                }}>
                    <h3>Thank you for your feedback!</h3>
                    <p>We appreciate your input and will use it to improve ConveneNow.</p>
                </div>
            ) : (
                <>
                    <p>We value your feedback! Please let us know how we can improve.</p>
                    <textarea
                        style={{ width: '100%', height: '150px', padding: '1rem', marginTop: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}
                        placeholder="Type your feedback here..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                    />
                    <button
                        onClick={handleSubmit}
                        style={{ marginTop: '1rem', padding: '0.75rem 1.5rem', backgroundColor: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                    >
                        Submit Feedback
                    </button>
                </>
            )}

            <div className="feedback-reviews-section">
                <h2>What others are saying</h2>
                <div className="feedback-grid">
                    <div className="feedback-card">
                        <p className="feedback-text">"This conference app is a game changer! Navigation is so smooth."</p>
                        <p className="feedback-author">- Alex D.</p>
                    </div>
                    <div className="feedback-card">
                        <p className="feedback-text">"Loved the video recap feature. Helping me catch up on sessions I missed."</p>
                        <p className="feedback-author">- Sarah M.</p>
                    </div>
                    <div className="feedback-card">
                        <p className="feedback-text">"The new dark mode is sleek and very easy on the eyes."</p>
                        <p className="feedback-author">- Jordan K.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Feedback;
