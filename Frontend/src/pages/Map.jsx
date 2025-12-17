import React from 'react';
import './Map.css';

const Map = () => {
    return (
        <div className="map-page">
            <header className="page-header">
                <h1>Venue Map</h1>
                <p>Find your way around the conference center.</p>
            </header>

            <div className="map-container">
                <div className="map-placeholder">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="map-icon"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
                    <h2>Interactive Map Coming Soon</h2>
                    <p>We are finalizing the floor plan for the venue.</p>
                    <button className="download-pdf-btn">Download PDF Map</button>
                </div>
            </div>
        </div>
    );
};

export default Map;
