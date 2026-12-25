// Days the learner studied, as local yyyy-mm-dd strings.
const KEY = 'hnn:days';

export function localDate(ms = Date.now()) {
  const d = new Date(ms);
  const two = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

const shift = (day, by) => {
  const [y, m, d] = day.split('-').map(Number);
  return localDate(new Date(y, m - 1, d + by).getTime());
};

export const lastSevenDays = (today) => Array.from({ length: 7 }, (_, i) => shift(today, i - 6));

/** Consecutive days ending today, or yesterday while today is still open. */
export function streak(days, today) {
  const set = new Set(days);
  let day = set.has(today) ? today : shift(today, -1);
  let n = 0;
  while (set.has(day)) {
    n += 1;
    day = shift(day, -1);
  }
  return n;
}

export function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export const readDays = () => readJson(KEY, []);

export function markDay() {
  const days = readDays();
  const today = localDate();
  if (days.includes(today)) return days;
  const next = [...days, today].slice(-400);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full: the streak just does not move */
  }
  return next;
}
