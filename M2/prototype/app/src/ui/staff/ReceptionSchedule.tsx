import { useEffect, useMemo, useRef, useState } from 'react';
import { config } from '../../config';
import { minutesOfDay, scheduleFor, startOfDay } from '../../domain';
import { useApp } from '../../sim/store';
import { Shell } from '../Shell';
import { AppointmentCard } from './AppointmentCard';
import { DayPicker } from './DayPicker';
import { ScheduleGrid, type GridLane } from './ScheduleGrid';
import { isoDay, receptionNav, useNarrow, useViewLog } from './shared';
import { Strip } from './Strip';

/** Roles whose every visit type is confidential. Their visits appear in the Confidential lane, never in a lane of their own (R33). */
const confidentialRoles = new Set<string>(Object.values(config.types).filter((t) => t.confidential).map((t) => t.role));
const confidentialKey = 'confidential';

export function ReceptionSchedule() {
  const { world, user, text, fmt } = useApp();
  const narrow = useNarrow();
  const [day, setDay] = useState(() => startOfDay(world.now));
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [laneKey, setLaneKey] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Rows come only from scheduleFor, which already hides type and clinician where R28 and R33 require it.
  const rows = useMemo(() => (user ? scheduleFor(world, user, day) : []), [world, user, day]);

  const lanes: GridLane[] = useMemo(() => {
    const clinicianLanes = world.clinicians
      .filter((c) => !confidentialRoles.has(c.role))
      .map((c) => ({ key: c.id, label: c.name, rows: rows.filter((r) => r.clinicianId === c.id && r.type !== null) }));
    const hidden = rows.filter((r) => r.clinicianId === null || r.type === null);
    return [...clinicianLanes, { key: confidentialKey, label: text.common.confidential, confidential: true, rows: hidden }];
  }, [world.clinicians, rows, text.common.confidential]);

  const activeLane = lanes.find((l) => l.key === laneKey) ?? lanes[0];
  const shownLanes = narrow ? [activeLane] : lanes;
  const selected = rows.find((r) => r.appointmentId === selectedId) ?? null;
  const today = startOfDay(world.now);
  const isToday = day === today;

  useViewLog(selectedId ? `appointment ${selectedId}` : `schedule ${isoDay(day)}`);

  // On a phone the details sit below the lane, so bring them into view.
  useEffect(() => {
    if (narrow && selectedId) panelRef.current?.scrollIntoView({ block: 'nearest' });
  }, [narrow, selectedId]);

  function chooseDay(next: number) {
    setDay(next);
    setSelectedId(null);
  }

  return (
    <Shell
      nav={receptionNav(text)}
      panelLabel={text.staff.schedule.panelLabel}
      panel={<div ref={panelRef} className="flex flex-col gap-3.5"><AppointmentCard row={selected} /></div>}
    >
      <h1 className="mb-4">{text.staff.schedule.title}</h1>
      <div className="st flex-wrap">
        <DayPicker day={day} onChange={chooseDay} />
        {isToday ? <span className="lab ml-auto">{text.staff.days.now(fmt.time(world.now))}</span> : null}
      </div>
      {narrow ? (
        <div className="st">
          <Strip
            label={text.staff.schedule.laneSwitch}
            value={activeLane.key}
            onChange={setLaneKey}
            items={lanes.map((l) => ({ key: l.key, label: l.label }))}
          />
        </div>
      ) : null}
      {rows.length === 0 ? <p className="note mb-3" role="status">{text.staff.schedule.empty}</p> : null}
      <ScheduleGrid
        lanes={shownLanes}
        label={text.staff.schedule.region(fmt.longDay(day))}
        day={day}
        nowMinutes={isToday ? minutesOfDay(world.now) : null}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </Shell>
  );
}
