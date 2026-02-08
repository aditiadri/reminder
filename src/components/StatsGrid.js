import React from 'react';
import StatCard from './StatCard';
import './StatsGrid.css';

export default function StatsGrid({ daysPassed, weeksLeft }) {
  return (
    <div className="stats-grid animate-in delay-3">
      <StatCard 
        icon="📅"
        value={daysPassed}
        label="Days Gone"
      />
      <StatCard 
        icon="🗓️"
        value={weeksLeft}
        label="Weeks Left"
      />
    </div>
  );
}
