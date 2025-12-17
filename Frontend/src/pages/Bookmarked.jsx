import React, { useState, useEffect } from 'react';
import TicketModal from '../components/TicketModal';
import './Bookmarked.css';
import '../components/TicketModal.css'; // Ensure modal styles are loaded

const Bookmarked = () => {
    const [bookmarks, setBookmarks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [itemToDelete, setItemToDelete] = useState(null);

    useEffect(() => {
        const fetchRegistrations = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch('http://localhost:5002/api/sessions', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    setBookmarks(data);
                }
            } catch (error) {
                console.error('Error fetching schedule:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRegistrations();
    }, []);

    const confirmRemove = (id) => {
        setItemToDelete(id);
    };

    const handleRemove = async () => {
        if (!itemToDelete) return;

        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`http://localhost:5002/api/sessions/${itemToDelete}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                setBookmarks(bookmarks.filter(b => b._id !== itemToDelete));
            } else {
                alert('Failed to remove session');
            }
        } catch (error) {
            console.error('Error removing session:', error);
        } finally {
            setItemToDelete(null);
        }
    };

    if (loading) return <div className="bookmarked-page"><div className="loading">Loading schedule...</div></div>;

    return (
        <div className="bookmarked-page">
            <header className="page-header">
                <h1>My Schedule</h1>
                <p>Your registered session tickets.</p>
            </header>

            <div className="bookmarks-list">
                {bookmarks.length > 0 ? (
                    bookmarks.map(registration => (
                        <div key={registration._id} className="bookmark-card">
                            <div className="bookmark-time">
                                <span className="time">{registration.time}</span>
                                <span className="date">{new Date(registration.registeredAt).toLocaleDateString()}</span>
                            </div>
                            <div className="bookmark-info">
                                <h3>{registration.sessionTitle}</h3>
                                {registration.speaker && <p className="speaker">Speaker: {registration.speaker}</p>}
                                <p className="attendee">Attendee: {registration.name}</p>
                                <p className="room">📍 {registration.room}</p>
                            </div>
                            <div className="bookmark-actions">
                                <button className="view-btn" onClick={() => setSelectedTicket(registration)}>View Ticket</button>
                                <button className="remove-btn" onClick={() => confirmRemove(registration._id)}>Remove</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">
                        <p>You haven't registered for any sessions yet.</p>
                    </div>
                )}
            </div>

            <TicketModal ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />

            {itemToDelete && (
                <div className="ticket-modal-overlay" onClick={() => setItemToDelete(null)}>
                    <div className="confirm-modal" onClick={e => e.stopPropagation()}>
                        <h3>Remove Session?</h3>
                        <p>Are you sure you want to remove this session from your schedule?</p>
                        <div className="confirm-actions">
                            <button className="confirm-btn-no" onClick={() => setItemToDelete(null)}>Cancel</button>
                            <button className="confirm-btn-yes" onClick={handleRemove}>Yes, Remove</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Bookmarked;
