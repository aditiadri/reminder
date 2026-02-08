import React from 'react';
import './InstallPrompt.css';

export default function InstallPrompt() {
  return (
    <div className="install-prompt">
      <div className="install-icon">📱</div>
      <div className="install-text">
        <strong>Add to Home Screen</strong>
        <p>Tap Share → Add to Home Screen for the full app experience</p>
      </div>
    </div>
  );
}
