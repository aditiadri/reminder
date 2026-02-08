import React from 'react';
import './NotificationPanel.css';

export default function NotificationPanel({ notificationEnabled, onRequestNotification }) {
  return (
    <div className="notification-section animate-in delay-4">
      <button
        onClick={onRequestNotification}
        className={`notification-btn ${notificationEnabled ? 'enabled' : ''}`}
      >
        {notificationEnabled ? '✓ Daily Reminders Enabled' : '🔔 Enable Daily Reminders'}
      </button>
      {notificationEnabled && (
        <div className="notification-info">
          You'll receive a daily reminder at 9:00 AM
        </div>
      )}
    </div>
  );
}
