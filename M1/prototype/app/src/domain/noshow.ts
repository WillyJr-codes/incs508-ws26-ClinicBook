// No-shows and the online booking block (R34 to R41).
import { config } from '../config';
import type { Appointment, Result, World } from './types';
import { MINUTE, addDays, startOfDay } from './time';
import { fail, record, replaceAppointment } from './effects';

const isReception = (w: World, userId: string) => w.users.some((u) => u.id === userId && u.role === 'reception');

export const canRecordNoShow = (w: World, a: Appointment): boolean =>
  a.status === 'booked' && w.now >= a.start + config.noShowWaitMinutes * MINUTE;

/** R36: a no-show can become attended until the end of the appointment's day. */
export const canCorrectNoShow = (w: World, a: Appointment): boolean =>
  a.status === 'noShow' && w.now < addDays(startOfDay(a.start), 1);

export const noShowCount = (w: World, patientId: string): number =>
  w.appointments.filter(
    (a) => a.patientId === patientId && a.status === 'noShow' && a.start >= addDays(w.now, -config.noShowWindowDays) && a.start <= w.now,
  ).length;

/**
 * A no-show that reaches the limit within the window starts a block (R38). Confidential ones do not count (R39).
 * The window is measured back from that no-show, so a running block does not end early when an older one ages out.
 */
export function blockedUntil(w: World, patientId: string): number | null {
  const starts = w.appointments
    .filter((a) => a.patientId === patientId && a.status === 'noShow' && a.start <= w.now && !config.types[a.type].confidential)
    .map((a) => a.start)
    .sort((a, b) => a - b);
  const reached = starts.filter((t, i) => {
    const first = starts[i - config.noShowLimit + 1];
    return first !== undefined && first >= addDays(t, -config.noShowWindowDays);
  });
  const last = reached.at(-1);
  if (last === undefined) return null;
  const until = addDays(last, config.blockDays);
  return until > w.now ? until : null;
}

export function recordNoShow(w: World, actorId: string, appointmentId: string): Result {
  const a = w.appointments.find((x) => x.id === appointmentId);
  if (!a || !isReception(w, actorId) || a.status !== 'booked') return fail('notAllowed');
  if (!canRecordNoShow(w, a)) return fail('tooEarly');
  const updated = { ...a, status: 'noShow' as const };
  return { ok: true, world: record(replaceAppointment(w, updated), actorId, updated, 'noShow'), appointment: updated };
}

export function recordAttended(w: World, actorId: string, appointmentId: string): Result {
  const a = w.appointments.find((x) => x.id === appointmentId);
  if (!a || !isReception(w, actorId) || (a.status !== 'booked' && a.status !== 'noShow')) return fail('notAllowed');
  if (a.status === 'noShow' && !canCorrectNoShow(w, a)) return fail('tooLate');
  const updated = { ...a, status: 'attended' as const };
  return { ok: true, world: record(replaceAppointment(w, updated), actorId, updated, 'attended'), appointment: updated };
}
