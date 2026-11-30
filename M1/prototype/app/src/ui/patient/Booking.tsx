import { useState, type CSSProperties, type ReactNode } from 'react';
import { config } from '../../config';
import {
  blockedUntil,
  book,
  bookableDays,
  canModifyOnline,
  change as changeBooking,
  cliniciansFor,
  firstDayWithSlots,
  freeSlots,
  startOfDay,
  type Appointment,
  type Result,
  type Slot,
  type TypeId,
} from '../../domain';
import { useApp } from '../../sim/store';
import { Icon, type IconName } from '../icons';
import { BookingCard } from './BookingCard';
import { groupWeeks } from './grid';
import { Notice } from './Notice';
import { Timetable } from './Timetable';
import { Unavailable } from './Unavailable';
import { useBookText } from './useBookText';

export interface BookingProps {
  /** The patient the booking is for. Reception passes the patient on the phone or at the desk. */
  patientId: string;
  /** Set to change this booking instead of making a new one (R16 to R18). */
  changeId?: string;
  /** Reception changing a confidential booking: no type name and no clinician names (R33). */
  hideDetails?: boolean;
  allowConfidential?: boolean;
  /** Where the confirmation card leads. Defaults to the patient's appointments. */
  doneAction?: { label: string; route: string };
  renderShell: (main: ReactNode, panel: ReactNode) => ReactNode;
}

const typeIcon: Record<TypeId, IconName> = { general: 'user', extended: 'clock', nurse: 'heart', counseling: 'chat' };
const typeIds = Object.keys(config.types) as TypeId[];

type Feedback = { kind: 'ok' | 'error'; text: string; undo?: Slot };

