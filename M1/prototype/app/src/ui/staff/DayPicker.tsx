import { useMemo } from 'react';
import { config } from '../../config';
import { addDays, startOfDay, weekday } from '../../domain';
import { useApp } from '../../sim/store';
import { Strip } from './Strip';

/** Working days from `scheduleBackDays` ago (R32) to the booking horizon, plus today even on a weekend. */
function scheduleDays(today: number): number[] {
  const days: number[] = [];
  for (let i = -config.scheduleBackDays; i <= config.horizonDays; i++) {
    const d = addDays(today, i);
    if (weekday(d) <= 5 || d === today) days.push(d);
  }
  return days;
}

export function DayPicker(props: { day: number; onChange: (day: number) => void }) {
  const { world, text, fmt } = useApp();
  const today = startOfDay(world.now);
  const days = useMemo(() => scheduleDays(today), [today]);

  return (
    <>
      <Strip
        label={text.staff.days.group}
        value={String(props.day)}
        onChange={(key) => props.onChange(Number(key))}
        items={days.map((d) => ({
          key: String(d),
          label: (
            <>
              {fmt.day(d)}
              {d === today ? <><span className="dot ml-1.5 inline-block" aria-hidden="true" /><span className="sr-only"> {text.staff.days.today}</span></> : null}
            </>
          ),
        }))}
      />
      <button type="button" className="btn" disabled={props.day === today} onClick={() => props.onChange(today)}>
        {text.staff.days.today}
      </button>
    </>
  );
}
