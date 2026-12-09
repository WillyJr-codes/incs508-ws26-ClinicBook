// Book, change and cancel (R01, R09 to R23, BR-1).
import { config } from '../config';
import type { Appointment, Reason, Result, Slot, TypeId, World } from './types';
import { HOUR } from './time';
import { checkSlot } from './slots';
import { blockedUntil } from './noshow';
import { fail, record, replaceAppointment } from './effects';

/** The sample patient who takes a slot first when the demo arms a conflict (R09, R17). */
export const otherPatientId = 'p-other';

/** A booking made inside the reminder lead time would never get a "24 hours before" reminder, so it counts as reminded. */
const remindedOnCreate = (now: number, start: number) => start - config.reminderHours * HOUR <= now;

const newId = (w: World) => `a${w.appointments.length + 1}`;

export const changeCutoff = (a: Appointment): number => a.start - config.changeCutoffHours * HOUR;

export const canModifyOnline = (w: World, a: Appointment): boolean => a.status === 'booked' && w.now <= changeCutoff(a);

export const upcoming = (w: World, patientId: string): Appointment[] =>
  w.appointments.filter((a) => a.patientId === patientId && a.status === 'booked' && a.start >= w.now).sort((a, b) => a.start - b.start);

export function book(w: World, actorId: string, patientId: string, type: TypeId, slot: Slot): Result {
  const actor = w.users.find((u) => u.id === actorId);
  if (!actor || !w.users.some((u) => u.id === patientId && u.role === 'patient')) return fail('notAllowed');
  const isPatient = actor.role === 'patient' && actor.id === patientId;
  if (!isPatient && actor.role !== 'reception') return fail('notAllowed');
  if (isPatient && blockedUntil(w, patientId) !== null) return fail('blocked');
  const check = checkSlot(w, type, slot);
  if (check !== 'ok') return fail(check);
  const appointment: Appointment = {
    id: newId(w),
    patientId,
    clinicianId: slot.clinicianId,
    type,
    start: slot.start,
    status: 'booked',
    reminded: remindedOnCreate(w.now, slot.start),
  };
  const next = { ...w, appointments: [...w.appointments, appointment] };
  return { ok: true, world: record(next, actorId, appointment, 'booked'), appointment };
}

/** Demo: another patient books the slot first. Does nothing if the slot is not free. */
export function takeSlot(w: World, type: TypeId, slot: Slot): World {
  if (checkSlot(w, type, slot) !== 'ok') return w;
  const taken: Appointment = {
    id: newId(w),
    patientId: otherPatientId,
    clinicianId: slot.clinicianId,
    type,
    start: slot.start,
    status: 'booked',
    reminded: remindedOnCreate(w.now, slot.start),
  };
  return { ...w, appointments: [...w.appointments, taken] };
}

/** R20 to R22: patients act on their own bookings until the cutoff, reception always. */
function denial(w: World, actorId: string, a: Appointment | undefined): Reason | null {
  const actor = w.users.find((u) => u.id === actorId);
  if (!a || !actor || a.status !== 'booked') return 'notAllowed';
  if (actor.role === 'reception') return null;
  if (actor.role === 'patient' && a.patientId === actorId) return canModifyOnline(w, a) ? null : 'pastCutoff';
  return 'notAllowed';
}

export function cancel(w: World, actorId: string, appointmentId: string): Result {
  const a = w.appointments.find((x) => x.id === appointmentId);
  const denied = denial(w, actorId, a);
  if (denied || !a) return fail(denied ?? 'notAllowed');
  const updated = { ...a, status: 'canceled' as const };
  return { ok: true, world: record(replaceAppointment(w, updated), actorId, updated, 'canceled'), appointment: updated };
}

export function change(w: World, actorId: string, appointmentId: string, slot: Slot): Result {
  const a = w.appointments.find((x) => x.id === appointmentId);
  const denied = denial(w, actorId, a);
  if (denied || !a) return fail(denied ?? 'notAllowed');
  if (slot.start === a.start && slot.clinicianId === a.clinicianId) return fail('slotTaken');
  const check = checkSlot(w, a.type, slot, a.id);
  if (check !== 'ok') return fail(check);
  const updated = { ...a, clinicianId: slot.clinicianId, start: slot.start, reminded: remindedOnCreate(w.now, slot.start) };
  return { ok: true, world: record(replaceAppointment(w, updated), actorId, updated, 'changed'), appointment: updated };
}
