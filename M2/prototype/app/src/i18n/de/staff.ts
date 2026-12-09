import type { Text } from '../en';

export const staff: Text['staff'] = {
  nav: { schedule: 'Terminplan', bookFor: 'Für Patient buchen', guide: 'Kurzanleitung', mySchedule: 'Mein Terminplan' },
  days: { group: 'Tag wählen', today: 'Heute', now: (time) => `Jetzt ${time}` },
  schedule: {
    title: 'Terminplan',
    region: (day) => `Terminplan für ${day}`,
    laneSwitch: 'Terminplan anzeigen von',
    empty: 'An diesem Tag gibt es keine Termine.',
    panelLabel: 'Termindetails',
  },
  card: {
    emptyTitle: 'Termin',
    empty: 'Wählen Sie im Terminplan einen Termin, um die Details zu sehen.',
    with: (type, clinician) => `${type}, ${clinician}`,
    when: (day, from, to) => `${day}, ${from} bis ${to} Uhr`,
    change: 'Zeit ändern',
    cancel: 'Termin stornieren',
    confirmTitle: 'Diesen Termin stornieren?',
    confirmBody: 'Die Zeit wird wieder frei.',
    confirmYes: 'Ja, stornieren',
    confirmNo: 'Termin behalten',
    done: { canceled: 'Termin storniert.' },
  },
  book: {
    title: 'Für Patient buchen',
    searchLabel: 'Suche nach Name oder ID',
    placeholder: 'Name oder ID',
    count: (n) => (n === 1 ? '1 Patient gefunden' : `${n} Patienten gefunden`),
    none: 'Kein Patient passt zu dieser Suche.',
    list: 'Patienten',
    id: (id) => `ID ${id}`,
    forPatient: (name) => `Buchung für ${name}`,
    another: 'Anderen Patienten wählen',
  },
  change: {
    forPatient: (name) => `Termin von ${name}`,
    back: 'Zurück zum Terminplan',
    notFound: 'Dieser Termin existiert nicht.',
  },
  clinician: {
    title: 'Mein Terminplan',
    next: 'Nächster Termin',
    first: 'Erster Termin',
    none: 'An diesem Tag steht kein Termin mehr an.',
    privacy: 'Sie sehen nur Termine, die bei Ihnen gebucht sind.',
    panelLabel: 'Nächster Termin',
  },
  guide: {
    title: 'Kurzanleitung für den Empfang',
    lead: 'Eine Seite, die Sie mit der Schaltfläche drucken können.',
    print: 'Anleitung drucken',
    sections: (v) => [
      {
        title: 'Den Tag ansehen',
        steps: [
          'Öffnen Sie den Terminplan. Jede Spalte gehört zu einer behandelnden Person. Beratungen erscheinen in der Spalte Vertraulich.',
          `Mit der Tagesleiste blicken Sie bis zu ${v.backDays} Tage zurück oder bis zu ${v.horizonDays} Tage voraus.`,
          'Wählen Sie einen Termin, um rechts die Details zu sehen.',
        ],
      },
      {
        title: 'Für einen Patienten buchen',
        steps: [
          'Öffnen Sie "Für Patient buchen" und suchen Sie nach Name oder ID.',
          'Wählen Sie den Patienten, dann die Terminart und eine Zeit.',
          'Beratung kann hier gewählt werden. Nach der Buchung erscheint sie als Vertraulich.',
        ],
      },
      {
        title: 'Ändern oder stornieren',
        steps: [
          'Der Empfang kann jeden gebuchten Termin jederzeit ändern oder stornieren.',
          'Wählen Sie den Termin, dann Zeit ändern oder Termin stornieren. Beim Stornieren müssen Sie bestätigen.',
          `Patienten können online bis ${v.cutoffHours} Stunden vor dem Beginn ändern oder stornieren.`,
          'Bei einem vertraulichen Termin zeigt die Liste neuer Zeiten weder Art noch Behandelnde.',
        ],
      },
    ],
  },
};
