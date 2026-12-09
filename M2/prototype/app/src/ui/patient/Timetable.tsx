import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { config } from '../../config';
import { minutesOfDay, startOfDay, weekday, type Clinician, type Slot } from '../../domain';
import { useApp } from '../../sim/store';
import { Grip, Icon } from '../icons';
import { clock, firstHour, hourRows, lastHour, slotKey, slotOfButton } from './grid';
import { useBookText } from './useBookText';

export interface TimetableProps {
  weeks: number[][];
  openDay: number;
  onOpenDay(day: number): void;
  /** Every clinician who can see this visit type, for the filter (R05). */
  clinicians: Clinician[];
  clinicianFilter: string | undefined;
  onFilter(id: string | undefined): void;
  slotsOf(day: number): Slot[];
  selected: Slot | null;
  onPick(slot: Slot): void;
  /** Change mode: the visit that moves. */
  mine: Slot | null;
  /** Called when the visit is dropped, or carried by click or keyboard, onto a free time. */
  onMove(slot: Slot): void;
  /** Reception changing a confidential booking sees no clinician names (R33). */
  hideNames: boolean;
  /** Shown below the timetable when the open day has no free times. */
  empty: React.ReactNode;
}

/** Grid position of a start time inside the hour: quarters fill a 2 by 2 grid. */
const cell = (start: number): CSSProperties => {
  const quarter = (minutesOfDay(start) % 60) / 15;
  return { gridArea: `${(quarter >> 1) + 1}/${(quarter % 2) + 1}` };
};
const hourOf = (start: number) => Math.floor(minutesOfDay(start) / 60);
const top = (hour: number) => `calc(var(--H) * ${hour - firstHour} + 4px)`;

