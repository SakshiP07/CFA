import React from 'react';
import SessionCard from '../components/SessionCard';
import './Schedule.css';

import { useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';

// Today's schedule
const today = new Date();
const todaySessions = [
  {
    id: 1,
    title: 'The Future of Web Development',
    speaker: 'Alex Johnson',
    time: '10:00 AM - 11:00 AM',
    room: 'Grand Ballroom A',
    capacity: 120,
    attendees: 120,
    image: '/assets/speakers/speaker1.png',
    date: today.toISOString().split('T')[0]
  },
  {
    id: 2,
    title: 'AI and Machine Learning Trends',
    speaker: 'Sarah Chen',
    time: '11:30 AM - 12:30 PM',
    room: 'Conference Room B',
    capacity: 80,
    attendees: 46,
    image: '/assets/speakers/speaker2.png',
    date: today.toISOString().split('T')[0]
  },
  {
    id: 3,
    title: 'Building Scalable Cloud Architectures',
    speaker: 'Emily Rodriguez',
    time: '2:00 PM - 3:00 PM',
    room: 'Tech Hall 1',
    capacity: 150,
    attendees: 120,
    image: '/assets/speakers/speaker3.png',
    date: today.toISOString().split('T')[0]
  }
];

// Next week's conferences (simulated as starting 7 days from now)
const getFutureDate = (daysToAdd) => {
  const d = new Date(today);
  d.setDate(today.getDate() + 7 + daysToAdd);
  return d.toISOString().split('T')[0];
};

const nextWeekSessions = [
  {
    id: 4,
    title: 'Cybersecurity Best Practices',
    speaker: 'Jessica Martinez',
    time: '9:00 AM - 10:30 AM',
    room: 'Grand Ballroom A',
    capacity: 120,
    attendees: 0,
    image: '/assets/speakers/speaker4.png?v=3', // Corrected extension
    date: getFutureDate(0) // Day 1
  },
  {
    id: 5,
    title: 'Data Science and Analytics',
    speaker: 'Amanda Wilson',
    time: '11:00 AM - 12:30 PM',
    room: 'Conference Room B',
    capacity: 80,
    attendees: 0,
    image: '/assets/speakers/speaker5.png', // Reverted to uploaded Image 2
    date: getFutureDate(0) // Day 1
  },
  {
    id: 8,
    title: 'UX/UI Design Principles',
    speaker: 'David Kim',
    time: '2:00 PM - 3:30 PM',
    room: 'Design Studio A',
    capacity: 60,
    attendees: 0,
    image: '/assets/speakers/speaker6.png', // Existing speaker 1
    date: getFutureDate(0) // Day 1
  },
  {
    id: 6,
    title: 'Mobile App Development Trends',
    speaker: 'Rachel Thompson',
    time: '10:00 AM - 11:30 AM',
    room: 'Tech Hall 1',
    capacity: 150,
    attendees: 0,
    image: '/assets/speakers/speaker7.png', // Existing speaker 2
    date: getFutureDate(1) // Day 2
  },
  {
    id: 9,
    title: 'Blockchain in Enterprise',
    speaker: 'Marcus Johnson',
    time: '1:00 PM - 2:30 PM',
    room: 'Conference Room C',
    capacity: 100,
    attendees: 0,
    image: '/assets/speakers/speaker8.png', // Existing speaker 3
    date: getFutureDate(1) // Day 2
  },
  {
    id: 7,
    title: 'DevOps and CI/CD Pipelines',
    speaker: 'Lisa Anderson',
    time: '9:00 AM - 10:30 AM',
    room: 'Tech Hall 2',
    capacity: 150,
    attendees: 0,
    image: '/assets/speakers/speaker9.png', // Reuse Image 1
    date: getFutureDate(2) // Day 3
  },
  {
    id: 10,
    title: 'Green Tech Innovations',
    speaker: 'Sarah Lee',
    time: '11:00 AM - 12:30 PM',
    room: 'Grand Ballroom B',
    capacity: 200,
    attendees: 0,
    image: '/assets/speakers/speaker10.png', // Reuse Image 2
    date: getFutureDate(2) // Day 3
  }
];

const Schedule = () => {
  const navigate = useNavigate();
  const [toast, setToast] = React.useState(null);
  const [myBookmarks, setMyBookmarks] = React.useState({});
  const [scheduleData, setScheduleData] = React.useState(todaySessions);

  // Fetch real-time room data (Sync with Home)
  React.useEffect(() => {
    const fetchSessionCapacities = async () => {
      try {
        const updatedSessions = await Promise.all(todaySessions.map(async (session) => {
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
        setScheduleData(updatedSessions);
      } catch (err) {
        console.error("Error updating schedule capacities", err);
      }
    };

    fetchSessionCapacities();
    // Poll every 5 seconds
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
    const existingBookmarkId = myBookmarks[sessionIdStr]; // _id or 'temp'

    // Prevent double-clicking while processing (simple debounce)
    if (existingBookmarkId === 'temp') return;

    if (existingBookmarkId) {
      // PREVENT REMOVE from Card directly
      setToast({ message: "Registration Active. Go to the ticket to cancel." });
      // Do not delete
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

        // Always sync with server truth
        await fetchBookmarks();

      } catch (error) {
        console.error('Bookmark Error:', error);
        await fetchBookmarks(); // Revert/Sync on error
      }
    }
  };

  const closeToast = () => setToast(null);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="schedule-page">
      <div className="schedule-container">
        <h1 className="schedule-title">Schedule</h1>

        <section className="schedule-section">
          <h2 className="section-header">
            <span className="section-label">Today's Schedule</span>
            <span className="section-date">{formatDate(today.toISOString().split('T')[0])}</span>
          </h2>
          <div className="sessions-grid">
            {scheduleData.map(session => (
              <SessionCard
                key={session.id}
                session={session}
                onBookmark={handleBookmark}
                isBookmarked={!!myBookmarks[String(session.id)]}
              />
            ))}
          </div>
        </section>

        {Object.keys(nextWeekSessions.reduce((acc, session) => {
          if (!acc[session.date]) acc[session.date] = [];
          acc[session.date].push(session);
          return acc;
        }, {})).sort().map(date => (
          <section key={date} className="schedule-section">
            <h2 className="section-header">
              <span className="section-label">Conference Day</span>
              <span className="section-date">{formatDate(date)}</span>
            </h2>
            <div className="sessions-grid">
              {nextWeekSessions.filter(s => s.date === date).map(session => (
                <SessionCard
                  key={session.id}
                  session={session}
                  onBookmark={handleBookmark}
                  isBookmarked={!!myBookmarks[String(session.id)]}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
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

export default Schedule;

