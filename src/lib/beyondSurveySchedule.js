/** Beyond Conference feedback survey — opens after the final night (SAST). */
export const BEYOND_SURVEY_OPEN_ISO = '2026-07-02T21:00:00+02:00';

export const BEYOND_SURVEY_OPEN_MS = Date.parse(BEYOND_SURVEY_OPEN_ISO);

export const BEYOND_SURVEY_OPEN_LABEL = 'Thursday 2 July 2026 at 9:00 PM';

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

/** Open on localhost/dev for tweaking; production waits until BEYOND_SURVEY_OPEN_MS. */
export function isBeyondSurveyOpen(now = Date.now()) {
  if (isLocalDevEnvironment()) {
    return true;
  }

  return now >= BEYOND_SURVEY_OPEN_MS;
}

export function isBeyondSurveyAdminAccess(password) {
  const ADMIN_PASSWORD = process.env.BEYOND_SURVEY_ADMIN_PASSWORD || 'Admin1704';
  return typeof password === 'string' && password === ADMIN_PASSWORD;
}
