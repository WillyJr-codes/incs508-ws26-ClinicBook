import type { ReactNode } from 'react';
import { upcoming } from '../../domain';
import { useApp } from '../../sim/store';
import { Shell } from '../Shell';

/** The patient's rail: the four patient screens (SRS 3.1). */
export function PatientShell(props: { children: ReactNode; panel?: ReactNode; current?: string }) {
  const { world, user, text } = useApp();
  const t = text.patient;
  const count = user ? upcoming(world, user.id).length : 0;
  return (
    <Shell
      current={props.current}
      panel={props.panel}
      panelLabel={t.panelLabel}
      nav={[
        { route: 'book', label: t.nav.book, icon: 'book' },
        { route: 'appointments', label: t.nav.appointments, icon: 'list', badge: count },
        { route: 'reminders', label: t.nav.reminders, icon: 'bell' },
        { route: 'help', label: t.nav.help, icon: 'help' },
      ]}
    >
      {props.children}
    </Shell>
  );
}
