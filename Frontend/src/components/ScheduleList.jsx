import React from 'react';
import SessionCard from './SessionCard';
import './ScheduleList.css';

const ScheduleList = ({ sessions, onBookmark, bookmarkedIds = [] }) => {
  if (!sessions || sessions.length === 0) {
    return <div className="no-sessions">No sessions scheduled for today.</div>;
  }

  return (
    <div className="schedule-list">
      {sessions.map(session => (
        <SessionCard
          key={session.id}
          session={session}
          onBookmark={onBookmark}
          isBookmarked={bookmarkedIds.includes(String(session.id))}
        />
      ))}
    </div>
  );
};

export default ScheduleList;
