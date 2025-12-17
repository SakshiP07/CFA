import React from 'react';
import './Help.css';

const Help = () => {
    const faqs = [
        {
            question: "How do I edit my profile?",
            answer: "Go to your Profile page and click the 'Edit Profile' button. You can update your bio, contact info, and usage details."
        },
        {
            question: "Can I switch to dark mode?",
            answer: "Yes! Go to Settings in the sidebar menu and toggle 'Dark Mode' on or off."
        },
        {
            question: "Where can I find my schedule?",
            answer: "Your personalized schedule is available in the 'Schedule' tab. You can also view the full event agenda there."
        },
        {
            question: "How do I contact support?",
            answer: "If you need further assistance, you can use the contact button below or email us directly."
        }
    ];

    return (
        <div className="help-page">
            <header className="help-header">
                <h1>Help & Support</h1>
                <p>Find answers to common questions or get in touch with our team.</p>
            </header>

            <div className="help-search-container">
                <input type="text" placeholder="Search for help articles..." className="help-search-input" />
            </div>

            <section className="faq-section">
                {faqs.map((faq, index) => (
                    <div className="faq-card" key={index}>
                        <h3>{faq.question}</h3>
                        <p>{faq.answer}</p>
                    </div>
                ))}
            </section>

            <section className="contact-section">
                <h2>Still need help?</h2>
                <p>Our support team is available 24/7 to assist you with any issues regarding the conference or current app.</p>
                <a href="mailto:support@convene-now.com" className="contact-btn">
                    Contact Support
                </a>
            </section>
        </div>
    );
};

export default Help;
