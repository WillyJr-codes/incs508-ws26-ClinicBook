// Every rule value of the prototype. The numbers come from M1/SRS.md; change them here only.
export const config = {
  /** Opening hours per weekday (1 = Monday) in minutes from midnight (R06). */
  openingHours: { 1: [480, 960], 2: [480, 960], 3: [480, 960], 4: [480, 960], 5: [480, 780] } as Record<number, [number, number]>,
  /** Booking horizon in days (R07). */
  horizonDays: 14,
  /** Lead time in minutes (R08). */
  leadMinutes: 60,
  /** Change cutoff in hours before the slot starts (BR-1). */
  changeCutoffHours: 24,
  /** Reminder is sent this many hours before the appointment (R24). */
  reminderHours: 24,
  /** A no-show can be recorded this many minutes after the start (R35). */
  noShowWaitMinutes: 15,
  /** Online booking block: limit, window and length (R38). */
  noShowLimit: 3,
  noShowWindowDays: 90,
  blockDays: 30,
  /** Session ends after this many minutes without activity (R56). */
  sessionMinutes: 15,
  /** Staff can look this many days back in a schedule view (R32). */
  scheduleBackDays: 7,
  /** Appointment types (R02). `step` is the start-time grid; the SRS does not set it, so it is a prototype choice. */
  types: {
    general: { minutes: 15, role: 'physician', confidential: false, step: 15 },
    extended: { minutes: 30, role: 'physician', confidential: false, step: 30 },
    nurse: { minutes: 15, role: 'nurse', confidential: false, step: 15 },
    counseling: { minutes: 50, role: 'psychologist', confidential: true, step: 60 },
  },
  /** Reception contact. Open in the SRS (Appendix C, items 1 and 4), so this is marked sample text. */
  reception: { phone: '030 0000 0000', hours: { en: 'Mon to Thu 08:00 to 16:00, Fri 08:00 to 13:00', de: 'Mo bis Do 08:00 bis 16:00, Fr 08:00 bis 13:00' }, isSample: true },
  /** The simulated clock starts here: Monday 30 November 2026, 10:20. */
  seedNow: new Date(2026, 10, 30, 10, 20).getTime(),
} as const;
