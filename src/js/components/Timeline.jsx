import React from 'react';

const Timeline = ({ currentTime, duration }) => {
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timeline">
      <div className="timeline-content">
        <span className="time-display">{formatTime(currentTime)}</span>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
          ></div>
        </div>
        <span className="time-display">{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default Timeline;