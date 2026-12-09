// Schedule views (R26 to R33, BR-2).
import { config } from '../config';
import type { ScheduleRow, User, World } from './types';
import { addDays, startOfDay } from './time';
import { endOf } from './slots';

/** The day's rows for a viewer. Reception sees no type or clinician of a confidential appointment (R33). */
export function scheduleFor(w: World, viewer: User, day: number): ScheduleRow[] {
  const dayStart = startOfDay(day);
  const today = startOfDay(w.now);
  if (dayStart < addDays(today, -config.scheduleBackDays) || dayStart > addDays(today, config.horizonDays)) return [];
  const visible = w.appointments.filter((a) => {
    if (a.status === 'canceled' || startOfDay(a.start) !== dayStart) return false;
    if (viewer.role === 'reception') return true;
    return viewer.role === 'clinician' && a.clinicianId === viewer.clinicianId;
  });
  return visible
    .sort((a, b) => a.start - b.start || a.clinicianId.localeCompare(b.clinicianId))
    .map((a) => {
      const hidden = viewer.role === 'reception' && config.types[a.type].confidential;
      return {
        appointmentId: a.id,
        start: a.start,
        end: endOf(a),
        patientName: w.users.find((u) => u.id === a.patientId)?.name ?? '',
        status: a.status,
        type: hidden ? null : a.type,
        clinicianId: hidden ? null : a.clinicianId,
      };
    });
}
