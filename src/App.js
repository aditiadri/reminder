import React from 'react';
import Header from './components/Header';
import MainCountdown from './components/MainCountdown';
import StatsGrid from './components/StatsGrid';
import CalendarView from './components/CalendarView';
import NotificationPanel from './components/NotificationPanel';
import InstallPrompt from './components/InstallPrompt';
import { useYearStats } from './hooks/useYearStats';
import { useNotifications } from './hooks/useNotifications';
import { useInstallPrompt } from './hooks/useInstallPrompt';
import './styles/App.css';

export default function App() {
  const stats = useYearStats();
  const { notificationEnabled, requestNotification } = useNotifications(stats);
  const showInstall = useInstallPrompt();

  return (
    <div className="app-container">
      <div className="app-content">
        <Header year={stats.year} />
        <MainCountdown 
          daysLeft={stats.daysLeft}
          progress={stats.progress}
          year={stats.year}
        />
        <StatsGrid 
          daysPassed={stats.daysPassed}
          weeksLeft={stats.weeksLeft}
        />
        <CalendarView 
          totalDays={stats.totalDays}
          daysPassed={stats.daysPassed}
        />
        <NotificationPanel
          notificationEnabled={notificationEnabled}
          onRequestNotification={requestNotification}
        />
        {showInstall && <InstallPrompt />}
      </div>
    </div>
  );
}
