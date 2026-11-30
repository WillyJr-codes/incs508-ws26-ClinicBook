import { useEffect, useRef } from 'react';
import { config } from '../../config';
import { minutesOfDay } from '../../domain';
import type { ScheduleRow } from '../../domain/types';
import { useApp } from '../../sim/store';

export interface GridLane { key: string; label: string; confidential?: boolean; rows: ScheduleRow[] }

/** The hour lines drawn by .lane in styles.css are 176 px apart. */
const HOUR_PX = 176;
const PX_PER_MINUTE = HOUR_PX / 60;
const hours = Object.values(config.openingHours);
const GRID_START = Math.min(...hours.map((h) => h[0]));
const GRID_END = Math.max(...hours.map((h) => h[1]));
const HOUR_MARKS = Array.from({ length: Math.ceil((GRID_END - GRID_START) / 60) }, (_, i) => GRID_START / 60 + i);
const hourText = (h: number) => `${String(h).padStart(2, '0')}:00`;

interface Placed { row: ScheduleRow; column: number; columns: number }

/** Puts rows that overlap in time side by side, so none covers another. */
function place(rows: ScheduleRow[]): Placed[] {
  const placed: Placed[] = [];
  let group: { row: ScheduleRow; column: number }[] = [];
  let columnEnds: number[] = [];
  let groupEnd = -Infinity;
  const closeGroup = () => {
    for (const g of group) placed.push({ ...g, columns: columnEnds.length });
    group = [];
    columnEnds = [];
  };
  for (const row of [...rows].sort((a, b) => a.start - b.start || a.end - b.end)) {
    if (row.start >= groupEnd) closeGroup();
    let column = columnEnds.findIndex((end) => end <= row.start);
    if (column < 0) column = columnEnds.length;
    columnEnds[column] = row.end;
    group.push({ row, column });
    groupEnd = Math.max(groupEnd, row.end);
  }
  closeGroup();
  return placed;
}

/**
 * One day, one lane per clinician (R29). A lane marked confidential names neither type nor clinician (R28, R33).
 * Rows are buttons when `onSelect` is given, plain boxes otherwise.
 */
export function ScheduleGrid(props: {
  lanes: GridLane[];
  label: string;
  day: number;
  /** Minutes from midnight of the simulated clock when the day is today, otherwise null. */
  nowMinutes: number | null;
  selectedId?: string | null;
  onSelect?: (appointmentId: string) => void;
}) {
  const { text, fmt } = useApp();
  const scroller = useRef<HTMLDivElement>(null);
  const isToday = props.nowMinutes !== null;

  // Open on the current hour for today and on the first hour for any other day.
  // The clock is left out of the dependencies on purpose: the view must not jump while it ticks.
  useEffect(() => {
    const now = props.nowMinutes;
    scroller.current?.scrollTo({ top: now === null ? 0 : Math.max(0, (now - GRID_START) * PX_PER_MINUTE - HOUR_PX) });
  }, [props.day, isToday]);

  const nowTop = props.nowMinutes === null ? null : (props.nowMinutes - GRID_START) * PX_PER_MINUTE;

  return (
    <div
      ref={scroller}
      className="sch"
      role="group"
      tabIndex={0}
      aria-label={props.label}
      style={{ gridTemplateColumns: `48px repeat(${props.lanes.length}, minmax(150px, 1fr))` }}
    >
      <div className="hrs" aria-hidden="true">
        <div className="sh">{' '}</div>
        <div className="relative">
          {HOUR_MARKS.map((h) => <span key={h} style={{ top: (h * 60 - GRID_START) * PX_PER_MINUTE }}>{hourText(h)}</span>)}
        </div>
      </div>
      {props.lanes.map((lane) => (
        <div key={lane.key} role="group" aria-label={lane.label}>
          <div className="sh">{lane.label}</div>
          <div className="lane" style={{ height: (GRID_END - GRID_START) * PX_PER_MINUTE }}>
            {nowTop !== null && nowTop >= 0 && nowTop <= (GRID_END - GRID_START) * PX_PER_MINUTE ? <div className="now" style={{ top: nowTop }} aria-hidden="true" /> : null}
            {place(lane.rows).map(({ row, column, columns }, i) => {
              const kind = !lane.confidential && row.type ? text.common.types[row.type].name : text.common.confidential;
              const selected = props.selectedId === row.appointmentId;
              const className = [
                'ap',
                lane.confidential ? 'conf' : `c${i % 3}`,
                row.status === 'noShow' ? 'ns' : '',
                row.status === 'canceled' ? 'opacity-60' : '',
              ].join(' ');
              const style = {
                top: (minutesOfDay(row.start) - GRID_START) * PX_PER_MINUTE + 1,
                height: ((row.end - row.start) / 60000) * PX_PER_MINUTE - 3,
                left: `${(column * 100) / columns}%`,
                width: `${100 / columns}%`,
                right: 'auto',
              };
              const times = `${fmt.time(row.start)}-${fmt.time(row.end)}`;
              // A narrow lane cuts the text short, so the tooltip holds all of it (R31).
              const title = `${times} ${row.patientName}, ${kind}, ${text.common.status[row.status]}`;
              const body = (
                <>
                  <span><b>{times} {row.patientName}</b></span>
                  <span><i>{kind}</i><em>{text.common.status[row.status]}</em></span>
                </>
              );
              return props.onSelect ? (
                <button key={row.appointmentId} type="button" title={title} className={className} style={style} aria-pressed={selected} onClick={() => props.onSelect!(row.appointmentId)}>
                  {body}
                </button>
              ) : (
                <div key={row.appointmentId} title={title} className={className} style={style}>{body}</div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
