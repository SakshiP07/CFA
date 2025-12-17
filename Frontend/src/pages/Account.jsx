import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Account.css';

const Account = ({ onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: 'sami',
    email: 'sami@convenenow.com',
    password: '',
    fullName: 'Sami Rahman',
    title: 'Conference Attendee',
    language: 'English'
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/');
  };

  return (
    <div className="account-page">
      <div className="account-main-container">
        <div className="account-card">
          {/* Profile Information Section */}
          <div className="profile-section">
            <div className="profile-image-container">
              <img 
                src="/assets/profile-photo.png" 
                alt="Profile" 
                className="profile-image"
              />
            </div>
            <div className="profile-info">
              <h2 className="profile-name">{formData.fullName}</h2>
              <p className="profile-email">{formData.email} - {formData.title}</p>
            </div>
          </div>

          {/* Account Details Section */}
          <div className="account-details-section">
            <h3 className="section-heading">Account</h3>
            <div className="form-grid">
              <div className="form-row">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="form-input"
                  disabled={!isEditing}
                />
              </div>
              <div className="form-row">
                <label className="form-label">
                  Email <span className="required">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  disabled={!isEditing}
                />
              </div>
              <div className="form-row">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="••••••••••"
                  disabled={!isEditing}
                />
              </div>
              <div className="form-row">
                <label className="form-label">
                  Full name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="form-input"
                  disabled={!isEditing}
                />
              </div>
              <div className="form-row">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="form-input"
                  disabled={!isEditing}
                />
              </div>
              <div className="form-row">
                <label className="form-label">Language</label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleInputChange}
                  className="form-input form-select"
                  disabled={!isEditing}
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="account-actions-section">
            <button 
              className="edit-toggle-button"
              onClick={() => {
                if (isEditing) {
                  handleSave();
                } else {
                  setIsEditing(true);
                }
              }}
            >
              {isEditing ? 'Save' : 'Edit'}
            </button>
            <button className="logout-button" onClick={handleLogout}>
              <svg xmlns="http://www.w3.org/2000/svg" className="logout-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;

