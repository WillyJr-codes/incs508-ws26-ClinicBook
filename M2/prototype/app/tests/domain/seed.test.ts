import { describe, expect, it } from 'vitest';
import { endOf, minutesOfDay, startOfDay, upcoming, weekday, canModifyOnline, HOUR } from '../../src/domain';
import { config } from '../../src/config';
import { createWorld } from '../../src/sim/seed';
import { otherPatientId } from '../../src/domain';
import { at, world } from './helpers';

describe('seed', () => {
  const w = createWorld();
  const live = w.appointments.filter((a) => a.status !== 'canceled');

  it('every appointment starts on a grid time inside the opening hours and the clinician\'s working time', () => {
    for (const a of live) {
      const hours = config.openingHours[weekday(a.start)];
      const type = config.types[a.type];
      const work = w.working.find((x) => x.clinicianId === a.clinicianId && x.weekday === weekday(a.start))!;
      expect(hours, a.id).toBeDefined();
      expect(minutesOfDay(a.start) % type.step, a.id).toBe(0);
      expect(minutesOfDay(a.start), a.id).toBeGreaterThanOrEqual(Math.max(hours[0], work.from));
      expect(minutesOfDay(endOf(a)), a.id).toBeLessThanOrEqual(Math.min(hours[1], work.to));
    }
  });

  it('each appointment has a clinician of the type\'s role and a known patient', () => {
    for (const a of live) {
      expect(w.clinicians.find((c) => c.id === a.clinicianId)?.role, a.id).toBe(config.types[a.type].role);
      expect(w.users.find((u) => u.id === a.patientId)?.role, a.id).toBe('patient');
    }
  });

  it('no two appointments of a clinician overlap, and none runs into a MediDesk block', () => {
    for (const a of live) {
      for (const b of live) {
        if (a.id < b.id) expect(a.clinicianId !== b.clinicianId || a.start >= endOf(b) || b.start >= endOf(a), `${a.id} ${b.id}`).toBe(true);
      }
      for (const block of w.blocks) expect(block.clinicianId !== a.clinicianId || a.start >= block.end || block.start >= endOf(a), a.id).toBe(true);
    }
  });

  it('every appointment is from today on', () => {
    for (const a of live) expect(a.start, a.id).toBeGreaterThanOrEqual(startOfDay(w.now));
  });

  it('a booked appointment is marked reminded exactly when its reminder time has passed', () => {
    for (const a of live) expect(a.reminded, a.id).toBe(a.start - config.reminderHours * HOUR <= w.now);
  });

  it('BR-1: Lena has one booking inside the cutoff, one outside and a counseling booking next week', () => {
    const [soon, later, counseling] = upcoming(w, 'p-lena');
    expect(soon.start).toBe(at(1, 9));
    expect(canModifyOnline(w, soon)).toBe(false);
    expect(later.start).toBe(at(4, 9, 30));
    expect(canModifyOnline(w, later)).toBe(true);
    expect(counseling.type).toBe('counseling');
    expect(counseling.start).toBe(at(8, 11));
  });

  it('Jonas has no bookings', () => {
    expect(upcoming(w, 'p-jonas')).toEqual([]);
  });

  it('today has two counseling appointments', () => {
    const today = live.filter((a) => startOfDay(a.start) === startOfDay(w.now));
    expect(today.filter((a) => a.type === 'counseling')).toHaveLength(2);
  });

  it('Dr. Kessler is blocked on Wednesday 2 December from 12:00', () => {
    expect(w.blocks).toEqual([{ clinicianId: 'c-kessler', start: at(2, 12), end: at(2, 16) }]);
  });

  it('the demo conflict patient exists and the seed has the four roles', () => {
    expect(w.users.some((u) => u.id === otherPatientId)).toBe(true);
    expect(w.users.filter((u) => u.role === 'clinician').map((u) => u.clinicianId).sort()).toEqual(['c-haddad', 'c-kessler', 'c-lindgren', 'c-nurse']);
    expect(w.users.some((u) => u.id === 'r-jana' && u.role === 'reception')).toBe(true);
  });

  it('createWorld returns a fresh world each time', () => {
    expect(createWorld()).not.toBe(createWorld());
    expect(world().now).toBe(config.seedNow);
  });
});
