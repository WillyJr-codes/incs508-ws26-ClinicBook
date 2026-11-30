import { useEffect, useRef, type ReactNode } from 'react';
import { config } from '../../config';
import { changeCutoff, type Appointment, type Slot, type TypeId } from '../../domain';
import { useApp } from '../../sim/store';
import { Icon } from '../icons';
import { useBookText } from './useBookText';

export interface BookingCardProps {
  mode: 'book' | 'change';
  type: TypeId;
  selected: Slot | null;
  /** The booking just made, shown as the confirmation (R10). */
  booked: Appointment | null;
  /** Change mode: the booking as it stands now. */
  current: Appointment | undefined;
  hideDetails: boolean;
  clinicianName(id: string): string;
  onSubmit(): void;
  onAgain(): void;
  onLeave(): void;
  done: { label: string; route: string };
  notice: ReactNode;
}

/** The right panel: the chosen time with its change cutoff, the booking button and the feedback. */
export function BookingCard(p: BookingCardProps) {
  const { world, text, fmt, go } = useApp();
  const t = useBookText();
  const typeText = text.common.types[p.type].name;
  const cutoffNote = (a: { clinicianId: string; start: number }, type: TypeId) => {
    const cutoff = changeCutoff({ id: '', patientId: '', clinicianId: a.clinicianId, type, start: a.start, status: 'booked', reminded: false });
    return world.now <= cutoff ? t.cutoff(fmt.dayTime(cutoff)) : t.cutoffPassed;
  };
  const card = useRef<HTMLDivElement>(null);
  const hadSelection = useRef(false);

  // Keyboard users would otherwise tab through every free time to reach the button, and lose their place when a booking
  // removes or disables it. Mouse and touch keep their focus where it is.
  useEffect(() => {
    const focused = document.activeElement;
    if (p.selected) {
      // A narrow window shows the button in a bar instead of the card; focusing the hidden one does nothing.
      if (focused?.closest('main') && focused.matches(':focus-visible')) {
        card.current?.parentElement?.querySelectorAll<HTMLElement>('.go').forEach((button) => button.focus());
      }
    } else if (hadSelection.current && (focused === document.body || focused?.matches(':disabled'))) {
      card.current?.focus();
    }
    hadSelection.current = p.selected !== null;
  }, [p.selected]);

  const details = (a: { clinicianId: string; type: TypeId }) =>
    p.hideDetails ? null : (
      <>
        <span>{p.clinicianName(a.clinicianId)}</span>
        <span>{t.typeLine(text.common.types[a.type].name, text.common.minutes(config.types[a.type].minutes))}</span>
      </>
    );
  const when = (start: number) => (
    <b className="x">{fmt.day(start)}<br />{fmt.time(start)}</b>
  );

  const submitLabel = p.mode === 'change' ? t.move : t.book;
  const submit = (extra?: string) => (
    <button className="go" disabled={!p.selected} onClick={p.onSubmit}>
      {extra ? t.cta(submitLabel, extra) : submitLabel}
      <Icon name="arrow" />
    </button>
  );

  if (p.booked) {
    const a = p.booked;
    return (
      <>
        <div className="card" ref={card} tabIndex={-1}>
          <span className="lab">{t.bookedLabel}</span>
          {when(a.start)}
          {details(a)}
          <span className="note">{cutoffNote(a, a.type)}</span>
          <button className="btn" onClick={() => go(p.done.route)}>{p.done.label}</button>
          <button className="btn" onClick={p.onAgain}>{t.another}</button>
        </div>
        {p.notice}
      </>
    );
  }

  const sel = p.selected;
  return (
    <>
      <div className="card pt-card" ref={card} tabIndex={-1}>
        <span className="lab">{p.mode === 'change' ? t.moveTo : t.yourAppointment}</span>
        {sel ? (
          <>
            {when(sel.start)}
            {details({ clinicianId: sel.clinicianId, type: p.type })}
            <span className="note">{cutoffNote(sel, p.type)}</span>
          </>
        ) : (
          <>
            <b className="x dim">{t.pickTime}</b>
            <span className="note">{t.pickHint}</span>
          </>
        )}
        {submit()}
        {p.mode === 'change' ? <button className="btn" onClick={p.onLeave}>{t.keep}</button> : null}
      </div>
      {p.notice}
      {p.mode === 'change' && p.current ? (
        <div className="vis">
          <span className="lab">{t.currentTime}</span>
          <b>{fmt.dayTime(p.current.start)}</b>
          {p.hideDetails ? null : <span>{p.clinicianName(p.current.clinicianId)}, {typeText}</span>}
        </div>
      ) : null}
      {sel ? (
        <>
          <div className="pt-bar">{submit(fmt.dayTime(sel.start))}</div>
          <div className="pt-gap" />
        </>
      ) : null}
    </>
  );
}
