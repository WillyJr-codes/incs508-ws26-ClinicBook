// The only list of requirement IDs in the prototype. The Requirements screen, the guided tour and the table in
// M2/prototype/README.md are all generated from it. It has no runtime imports, so Node can load it directly
// (scripts/trace-table.mjs). Cutting the list down needs an edit here and nowhere else.

export type Level = 'implemented' | 'simulated';
/** F1 to F6 are the SRS features. */
export type FeatureId = 'F1' | 'F2' | 'F3' | 'F4' | 'F5' | 'F6';
export type Pair = { en: string; de: string };

export interface Requirement {
  id: string;
  feature: FeatureId;
  level: Level;
  /** Domain function or screen that carries the behavior.  */
  where: string | null;
  /** Route that "Show me" opens. Undefined for stated requirements. */
  route?: string;
  /** User that "Show me" logs in. Null logs out. Undefined keeps the current user. */
  user?: string | null;
  title: Pair;
  /** Explanation and the step that reaches it (implemented, simulated). */
  how: Pair;
}

const req = (
  id: string,
  feature: FeatureId,
  level: Level,
  where: string | null,
  route: string | undefined,
  user: string | null | undefined,
  title: [string, string],
  how: [string, string],
): Requirement => ({ id, feature, level, where, route, user, title: { en: title[0], de: title[1] }, how: { en: how[0], de: how[1] } });

