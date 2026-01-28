
import { TimeMode, TimeData } from '../types';

export const getTimeData = (mode: TimeMode): TimeData => {
  const now = new Date();
  
  switch (mode) {
    case TimeMode.DAY: {
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentSecond = now.getSeconds();
      
      const cells = 24;
      const progress = Array(24).fill(0);
      const labels = Array.from({ length: 24 }, (_, i) => `${i}:00`);

      for (let i = 0; i < 24; i++) {
        if (i < currentHour) {
          progress[i] = 0; // Passed
        } else if (i === currentHour) {
          // Current hour: remaining proportional to minutes left
          progress[i] = 1 - (currentMinute * 60 + currentSecond) / 3600;
        } else {
          progress[i] = 1; // Future
        }
      }
      return { cells, progress, labels };
    }

    case TimeMode.WEEK: {
      const dayOfWeek = (now.getDay() + 6) % 7; // Convert to Mon-Sun (0-6)
      const currentHour = now.getHours();
      
      const cells = 7;
      const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const progress = Array(7).fill(0);

      for (let i = 0; i < 7; i++) {
        if (i < dayOfWeek) {
          progress[i] = 0;
        } else if (i === dayOfWeek) {
          progress[i] = 1 - (currentHour / 24);
        } else {
          progress[i] = 1;
        }
      }
      return { cells, progress, labels };
    }

    case TimeMode.MONTH: {
      const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      const currentDay = now.getDate() - 1; // 0-indexed
      const currentHour = now.getHours();
      
      const cells = daysInMonth;
      const labels = Array.from({ length: daysInMonth }, (_, i) => `${i + 1}`);
      const progress = Array(daysInMonth).fill(0);

      for (let i = 0; i < daysInMonth; i++) {
        if (i < currentDay) {
          progress[i] = 0;
        } else if (i === currentDay) {
          progress[i] = 1 - (currentHour / 24);
        } else {
          progress[i] = 1;
        }
      }
      return { cells, progress, labels };
    }

    case TimeMode.YEAR: {
      const currentMonth = now.getMonth();
      const currentDay = now.getDate();
      const daysInCurrentMonth = new Date(now.getFullYear(), currentMonth + 1, 0).getDate();
      
      const cells = 12;
      const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const progress = Array(12).fill(0);

      for (let i = 0; i < 12; i++) {
        if (i < currentMonth) {
          progress[i] = 0;
        } else if (i === currentMonth) {
          progress[i] = 1 - (currentDay / daysInCurrentMonth);
        } else {
          progress[i] = 1;
        }
      }
      return { cells, progress, labels };
    }
    
    default:
      return { cells: 0, progress: [], labels: [] };
  }
};
