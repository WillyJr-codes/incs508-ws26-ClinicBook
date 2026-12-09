import { useApp } from '../../sim/store';
import { Booking } from './Booking';
import { PatientShell } from './PatientShell';

/** The patient's own booking screen, in book mode or, with `changeId`, in change mode. */
export function BookScreen(props: { changeId?: string }) {
  const { user } = useApp();
  if (!user) return null;
  return (
    <Booking
      key={props.changeId ?? 'new'}
      patientId={user.id}
      changeId={props.changeId}
      renderShell={(main, panel) => (
        <PatientShell current={props.changeId ? 'appointments' : 'book'} panel={panel}>{main}</PatientShell>
      )}
    />
  );
}