export const requirements: Requirement[] = [
  req('R01', 'F1', 'implemented', 'App, Login', 'book', null,
    ['Only logged-in students and employees book', 'Nur angemeldete Studierende und Beschäftigte buchen'],
    ['Every route shows the login page until a user signs in.', 'Jede Seite zeigt die Anmeldung, bis sich jemand anmeldet.']),
  req('R02', 'F1', 'implemented', 'config.types, Booking', 'book', 'p-jonas',
    ['Four appointment types', 'Vier Terminarten'],
    ['The four type cards show name and length.', 'Die vier Karten zeigen Name und Dauer.']),
  req('R03', 'F1', 'implemented', 'freeSlots, Booking', 'book', 'p-jonas',
    ['Free slots for a type and date', 'Freie Zeiten für Terminart und Datum'],
    ['Pick a type and a day; the free times appear.', 'Terminart und Tag wählen; die freien Zeiten erscheinen.']),
  req('R04', 'F1', 'implemented', 'book, runOnSlot', 'book', 'p-jonas',
    ['Reject a slot taken a moment ago', 'Gerade vergebene Zeit ablehnen'],
    ['Arm "another user takes this time", then book. The booking is refused.', '"Jemand anders bucht diese Zeit" aktivieren und buchen. Die Buchung wird abgelehnt.']),
  req('R05', 'F1', 'implemented', 'book, Booking', 'book', 'p-jonas',
    ['Reserve the selected free slot', 'Gewählte freie Zeit reservieren'],
    ['Book any free time; it leaves the list for every other user and appears under Appointments.', 'Eine freie Zeit buchen; sie verschwindet für alle anderen aus der Liste und erscheint unter Termine.']),
  req('R21', 'F1', 'simulated', 'book, makeMessage, outbox', 'book', 'p-jonas',
    ['Confirm an online booking, no type if confidential', 'Online-Buchung bestätigen, ohne Terminart bei Beratung'],
    ['Book a counseling time, then open Logs. The confirmation in the Outbox names no type.', 'Eine Zeit für ein Beratungsgespräch buchen, dann Protokolle öffnen. Die Bestätigung im Postausgang nennt keine Terminart.']),

  req('R06', 'F2', 'implemented', 'cancel, Appointments', 'appointments', 'p-lena',
    ['Cancel online until the cutoff', 'Online stornieren bis zur Frist'],
    ['Cancel the Friday booking.', 'Den Termin am Freitag stornieren.']),
  req('R07', 'F2', 'implemented', 'change, Appointments', 'appointments', 'p-lena',
    ['Change online until the cutoff', 'Online ändern bis zur Frist'],
    ['Change the Friday booking.', 'Den Termin am Freitag ändern.']),
  req('R08', 'F2', 'implemented', 'change, runOnSlot', 'appointments', 'p-lena',
    ['Keep the original when the new slot fails', 'Ursprünglichen Termin behalten, wenn die neue Zeit scheitert'],
    ['Arm "another user takes this time", then change. The original stays.', '"Jemand anders bucht diese Zeit" aktivieren und ändern. Der alte Termin bleibt.']),
  req('R22', 'F2', 'simulated', 'makeMessage, outbox', 'appointments', 'p-lena',
    ['Confirm own cancel or change, no type if confidential', 'Eigene Stornierung oder Änderung bestätigen, ohne Terminart bei Beratung'],
    ['Cancel the counseling booking on Tuesday 8 December, then open Logs. The confirmation in the Outbox names no type.', 'Den Beratungstermin am Dienstag, 8. Dezember stornieren, dann Protokolle öffnen. Die Bestätigung im Postausgang nennt keine Terminart.']),

  req('R09', 'F3', 'simulated', 'advance, outbox', 'reminders', 'p-lena',
    ['Reminder 24 hours before', 'Erinnerung 24 Stunden vorher'],
    ['Press +1 day three times. The reminder for Friday 09:30 appears in the Outbox.', 'Dreimal +1 Tag drücken. Die Erinnerung für Freitag 09:30 erscheint im Postausgang.']),
  req('R10', 'F3', 'simulated', 'advance, outbox', 'reminders', 'p-lena',
    ['Reminder content, no type if confidential', 'Inhalt der Erinnerung, ohne Terminart bei Beratung'],
    ['Open a reminder in the Outbox: date, time and clinician, and no type for counseling.', 'Eine Erinnerung im Postausgang öffnen: Datum, Uhrzeit, Behandelnde, bei Beratung ohne Terminart.']),

  req('R11', 'F4', 'implemented', 'scheduleFor, ReceptionSchedule', 'schedule', 'r-jana',
    ['All clinicians for a day', 'Alle Behandelnden für einen Tag'],
    ['One lane per clinician on the chosen day.', 'Eine Spur pro Behandelnde am gewählten Tag.']),
  req('R12', 'F4', 'implemented', 'scheduleFor', 'my-schedule', 'u-kessler',
    ['Clinician sees only own appointments', 'Behandelnde sehen nur eigene Termine'],
    ['Dr. Kessler sees none of Dr. Haddad\'s appointments.', 'Dr. Kessler sieht keine Termine von Dr. Haddad.']),
  req('R13', 'F4', 'implemented', 'scheduleFor', 'schedule', 'r-jana',
    ['Confidential in place of type and clinician', 'Vertraulich statt Terminart und Behandelnde'],
    ['A counseling row shows the word Confidential in both fields.', 'Eine Beratungszeile zeigt in beiden Feldern das Wort Vertraulich.']),

  req('R16', 'F6', 'implemented', 'BookForPatient', 'book-for', 'r-jana',
    ['Reception finds a patient by name or ID', 'Empfang findet Patienten nach Name oder ID'],
    ['Type a name or an ID such as p-lena; the matching patients appear.', 'Einen Namen oder eine ID wie p-lena eingeben; die passenden Personen erscheinen.']),
  req('R17', 'F6', 'implemented', 'book, BookForPatient', 'book-for', 'r-jana',
    ['Reception books any type for a patient', 'Empfang bucht jede Terminart für Patienten'],
    ['Pick Lena and book a free time. Counseling is offered too.', 'Lena wählen und eine freie Zeit buchen. Beratung steht auch zur Wahl.']),
  req('R18', 'F6', 'implemented', 'cancel, AppointmentCard', 'schedule', 'r-jana',
    ['Reception cancels at any time', 'Empfang storniert jederzeit'],
    ['Open the 11:30 booking with Dr. Kessler today and cancel it, inside the 24 hours.', 'Den Termin heute um 11:30 bei Dr. Kessler öffnen und stornieren, innerhalb der 24 Stunden.']),
  req('R19', 'F6', 'implemented', 'change, ReceptionChange', 'schedule', 'r-jana',
    ['Reception changes at any time', 'Empfang ändert jederzeit'],
    ['Open the 10:30 booking with Dr. Haddad today, choose Change time and pick a free time of the same type.', 'Den Termin heute um 10:30 bei Dr. Haddad öffnen, Zeit ändern wählen und eine freie Zeit derselben Terminart nehmen.']),
  req('R20', 'F6', 'simulated', 'record, makeMessage, outbox', 'schedule', 'r-jana',
    ['Confirm reception actions, no type if confidential', 'Aktionen des Empfangs bestätigen, ohne Terminart bei Beratung'],
    ['Cancel the 11:00 counseling booking today, then open Logs. The Outbox has a confirmation with no type.', 'Den Beratungstermin heute um 11:00 stornieren, dann Protokolle öffnen. Im Postausgang steht eine Bestätigung ohne Terminart.']),

  req('R14', 'F5', 'implemented', 'recordAttended, recordNoShow', 'schedule', 'r-jana',
    ['Only reception records attendance', 'Nur der Empfang erfasst Anwesenheit'],
    ['Record attended or no-show in the side card.', 'In der Seitenkarte Erschienen oder Nicht erschienen erfassen.']),
  req('R15', 'F5', 'implemented', 'blockedUntil, config.noShowLimit', 'book', 'p-nils',
    ['Block after 3 no-shows in 90 days', 'Sperre nach 3 Nichterscheinen in 90 Tagen'],
    ['Nils has 3 no-shows and cannot book online for 30 days.', 'Nils hat 3 Nichterscheinen und kann 30 Tage nicht online buchen.']),
];

export const levels: Level[] = ['implemented', 'simulated'];
export const features: FeatureId[] = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6'];
