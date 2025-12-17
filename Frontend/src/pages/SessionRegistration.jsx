import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TicketModal from '../components/TicketModal';
import Toast from '../components/Toast';
import '../components/TicketModal.css';
import './SessionRegistration.css';

const SessionRegistration = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [session, setSession] = useState(null);
    const [createdSessionData, setCreatedSessionData] = useState(null);
    const [toast, setToast] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        // 1. Load User Profile Pre-fill
        const userProfile = JSON.parse(localStorage.getItem('user_profile'));
        if (userProfile) {
            setFormData({ name: userProfile.name || '', email: userProfile.email || '' });
        }

        // 2. Hardcoded Sessions - need to match Home.jsx IDs exactly for mock data flow
        // The user is clicking from Home, which has IDs 1, 2, 3...
        // We should ideally fetch this from backend or a shared config, but sticking to previous pattern:
        const sessions = [
            { id: 1, title: 'The Future of Web Development', speaker: 'Alex Johnson', time: '10:00 AM - 11:00 AM', room: 'Grand Ballroom A', attendees: 120 },
            { id: 2, title: 'AI and Machine Learning Trends', speaker: 'Sarah Chen', time: '11:30 AM - 12:30 PM', room: 'Conference Room B', attendees: 45 },
            { id: 3, title: 'Building Scalable Cloud Architectures', speaker: 'Emily Rodriguez', time: '2:00 PM - 3:00 PM', room: 'Tech Hall 1', attendees: 120 },
            // Next Conference Sessions
            { id: 101, title: 'Quantum Computing Shifts', speaker: 'Dr. Alan Grant', time: '09:00 AM - 10:00 AM', room: 'Main Hall', attendees: 0 },
            { id: 102, title: 'Sustainable Tech Futures', speaker: 'Maria Garcia', time: '10:15 AM - 11:15 AM', room: 'Green Room', attendees: 0 },
            { id: 103, title: 'Blockchain Beyond Crypto', speaker: 'Satoshi Nakamoto', time: '11:30 AM - 12:30 PM', room: 'Crypto Lab', attendees: 0 },
            { id: 104, title: 'VR/AR in Education', speaker: 'James Halliday', time: '01:30 PM - 02:30 PM', room: 'Virtual Space', attendees: 0 },
            { id: 105, title: 'Cybersecurity in 2026', speaker: 'Elliot Alderson', time: '03:00 PM - 04:00 PM', room: 'Secure Vault', attendees: 0 },
            { id: 106, title: 'The Ethics of AI', speaker: 'Isaac Asimov', time: '04:15 PM - 05:15 PM', room: 'Philosophy Hall', attendees: 0 },
            { id: 107, title: 'Space Exploration Tech', speaker: 'Elon M.', time: '05:30 PM - 06:30 PM', room: 'Starbase', attendees: 0 }
        ];

        const numericId = parseInt(id, 10);
        const found = sessions.find(s => s.id === numericId);
        setSession(found);
    }, [id]);

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem('token');
        if (!token) {
            setToast({ message: 'Please log in to register.', actionLabel: 'Login', onAction: () => navigate('/login') });
            return;
        }

        if (isSubmitting) return; // Prevent double submit
        setIsSubmitting(true);

        try {
            const response = await fetch(`http://localhost:5002/api/sessions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    sessionId: id,
                    sessionTitle: session.title,
                    speaker: session.speaker,
                    name: formData.name,
                    email: formData.email,
                    room: session.room,
                    time: session.time,
                    baseCount: session.attendees || 0
                })
            });

            const data = await response.json();

            if (response.ok) {
                setCreatedSessionData({
                    ...data,
                    speaker: session.speaker
                });
            } else {
                // If user is already registered
                if (response.status === 400 && data.message && data.message.includes('already registered')) {
                    // NO TOAST - User requested "directly show the ticket" and complained about "showing 2 times" or "black pop up".
                    // Just show the Ticket.

                    // Show Ticket (Reconstructed)
                    setCreatedSessionData({
                        _id: 'EXISTING',
                        sessionTitle: session.title,
                        speaker: session.speaker,
                        time: session.time,
                        room: session.room,
                        name: formData.name
                    });
                } else {
                    setToast({ message: data.message || 'Registration failed' });
                }
            }
        } catch (error) {
            console.error('Registration Error:', error);
            setToast({ message: 'An error occurred. Check backend connection.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const closeTicketAndRedirect = () => {
        setCreatedSessionData(null);
        // User requested: "do not lead me to the bookmark thing".
        // Go back to the previous page (Schedule/Home) so they can continue browsing.
        navigate(-1);
    };

    const handleTicketDelete = async () => {
        const token = localStorage.getItem('token');
        if (!token || !createdSessionData) return;

        // If it was an existing registration (duplicate check), we might not have the real _id
        // if the backend didn't return it in the error response.
        if (createdSessionData._id === 'EXISTING') {
            alert("Please go to the Session Details page to cancel this pre-existing registration.");
            return;
        }

        if (!window.confirm("Are you sure you want to cancel your registration?")) {
            return;
        }

        try {
            const res = await fetch(`http://localhost:5002/api/sessions/${createdSessionData._id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                setCreatedSessionData(null);
                navigate(-1); // Go back after cancelling
            } else {
                alert("Failed to cancel registration.");
            }
        } catch (err) {
            console.error("Error deleting session:", err);
            alert("Error cancelling registration.");
        }
    };

    const closeToast = () => setToast(null);

    if (!session) return <div className="registration-page loading">Loading...</div>;

    return (
        <div className="registration-page">
            <div className="registration-container">
                <div className="registration-card">
                    <div className="registration-header">
                        <h1>Complete Registration</h1>
                        <div className="session-summary">
                            <h2>{session.title}</h2>
                            <p>Speaker: {session.speaker}</p>
                            <p className="meta">{session.time} • {session.room}</p>
                        </div>
                    </div>

                    <form onSubmit={handleFormSubmit} className="registration-form">
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleFormChange}
                                required
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleFormChange}
                                required
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="form-actions">
                            <button type="button" className="cancel-btn" onClick={() => navigate(-1)}>
                                Cancel
                            </button>
                            <button type="submit" className="confirm-btn" disabled={isSubmitting}>
                                {isSubmitting ? 'Registering...' : 'Confirm Registration'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <TicketModal
                ticket={createdSessionData}
                onClose={closeTicketAndRedirect}
                onDelete={handleTicketDelete}
            />

            {toast && (
                <Toast
                    message={toast.message}
                    actionLabel={toast.actionLabel}
                    onAction={toast.onAction}
                    onClose={closeToast}
                />
            )}
        </div>
    );
};

export default SessionRegistration;
