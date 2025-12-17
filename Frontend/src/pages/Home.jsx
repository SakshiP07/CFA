import React from 'react';
import { useNavigate } from 'react-router-dom';
import AnnouncementBanner from '../components/AnnouncementBanner';
import ScheduleList from '../components/ScheduleList';
import Toast from '../components/Toast';
import './Home.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-top">
        <div className="footer-logo">
          <svg className="logo-icon" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="var(--primary-color)" stroke="none">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-1.07 3.97-2.9 5.4z" />
          </svg>
          <span className="logo-text">Convene</span>
          <span className="logo-highlight">Now</span>
        </div>
        <p className="footer-tagline">Your premier event management solution</p>
      </div>

      <div className="footer-links">
        <div className="footer-column">
          <h4>Company</h4>
          <a href="/about">About Us</a>
          <a href="/blog">Blog</a>
          <a href="/careers">Careers</a>
        </div>

        <div className="footer-column">
          <h4>Resources</h4>
          <a href="/help">Help Center</a>
          <a href="/tutorials">Tutorials</a>
          <a href="/api">API</a>
        </div>

        <div className="footer-column">
          <h4>Legal</h4>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
          <a href="/security">Security</a>
        </div>


      </div>

      <div className="footer-bottom">
        <p>© 2024 ConveneNow. All rights reserved.</p>
        <div className="social-links">
          <a href="https://twitter.com" aria-label="Twitter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </a>
          <a href="https://linkedin.com" aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a href="https://facebook.com" aria-label="Facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
);

// Mock data - in a real app, this would come from an API
const announcements = [
  {
    id: 1,
    title: 'Welcome to ConveneNow 2025!',
    message: 'Join us for an amazing conference experience with industry leaders and innovators.',
    type: 'info'
  },
  {
    id: 2,
    title: 'Keynote Speaker Announced',
    message: 'We are excited to announce our keynote speaker: Jane Smith, CEO of Tech Innovations Inc.',
    type: 'success'
  },
  {
    id: 3,
    title: 'Workshop Registration Open',
    message: 'Spots are filling up fast for the hands-on AI workshops. Secure your place now!',
    type: 'alert'
  }
];

const sessions = [
  {
    id: 1,
    title: 'The Future of Web Development',
    speaker: 'Alex Johnson',
    time: '10:00 AM - 11:00 AM',
    room: 'Grand Ballroom A',
    capacity: 120,
    attendees: 120,
    image: '/assets/speakers/speaker1.png'
  },
  {
    id: 2,
    title: 'AI and Machine Learning Trends',
    speaker: 'Sarah Chen',
    time: '11:30 AM - 12:30 PM',
    room: 'Conference Room B',
    capacity: 100,
    attendees: 46,
    image: '/assets/speakers/speaker2.png'
  },
  {
    id: 3,
    title: 'Building Scalable Cloud Architectures',
    speaker: 'Emily Rodriguez',
    time: '2:00 PM - 3:00 PM',
    room: 'Tech Hall 1',
    capacity: 150,
    attendees: 0,
    image: '/assets/speakers/speaker3.png'
  }
];

const nextConferenceSessions = [
  { id: 101, title: 'Quantum Computing Shifts', speaker: 'Dr. Alan Grant', time: '09:00 AM - 10:00 AM', room: 'Main Hall', capacity: 200, attendees: 0, image: '/assets/next_conference/img1.png' },
  { id: 102, title: 'Sustainable Tech Futures', speaker: 'Maria Garcia', time: '10:15 AM - 11:15 AM', room: 'Green Room', capacity: 100, attendees: 0, image: '/assets/next_conference/img2.png' },
  { id: 103, title: 'Blockchain Beyond Crypto', speaker: 'Satoshi Nakamoto', time: '11:30 AM - 12:30 PM', room: 'Crypto Lab', capacity: 150, attendees: 0, image: '/assets/next_conference/img3.png' },
  { id: 104, title: 'VR/AR in Education', speaker: 'James Halliday', time: '01:30 PM - 02:30 PM', room: 'Virtual Space', capacity: 80, attendees: 0, image: '/assets/next_conference/img4.png' },
  { id: 105, title: 'Cybersecurity in 2026', speaker: 'Elliot Alderson', time: '03:00 PM - 04:00 PM', room: 'Secure Vault', capacity: 120, attendees: 0, image: '/assets/next_conference/img5.png' },
  { id: 106, title: 'The Ethics of AI', speaker: 'Isaac Asimov', time: '04:15 PM - 05:15 PM', room: 'Philosophy Hall', capacity: 200, attendees: 0, image: '/assets/next_conference/img1.png' },
  { id: 107, title: 'Space Exploration Tech', speaker: 'Elon M.', time: '05:30 PM - 06:30 PM', room: 'Starbase', capacity: 500, attendees: 0, image: '/assets/next_conference/img2.png' }
];

