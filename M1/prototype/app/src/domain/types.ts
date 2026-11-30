// Shared data shapes. Times are epoch milliseconds in local time.
import type { config } from '../config';

export type TypeId = keyof typeof config.types;
export type Role = 'patient' | 'reception' | 'clinician';
export type Status = 'booked' | 'canceled' | 'attended' | 'noShow';
export type Channel = 'email' | 'sms';
export type Lang = 'en' | 'de';

/** What the university login hands over (R44), plus the staff role. */
export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  /** Patients only. */
  status?: 'student' | 'employee';
  /** Clinician users only. */
  clinicianId?: string;
}

export interface Clinician {
  id: string;
  name: string;
  role: 'physician' | 'nurse' | 'psychologist';
}

export interface Appointment {
  id: string;
  patientId: string;
  clinicianId: string;
  type: TypeId;
  start: number;
  status: Status;
  /** True once the 24-hour reminder went out. */
  reminded: boolean;
}

/** Time a clinician works (from MediDesk): weekday 1 to 5, minutes from midnight. */
export interface WorkingTime { clinicianId: string; weekday: number; from: number; to: number }
/** Time MediDesk blocks for a clinician (R47). */
export interface Block { clinicianId: string; start: number; end: number }

export interface Slot { clinicianId: string; start: number }

export type MessageKind = 'booked' | 'changed' | 'canceled' | 'reminder' | 'noShow';
/** A message handed to the messaging service. `type` is null for confidential appointments (R11, R23, R25, R37). */
export interface Message {
  id: string;
  at: number;
  patientId: string;
  channel: Channel;
  /** Email address or mobile number. */
  to: string;
  kind: MessageKind;
  start: number;
  clinicianId: string;
  type: TypeId | null;
}

/** An entry sent to MediDesk (R45, R46). */
export interface MediDeskEntry { id: string; at: number; action: 'booked' | 'changed' | 'canceled' | 'noShow' | 'attended'; appointmentId: string; clinicianId: string; start: number }
/** Audit log entry (R55). */
export interface AuditEntry { id: string; at: number; userId: string; action: 'view' | 'create' | 'change' | 'cancel' | 'attended' | 'noShow'; detail: string }

export interface PatientSettings { channel: Channel; mobile?: string }

/** The whole simulated state. Domain functions never mutate it; they return a new one. */
export interface World {
  now: number;
  users: User[];
  clinicians: Clinician[];
  working: WorkingTime[];
  blocks: Block[];
  appointments: Appointment[];
  settings: Record<string, PatientSettings>;
  outbox: Message[];
  medidesk: MediDeskEntry[];
  audit: AuditEntry[];
}

export type Reason =
  | 'slotTaken'      // R09, R17
  | 'outsideRules'   // R06 to R08, R47
  | 'pastCutoff'     // R19
  | 'blocked'        // R38, R40
  | 'notAllowed'     // R01, R20, R34
  | 'tooEarly'       // R35
  | 'tooLate'        // R36
  | 'needMobile';    // R50
export type Result = { ok: true; world: World; appointment?: Appointment } | { ok: false; reason: Reason };

/** One row of a schedule view. `type` and `clinicianId` are null where R28 and R33 hide them. */
export interface ScheduleRow {
  appointmentId: string;
  start: number;
  end: number;
  patientName: string;
  status: Status;
  type: TypeId | null;
  clinicianId: string | null;
}
