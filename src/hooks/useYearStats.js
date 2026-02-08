import { useState, useEffect } from 'react';

export function useYearStats() {
  const [stats, setStats] = useState({
    daysLeft: 0,
    daysPassed: 0,
    weeksLeft: 0,
    progress: 0,
    year: new Date().getFullYear(),
    totalDays: 365
  });

  useEffect(() => {
    const calculateStats = () => {
      const now = new Date();
      const year = now.getFullYear();
      const startOfYear = new Date(year, 0, 1);
      const endOfYear = new Date(year, 11, 31, 23, 59, 59);
      const totalDays = Math.ceil((endOfYear - startOfYear) / (1000 * 60 * 60 * 24)) + 1;
      
      const daysLeft = Math.ceil((endOfYear - now) / (1000 * 60 * 60 * 24));
      const daysPassed = totalDays - daysLeft;
      const weeksLeft = Math.ceil(daysLeft / 7);
      const progress = ((daysPassed / totalDays) * 100);

      setStats({
        daysLeft,
        daysPassed,
        weeksLeft,
        progress,
        year,
        totalDays
      });
    };

    calculateStats();
    const interval = setInterval(calculateStats, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  return stats;
}
