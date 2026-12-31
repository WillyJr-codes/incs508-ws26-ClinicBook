import { config } from '../../config';
import { useApp } from '../../sim/store';
import { Shell } from '../Shell';
import { Booking } from '../patient/Booking';
import { receptionNav } from './shared';

/** Reception moves any booking at any time, also after the change cutoff. A confidential booking lists times without type or clinician. */
export function ReceptionChange(props: { appointmentId: string }) {
  const { world, text, go } = useApp();
  const nav = receptionNav(text);
  const appointment = world.appointments.find((a) => a.id === props.appointmentId);
  const patient = appointment && world.users.find((u) => u.id === appointment.patientId);

  const back = <button type="button" className="btn" onClick={() => go('schedule')}>{text.staff.change.back}</button>;

  if (!appointment || !patient) {
    return (
      <Shell nav={nav} current="schedule">
        <h1>{text.staff.schedule.title}</h1>
        <p className="note mb-3" role="alert">{text.staff.change.notFound}</p>
        {back}
      </Shell>
    );
  }

  return (
    <Booking
      patientId={patient.id}
      changeId={appointment.id}
      hideDetails={config.types[appointment.type].confidential}
      allowConfidential
      renderShell={(main, panel) => (
        <Shell nav={nav} panel={panel} current="schedule">
          <div className="bar">
            {back}
            <span className="lab ml-auto">{text.staff.change.forPatient(patient.name)}</span>
          </div>
          {main}
        </Shell>
      )}
    />
  );
}
