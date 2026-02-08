import { useState, useEffect } from 'react';

export function useNotifications(stats) {
  const [notificationEnabled, setNotificationEnabled] = useState(false);

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'granted') {
      setNotificationEnabled(true);
    }
  }, []);

  const requestNotification = async () => {
    if (!('Notification' in window)) {
      alert('Notifications not supported on this device');
      return;
    }

    if (Notification.permission === 'granted') {
      return;
    }

    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      setNotificationEnabled(true);
      // Show test notification
      new Notification('Days Left in Year', {
        body: `${stats.daysLeft} days remaining in ${stats.year}. Make them count!`,
      });
    }
  };

  return { notificationEnabled, requestNotification };
}
