// The starting world: Monday 30 November 2026, 10:20. All names and addresses are made up.
import { config } from '../config';
import type { Appointment, Clinician, Status, TypeId, User, World } from '../domain';
import { HOUR, addDays, atMinute, startOfDay } from '../domain';

const patient = (id: string, name: string, status: 'student' | 'employee'): User => ({
  id,
  name,
  email: `${id.slice(2)}@example.org`,
  role: 'patient',
  status,
});

const clinicians: Clinician[] = [
  { id: 'c-kessler', name: 'Dr. Miriam Kessler', role: 'physician' },
  { id: 'c-haddad', name: 'Dr. Samir Haddad', role: 'physician' },
  { id: 'c-nurse', name: 'UHC nurse', role: 'nurse' },
  { id: 'c-lindgren', name: 'Ms. Eva Lindgren', role: 'psychologist' },
];

/** The sample users a reviewer can sign in as. The other patients only fill the schedule. */
export const signInUserIds = ['p-lena', 'p-jonas', 'p-nils', 'r-jana', 'u-kessler', 'u-haddad', 'u-nurse', 'u-lindgren'];

export function createWorld(): World {
  const today = startOfDay(config.seedNow);
  const at = (dayOffset: number, hour: number, minute: number) => atMinute(addDays(today, dayOffset), hour * 60 + minute);

  let count = 0;
  const appt = (patientId: string, clinicianId: string, type: TypeId, dayOffset: number, hour: number, minute: number, status: Status = 'booked'): Appointment => {
    const start = at(dayOffset, hour, minute);
    return { id: `a${++count}`, patientId, clinicianId, type, start, status, reminded: start - config.reminderHours * HOUR <= config.seedNow };
  };

  const users: User[] = [
    patient('p-lena', 'Lena Hoffmann', 'student'),
    patient('p-jonas', 'Jonas Weber', 'employee'),
    patient('p-nils', 'Nils Otto', 'student'),
    patient('p-other', 'Sven Krause', 'student'),
    patient('p-mara', 'Mara Fischer', 'student'),
    patient('p-tim', 'Tim Becker', 'employee'),
    patient('p-anna', 'Anna Wolf', 'student'),
    patient('p-ben', 'Ben Koch', 'student'),
    patient('p-cara', 'Cara Lang', 'employee'),
    patient('p-dina', 'Dina Roth', 'student'),
    patient('p-hana', 'Hana Vogel', 'student'),
    patient('p-eli', 'Eli Berg', 'student'),
    patient('p-fay', 'Fay Brandt', 'employee'),
    patient('p-gus', 'Gus Neumann', 'student'),
    { id: 'r-jana', name: 'Jana Novak', email: 'jana.novak@example.org', role: 'reception' },
    ...clinicians.map((c): User => ({ id: `u-${c.id.slice(2)}`, name: c.name, email: `${c.id.slice(2)}@example.org`, role: 'clinician', clinicianId: c.id })),
  ];

  return {
    now: config.seedNow,
    users,
    clinicians,
    working: clinicians.flatMap((c) => [1, 2, 3, 4, 5].map((weekday) => ({ clinicianId: c.id, weekday, from: 480, to: 960 }))),
    blocks: [{ clinicianId: 'c-kessler', start: at(2, 12, 0), end: at(2, 16, 0) }],
    appointments: [
      appt('p-lena', 'c-kessler', 'general', 1, 9, 0),
      appt('p-lena', 'c-haddad', 'general', 4, 9, 30),
      appt('p-lena', 'c-lindgren', 'counseling', 8, 11, 0),
      appt('p-nils', 'c-kessler', 'general', -28, 9, 0, 'noShow'),
      appt('p-nils', 'c-nurse', 'nurse', -18, 14, 0, 'noShow'),
      appt('p-nils', 'c-haddad', 'general', -6, 10, 30, 'noShow'),
      appt('p-mara', 'c-kessler', 'general', 0, 8, 0, 'attended'),
      appt('p-tim', 'c-kessler', 'extended', 0, 8, 30, 'attended'),
      appt('p-anna', 'c-kessler', 'general', 0, 9, 0, 'noShow'),
      appt('p-ben', 'c-kessler', 'general', 0, 9, 30),
      appt('p-cara', 'c-kessler', 'general', 0, 11, 30),
      appt('p-dina', 'c-haddad', 'general', 0, 8, 15, 'attended'),
      appt('p-hana', 'c-haddad', 'extended', 0, 10, 30),
      appt('p-other', 'c-haddad', 'general', 0, 12, 0),
      appt('p-eli', 'c-nurse', 'nurse', 0, 8, 30, 'attended'),
      appt('p-fay', 'c-nurse', 'nurse', 0, 9, 15, 'noShow'),
      appt('p-gus', 'c-nurse', 'nurse', 0, 13, 0),
      appt('p-dina', 'c-lindgren', 'counseling', 0, 9, 0, 'attended'),
      appt('p-eli', 'c-lindgren', 'counseling', 0, 11, 0),
    ],
    settings: {},
    outbox: [],
    medidesk: [],
    audit: [],
  };
}
