import { useEffect, useState } from 'react';
import { config } from '../../config';
import { blockedUntil, cancel, canModifyOnline, changeCutoff, logView, noShowCount, upcoming, type Appointment } from '../../domain';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';
import { Notice } from './Notice';
import { PatientShell } from './PatientShell';
import { ReceptionContact } from './ReceptionContact';

/** Upcoming bookings with change and cancel until the cutoff (R13 to R15, R19) and the 90-day no-show count (R41). */
export function Appointments() {
  const { world, user, text, fmt, go, run, apply } = useApp();
  const t = text.patient.appointments;
  const [confirming, setConfirming] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const userId = user?.id;

  // Reading appointment data is itself logged (R55).
  useEffect(() => {
    if (userId) apply((w) => logView(w, userId, 'own appointments'));
  }, [userId, apply]);

  if (!user) return null;
  const list = upcoming(world, user.id);
  const until = blockedUntil(world, user.id);
  const channel = text.patient.channel[world.settings[user.id]?.channel ?? 'email'];

  const doCancel = (a: Appointment) => {
    const result = run((w) => cancel(w, user.id, a.id));
    setConfirming(null);
    setFeedback(
      result.ok ? { kind: 'ok', text: t.canceled(fmt.dayTime(a.start), channel) } : { kind: 'error', text: text.common.reasons[result.reason] },
    );
  };

  return (
    <PatientShell>
      <div className="max-w-3xl">
        <h1>{t.title}</h1>
        <p className="my-3 flex items-center gap-2 text-mut">
          <Icon name="clock" />
          {t.noShows(noShowCount(world, user.id), config.noShowWindowDays)}
        </p>
        {until !== null ? <div className="mb-4"><Notice kind="error">{t.blocked(fmt.longDay(until))}</Notice></div> : null}
        <div className={feedback ? 'mb-4' : ''}><Notice kind={feedback?.kind ?? 'ok'}>{feedback?.text}</Notice></div>
        {list.length === 0 ? (
          <div className="flex flex-col items-start gap-3 rounded-2xl bg-soft p-6 shadow-[inset_0_0_0_1px_var(--line)]">
            <p>{t.empty}</p>
            {until === null ? <button className="btn" onClick={() => go('book')}>{t.bookOne}</button> : null}
          </div>
        ) : (
          <ul className="flex flex-col gap-3" aria-label={t.list}>
            {list.map((a) => {
              const open = canModifyOnline(world, a);
              return (
                <li key={a.id} className="flex flex-col gap-1 rounded-2xl bg-soft p-5 shadow-[inset_0_0_0_1px_var(--line),var(--s1)]">
                  <b className="text-[20px] font-semibold tracking-tight">{fmt.longDay(a.start)}, {fmt.time(a.start)}</b>
                  <span>{text.common.types[a.type].name}, {text.common.minutes(config.types[a.type].minutes)}</span>
                  <span>{world.clinicians.find((c) => c.id === a.clinicianId)?.name}</span>
                  {open ? (
                    <>
                      <span className="mt-1 text-[14px] text-mut">{t.cutoff(fmt.dayTime(changeCutoff(a)))}</span>
                      {confirming === a.id ? (
                        <div role="group" aria-label={t.confirm(fmt.dayTime(a.start))} className="mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow-[inset_0_0_0_1px_var(--edge)]">
                          <span className="flex-1 font-medium">{t.confirm(fmt.dayTime(a.start))}</span>
                          <button className="btn" autoFocus onClick={() => setConfirming(null)}>{t.confirmNo}</button>
                          <button className="btn" onClick={() => doCancel(a)}>{t.confirmYes}</button>
                        </div>
                      ) : (
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button className="btn" onClick={() => go(`change/${a.id}`)}>{t.change}</button>
                          <button className="btn" onClick={() => setConfirming(a.id)}>{t.cancel}</button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="mt-3 flex flex-col gap-3">
                      <p className="text-[14px]">{t.pastCutoff}</p>
                      <ReceptionContact plain />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </PatientShell>
  );
}
