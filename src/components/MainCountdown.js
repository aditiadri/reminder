import React from 'react';
import './MainCountdown.css';

export default function MainCountdown({ daysLeft, progress, year }) {
  return (
    <div className="countdown-card animate-in delay-2">
      <div className="countdown-inner">
        <div className="days-number">{daysLeft}</div>
        <div className="days-label">days left to make it count</div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="progress-text">
          {progress.toFixed(1)}% of {year} complete
        </div>
      </div>
    </div>
  );
}
