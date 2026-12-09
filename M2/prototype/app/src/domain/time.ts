// Local-time helpers. Calendar math goes through Date so day changes stay correct.
export const MINUTE = 60_000;
export const HOUR = 60 * MINUTE;

export function startOfDay(t: number): number {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function addDays(t: number, n: number): number {
  const d = new Date(t);
  d.setDate(d.getDate() + n);
  return d.getTime();
}

export function minutesOfDay(t: number): number {
  const d = new Date(t);
  return d.getHours() * 60 + d.getMinutes();
}

/** 1 = Monday ... 7 = Sunday. */
export function weekday(t: number): number {
  const day = new Date(t).getDay();
  return day === 0 ? 7 : day;
}

/** The moment `minutes` after midnight on the day that starts at `day`. */
export function atMinute(day: number, minutes: number): number {
  const d = new Date(day);
  d.setHours(0, minutes, 0, 0);
  return d.getTime();
}
