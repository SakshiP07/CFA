import React from 'react';
import './Venue.css';

const Venue = () => {
  const rooms = [
    { name: 'Grand Ballroom A', floor: '1st Floor', capacity: 120, location: 'North Wing' },
    { name: 'Grand Ballroom B', floor: '1st Floor', capacity: 120, location: 'North Wing' },
    { name: 'Conference Room B', floor: '2nd Floor', capacity: 80, location: 'East Wing' },
    { name: 'Conference Room C', floor: '2nd Floor', capacity: 80, location: 'East Wing' },
    { name: 'Conference Room D', floor: '2nd Floor', capacity: 60, location: 'East Wing' },
    { name: 'Tech Hall 1', floor: '3rd Floor', capacity: 150, location: 'South Wing' },
    { name: 'Tech Hall 2', floor: '3rd Floor', capacity: 150, location: 'South Wing' },
  ];

  return (
    <div className="venue-page">
      <div className="venue-container">
        <h1 className="venue-title">Venue Map & Room Guide</h1>
        
        <div className="venue-layout">
          <div className="venue-map-container">
            <div className="venue-map">
              <div className="map-floor">
                <h3>3rd Floor - Tech Halls</h3>
                <div className="map-rooms">
                  <div className="map-room tech-hall">Tech Hall 1</div>
                  <div className="map-room tech-hall">Tech Hall 2</div>
                </div>
              </div>
              
              <div className="map-floor">
                <h3>2nd Floor - Conference Rooms</h3>
                <div className="map-rooms">
                  <div className="map-room conference">Conference Room B</div>
                  <div className="map-room conference">Conference Room C</div>
                  <div className="map-room conference">Conference Room D</div>
                </div>
              </div>
              
              <div className="map-floor">
                <h3>1st Floor - Grand Ballrooms</h3>
                <div className="map-rooms">
                  <div className="map-room ballroom">Grand Ballroom A</div>
                  <div className="map-room ballroom">Grand Ballroom B</div>
                </div>
              </div>
            </div>
          </div>

          <div className="venue-rooms-list">
            <h2>Room Directory</h2>
            <div className="rooms-grid">
              {rooms.map((room, index) => (
                <div key={index} className="room-card">
                  <div className="room-header">
                    <h3>{room.name}</h3>
                    <span className="room-capacity">{room.capacity} seats</span>
                  </div>
                  <div className="room-details">
                    <div className="room-detail-item">
                      <svg xmlns="http://www.w3.org/2000/svg" className="detail-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      <span>{room.floor}</span>
                    </div>
                    <div className="room-detail-item">
                      <svg xmlns="http://www.w3.org/2000/svg" className="detail-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{room.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Venue;

