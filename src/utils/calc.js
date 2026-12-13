// Pure calculations for the timeline and funds tools. No React here, so they can be tested on their own.
const DAY = 86400000;

export const parseDate = (value) => {
  const parts = (value ?? '').split('-');
  if (parts.length !== 3) return null;
  const t = Date.UTC(+parts[0], +parts[1] - 1, +parts[2]);
  return Number.isFinite(t) ? t : null;
};

export const formatDate = (t) =>
  new Date(t).toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });

const eur0 = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const eur2 = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
export const euro = (n) => eur0.format(n);
export const euroCents = (n) => eur2.format(n);

// Usual decision window is 4–12 weeks after the file reaches the district authority; the legal limit is 90 days.
export const computeTimeline = (filed, arrived, deadline) => {
  if (filed === null || arrived === null || deadline === null) return null;
  const fast = arrived + 28 * DAY;
  const slow = arrived + 84 * DAY;
  const legal = arrived + 90 * DAY;
  const status = slow <= deadline ? 'good' : fast <= deadline ? 'tight' : 'late';
  const daysToDeadline = Math.round((deadline - arrived) / DAY);
  return { filed, arrived, deadline, fast, slow, legal, status, daysToDeadline };
};

// Monthly requirement rises by every euro of rent above the allowance. Spend adds tuition + ÖH in Oct and Mar.
export const computeFunds = ({ rent, living, insured }, f) => {
  const over = Math.max(0, rent - f.rentThreshold);
  const monthly = f.base + over + (insured ? f.insurance : 0);
  const required = monthly * 12;
  let total = 0;
  const cumulative = Array.from({ length: 12 }, (_, i) => {
    total += living + (i === 0 || i === 5 ? f.tuition + f.oeh : 0);
    return total;
  });
  return { over, monthly, required, cumulative, spend: total };
};
