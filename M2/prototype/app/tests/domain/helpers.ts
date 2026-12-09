import { addDays, atMinute, startOfDay, type Result, type World } from '../../src/domain';
import { config } from '../../src/config';
import { createWorld } from '../../src/sim/seed';

/** A moment `dayOffset` days after the seed day (Mon 30 Nov 2026), at hh:mm local time. */
export const at = (dayOffset: number, hour: number, minute = 0) =>
  atMinute(addDays(startOfDay(config.seedNow), dayOffset), hour * 60 + minute);

export const world = (now: number = config.seedNow): World => ({ ...createWorld(), now });

export function ok(r: Result): World {
  if (!r.ok) throw new Error(`expected ok, got ${r.reason}`);
  return r.world;
}

export const reason = (r: Result) => (r.ok ? 'ok' : r.reason);
