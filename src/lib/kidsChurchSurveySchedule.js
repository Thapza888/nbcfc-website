/** Kids Church Parent Feedback Survey — opens NOW for feedback collection. */
export const KIDS_CHURCH_SURVEY_OPEN_ISO = '2026-08-04T00:00:00+02:00';

export const KIDS_CHURCH_SURVEY_OPEN_MS = Date.parse(KIDS_CHURCH_SURVEY_OPEN_ISO);

export const KIDS_CHURCH_SURVEY_OPEN_LABEL = 'Monday 4 August 2026';

function isLocalDevEnvironment() {
  if (process.env.NODE_ENV === 'development') {
    return true;
  }

  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    return host === 'localhost' || host === '127.0.0.1';
  }

  return false;
}

export function isKidsChurchSurveyOpen(now = Date.now()) {
  if (isLocalDevEnvironment()) {
    return true;
  }

  return now >= KIDS_CHURCH_SURVEY_OPEN_MS;
}

export function isKidsChurchSurveyAdminAccess(password) {
  const ADMIN_PASSWORD = process.env.KIDS_CHURCH_SURVEY_ADMIN_PASSWORD || 'Admin1704';
  return typeof password === 'string' && password === ADMIN_PASSWORD;
}
