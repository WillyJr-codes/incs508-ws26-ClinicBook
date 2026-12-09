import { config } from '../../config';
import { useApp } from '../../sim/store';
import { ReceptionContact } from './ReceptionContact';

/** What a patient sees instead of the timetable when online booking or change is not open to them (R19, R40). */
export function Unavailable(props: { kind: 'notFound' | 'pastCutoff' | 'blocked'; until?: number }) {
  const { text, fmt, go } = useApp();
  const t = text.patient.unavailable;
  const body = {
    notFound: t.notFoundBody,
    pastCutoff: t.pastCutoffBody(config.changeCutoffHours),
    blocked: t.blockedBody(props.until === undefined ? '' : fmt.longDay(props.until)),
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
