import { useEffect, useId, useRef, useState } from 'react';
import { config } from '../../config';
import { canCorrectNoShow, canRecordNoShow, cancel, recordAttended, recordNoShow } from '../../domain';
import type { Result, ScheduleRow, World } from '../../domain/types';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';

interface Notice { ok: boolean; message: string }

/**
 * Details and actions for the chosen schedule row: attended (R34), no-show (R34, R35), correction (R36),
 * change and cancel at any time (R21, R22). A hidden type and clinician stay hidden here (R28, R33).
 */
export function AppointmentCard(props: { row: ScheduleRow | null }) {
  const { world, user, text, fmt, run, go } = useApp();
  const { row } = props;
  const [confirming, setConfirming] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const keepRef = useRef<HTMLButtonElement>(null);
  const noteId = useId();

  // Choosing another appointment starts clean. A cancel removes the row, so its notice stays until the next choice.
  const rowId = row?.appointmentId;
  useEffect(() => {
    setConfirming(false);
    if (rowId) setNotice(null);
  }, [rowId]);
  useEffect(() => {
    if (confirming) keepRef.current?.focus();
  }, [confirming]);

  // Only the domain checks need the stored appointment; everything shown comes from the row.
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
    const booked = row.status === 'booked';
    const canNoShow = booked && canRecordNoShow(world, appointment);
    const canCorrect = row.status === 'noShow' && canCorrectNoShow(world, appointment);
    const noShowFrom = fmt.time(row.start + config.noShowWaitMinutes * 60000);

    let note: string | null = null;
    if (booked && !canNoShow) note = c.noShowFrom(noShowFrom);
    else if (row.status === 'noShow' && !canCorrect) note = c.correctClosed;

    card = (
      <div className="card">
        <span className="lab">{label}</span>
        <b className="x">{row.patientName}</b>
        <span>{c.when(fmt.day(row.start), fmt.time(row.start), fmt.time(row.end))}</span>
        <span>{c.status}: <b>{text.common.status[row.status]}</b></span>

        <button
          type="button"
          className="go"
          disabled={!(booked || canCorrect)}
          onClick={() => perform((w) => recordAttended(w, user.id, appointment.id), c.done.attended)}
        >
          <Icon name="check" />{row.status === 'noShow' ? c.correct : c.attended}
        </button>
        <button
          type="button"
          className="btn"
          disabled={!canNoShow}
          aria-describedby={note ? noteId : undefined}
          onClick={() => perform((w) => recordNoShow(w, user.id, appointment.id), c.done.noShow)}
        >
          {c.noShow}
        </button>
        {note ? <span id={noteId} className="note">{note}</span> : null}

        <hr className="my-3 border-line" />
        <button type="button" className="btn" disabled={!booked} onClick={() => go(`change/${appointment.id}`)}>{c.change}</button>
        <button type="button" className="btn" disabled={!booked || confirming} onClick={() => setConfirming(true)}>{c.cancel}</button>
        {!booked ? <span className="note">{c.onlyBooked}</span> : null}

        {confirming ? (
          <div className="mt-3 rounded-2xl bg-soft p-4 shadow-[inset_0_0_0_1px_var(--line)]" role="group" aria-labelledby={`${noteId}-confirm`}>
            <b id={`${noteId}-confirm`}>{c.confirmTitle}</b>
            <p className="note mt-1">{c.confirmBody}</p>
            <button
              type="button"
              className="go mt-3 py-3 text-[15px]"
              onClick={() => {
                if (perform((w) => cancel(w, user.id, appointment.id), c.done.canceled)) setConfirming(false);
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
      <div role="status">
        {notice ? (
          <div className={`done ${notice.ok ? '' : 'bg-[#F3E3E7] text-em'}`}>
            <Icon name={notice.ok ? 'check' : 'warning'} />
            <span>{notice.message}</span>
          </div>
        ) : null}
      </div>
    </>
  );
}
