import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider = ({ children }) => {
    // Initialize state from localStorage or defaults
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem('darkMode');
        return saved === 'true';
    });

    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem('notifications');
        return saved !== 'false'; // Default true
    });

    const [privacy, setPrivacy] = useState(() => {
        return localStorage.getItem('privacy') || 'public';
    });

    // Effect to apply dark mode class to body
    useEffect(() => {
        localStorage.setItem('darkMode', darkMode);
        if (darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [darkMode]);

    // Persist other settings
    useEffect(() => {
        localStorage.setItem('notifications', notifications);
    }, [notifications]);

    useEffect(() => {
        localStorage.setItem('privacy', privacy);
    }, [privacy]);

    const value = {
        darkMode,
        setDarkMode,
        notifications,
        setNotifications,
        privacy,
        setPrivacy
    };

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
};
