import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Notifications.css';

const Notifications = () => {
  const navigate = useNavigate();

  // Mock notifications data
  const notifications = [
    {
      id: 1,
      title: 'Session Starting Soon',
      message: 'The "Future of Web Development" session is starting in 15 minutes in Grand Ballroom A.',
      time: '10 mins ago',
      type: 'info',
      read: false
    },
    {
      id: 2,
      title: 'Room Change Alert',
      message: 'Note: The "AI Trends" session has been moved to Conference Room B.',
      time: '1 hour ago',
      type: 'alert',
      read: false
    },
    {
      id: 3,
      title: 'Welcome to ConveneNow!',
      message: 'Thanks for joining us. Check out the schedule to plan your day.',
      time: '2 hours ago',
      type: 'success',
      read: true
    }
  ];

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        <div className="notifications-header-section">
          <button className="back-button" onClick={() => navigate(-1)}>
            <svg xmlns="http://www.w3.org/2000/svg" className="back-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          <h1 className="notifications-title">Notifications</h1>
        </div>

        <div className="notifications-list">
          {notifications.map(notification => (
            <div key={notification.id} className={`notification-item ${notification.read ? 'read' : 'unread'} ${notification.type}`}>
              <div className="notification-icon">
                {notification.type === 'info' && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {notification.type === 'alert' && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                )}
                {notification.type === 'success' && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <div className="notification-content">
                <div className="notification-header">
                  <h3>{notification.title}</h3>
                  <span className="notification-time">{notification.time}</span>
                </div>
                <p>{notification.message}</p>
              </div>
              {!notification.read && <div className="notification-dot"></div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
