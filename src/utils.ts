import { AdelaideTimeState } from './types';

/**
 * Gets the current time in Adelaide (ACST / ACDT)
 * and evaluates the restaurant's kitchen status:
 * Closed Monday. Open Tue-Sun 5:00 PM to 11:00 PM.
 */
export function getAdelaideTimeState(): AdelaideTimeState {
  const timeZone = 'Australia/Adelaide';
  const now = new Date();

  // Let's use a safer formatter to get individual parts
  const getPartVal = (options: Intl.DateTimeFormatOptions): string => {
    try {
      return new Intl.DateTimeFormat('en-US', { ...options, timeZone }).format(now);
    } catch {
      return '';
    }
  };

  const weekdayName = getPartVal({ weekday: 'long' }); // "Monday", "Tuesday", etc.
  const hourStr = getPartVal({ hour: 'numeric', hourCycle: 'h23' });
  const minuteStr = getPartVal({ minute: '2-digit' });
  const timeFormattedStr = getPartVal({ hour: 'numeric', minute: '2-digit', hour12: true });

  const hour = parseInt(hourStr, 10) || 0;
  const minute = parseInt(minuteStr, 10) || 0;

  // Day check
  const isMonday = weekdayName === 'Monday';
  const currentDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayIndexInWeek = currentDaysOfWeek.indexOf(weekdayName);

  // Opening hours: Tue-Sun 17:00 to 23:00 (5:00 PM to 11:00 PM)
  let isOpen = false;
  let statusMessage = 'Kitchen Closed';
  let subMessage = 'Open Tuesday - Sunday: 5:00 PM - 11:00 PM';
  let timeUntilNotice = '';

  if (isMonday) {
    isOpen = false;
    statusMessage = 'Kitchen Closed (Monday)';
    subMessage = 'Join us tomorrow from 5:00 PM';
    timeUntilNotice = 'Opens tomorrow at 5:00 PM';
  } else {
    // Tuesday - Sunday
    const minutesSinceMidnight = hour * 60 + minute;
    const openMinutes = 17 * 60; // 5:00 PM
    const closeMinutes = 23 * 60; // 11:00 PM

    if (minutesSinceMidnight >= openMinutes && minutesSinceMidnight < closeMinutes) {
      isOpen = true;
      const minLeft = closeMinutes - minutesSinceMidnight;
      if (minLeft <= 60) {
        statusMessage = 'Kitchen Closing Soon';
        subMessage = `Last orders in ${minLeft} min! Quick, order now!`;
        timeUntilNotice = `Closes in ${minLeft} minutes`;
      } else {
        statusMessage = 'Kitchen is Open';
        subMessage = 'Serving fresh sizzling wok specials right now!';
        timeUntilNotice = 'Open until 11:00 PM tonight';
      }
    } else if (minutesSinceMidnight < openMinutes) {
      isOpen = false;
      statusMessage = 'Kitchen Closed';
      const hoursUntil = Math.floor((openMinutes - minutesSinceMidnight) / 60);
      const minutesUntil = (openMinutes - minutesSinceMidnight) % 60;
      
      let countdown = '';
      if (hoursUntil > 0) {
        countdown += `${hoursUntil} hr${hoursUntil > 1 ? 's' : ''} `;
      }
      countdown += `${minutesUntil} min${minutesUntil > 1 ? 's' : ''}`;
      
      subMessage = `Pre-ordering starts in ${countdown}`;
      timeUntilNotice = `Opens at 5:00 PM today (${countdown} left)`;
    } else {
      // Past 11 PM
      isOpen = false;
      statusMessage = 'Kitchen Closed';
      const nextDayName = weekdayName === 'Sunday' ? 'Tuesday' : 'tomorrow';
      subMessage = `We are resting up. Welcome back ${nextDayName} at 5:00 PM.`;
      timeUntilNotice = `Opens ${nextDayName} at 5:00 PM`;
    }
  }

  return {
    currentTimeFormatted: timeFormattedStr || `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
    isOpen,
    statusMessage,
    subMessage,
    timeUntilNotice,
  };
}