const Home = () => {

  const navigate = useNavigate();
  const [toast, setToast] = React.useState(null);
  // Store as Map: { sessionId: databaseId }
  const [myBookmarks, setMyBookmarks] = React.useState({});
  const [sessionsData, setSessionsData] = React.useState(sessions);

  // Fetch real-time room data
  React.useEffect(() => {
    const fetchSessionCapacities = async () => {
      try {
        const updatedSessions = await Promise.all(sessions.map(async (session) => {
          try {
            // Fetch room status
            const res = await fetch(`http://localhost:5002/api/sessions/room/${encodeURIComponent(session.room)}`);
            if (res.ok) {
              const roomData = await res.json();
              return {
                ...session,
                capacity: roomData.capacity || session.capacity,
                attendees: roomData.occupancy // Use real occupancy
              };
            }
          } catch (e) {
            console.error(`Failed to fetch room data for ${session.title}`, e);
          }
          return session; // Fallback to mock
        }));
        setSessionsData(updatedSessions);
      } catch (err) {
        console.error("Error updating session capacities", err);
      }
    };

    fetchSessionCapacities();
    // Set up a polling interval to keep data fresh (every 5 seconds)
    const interval = setInterval(fetchSessionCapacities, 5000);
    return () => clearInterval(interval);
  }, []);

  // Helper to sync with server
  const fetchBookmarks = React.useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5002/api/sessions', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        const bookmarkMap = {};
        data.forEach(s => {
          bookmarkMap[s.sessionId] = s._id;
        });
        setMyBookmarks(bookmarkMap);
      }
    } catch (err) {
      console.error('Error fetching bookmarks', err);
    }
  }, []);

  React.useEffect(() => {
    fetchBookmarks();
  }, [fetchBookmarks]);

  const handleBookmark = async (session) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to bookmark sessions.');
      return;
    }

    const sessionIdStr = String(session.id);
    const existingBookmarkId = myBookmarks[sessionIdStr];

    if (existingBookmarkId === 'temp') return;

    if (existingBookmarkId) {
      // PREVENT REMOVE from Card (User Request)
      // "on removing bookmark the registration already made should not go even the ticket"
      setToast({ message: "Registration Active. Go to the ticket to cancel." });
      return;
    } else {
      // ADD
      // Optimistic
      setMyBookmarks(prev => ({ ...prev, [sessionIdStr]: 'temp' }));

      try {
        const userProfile = JSON.parse(localStorage.getItem('user_profile') || '{}');
        const response = await fetch('http://localhost:5002/api/sessions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            sessionId: session.id,
            sessionTitle: session.title,
            speaker: session.speaker,
            name: userProfile.name || 'Anonymous',
            email: userProfile.email || 'anonymous@example.com',
            room: session.room,
            time: session.time,
            baseCount: session.attendees || 0
          })
        });
        await fetchBookmarks(); // Sync
      } catch (error) {
        console.error('Bookmark Error:', error);
        await fetchBookmarks(); // Revert
      }
    }
  };

  const closeToast = () => setToast(null);

  return (
    <div className="home-container">
      <div className="content-wrapper">
        <main className="home-main">
          <section className="welcome-section">
            <h1 className="welcome-title">Welcome back!</h1>
            <p className="welcome-subtitle">Here's what's happening at ConveneNow today.</p>
          </section>

          <section className="announcements-section">
            <h2 className="section-title">Announcements</h2>
            <div className="marquee-container">
              <div className="marquee-content">
                {announcements.map(announcement => (
                  <div key={`set1-${announcement.id}`} className="marquee-item">
                    <AnnouncementBanner
                      title={announcement.title}
                      message={announcement.message}
                      type={announcement.type}
                    />
                  </div>
                ))}
                {announcements.map(announcement => (
                  <div key={`set2-${announcement.id}`} className="marquee-item">
                    <AnnouncementBanner
                      title={announcement.title}
                      message={announcement.message}
                      type={announcement.type}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="sessions-section">
            <h2 className="section-title">Today's Schedule</h2>
            <ScheduleList sessions={sessionsData} onBookmark={handleBookmark} bookmarkedIds={Object.keys(myBookmarks)} />
          </section>
        </main>
      </div>
      <Footer />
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

export default Home;
