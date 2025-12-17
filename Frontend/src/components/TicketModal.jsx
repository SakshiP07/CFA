import React from 'react';
import './TicketModal.css';

const TicketModal = ({ ticket, onClose, onDelete }) => {
    if (!ticket) return null;

    const userProfile = JSON.parse(localStorage.getItem('user_profile') || '{}');
    const company = userProfile.company || 'N/A';

    return (
        <div className="ticket-modal-overlay" onClick={onClose}>
            <div className="ticket-modal" onClick={e => e.stopPropagation()}>
                <div className="ticket-actions-header">
                    {onDelete && (
                        <button className="delete-ticket-btn" onClick={onDelete} aria-label="Cancel Registration">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </button>
                    )}
                    <button className="close-modal" onClick={onClose}>×</button>
                </div>
                <div className="ticket-header">
                    <h2>Session Ticket</h2>
                </div>
                <div className="ticket-body">
                    <h3>{ticket.sessionTitle || ticket.title}</h3>
                    <div className="ticket-detail">
                        <label>Speaker:</label>
                        <span>{ticket.speaker || 'TBA'}</span>
                    </div>
                    <div className="ticket-detail">
                        <label>Time:</label>
                        <span>{ticket.time}</span>
                    </div>
                    <div className="ticket-detail">
                        <label>Location:</label>
                        <span>{ticket.room}</span>
                    </div>
                    <div className="ticket-divider"></div>
                    <div className="ticket-detail">
                        <label>Attendee:</label>
                        <span>{ticket.name || userProfile.name}</span>
                    </div>
                    {company && company !== 'N/A' && (
                        <div className="ticket-detail">
                            <label>Company:</label>
                            <span>{company}</span>
                        </div>
                    )}
                </div>
                <div className="ticket-footer">
                    <p>Please present this ticket at the entrance.</p>
                </div>
            </div>
        </div>
    );
};

export default TicketModal;
