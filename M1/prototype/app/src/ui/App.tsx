import { useEffect, type ReactNode } from 'react';
import { AppProvider, useApp } from '../sim/store';
import { DemoBar } from './demo/DemoBar';
import { RequirementsScreen } from './demo/RequirementsScreen';
import { Tour } from './demo/Tour';
import { Login } from './Login';
import { Appointments } from './patient/Appointments';
import { BookScreen } from './patient/BookScreen';
import { Help } from './patient/Help';
import { Reminders } from './patient/Reminders';
import { BookForPatient } from './staff/BookForPatient';
import { ClinicianSchedule } from './staff/ClinicianSchedule';
import { QuickGuide } from './staff/QuickGuide';
import { ReceptionChange } from './staff/ReceptionChange';
import { ReceptionSchedule } from './staff/ReceptionSchedule';

/** Picks the screen from the route and the signed-in role. Without a user only the login and the demo requirements screen open (R01). */
function Screen(): ReactNode {
  const { user, route } = useApp();
  // A new screen starts at its top instead of keeping the last one's scroll position.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route, user?.id]);
  const [page, id] = route.split('/');
  if (page === 'requirements') return <RequirementsScreen />;
  if (!user) return <Login />;
  switch (user.role) {
    case 'patient':
      if (page === 'appointments') return <Appointments />;
      if (page === 'change' && id) return <BookScreen changeId={id} />;
      if (page === 'reminders') return <Reminders />;
      if (page === 'help') return <Help />;
      return <BookScreen />;
    case 'reception':
      if (page === 'book-for') return <BookForPatient />;
      if (page === 'change' && id) return <ReceptionChange appointmentId={id} />;
      if (page === 'guide') return <QuickGuide />;
      return <ReceptionSchedule />;
    case 'clinician':
      return <ClinicianSchedule />;
  }
}

/** Keeps the document language in step with the language switch, for screen readers. */
function DocumentLanguage() {
  const { lang } = useApp();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}

export function App() {
  return (
    <AppProvider>
      <DocumentLanguage />
      <DemoBar />
      <Tour />
      <Screen />
    </AppProvider>
  );
}
