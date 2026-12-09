// Text for the reception and clinician screens. Types, statuses and refusal messages live in common.ts.
export const staff = {
  nav: { schedule: 'Schedule', bookFor: 'Book for patient', guide: 'Quick guide', mySchedule: 'My schedule' },
  days: { group: 'Choose a day', today: 'Today', now: (time: string) => `Now ${time}` },
  schedule: {
    title: 'Schedule',
    region: (day: string) => `Schedule for ${day}`,
    laneSwitch: 'Show the schedule of',
    empty: 'No appointments on this day.',
    panelLabel: 'Appointment details',
  },
  card: {
    emptyTitle: 'Appointment',
    empty: 'Choose an appointment in the schedule to see its details.',
    with: (type: string, clinician: string) => `${type}, ${clinician}`,
    when: (day: string, from: string, to: string) => `${day}, ${from} to ${to}`,
    status: 'Status',
    change: 'Change time',
    cancel: 'Cancel appointment',
    confirmTitle: 'Cancel this appointment?',
    confirmBody: 'The time becomes free again.',
    confirmYes: 'Yes, cancel it',
    confirmNo: 'Keep appointment',
    done: { canceled: 'Appointment canceled.' },
  },
  book: {
    title: 'Book for patient',
    searchLabel: 'Search by name or ID',
    placeholder: 'Name or ID',
    count: (n: number) => (n === 1 ? '1 patient found' : `${n} patients found`),
    none: 'No patient matches this search.',
    list: 'Patients',
    id: (id: string) => `ID ${id}`,
    forPatient: (name: string) => `Booking for ${name}`,
    another: 'Choose another patient',
  },
  change: {
    forPatient: (name: string) => `Appointment of ${name}`,
    back: 'Back to schedule',
    notFound: 'This appointment does not exist.',
  },
  clinician: {
    title: 'My schedule',
    next: 'Next appointment',
    first: 'First appointment',
    none: 'No appointment left on this day.',
    privacy: 'You see only appointments booked with you.',
    panelLabel: 'Next appointment',
  },
  guide: {
    title: 'Quick guide for reception',
    lead: 'One page for the front desk. Print it with the button.',
    print: 'Print this guide',
    sections: (v: { backDays: number; horizonDays: number; cutoffHours: number }) => [
      {
        title: 'See the day',
        steps: [
          'Open Schedule. Each column is one clinician. Counseling appears in the Confidential column.',
          `Use the day strip to look back up to ${v.backDays} days or ahead up to ${v.horizonDays} days.`,
          'Choose an appointment to see its details on the right.',
        ],
      },
      {
        title: 'Book for a patient',
        steps: [
          'Open Book for patient and search by name or ID.',
          'Choose the patient, then the appointment type and a time.',
          'Counseling can be picked here. After booking, it shows as Confidential.',
        ],
      },
      {
        title: 'Change or cancel',
        steps: [
          'Reception can change or cancel any booked appointment at any time.',
          'Choose the appointment, then Change time or Cancel appointment. Canceling asks you to confirm.',
          `Patients can change or cancel online until ${v.cutoffHours} hours before the start.`,
          'For a Confidential appointment, the list of new times shows no type and no clinician.',
        ],
      },
    ],
  },
};
