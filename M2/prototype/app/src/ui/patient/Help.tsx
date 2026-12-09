import { config } from '../../config';
import { useApp } from '../../sim/store';
import { PatientShell } from './PatientShell';
import { ReceptionContact } from './ReceptionContact';

/** Short help on booking, changing, canceling and the reminder channel (R42). */
export function Help() {
  const { text } = useApp();
  const t = text.patient.help;
  const sections = [
    { title: t.booking.title, body: t.booking.body(config.horizonDays, config.leadMinutes) },
    { title: t.changing.title, body: t.changing.body(config.changeCutoffHours) },
    { title: t.canceling.title, body: t.canceling.body(config.changeCutoffHours) },
    { title: t.reminders.title, body: t.reminders.body },
  ];
  return (
    <PatientShell>
      <div className="flex max-w-2xl flex-col gap-5">
        <h1>{t.title}</h1>
        {sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </section>
        ))}
        <ReceptionContact />
      </div>
    </PatientShell>
  );
}
