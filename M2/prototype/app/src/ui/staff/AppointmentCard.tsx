import { useEffect, useId, useRef, useState } from 'react';
import { cancel } from '../../domain';
import type { Result, ScheduleRow, World } from '../../domain/types';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';

interface Notice { ok: boolean; message: string }

/**
 * Details and actions for the chosen schedule row: change and cancel at any time.
 * A hidden type and clinician stay hidden here.
 */
export function AppointmentCard(props: { row: ScheduleRow | null }) {
  const { world, user, text, fmt, run, go } = useApp();
  const { row } = props;
  const [confirming, setConfirming] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const keepRef = useRef<HTMLButtonElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);
  const confirmId = useId();

  // Choosing another appointment starts clean. A cancel removes the row, so its notice stays until the next choice.
  const rowId = row?.appointmentId;
  useEffect(() => {
    setConfirming(false);
    if (rowId) setNotice(null);
  }, [rowId]);
  useEffect(() => {
    if (confirming) keepRef.current?.focus();
  }, [confirming]);

  // Only the actions need the stored appointment; everything shown comes from the row.
  const appointment = row ? world.appointments.find((a) => a.id === row.appointmentId) : undefined;

  function perform(fn: (w: World) => Result, done: string) {
    const result = run(fn);
    setNotice(result.ok ? { ok: true, message: done } : { ok: false, message: text.common.reasons[result.reason] });
    return result.ok;
  }

  let card;
  if (!row || !appointment || !user) {
    card = (
      <div className="card">
        <span className="lab">{text.staff.card.emptyTitle}</span>
        <p className="note mt-1">{text.staff.card.empty}</p>
      </div>
    );
  } else {
    const c = text.staff.card;
    const hidden = row.type === null || row.clinicianId === null;
    const clinician = world.clinicians.find((x) => x.id === row.clinicianId);
    const label = !hidden && row.type && clinician ? c.with(text.common.types[row.type].name, clinician.name) : text.common.confidential;
    card = (
      <div className="card">
        <span className="lab">{label}</span>
        <h2 className="x">{row.patientName}</h2>
        <span>{c.when(fmt.day(row.start), fmt.time(row.start), fmt.time(row.end))}</span>

        <button type="button" className={confirming ? 'btn' : 'go'} onClick={() => go(`change/${appointment.id}`)}>{c.change}</button>
        <button type="button" className="btn" disabled={confirming} onClick={() => setConfirming(true)}>{c.cancel}</button>

        {confirming ? (
          <div className="mt-3 rounded-2xl bg-soft p-4 shadow-[inset_0_0_0_1px_var(--line)]" role="group" aria-labelledby={confirmId}>
            <b id={confirmId}>{c.confirmTitle}</b>
            <p className="note mt-1">{c.confirmBody}</p>
            <button
              type="button"
              className="go mt-3 py-3 text-[15px]"
              onClick={() => {
                // The card empties after a cancel, so focus moves to the notice instead of falling back to the page.
                if (perform((w) => cancel(w, user.id, appointment.id), c.done.canceled)) {
                  setConfirming(false);
                  noticeRef.current?.focus();
                }
              }}
            >
              {c.confirmYes}
            </button>
            <button ref={keepRef} type="button" className="btn" onClick={() => setConfirming(false)}>{c.confirmNo}</button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <>
      {card}
      <div ref={noticeRef} role="status" tabIndex={-1}>
        {notice ? (
          <div className={`done ${notice.ok ? '' : 'bg-ems text-em'}`}>
            <Icon name={notice.ok ? 'check' : 'warning'} />
            <span>{notice.message}</span>
          </div>
        ) : null}
      </div>
    </>
  );
}
