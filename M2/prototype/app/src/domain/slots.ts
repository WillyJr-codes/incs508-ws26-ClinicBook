// Which slots exist (R03, BR-3 to BR-5).
import { config } from '../config';
import type { Appointment, Clinician, Slot, TypeId, World } from './types';
import { MINUTE, addDays, atMinute, startOfDay, weekday } from './time';

export const endOf = (a: Appointment): number => a.start + config.types[a.type].minutes * MINUTE;

const overlaps = (s1: number, e1: number, s2: number, e2: number) => s1 < e2 && s2 < e1;

export function cliniciansFor(w: World, type: TypeId): Clinician[] {
  return w.clinicians.filter((c) => c.role === config.types[type].role);
}

/** Start of each open weekday from today to the end of the booking horizon. */
export function bookableDays(w: World): number[] {
  const today = startOfDay(w.now);
  const days: number[] = [];
  for (let i = 0; i <= config.horizonDays; i++) {
    const day = addDays(today, i);
    if (config.openingHours[weekday(day)]) days.push(day);
  }
  return days;
}

/** Slots that meet the opening hours, horizon, lead time, working time and MediDesk blocks. Other bookings are not looked at. */
function ruleSlots(w: World, type: TypeId, day: number, clinicianId?: string): Slot[] {
  const hours = config.openingHours[weekday(day)];
  const dayStart = startOfDay(day);
  if (!hours || !bookableDays(w).includes(dayStart)) return [];
  const { minutes, step } = config.types[type];
  const slots: Slot[] = [];
  for (const c of cliniciansFor(w, type)) {
    if (clinicianId && c.id !== clinicianId) continue;
    for (const wt of w.working.filter((x) => x.clinicianId === c.id && x.weekday === weekday(day))) {
      const from = Math.max(hours[0], wt.from);
      const to = Math.min(hours[1], wt.to);
      for (let m = Math.ceil(from / step) * step; m + minutes <= to; m += step) {
        const start = atMinute(dayStart, m);
        const end = start + minutes * MINUTE;
        const blocked = w.blocks.some((b) => b.clinicianId === c.id && overlaps(start, end, b.start, b.end));
        if (start >= w.now + config.leadMinutes * MINUTE && !blocked) slots.push({ clinicianId: c.id, start });
      }
    }
  }
  return slots;
}

function isTaken(w: World, type: TypeId, slot: Slot, ignoreId?: string): boolean {
  const end = slot.start + config.types[type].minutes * MINUTE;
  return w.appointments.some(
    (a) => a.status !== 'canceled' && a.id !== ignoreId && a.clinicianId === slot.clinicianId && overlaps(slot.start, end, a.start, endOf(a)),
  );
}

/** Free slots of a type on a day, sorted by start. */
export function freeSlots(w: World, type: TypeId, day: number, clinicianId?: string): Slot[] {
  return ruleSlots(w, type, day, clinicianId)
    .filter((s) => !isTaken(w, type, s))
    .sort((a, b) => a.start - b.start || a.clinicianId.localeCompare(b.clinicianId));
}

export function firstDayWithSlots(w: World, type: TypeId): number | null {
  return bookableDays(w).find((day) => freeSlots(w, type, day).length > 0) ?? null;
}

/** Whether a slot may be booked. `ignoreId` is the booking being changed, so its old time does not block the new one. */
export function checkSlot(w: World, type: TypeId, slot: Slot, ignoreId?: string): 'ok' | 'slotTaken' | 'outsideRules' {
  const valid = ruleSlots(w, type, startOfDay(slot.start), slot.clinicianId).some((s) => s.start === slot.start);
  if (!valid) return 'outsideRules';
  return isTaken(w, type, slot, ignoreId) ? 'slotTaken' : 'ok';
}
