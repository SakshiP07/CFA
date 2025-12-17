import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import './styles/main.css';
import './App.css';

// Layout Components
import TopNav from './layouts/TopNav';
import Sidebar from './layouts/Sidebar';

// Pages
import Home from './pages/Home';
import Profile from './pages/Profile';
import Account from './pages/Account';
import SessionDetails from './pages/SessionDetails';
import Venue from './pages/Venue';
import Schedule from './pages/Schedule';
import LoginSignup from './pages/LoginSignup';
import SessionRegistration from './pages/SessionRegistration';
import Notifications from './pages/Notifications';
import Notes from './pages/Notes';
import VideoRecap from './pages/VideoRecap';
import Bookmarked from './pages/Bookmarked';
import Settings from './pages/Settings';
import Map from './pages/Map';
import Help from './pages/Help';
import Feedback from './pages/Feedback';

function AppContent() {
  const location = useLocation();
  // Persist login state
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('isLoggedIn') === 'true');
  const [isOrganizer, setIsOrganizer] = useState(() => localStorage.getItem('isOrganizer') === 'true');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Checking screen size for default could be done, but let's default to closed for simpler mobile-first, or open for desktop feel.
  // Let's default to false for safety, or check if we can add a useEffect to set it.

  const showNavbar = location.pathname !== '/login';

  const handleLogin = (userType) => {
    setIsLoggedIn(true);
    setIsOrganizer(userType === 'organizer');
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('isOrganizer', userType === 'organizer');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsOrganizer(false);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('isOrganizer');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="app-container">
      {showNavbar && (
        <>
          <TopNav
            isLoggedIn={isLoggedIn}
            isOrganizer={isOrganizer}
            onLogout={handleLogout}
            onLogin={handleLogin}
            toggleSidebar={toggleSidebar}
            isSidebarOpen={isSidebarOpen}
          />
          <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        </>
      )}

      <main className={`app-main ${!showNavbar ? 'no-navbar' : ''} ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/account" element={<Account onLogout={handleLogout} />} />
          <Route path="/login" element={<LoginSignup onLogin={handleLogin} />} />
          <Route path="/session/:id" element={<SessionDetails />} />
          <Route path="/session/:id/register" element={<SessionRegistration />} />
          <Route path="/venue" element={<Venue />} />
          <Route path="/map" element={<Venue />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/video-recap" element={<VideoRecap />} />
          <Route path="/bookmarked" element={<Bookmarked />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<Help />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <SettingsProvider>
      <Router>
        <AppContent />
      </Router>
    </SettingsProvider>
  );
}

export default App;
