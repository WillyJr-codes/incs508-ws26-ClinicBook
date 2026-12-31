import { describe, expect, it } from 'vitest';
import { canModifyOnline, change, freeSlots, startOfDay, takeSlot, type World } from '../../src/domain';
import { at, ok, reason, world } from './helpers';

const find = (w: World, patientId: string, start: number) => w.appointments.find((a) => a.patientId === patientId && a.start === start)!;
const slot = (clinicianId: string, start: number) => ({ clinicianId, start });

describe('reception changes a booking inside the cutoff', () => {
  it('R19: reception moves a counseling booking to a free counseling slot and the type stays', () => {
    const w = world();
    const a = find(w, 'p-eli', at(0, 11));
    expect(canModifyOnline(w, a)).toBe(false);
    const target = freeSlots(w, 'counseling', startOfDay(at(2, 9)))[0];
    const after = ok(change(w, 'r-jana', a.id, target));
    expect(after.appointments.find((x) => x.id === a.id)).toMatchObject({ ...target, type: 'counseling', status: 'booked', patientId: 'p-eli' });
    expect(after.appointments).toHaveLength(w.appointments.length);
  });

  it('R19: reception cannot move a booking to a slot of another appointment type', () => {
    const w = world();
    const a = find(w, 'p-lena', at(1, 9));
    expect(reason(change(w, 'r-jana', a.id, slot('c-nurse', at(2, 9))))).toBe('outsideRules');
  });

  it('R19, R04: a slot that another user took a moment ago is rejected and the original booking stays', () => {
    const target = slot('c-kessler', at(2, 9));
    const w = takeSlot(world(), 'general', target);
    const a = find(w, 'p-lena', at(1, 9));
    expect(canModifyOnline(w, a)).toBe(false);
    expect(reason(change(w, 'r-jana', a.id, target))).toBe('slotTaken');
    expect(w.appointments.find((x) => x.id === a.id)).toEqual(a);
    expect(freeSlots(w, 'general', startOfDay(at(2, 9)), 'c-kessler').map((s) => s.start)).not.toContain(at(2, 9));
  });
});
