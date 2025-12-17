import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import TicketModal from '../components/TicketModal';
import '../components/TicketModal.css';
import './SessionDetails.css';

// Mock session data moved outside to prevent infinite loop
const sessions = {
  1: {
    id: 1,
    title: 'The Future of Web Development',
    speaker: 'Alex Johnson',
    time: '10:00 AM - 11:00 AM',
    room: 'Grand Ballroom A',
    capacity: 500,
    image: '/assets/speakers/speaker1.jpg',
    description: 'Explore the latest trends and technologies shaping the future of web development. Learn about modern frameworks, performance optimization, and best practices.',
    alternativeRooms: ['Grand Ballroom B', 'Conference Room C']
  },
  2: {
    id: 2,
    title: 'AI and Machine Learning Trends',
    speaker: 'Sarah Chen',
    time: '11:30 AM - 12:30 PM',
    room: 'Conference Room B',
    capacity: 300,
    image: '/assets/speakers/speaker2.jpg',
    description: 'Discover cutting-edge developments in artificial intelligence and machine learning. This session covers the latest research, applications, and industry trends.',
    alternativeRooms: ['Tech Hall 2', 'Conference Room D']
  },
  3: {
    id: 3,
    title: 'Building Scalable Cloud Architectures',
    speaker: 'Emily Rodriguez',
    time: '2:00 PM - 3:00 PM',
    room: 'Tech Hall 1',
    capacity: 400,
    image: '/assets/speakers/speaker3.jpg',
    description: 'Learn how to design and implement scalable cloud architectures that can handle growth and demand. Best practices for cloud infrastructure and deployment strategies.',
    alternativeRooms: ['Tech Hall 2', 'Grand Ballroom B']
  }
};

const SessionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  /* State for Registration Status */
  const [isRegistered, setIsRegistered] = React.useState(false);
  const [showTicket, setShowTicket] = React.useState(false);
  const [ticketData, setTicketData] = React.useState(null);
  const [roomStatus, setRoomStatus] = React.useState({ occupancy: 0, capacity: 100 });

  const session = sessions[id];

  // Fetch Logic
  React.useEffect(() => {
    const checkRegistration = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await fetch('http://localhost:5002/api/sessions', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            const matchingSession = data.find(s => String(s.sessionId) === String(id));
            if (matchingSession) {
              setIsRegistered(true);
              setTicketData(matchingSession);
            }
          }
        } catch (err) {
          console.error('Error checking registration', err);
        }
      }
    };

    const fetchRoomStatus = async () => {
      if (!session) return;
      try {
        const res = await fetch(`http://localhost:5002/api/sessions/room/${encodeURIComponent(session.room)}`);
        if (res.ok) {
          const data = await res.json();
          // Use backend data, fallback to mock capacity if room not found/new
          setRoomStatus({
            occupancy: data.occupancy || 0,
            capacity: data.capacity || session.capacity // Prefer DB capacity, fallback to mock
          });
        }
      } catch (err) {
        console.error("Error fetching room status", err);
        // Fallback
        setRoomStatus({ occupancy: 0, capacity: session.capacity });
      }
    };

    checkRegistration();
    fetchRoomStatus();
  }, [id, session]);

  const isFull = roomStatus.occupancy >= roomStatus.capacity;
  const availabilityPercent = roomStatus.capacity > 0
    ? Math.round((roomStatus.occupancy / roomStatus.capacity) * 100)
    : 0;

  const handleRegisterClick = () => {
    if (isFull && !isRegistered) {
      alert("Sorry, this session is full.");
      return;
    }
    if (isRegistered) {
      setShowTicket(true);
    } else {
      navigate(`/session/${id}/register`);
    }
  };

  if (!session) {
    // ... existing ...
    return (
      <div className="session-details-page">
        <div className="session-not-found">
          <h2>Session not found</h2>
          <Link to="/" className="back-link">Back to Home</Link>
        </div>
      </div>
    );
  }

  // ... (handleTicketDelete defined here in previous step) ...
  const handleTicketDelete = async () => {
    const token = localStorage.getItem('token');
    if (!token || !ticketData) return;

    if (!window.confirm("Are you sure you want to cancel your registration?")) {
      return;
    }

    try {
      const res = await fetch(`http://localhost:5002/api/sessions/${ticketData._id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setIsRegistered(false);
        setTicketData(null);
        setShowTicket(false);
        // Refresh room status
        const roomRes = await fetch(`http://localhost:5002/api/sessions/room/${encodeURIComponent(session.room)}`);
        if (roomRes.ok) {
          const roomData = await roomRes.json();
          setRoomStatus({ occupancy: roomData.occupancy, capacity: roomData.capacity || session.capacity });
        }
      } else {
        alert("Failed to cancel registration.");
      }
    } catch (err) {
      console.error("Error deleting session:", err);
    }
  };

  return (
    <div className="session-details-page">
      <div className="session-details-container">
        <div className="session-details-card">
          <div className="session-details-content">
            <h1 className="session-details-title">{session.title}</h1>
            <p className="session-details-speaker">Speaker: {session.speaker}</p>

            <div className="session-details-info">
              {/* ... existing time/room icons ... */}
              <div className="info-item">
                <svg xmlns="http://www.w3.org/2000/svg" className="info-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{session.time}</span>
              </div>
              <div className="info-item">
                <svg xmlns="http://www.w3.org/2000/svg" className="info-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>{session.room}</span>
              </div>
            </div>

            <div className="session-capacity-info">
              <div className="capacity-header">
                <span>Seats Availability</span>
                <span className="capacity-text">{availabilityPercent}% Filled</span>
              </div>

              <div style={{ background: '#e2e8f0', borderRadius: '999px', height: '8px', width: '100%', marginBottom: '8px', overflow: 'hidden' }}>
                <div style={{
                  background: isFull ? '#ef4444' : '#3b82f6',
                  height: '100%',
                  width: `${Math.min(availabilityPercent, 100)}%`,
                  transition: 'width 0.5s ease-out'
                }}></div>
              </div>

              <p className="capacity-text" style={{ fontSize: '0.9rem', color: '#64748b' }}>
                {roomStatus.occupancy} / {roomStatus.capacity} seats occupied
              </p>
            </div>

            {isFull && !isRegistered && (
              <div className="room-full-alert">
                {/* ... existing alert ... */}
                <svg xmlns="http://www.w3.org/2000/svg" className="alert-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <h3>Room Full</h3>
                  <p>This session is currently at full capacity.</p>
                </div>
              </div>
            )}

            <div className="session-description">
              <h3>About This Session</h3>
              <p>{session.description}</p>
            </div>

            <div className="session-actions">
              <Link to="/venue" className="map-button">
                View Map
              </Link>
              <button
                className={`register-button ${isRegistered ? 'registered' : ''}`}
                onClick={handleRegisterClick}
                disabled={isFull && !isRegistered}
                style={
                  isRegistered
                    ? { backgroundColor: '#10b981', borderColor: '#10b981' }
                    : (isFull ? { backgroundColor: '#94a3b8', cursor: 'not-allowed' } : {})
                }
              >
                {isRegistered ? 'View Ticket / Scan' : (isFull ? 'Session Full' : 'Register for Session')}
              </button>
            </div>

          </div>
        </div>
      </div>
      {showTicket && (
        <TicketModal
          ticket={ticketData}
          onClose={() => setShowTicket(false)}
          onDelete={handleTicketDelete}
        />
      )}
      {showTicket && !ticketData && (
        <div className="ticket-modal-overlay">Loading ticket...</div>
      )}
    </div>
  );
};

export default SessionDetails;
