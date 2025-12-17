import React, { useEffect } from 'react';
import './Toast.css';

const Toast = ({ message, actionLabel, onAction, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000); // Auto close after 3s
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="toast-popup">
            <div className="toast-content">
                <span className="toast-icon">★</span>
                <p>{message}</p>
            </div>
            {actionLabel && (
                <button className="toast-action-btn" onClick={onAction}>
                    {actionLabel}
                </button>
            )}
        </div>
    );
};

export default Toast;
