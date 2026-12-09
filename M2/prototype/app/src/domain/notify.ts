// Reminder channel (R49, R50) and the demo clock that sends reminders (R24, R25).
import { config } from '../config';
import type { Channel, Result, World } from './types';
import { HOUR, MINUTE } from './time';
import { fail, makeMessage } from './effects';

export function setChannel(w: World, patientId: string, channel: Channel, mobile?: string): Result {
  if (!w.users.some((u) => u.id === patientId && u.role === 'patient')) return fail('notAllowed');
  const number = (mobile ?? w.settings[patientId]?.mobile)?.trim();
  if (channel === 'sms' && !number) return fail('needMobile');
  return { ok: true, world: { ...w, settings: { ...w.settings, [patientId]: { channel, mobile: number || undefined } } } };
}

/** Moves the clock and sends each reminder that has become due, once. */
export function advance(w: World, minutes: number): World {
  const now = w.now + minutes * MINUTE;
  const due = w.appointments
    .filter((a) => a.status === 'booked' && !a.reminded && a.start > now && a.start - config.reminderHours * HOUR <= now)
    .sort((a, b) => a.start - b.start);
  const sent = due.map((a, i) => makeMessage(w, a, 'reminder', now, `m${w.outbox.length + i + 1}`));
  const ids = new Set(due.map((a) => a.id));
  return {
    ...w,
    now,
    outbox: [...w.outbox, ...sent],
    appointments: w.appointments.map((a) => (ids.has(a.id) ? { ...a, reminded: true } : a)),
  };
}
