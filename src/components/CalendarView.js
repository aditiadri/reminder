import React from 'react';
import './CalendarView.css';

export default function CalendarView({ totalDays, daysPassed }) {
  const calendarDays = Array.from({ length: totalDays }, (_, i) => i + 1);

  return (
    <div className="calendar-section animate-in delay-4">
      <div className="calendar-header">
        <span className="calendar-title">Year Overview</span>
        <span className="calendar-subtitle">Each square = 1 day</span>
      </div>
      <div className="calendar-grid">
        {calendarDays.map((day) => {
          let className = 'calendar-day';
          if (day < daysPassed) className += ' day-passed';
          if (day === daysPassed) className += ' day-today';
          
          return (
            <div
              key={day}
              className={className}
              title={`Day ${day}`}
            />
          );
        })}
      </div>
    </div>
  );
}