/** The booking timetable with its appointment card. Book mode makes a booking, change mode moves one. */
export function Booking(props: BookingProps) {
  const { world, user, text, fmt, go, run, runOnSlot } = useApp();
  const t = useBookText();
  const visit = props.changeId ? world.appointments.find((a) => a.id === props.changeId) : undefined;
  const [type, setType] = useState<TypeId>(visit?.type ?? 'general');
  const days = bookableDays(world);
  const [day, setDay] = useState(() => {
    const own = visit ? startOfDay(visit.start) : null;
    return own !== null && days.includes(own) ? own : firstDayWithSlots(world, type) ?? days[0];
  });
  const [clinicianFilter, setClinicianFilter] = useState<string>();
  const [selected, setSelected] = useState<Slot | null>(null);
  const [booked, setBooked] = useState<Appointment | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [moved, setMoved] = useState(false);

  if (!user) return null;
  const isPatient = user.role === 'patient';
  const hideDetails = props.hideDetails ?? false;
  const frame = (main: ReactNode) => props.renderShell(main, null);

  if (props.changeId && (!visit || visit.status !== 'booked' || visit.patientId !== props.patientId)) {
    return frame(<Unavailable kind="notFound" />);
  }
  // A move that just succeeded may land inside the cutoff, so the page stays to show the result and the undo.
  if (isPatient && visit && !moved && !canModifyOnline(world, visit)) return frame(<Unavailable kind="pastCutoff" />);
  const blockedEnd = blockedUntil(world, props.patientId);
  if (isPatient && !visit && blockedEnd !== null) return frame(<Unavailable kind="blocked" until={blockedEnd} />);

  const channel = text.patient.channel[world.settings[props.patientId]?.channel ?? 'email'];
  const clinicians = cliniciansFor(world, type);
  const slotsOf = (d: number) => freeSlots(world, type, d, clinicianFilter);
  const nameOf = (id: string) => world.clinicians.find((c) => c.id === id)?.name ?? '';
  const mine: Slot | null = visit ? { clinicianId: visit.clinicianId, start: visit.start } : null;

  const refuse = (result: Extract<Result, { ok: false }>) => {
    setSelected(null);
    setFeedback({ kind: 'error', text: text.common.reasons[result.reason] });
  };

  const commit = (slot: Slot) => {
    if (visit) {
      const before = { clinicianId: visit.clinicianId, start: visit.start };
      const result = runOnSlot(type, slot, (w) => changeBooking(w, user.id, visit.id, slot));
      if (!result.ok) return refuse(result);
      setMoved(true);
      setSelected(null);
      setDay(startOfDay(slot.start));
      setFeedback({ kind: 'ok', text: t.moved(fmt.dayTime(slot.start), channel), undo: before });
      return;
    }
    const result = runOnSlot(type, slot, (w) => book(w, user.id, props.patientId, type, slot));
    if (!result.ok) return refuse(result);
    setBooked(result.appointment ?? null);
    setSelected(null);
    setFeedback({ kind: 'ok', text: t.confirmationSent(channel) });
  };

  const undo = (before: Slot) => {
    if (!visit) return;
    const result = run((w) => changeBooking(w, user.id, visit.id, before));
    if (!result.ok) return refuse(result);
    setDay(startOfDay(before.start));
    setFeedback({ kind: 'ok', text: t.movedBack(fmt.dayTime(before.start)) });
  };

  const chooseType = (next: TypeId) => {
    setType(next);
    setSelected(null);
    setBooked(null);
    setFeedback(null);
    setClinicianFilter(undefined);
  };

  const pick = (slot: Slot) => {
    setSelected(slot);
    setBooked(null);
    setFeedback(null);
  };

  const nextDay = days.find((d) => d > day && slotsOf(d).length > 0);
  const empty =
    slotsOf(day).length > 0 ? null : (
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-soft p-4 shadow-[inset_0_0_0_1px_var(--line)]">
        <Icon name="calendar" />
        <p>
          {t.noFreeDay(fmt.longDay(day))}{' '}
          {nextDay === undefined ? t.noFreeAny(config.horizonDays) : t.nextFree(fmt.longDay(nextDay))}
        </p>
        {nextDay === undefined ? null : <button className="btn" onClick={() => setDay(nextDay)}>{t.showDay}</button>}
      </div>
    );

  const main = (
    <>
      <h1>{visit ? t.changeTitle : t.title}</h1>
      <p className="em">{text.common.emergency}</p>
      {hideDetails ? null : (
        <>
          <h2 id="visit-type">{t.visitType}</h2>
          <div className="types" role="group" aria-labelledby="visit-type">
            {typeIds
              .filter((id) => props.allowConfidential !== false || !config.types[id].confidential)
              .map((id) => (
                <button key={id} className="t min-w-0 [overflow-wrap:anywhere] hyphens-auto" aria-pressed={id === type} disabled={!!visit && id !== type} onClick={() => chooseType(id)}>
                  <Icon name={typeIcon[id]} />
                  <b>{text.common.types[id].name}</b>
                  <i>{t.typeLength(text.common.minutes(config.types[id].minutes), text.common.types[id].by)}</i>
                  <span className="len" style={{ '--w': `${(config.types[id].minutes / 60) * 100}%` } as CSSProperties} />
                </button>
              ))}
          </div>
        </>
      )}
      <Timetable
        weeks={groupWeeks(days)}
        openDay={day}
        onOpenDay={setDay}
        clinicians={clinicians}
        clinicianFilter={clinicianFilter}
        onFilter={setClinicianFilter}
        slotsOf={slotsOf}
        selected={selected}
        onPick={pick}
        mine={visit ? mine : null}
        onMove={commit}
        hideNames={hideDetails}
        empty={empty}
      />
    </>
  );

  const before = feedback?.undo;
  const notice = feedback ? (
    <Notice kind={feedback.kind} action={before ? { label: t.undo, onClick: () => undo(before) } : undefined}>
      {feedback.text}
    </Notice>
  ) : null;

  const done = props.doneAction ?? { label: t.viewAppointments, route: 'appointments' };
  const panel = (
    <BookingCard
      mode={visit ? 'change' : 'book'}
      type={type}
      selected={selected}
      booked={booked}
      current={visit}
      hideDetails={hideDetails}
      clinicianName={nameOf}
      onSubmit={() => selected && commit(selected)}
      onAgain={() => {
        setBooked(null);
        setFeedback(null);
      }}
      onLeave={() => go(done.route)}
      done={done}
      notice={notice}
    />
  );
  return props.renderShell(main, panel);
}
