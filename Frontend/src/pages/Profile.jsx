import React, { useState } from 'react';
import './Profile.css';
import { useSettings } from '../context/SettingsContext';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  // ...
  const { privacy } = useSettings();
  // ...

  const [user, setUser] = useState(() => {
    const savedProfile = JSON.parse(localStorage.getItem('user_profile') || 'null');
    return {
      name: savedProfile?.name || 'Guest User',
      title: savedProfile?.title || 'Attendee',
      company: savedProfile?.company || '',
      email: savedProfile?.email || '',
      phone: savedProfile?.phone || '',
      bio: 'Passionate about building user-centric products and exploring the intersection of AI and design. Always looking for new opportunities to learn and connect.',
      interests: ['Product Management', 'AI/ML', 'UX Design', 'Leadership', 'Sustainability'],
      linkedin: 'linkedin.com/in/fakeuser',
      twitter: '@fakeuser_tech'
    };
  });

  const sidebarMenu = [
    { label: 'Personal Info', icon: 'user', active: true },
  ];

  const handleInputChange = (field, value) => {
    setUser({ ...user, [field]: value });
  };

  return (
    <div className="profile-page">
      <aside className="profile-sidebar" style={{ justifyContent: 'flex-start' }}>
        <div className="sidebar-user-summary">
          <div className="sidebar-avatar">
            <img src="/assets/profile-photo.png" alt="Profile" onError={(e) => { e.target.src = 'https://via.placeholder.com/150' }} />
          </div>
          <h3>{user.name}</h3>
          <p>{user.title}</p>
        </div>

        <nav className="profile-nav">
          {sidebarMenu.map((item) => (
            <button key={item.label} className={`profile-nav-item ${item.active ? 'active' : ''}`}>
              <div className="nav-icon-placeholder" /> {/* Replace with actual icons if available */}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className="profile-content">
        <header className="profile-header">
          <div className="header-text">
            <h1>Attendee Profile</h1>
            <p>Manage your public usage info and networking details</p>
          </div>
          <div className="header-actions">
            <button
              className={`edit-btn ${isEditing ? 'active' : ''}`}
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Cancel Edit' : 'Edit Profile'}
            </button>
            {isEditing && (
              <button className="save-btn" onClick={() => setIsEditing(false)}>Save Changes</button>
            )}
          </div>
        </header>

        <div className="profile-sections">
          {/* Personal Info Section */}
          <section className="profile-section info-card">
            <h2>Personal Information</h2>
            <div className="info-grid">
              <div className="info-group">
                <label>Full Name</label>
                {isEditing ? (
                  <input type="text" value={user.name} onChange={(e) => handleInputChange('name', e.target.value)} />
                ) : (
                  <p>{user.name}</p>
                )}
              </div>
              <div className="info-group">
                <label>Job Title</label>
                {isEditing ? (
                  <input type="text" value={user.title} onChange={(e) => handleInputChange('title', e.target.value)} />
                ) : (
                  <p>{user.title}</p>
                )}
              </div>
              <div className="info-group">
                <label>Company</label>
                {isEditing ? (
                  <input type="text" value={user.company} onChange={(e) => handleInputChange('company', e.target.value)} />
                ) : (
                  <p>{user.company}</p>
                )}
              </div>
              <div className="info-group">
                <label>Email</label>
                {isEditing ? (
                  <input type="email" value={user.email} onChange={(e) => handleInputChange('email', e.target.value)} />
                ) : (
                  <p>{user.email}</p>
                )}
              </div>
            </div>

            <div className="bio-group">
              <label>Bio</label>
              {isEditing ? (
                <textarea value={user.bio} onChange={(e) => handleInputChange('bio', e.target.value)} rows={4} />
              ) : (
                <p>{user.bio}</p>
              )}
            </div>
          </section>

          {/* Interests Section */}
          <section className="profile-section interests-card">
            <h2>Professional Interests</h2>
            <div className="tags-container">
              {user.interests.map((tag, index) => (
                <span key={index} className="interest-tag">
                  {tag}
                  {isEditing && <button className="remove-tag">×</button>}
                </span>
              ))}
              {isEditing && <button className="add-tag-btn">+ Add Interest</button>}
            </div>
          </section>

          {/* Connect Section */}
          <section className="profile-section connect-card">
            <h2>Social Links</h2>
            <div className="social-links-grid">
              <div className="social-input">
                <label>LinkedIn</label>
                {isEditing ? <input value={user.linkedin} onChange={(e) => handleInputChange('linkedin', e.target.value)} /> : <a href="#" onClick={(e) => e.preventDefault()} className="social-link">{user.linkedin}</a>}
              </div>
              <div className="social-input">
                <label>Twitter/X</label>
                {isEditing ? <input value={user.twitter} onChange={(e) => handleInputChange('twitter', e.target.value)} /> : <a href="#" onClick={(e) => e.preventDefault()} className="social-link">{user.twitter}</a>}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
