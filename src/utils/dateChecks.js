// Pure date checks for the "Check your dates" section on the university pages. No React here, so they can be tested on their own.
import { computeTimeline } from './calc.js';

const DAY = 86400000;
export const TIGHT_DAYS = 14;

// The visitor's own calendar date, as UTC midnight so that it compares with parseDate().
export const todayDate = (now = new Date()) => Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

// `opens` and `closes` are both days on which you can still apply.
export const checkApplication = ({ planned, today, opens, closes, intakeStart }) => {
  if (planned === null) return null;
  if (planned < today) return { status: 'past' };
  if (planned >= intakeStart) return { status: 'outside' };
  if (planned < opens) return { status: 'early' };
  if (planned > closes) return { status: 'late' };
  const daysLeft = Math.round((closes - planned) / DAY);
  return { status: daysLeft <= TIGHT_DAYS ? 'tight' : 'good', daysLeft };
};

export const checkPermit = (filed, arrived, deadline) => {
  const timeline = computeTimeline(filed, arrived, deadline);
  if (!timeline) return null;
  return arrived < filed ? { status: 'order' } : timeline;
};
