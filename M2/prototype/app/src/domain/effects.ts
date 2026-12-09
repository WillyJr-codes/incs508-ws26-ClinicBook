// What every booking action leaves behind: a message (where one is due), a MediDesk entry (R45, R46) and an audit entry (R55).
import type { Appointment, AuditEntry, MediDeskEntry, Message, MessageKind, Reason, Result, World } from './types';
import { config } from '../config';

export const fail = (reason: Reason): Result => ({ ok: false, reason });

export const replaceAppointment = (w: World, a: Appointment): World => ({
  ...w,
  appointments: w.appointments.map((x) => (x.id === a.id ? a : x)),
});

/** Confidential types are left out of every message (R11, R23, R25, R37). */
export function makeMessage(w: World, a: Appointment, kind: MessageKind, at: number, id: string): Message {
  const settings = w.settings[a.patientId] ?? { channel: 'email' as const };
  const patient = w.users.find((u) => u.id === a.patientId);
  return {
    id,
    at,
    patientId: a.patientId,
    channel: settings.channel,
    to: (settings.channel === 'sms' ? settings.mobile : patient?.email) ?? '',
    kind,
    start: a.start,
    clinicianId: a.clinicianId,
    type: config.types[a.type].confidential ? null : a.type,
  };
}

const auditAction: Record<MediDeskEntry['action'], AuditEntry['action']> = {
  booked: 'create',
  changed: 'change',
  canceled: 'cancel',
  noShow: 'noShow',
  attended: 'attended',
};

export function record(w: World, actorId: string, a: Appointment, action: MediDeskEntry['action']): World {
  return {
    ...w,
    outbox: action === 'attended' ? w.outbox : [...w.outbox, makeMessage(w, a, action, w.now, `m${w.outbox.length + 1}`)],
    medidesk: [...w.medidesk, { id: `d${w.medidesk.length + 1}`, at: w.now, action, appointmentId: a.id, clinicianId: a.clinicianId, start: a.start }],
    audit: [...w.audit, { id: `l${w.audit.length + 1}`, at: w.now, userId: actorId, action: auditAction[action], detail: a.id }],
  };
}

export function logView(w: World, userId: string, detail: string): World {
  return { ...w, audit: [...w.audit, { id: `l${w.audit.length + 1}`, at: w.now, userId, action: 'view', detail }] };
}
