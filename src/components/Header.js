import React from 'react';
import './Header.css';

export default function Header({ year }) {
  return (
    <div className="header animate-in delay-1">
      <div className="year-badge">{year}</div>
      <h1 className="title">Time Remaining</h1>
    </div>
  );
}