export function Timetable(p: TimetableProps) {
  const { fmt, world } = useApp();
  const t = useBookText();
  const today = startOfDay(world.now);
  const [carry, setCarry] = useState(false);
  const [drag, setDrag] = useState<{ x: number; y: number; over: Slot | null } | null>(null);
  // The pointer handlers outlive a render, so they read the latest props through this ref.
  const latest = useRef(p);
  latest.current = p;
  const justDragged = useRef(false);
  const cleanup = useRef<() => void>(() => undefined);

  useEffect(() => () => cleanup.current(), []);
  useEffect(() => {
    if (!carry) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCarry(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [carry]);

  const weekIndex = Math.max(0, p.weeks.findIndex((w) => w.includes(p.openDay)));
  const week = p.weeks[weekIndex];
  const openClinicians = p.clinicianFilter ? p.clinicians.filter((c) => c.id === p.clinicianFilter) : p.clinicians;
  const nameOf = (id: string) => (p.hideNames ? null : p.clinicians.find((c) => c.id === id)?.name ?? null);
  // fmt.day starts with the weekday; the week buttons only need the date.
  const dateOf = (d: number) => fmt.day(d).replace(/^\S+\s/, '');
  const slotLabel = (s: Slot) => t.slotLabel(fmt.dayTime(s.start), nameOf(s.clinicianId));
  const mineLabel = p.mine ? t.mineLabel(fmt.dayTime(p.mine.start)) : '';

  const pick = (slot: Slot) => {
    if (carry) {
      setCarry(false);
      p.onMove(slot);
    } else p.onPick(slot);
  };

  const startDrag = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const x0 = e.clientX;
    const y0 = e.clientY;
    let moved = false;
    let over: Slot | null = null;
    let dwellOn: Element | null = null;
    let dwell = 0;
    const move = (v: globalThis.PointerEvent) => {
      if (!moved) {
        if (Math.hypot(v.clientX - x0, v.clientY - y0) < 6) return;
        moved = true;
        setCarry(false);
        document.body.classList.add('drag');
      }
      const el = document.elementFromPoint(v.clientX, v.clientY);
      const col = el?.closest<HTMLElement>('[data-day]') ?? null;
      if (col !== dwellOn) {
        window.clearTimeout(dwell);
        dwellOn = col;
        const day = col ? Number(col.dataset.day) : null;
        // A day opens when the pointer rests on it, so the tile can reach a free time on any day.
        if (day !== null && day !== latest.current.openDay) dwell = window.setTimeout(() => latest.current.onOpenDay(day), 180);
      }
      const target = el?.closest<HTMLElement>('[data-slot]');
      over = (target && slotOfButton.get(target)) ?? null;
      setDrag({ x: v.clientX, y: v.clientY, over });
    };
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
      window.clearTimeout(dwell);
      document.body.classList.remove('drag');
      cleanup.current = () => undefined;
    };
    const finish = (drop: boolean) => {
      stop();
      if (!moved) return;
      setDrag(null);
      justDragged.current = true;
      window.setTimeout(() => (justDragged.current = false));
      if (drop && over) latest.current.onMove(over);
    };
    const up = () => finish(true);
    const cancel = () => finish(false);
    cleanup.current = stop;
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
  };

  const toggleCarry = () => {
    if (!justDragged.current) setCarry((c) => !c);
  };

  const mineProps = {
    'aria-pressed': carry,
    'aria-label': mineLabel,
    onPointerDown: startDrag,
    onClick: toggleCarry,
  };

  const carrying = carry || drag !== null;
  const mineDay = p.mine ? startOfDay(p.mine.start) : null;
  const hint = drag ? t.hintDrop : carry ? t.hintCarry : t.hintDrag;

  const slotButton = (s: Slot, placed: boolean) => {
    const on = !!p.selected && slotKey(p.selected) === slotKey(s);
    const isOver = !!drag?.over && slotKey(drag.over) === slotKey(s);
    return (
      <button
        key={slotKey(s)}
        className={`s${on ? ' pop' : ''}${isOver ? ' over' : ''}`}
        style={placed ? cell(s.start) : undefined}
        data-slot=""
        ref={(el) => {
          if (el) slotOfButton.set(el, s);
        }}
        aria-pressed={on}
        aria-label={slotLabel(s)}
        onClick={() => pick(s)}
      >
        {on ? <Icon name="check" /> : null}
        {fmt.time(s.start)}
      </button>
    );
  };

  const dayColumn = (day: number) => {
    const isOpen = day === p.openDay;
    const slots = p.slotsOf(day);
    const [, closes] = config.openingHours[weekday(day)];
    const mineHere = p.mine && mineDay === day ? p.mine : null;
    const rows = hourRows.flatMap((hour) => {
      const inHour = slots.filter((s) => hourOf(s.start) === hour);
      const here = mineHere && hourOf(mineHere.start) === hour ? mineHere : null;
      if (!inHour.length && !here) return [];
      const half = !!here && inHour.length > 0;
      const first = inHour.length ? Math.min(...inHour.map((s) => s.start)) : 0;
      return [
        inHour.length ? (
          <button
            key={`t${hour}`}
            className={`tl c${hour % 3}${half ? ' half' : ''}`}
            style={{ top: top(hour) }}
            onClick={() => p.onOpenDay(day)}
            aria-label={t.tileLabel(inHour.length, fmt.dayTime(first))}
          >
            <b>{inHour.length}</b>{t.free}
            {half ? null : <i>{t.fromTime(fmt.time(first))}</i>}
          </button>
        ) : null,
        here ? (
          <button key={`m${hour}`} className={`tl mine${half ? ' half' : ''}${drag ? ' from' : ''}`} style={{ top: half ? `calc(${top(hour)} + 50px)` : top(hour) }} {...mineProps}>
            <Grip /><span>{t.mineTile}<i>{fmt.time(here.start)}</i></span>
          </button>
        ) : null,
        <div key={`o${hour}`} className="op" style={{ top: top(hour), gridTemplateColumns: `repeat(${openClinicians.length},1fr)` }}>
          {openClinicians.map((c) => {
            const own = inHour.filter((s) => s.clinicianId === c.id);
            const youHere = here && here.clinicianId === c.id ? here : null;
            const all = youHere ? [...own, youHere].sort((a, b) => a.start - b.start) : own;
            return (
              <div key={c.id} className="q">
                {all.map((s) =>
                  youHere && s.start === youHere.start ? (
                    <button key={slotKey(s)} className={`s mine${drag ? ' from' : ''}`} style={cell(s.start)} {...mineProps}>
                      <Grip />{t.mineSlot} {fmt.time(s.start)}
                    </button>
                  ) : (
                    slotButton(s, true)
                  ),
                )}
              </div>
            );
          })}
        </div>,
      ];
    });
    const open = (closes / 60 - firstHour);
    const none = rows.length === 0;
    return (
      <div key={day} className={`col${isOpen ? ' sel' : ''}`} data-day={day}>
        <button className="ch" aria-pressed={isOpen} aria-label={t.dayButton(fmt.longDay(day), day === today)} onClick={() => p.onOpenDay(day)}>
          {fmt.weekday(day)} <b>{new Date(day).getDate()}</b>{day === today ? <span className="dot" /> : null}
        </button>
        <div className="names" style={{ gridTemplateColumns: `repeat(${openClinicians.length},1fr)` }}>
          {p.hideNames ? null : openClinicians.map((c) => <span key={c.id}>{c.name}</span>)}
        </div>
        <div className="gr">
          {none ? <div className="closed" style={{ top: top(firstHour), height: `calc(var(--H) * ${open} - 8px)` }}>{t.noFreeBlock}</div> : rows}
          {closes / 60 < lastHour ? (
            <div className="closed" style={{ top: top(closes / 60), height: `calc(var(--H) * ${lastHour - closes / 60} - 8px)` }}>{t.closedFrom(clock(closes))}</div>
          ) : null}
        </div>
      </div>
    );
  };

  const listSlots = (id: string) => p.slotsOf(p.openDay).filter((s) => s.clinicianId === id);
  const mineHereToday = p.mine && mineDay === p.openDay ? p.mine : null;

  return (
    <>
      <div className="bar">
        <h2>{t.time}</h2>
        <div className="pg" role="group" aria-label={t.week}>
          {p.weeks.map((w, i) => (
            <button key={w[0]} aria-pressed={i === weekIndex} onClick={() => p.onOpenDay(w[0])}>
              {w.length > 1 ? t.weekRange(dateOf(w[0]), dateOf(w[w.length - 1])) : dateOf(w[0])}
            </button>
          ))}
        </div>
        {p.clinicians.length > 1 && !p.hideNames ? (
          <div className="pg" role="group" aria-label={t.clinicianFilter}>
            <button aria-pressed={!p.clinicianFilter} onClick={() => p.onFilter(undefined)}>{t.allClinicians}</button>
            {p.clinicians.map((c) => (
              <button key={c.id} aria-pressed={p.clinicianFilter === c.id} onClick={() => p.onFilter(c.id)}>{c.name}</button>
            ))}
          </div>
        ) : null}
        {p.mine ? <p className="hint" role="status"><Grip /><span>{hint}</span></p> : null}
      </div>

      <div className={`wk${carrying ? ' dragging' : ''}`} style={{ gridTemplateColumns: `48px ${week.map((d) => (d === p.openDay ? '4fr' : '1fr')).join(' ')}` }}>
        <div className="hh" aria-hidden="true">
          {hourRows.map((h) => (
            <span key={h} style={{ top: `calc(60px + var(--H) * ${h - firstHour} - 9px)` }}>{clock(h * 60)}</span>
          ))}
        </div>
        {week.map(dayColumn)}
      </div>

      <div className="days" role="group" aria-label={t.days}>
        {p.weeks.flat().map((d) => (
          <button key={d} aria-pressed={d === p.openDay} aria-label={fmt.longDay(d)} onClick={() => p.onOpenDay(d)}>
            {fmt.weekday(d)}<b>{new Date(d).getDate()}</b>
          </button>
        ))}
      </div>
      <div className="list">
        {openClinicians.map((c) => (
          <section key={c.id}>
            {p.hideNames ? null : <h3>{c.name}</h3>}
            <div className="g">
              {mineHereToday && mineHereToday.clinicianId === c.id ? <span className="s">{t.mineSlot} {fmt.time(mineHereToday.start)}</span> : null}
              {listSlots(c.id).map((s) => slotButton(s, false))}
            </div>
          </section>
        ))}
      </div>

      {p.empty}

      {drag ? (
        <div className={`ghost${drag.over ? ' ok' : ''}`} style={{ transform: `translate(${drag.x + 18}px,${drag.y + 16}px)` }} aria-hidden="true">
          <Grip />
          <span>
            {drag.over ? t.ghostOver : t.mineTile}
            <i>{drag.over ? fmt.dayTime(drag.over.start) : t.ghostIdle}</i>
          </span>
        </div>
      ) : null}
    </>
  );
}
