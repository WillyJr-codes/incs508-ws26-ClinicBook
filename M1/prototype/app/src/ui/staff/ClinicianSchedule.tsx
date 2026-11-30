import { useMemo, useState } from 'react';
import { minutesOfDay, scheduleFor, startOfDay } from '../../domain';
import { useApp } from '../../sim/store';
import { Shell } from '../Shell';
import { DayPicker } from './DayPicker';
import { ScheduleGrid } from './ScheduleGrid';
import { clinicianNav, isoDay, useViewLog } from './shared';

/** A clinician sees only their own appointments, with the full visit type (R27, R30). */
export function ClinicianSchedule() {
  const { world, user, text, fmt } = useApp();
  const [day, setDay] = useState(() => startOfDay(world.now));
  const today = startOfDay(world.now);
  const isToday = day === today;

  const rows = useMemo(() => (user ? scheduleFor(world, user, day) : []), [world, user, day]);
  const clinician = world.clinicians.find((c) => c.id === user?.clinicianId);

  useViewLog(`schedule ${isoDay(day)}`);

  // Today the next one is the first booked visit that has not started; another day, the first booked visit.
  const from = isToday ? world.now : day;
  const next = rows.find((r) => r.status === 'booked' && r.start >= from) ?? null;
  const c = text.staff.clinician;

  const panel = (
    <div className="card">
      <span className="lab">{isToday ? c.next : c.first}</span>
      {next ? (
        <>
          <b className="x">{fmt.time(next.start)}<br />{next.patientName}</b>
          <span>
            {next.type ? `${text.common.types[next.type].name}, ${text.common.minutes((next.end - next.start) / 60000)}` : text.common.confidential}
          </span>
          {isToday ? null : <span>{fmt.day(next.start)}</span>}
        </>
      ) : (
        <b className="x dim">{c.none}</b>
      )}
      <span className="note">{c.privacy}</span>
    </div>
  );

  return (
    <Shell nav={clinicianNav(text)} panel={panel} panelLabel={c.panelLabel}>
      <h1 className="mb-4">{c.title}</h1>
      <div className="st flex-wrap">
        <DayPicker day={day} onChange={setDay} />
        {isToday ? <span className="lab ml-auto">{text.staff.days.now(fmt.time(world.now))}</span> : null}
      </div>
      {rows.length === 0 ? <p className="note mb-3" role="status">{text.staff.schedule.empty}</p> : null}
      <ScheduleGrid
        lanes={[{ key: user?.clinicianId ?? 'own', label: clinician?.name ?? '', rows }]}
        label={text.staff.schedule.region(fmt.longDay(day))}
        day={day}
        nowMinutes={isToday ? minutesOfDay(world.now) : null}
      />
    </Shell>
  );
}
