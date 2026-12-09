import { config } from '../../config';
import { useApp } from '../../sim/store';
import { ReceptionContact } from './ReceptionContact';

/** What a patient sees instead of the timetable when a change is not open to them. */
export function Unavailable(props: { kind: 'notFound' | 'pastCutoff' }) {
  const { text, go } = useApp();
  const t = text.patient.unavailable;
  const body = {
    notFound: t.notFoundBody,
    pastCutoff: t.pastCutoffBody(config.changeCutoffHours),
  }[props.kind];
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <h1>{t[props.kind]}</h1>
      <p role="status">{body}</p>
      {props.kind === 'notFound' ? null : <ReceptionContact />}
      <button className="btn self-start" onClick={() => go('appointments')}>{t.back}</button>
    </div>
  );
}
