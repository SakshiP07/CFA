import React from 'react';
import { Link } from 'react-router-dom';
import FullnessGauge from './FullnessGauge';
import './SessionCard.css';

const SessionCard = ({ session, onBookmark, isBookmarked }) => {
  const { id, title, speaker, time, room, capacity, attendees, image, date } = session;
  const fullness = Math.round((attendees / capacity) * 100);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const dateObj = new Date(dateString);
    return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleBookmarkClick = (e) => {
    e.preventDefault(); // Prevent navigating to session details
    e.stopPropagation();
    if (onBookmark) {
      onBookmark(session);
    }
  };

  return (
    <div className="session-card">
      <div className="session-image-container">
        <button
          className={`bookmark-overlay-btn ${isBookmarked ? 'bookmarked' : ''}`}
          onClick={handleBookmarkClick}
          aria-label={isBookmarked ? "Session Bookmarked" : "Bookmark Session"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={isBookmarked ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
        <img
          src={image || '/assets/speakers/default-speaker.jpg'}
          alt={speaker}
          className="session-speaker-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/assets/speakers/default-speaker.jpg';
          }}
        />
      </div>
      <div className="session-details">
        <h3 className="session-title">
          <Link to={`/session/${id}`}>{title}</Link>
        </h3>
        <p className="session-speaker">{speaker}</p>
        <div className="session-meta-vertical">
          {date && (
            <div className="session-date">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(date)}
            </div>
          )}
          <div className="session-time">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {time}
          </div>
          <div className="session-room">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {room}
          </div>
          <div className="session-availability">
            <FullnessGauge percentage={fullness} />
          </div>
        </div>
        <div className="session-footer">
          <Link to={`/session/${id}`} className="session-link">
            View Details
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SessionCard;
