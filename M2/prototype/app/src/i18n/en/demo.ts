// Text of the demo tools: the dark bar, the log drawer, the Requirements screen and the guided tour.
export const demo = {
  bar: {
    label: 'Demo tools',
    clock: 'Simulated time',
    plus15: '+15 min',
    plus1h: '+1 hour',
    plus1d: '+1 day',
    stepBy: (label: string) => `Move the clock by ${label}`,
    conflict: 'Another user takes this time',
    logs: 'Logs',
    requirements: 'Requirements',
    tour: 'Tour',
    switchUser: 'Switch user',
    reset: 'Reset',
    menu: 'Demo menu',
  },
  users: {
    title: 'Switch user',
    note: 'Sample people. Signing in as one of them mimics the university login.',
    current: 'Signed in',
    loggedOut: 'Log out',
  },
  logs: {
    title: 'What the system sent',
    list: 'Logs',
    note: 'Demo view of everything the system records. No role in ClinicBook sees this list.',
    outbox: 'Outbox',
    medidesk: 'MediDesk log',
    audit: 'Audit log',
    emptyOutbox: 'No messages yet. Book, cancel or move the clock to send some.',
    emptyMedidesk: 'Nothing sent to MediDesk yet.',
    emptyAudit: 'No audit entries yet.',
    via: (channel: string, to: string) => `${channel} to ${to}`,
    channels: { email: 'Email', sms: 'SMS' },
    medideskLine: (action: string, clinician: string, when: string) => `${action}, ${clinician}, appointment ${when}`,
    medideskActions: { booked: 'Booked', changed: 'Changed', canceled: 'Canceled', noShow: 'No-show', attended: 'Attended' },
    auditActions: { view: 'View', create: 'Create', change: 'Change', cancel: 'Cancel', attended: 'Attended', noShow: 'No-show' },
    unknownUser: 'Unknown user',
    /** Full message text. `type` is null for a confidential appointment, so no type name appears (R10). */
    message: {
      booked: (when: string, clinician: string, type: string | null) =>
        `Your ${type ? `${type} ` : ''}appointment with ${clinician} on ${when} is booked.`,
      changed: (when: string, clinician: string, type: string | null) =>
        `Your ${type ? `${type} ` : ''}appointment with ${clinician} is now on ${when}.`,
      canceled: (when: string, clinician: string, type: string | null) =>
        `Your ${type ? `${type} ` : ''}appointment with ${clinician} on ${when} is canceled.`,
      reminder: (when: string, clinician: string, type: string | null, contact: string) =>
        `Reminder: your ${type ? `${type} ` : ''}appointment with ${clinician} is on ${when}. Questions: ${contact}.`,
      noShow: (when: string, clinician: string, type: string | null) =>
        `You did not attend your ${type ? `${type} ` : ''}appointment with ${clinician} on ${when}.`,
    },
  },
  req: {
    title: 'Requirements',
    intro: (n: number) => `All ${n} requirements of the SRS and how this prototype covers each one.`,
    back: 'Back',
    filter: 'Show',
    all: 'All',
    levels: { implemented: 'Implemented', simulated: 'Simulated' },
    levelNotes: {
      implemented: 'The behavior runs in the prototype.',
      simulated: 'Runs against a stand-in you can inspect: the sample login, the outbox, the MediDesk log or the audit log.',
    },
    features: {
      F1: 'F1 View slots and book',
      F2: 'F2 Change or cancel',
      F3: 'F3 Reminders',
      F4: 'F4 Reception and clinician schedules',
      F5: 'F5 No-shows',
      F6: 'F6 Reception booking',
    },
    count: (shown: number, total: number) => `${shown} of ${total} shown`,
    where: 'Where',
    showMe: 'Show me',
    showMeFor: (id: string) => `Show me ${id}`,
    noMatch: 'No requirement has this level.',
  },
  tour: {
    open: 'Tour',
    pick: 'Pick a path',
    pickNote: 'Each path walks through one feature and names the requirements each step shows.',
    stepOf: (i: number, n: number) => `Step ${i} of ${n}`,
    shows: 'Shows',
    back: 'Back',
    next: 'Next',
    finish: 'Finish',
    close: 'Close tour',
    paths: 'All paths',
    region: 'Guided tour',
    collapse: 'Collapse',
    expand: 'Expand',
    moveSide: 'Move to the other side',
    F1: {
      name: 'F1 View slots and book',
      steps: [
        { title: 'Log in first', body: 'Without a login every page shows the university login. Pick a sample person to go on.' },
        { title: 'Pick type, day and clinician', body: 'Choose a type card, open a day and narrow the list with the clinician filter.' },
        { title: 'Another user is faster', body: 'Switch on "Another user takes this time" in the dark bar, then book a time. The booking is refused.' },
        { title: 'Book and confirm', body: 'Switch the toggle off and book a time. The card shows date, time and clinician. Open Logs for the confirmation and the MediDesk entry.' },
        { title: 'Confidential confirmation', body: 'Book a counseling time, then open Logs. The confirmation names date, time and clinician, but no type.' },
      ],
    },
    F2: {
      name: 'F2 Change or cancel',
      steps: [
        { title: 'Cancel', body: 'Cancel the Friday booking. The time becomes free at once and a confirmation lands in the Outbox.' },
        { title: 'Change', body: 'Change a booking. The type stays fixed and only valid times are offered.' },
        { title: 'Change that fails', body: 'Switch on "Another user takes this time" and change a booking. It is refused and the original stays.' },
        { title: 'Confidential confirmation', body: 'Cancel or change the counseling booking, then open Logs. The confirmation names date, time and clinician, but no type.' },
      ],
    },
    F3: {
      name: 'F3 Reminders',
      steps: [
        { title: 'Send a reminder', body: 'Press +1 day three times, then open Logs. The reminder names date, time and clinician.' },
      ],
    },
    F4: {
      name: 'F4 Schedules',
      steps: [
        { title: 'Reception schedule', body: 'One lane per clinician, with start, end, patient, type and status. The day picker also reaches back into the past.' },
        { title: 'Confidential lane', body: 'Counseling sits in a lane named Confidential, with no type and no clinician.' },
        { title: 'Clinician view', body: 'Dr. Kessler sees only her own appointments, with full detail.' },
      ],
    },
    F5: {
      name: 'F5 No-shows',
      steps: [
        { title: 'Record attendance', body: 'Open a booking in the side card. No-show is available only after the waiting time. Move the clock to enable it.' },
        { title: 'Blocked patient', body: 'Nils has too many no-shows. The booking screen shows the end of the block and the reception route.' },
      ],
    },
    F6: {
      name: 'F6 Reception booking',
      steps: [
        { title: 'Find and book', body: 'Search a patient by name or ID, pick one and book a free time. Every type is offered, counseling included.' },
        { title: 'Cancel after the cutoff', body: 'Open the 11:30 booking with Dr. Kessler today and cancel it. Reception may cancel inside the 24 hours.' },
        { title: 'Change after the cutoff', body: 'Open the 10:30 booking with Dr. Haddad today and choose Change time. The type stays fixed.' },
        { title: 'Confirmation to the patient', body: 'Cancel the 11:00 counseling booking, then open Logs. Each action sent a confirmation, and the counseling one names no type.' },
      ],
    },
  },
};
