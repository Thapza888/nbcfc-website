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

/* ── Resumed months ───────────────────────────────────────────────
   Baptism normally falls on the 4th Sunday. A month it comes back after a
   break can be pinned to a different Sunday instead: the January 2027 service
   is the 5th Sunday, 31 January. Keyed 'YYYY-MM' → day of month, so the one
   exception lives in one line. */
const BAPTISM_SERVICE_OVERRIDES = {
  '2027-01': 31,
};

/** The baptism Sunday for a given month: the 4th Sunday, or the pinned day for
    a resumed month. */
export function getBaptismSunday(year, monthIndex) {
  const key = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
  const day = BAPTISM_SERVICE_OVERRIDES[key];
  return day ? new Date(year, monthIndex, day) : getFourthSunday(year, monthIndex);
}

/* ── Paused months ────────────────────────────────────────────────
   Baptism is not held in December 2026. It resumes on the 4th Sunday of
   January 2027 — 24 January. Ranges are [start, end) in local time, so a whole
   month is written as first-of-month → first-of-next-month. */
const BAPTISM_PAUSE_PERIODS = [
  { start: new Date(2026, 11, 1), end: new Date(2027, 0, 1) },
];

/** True when baptism is not held on `date`. Compared at midday so a time-of-day
    or DST difference can never move a date across a boundary. */
export function isBaptismPaused(date) {
  if (!date) return false;
  const d = date instanceof Date ? new Date(date) : new Date(date);
  d.setHours(12, 0, 0, 0);
  return BAPTISM_PAUSE_PERIODS.some(({ start, end }) => d >= start && d < end);
}

/** True when `serviceDate` is the first service back after a pause. This is what
    the resume note hangs on: it shows for that Sunday only and disappears by
    itself once the following month's service becomes the next one. */
export function isFirstServiceAfterPause(serviceDate) {
  if (!serviceDate) return false;
  const d = serviceDate instanceof Date ? serviceDate : new Date(serviceDate);
  const previousMonth = new Date(d.getFullYear(), d.getMonth() - 1, 15);
  return isBaptismPaused(previousMonth);
}

/** YYYY-MM-DD in the local calendar. */
function toLocalIso(date) {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

/** Sundays that run in the morning services only. The 31 January 2027 service
    that resumes after the December 2026 break is the first of them. */
const AM_ONLY_BAPTISM_DATES = new Set(['2027-01-31']);

function isAmOnlyBaptism(serviceDate) {
  if (!serviceDate) return false;
  const d = serviceDate instanceof Date ? serviceDate : new Date(serviceDate);
  return AM_ONLY_BAPTISM_DATES.has(toLocalIso(d));
}

/** Next upcoming baptism service on or after `from` — the 4th Sunday, skipping
    paused months and honouring a resumed-month override (January 2027 → 31st). */
export function getNextBaptismService(from = new Date()) {
  const start = new Date(from);
  start.setHours(0, 0, 0, 0);

  let year = start.getFullYear();
  let month = start.getMonth();

  for (let i = 0; i < 24; i += 1) {
    const candidate = getBaptismSunday(year, month);
    if (candidate && candidate >= start && !isBaptismPaused(candidate)) {
      return candidate;
    }
    month += 1;
    if (month > 11) {
      month = 0;
      year += 1;
    }
  }

  return getBaptismSunday(start.getFullYear(), start.getMonth());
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
/** Morning services only. The evening baptism is off when the service is today,
    and the Sunday that resumes after a break runs in the mornings too. */
const MORNINGS_ONLY_BAPTISM_SERVICE_TIMES = '8:30 AM · 10:30 AM';
const TODAY_BAPTISM_SERVICE_TIMES = MORNINGS_ONLY_BAPTISM_SERVICE_TIMES;
const RESUME_BAPTISM_SERVICE_TIMES = MORNINGS_ONLY_BAPTISM_SERVICE_TIMES;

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

export function getBaptismServiceTimesLabel(serviceDate = getNextBaptismService()) {
  if (isBaptismLimitedServiceSchedule(serviceDate)) {
    return SUMMER_BAPTISM_SERVICE_TIMES;
  }
  if (isAmOnlyBaptism(serviceDate)) {
    return RESUME_BAPTISM_SERVICE_TIMES;
  }
  if (serviceDate && isToday(serviceDate)) {
    return TODAY_BAPTISM_SERVICE_TIMES;
  }
  return DEFAULT_BAPTISM_SERVICE_TIMES;
}

/** The "kindly note" line shown while the next service is the first one back
    after a pause. Returns null when there is nothing to announce, so the page
    renders it conditionally and it retires itself once the break is behind us.
    Month and date are read off the service, so the wording cannot drift from
    the card. */
export function getBaptismResumeNote(serviceDate) {
  if (!serviceDate || !isFirstServiceAfterPause(serviceDate)) return null;
  const d = serviceDate instanceof Date ? serviceDate : new Date(serviceDate);
  const { day, month, year } = formatBaptismServiceDate(d);
  return `Kindly note that Baptism Sunday will resume in ${month} ${year}. `
    + `First one being on the ${day} ${month} ${year} during our AM Services only.`;
}

export function getBaptismServiceIntro(serviceDate = getNextBaptismService()) {
  const base =
    'Baptism is held on the 4th Sunday of every month during our Sunday services at the Transformation Centre.';
  if (isBaptismLimitedServiceSchedule(serviceDate)) {
    return `${base} For June, July, and August 2026, baptisms are offered at the 10:30 AM and 4:30 PM services only.`;
  }
  return base;
}
