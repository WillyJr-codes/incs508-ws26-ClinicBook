import { config } from '../../config';
import { addDays, weekday, type Slot } from '../../domain';

/** First and last whole hour of the timetable, taken from the opening hours so the grid follows config.ts. */
const hours = Object.values(config.openingHours);
export const firstHour = Math.min(...hours.map(([from]) => from)) / 60;
export const lastHour = Math.max(...hours.map(([, to]) => to)) / 60;
export const hourRows = Array.from({ length: lastHour - firstHour }, (_, i) => firstHour + i);

/** Minutes from midnight as 08:30. Not locale dependent: the 24-hour clock is the same in both languages. */
export function clock(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

/** Days grouped by calendar week, Monday first. */
export function groupWeeks(days: number[]): number[][] {
  const weeks = new Map<number, number[]>();
  for (const day of days) {
    const monday = addDays(day, 1 - weekday(day));
    weeks.set(monday, [...(weeks.get(monday) ?? []), day]);
  }
  return [...weeks.values()];
}

export const slotKey = (s: Slot) => `${s.clinicianId}|${s.start}`;

/** Which slot a button stands for while a visit is dragged. Kept out of the page, because it names the clinician (R33). */
export const slotOfButton = new WeakMap<Element, Slot>();
