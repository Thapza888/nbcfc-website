/** Returns the nth Sunday of a given month (n starting at 1, monthIndex 0–11). */
export function getNthSunday(year, monthIndex, n) {
  const cursor = new Date(year, monthIndex, 1);
  let sundayCount = 0;

  while (cursor.getMonth() === monthIndex) {
    if (cursor.getDay() === 0) {
      sundayCount += 1;
      if (sundayCount === n) {
        return new Date(cursor);
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return null;
}

/** Returns the 4th Sunday of a given month (monthIndex 0–11). */
export function getFourthSunday(year, monthIndex) {
  return getNthSunday(year, monthIndex, 4);
}

/** Next upcoming 4th Sunday on or after `from` (local calendar). */
export function getNextFourthSunday(from = new Date()) {
  const start = new Date(from);
  start.setHours(0, 0, 0, 0);

  let year = start.getFullYear();
  let month = start.getMonth();

  for (let i = 0; i < 24; i += 1) {
    const candidate = getFourthSunday(year, month);
    if (candidate && candidate >= start) {
      return candidate;
    }
    month += 1;
    if (month > 11) {
      month = 0;
      year += 1;
    }
  }

  return getFourthSunday(start.getFullYear(), start.getMonth());
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function formatBaptismServiceDate(date) {
  return {
    day: String(date.getDate()),
    month: MONTH_NAMES[date.getMonth()],
    year: String(date.getFullYear()),
    weekday: 'Sunday',
  };
}

/** Jun–Aug 2026: baptism offered at 10:30 & 16:30 services only */
const BAPTISM_LIMITED_TIMES_START = new Date(2026, 5, 1);
const BAPTISM_LIMITED_TIMES_END = new Date(2026, 8, 1);

const DEFAULT_BAPTISM_SERVICE_TIMES = '8:30 AM · 10:30 AM · 5:00 PM';
const SUMMER_BAPTISM_SERVICE_TIMES = '10:30 AM · 4:30 PM';
/** When the next service is today, the evening baptism is off — mornings only. */
const TODAY_BAPTISM_SERVICE_TIMES = '8:30 AM · 10:30 AM';

function isToday(date) {
  const d = date instanceof Date ? date : new Date(date);
  const t = new Date();
  return d.getFullYear() === t.getFullYear()
    && d.getMonth() === t.getMonth()
    && d.getDate() === t.getDate();
}

export function isBaptismLimitedServiceSchedule(serviceDate) {
  if (!serviceDate) return false;
  const d = serviceDate instanceof Date ? serviceDate : new Date(serviceDate);
  d.setHours(12, 0, 0, 0);
  return d >= BAPTISM_LIMITED_TIMES_START && d < BAPTISM_LIMITED_TIMES_END;
}

export function getBaptismServiceTimesLabel(serviceDate = getNextFourthSunday()) {
  if (isBaptismLimitedServiceSchedule(serviceDate)) {
    return SUMMER_BAPTISM_SERVICE_TIMES;
  }
  if (serviceDate && isToday(serviceDate)) {
    return TODAY_BAPTISM_SERVICE_TIMES;
  }
  return DEFAULT_BAPTISM_SERVICE_TIMES;
}

export function getBaptismServiceIntro(serviceDate = getNextFourthSunday()) {
  const base =
    'Baptism is held on the 4th Sunday of every month during our Sunday services at the Transformation Centre.';
  if (isBaptismLimitedServiceSchedule(serviceDate)) {
    return `${base} For June, July, and August 2026, baptisms are offered at the 10:30 AM and 4:30 PM services only.`;
  }
  return base;
}
