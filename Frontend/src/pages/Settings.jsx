import React, { useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import './Settings.css';

const Settings = () => {
    const { darkMode, setDarkMode, notifications, setNotifications, privacy, setPrivacy } = useSettings();

    const togglePrivacy = () => {
        setPrivacy(privacy === 'public' ? 'private' : 'public');
    };

    return (
        <div className="settings-page">
            <header className="page-header">
                <h1>Settings</h1>
            </header>

            <div className="settings-section">
                <h2>Preferences</h2>
                <div className="setting-item">
                    <div className="setting-label">
                        <h3>Notifications</h3>
                        <p>Receive updates about schedule changes and announcements</p>
                    </div>
                    <label className="switch">
                        <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} />
                        <span className="slider round"></span>
                    </label>
                </div>
                <div className="setting-item">
                    <div className="setting-label">
                        <h3>Dark Mode</h3>
                        <p>Switch between light and dark themes</p>
                    </div>
                    <label className="switch">
                        <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
                        <span className="slider round"></span>
                    </label>
                </div>
            </div>

            <div className="settings-section">
                <h2>Privacy</h2>
                <div className="setting-item">
                    <div className="setting-label">
                        <h3>Public Profile</h3>
                        <p>Allow other attendees to see your profile</p>
                    </div>
                    <label className="switch">
                        <input type="checkbox" checked={privacy === 'public'} onChange={togglePrivacy} />
                        <span className="slider round"></span>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Settings;
