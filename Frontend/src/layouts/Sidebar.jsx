import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
    const location = useLocation();

    const menuItems = [
        { icon: 'home', label: 'Home', path: '/' },
        { icon: 'schedule', label: 'Schedule', path: '/schedule' },
        { icon: 'map', label: 'Map', path: '/venue' }, // Map maps to /venue currently
        { icon: 'notes', label: 'Notes', path: '/notes' },
        { icon: 'video', label: 'Video Recap', path: '/video-recap' },
        { icon: 'bookmark', label: 'Bookmarked', path: '/bookmarked' },

        { icon: 'feedback', label: 'Feedback', path: '/feedback' },
    ];

    const getIcon = (name) => {
        switch (name) {
            case 'home':
                return <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />;
            case 'schedule':
                return <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>;
            case 'map':
                return <><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" /></>;
            case 'notes':
                return <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />;
            case 'video':
                return <><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></>;
            case 'bookmark':
                return <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />;
            case 'settings':
                return <circle cx="12" cy="12" r="3" />; // Simplified settings icon
            case 'user':
                return <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />;
            case 'help':
                return <circle cx="12" cy="12" r="10" />;
            case 'feedback':
                return <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />;
            default:
                return <circle cx="12" cy="12" r="10" />;
        }
    };

    return (
        <>
            <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.path}
                            className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                            onClick={onClose}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="sidebar-icon"
                            >
                                {getIcon(item.icon)}
                            </svg>
                            <span className="sidebar-label">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <p>© 2025 ConveneNow</p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
