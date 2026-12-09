import { useEffect, useRef, type ReactNode } from 'react';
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

function focusMain() {
  document.querySelector('main')?.focus({ preventScroll: true });
}

/** First stop for keyboard users: past the demo bar and the rail. A button, because the URL hash holds the route. */
function SkipLink() {
  const { text } = useApp();
  return (
    <button className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-12 focus:z-10 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-s3" onClick={focusMain}>
      {text.common.skip}
    </button>
  );
}

/** Picks the screen from the route and the signed-in role. Without a user only the login and the demo requirements screen open (R01). */
function Screen(): ReactNode {
  const { user, route } = useApp();
  const opened = useRef(false);
  // A new screen starts at its top. Each screen replaces the one before, which drops the focus, so it moves to the new
  // content. Focus that is still held elsewhere, such as in the tour card, stays there.
  useEffect(() => {
    window.scrollTo(0, 0);
    if (opened.current && document.activeElement === document.body) focusMain();
    opened.current = true;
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
      <SkipLink />
      <DemoBar />
      <Tour />
      <Screen />
    </AppProvider>
  );
}
