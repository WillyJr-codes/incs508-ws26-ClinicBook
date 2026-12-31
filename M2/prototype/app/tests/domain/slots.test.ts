import { describe, expect, it } from 'vitest';
import { bookableDays, checkSlot, cliniciansFor, firstDayWithSlots, freeSlots, startOfDay, weekday } from '../../src/domain';
import { at, world } from './helpers';

describe('slots', () => {
  it('R02: each type is offered only by clinicians of its role', () => {
    const w = world();
    expect(cliniciansFor(w, 'general').map((c) => c.id)).toEqual(['c-kessler', 'c-haddad']);
    expect(cliniciansFor(w, 'nurse').map((c) => c.id)).toEqual(['c-nurse']);
    expect(cliniciansFor(w, 'counseling').map((c) => c.id)).toEqual(['c-lindgren']);
  });

  it('BR-3: no slots on Saturday or Sunday', () => {
    const w = world();
    expect(freeSlots(w, 'general', startOfDay(at(5, 9)))).toEqual([]);
    expect(freeSlots(w, 'general', startOfDay(at(6, 9)))).toEqual([]);
  });

  it('BR-3: Monday to Thursday run 08:00 to 16:00, the last 15-minute slot is 15:45', () => {
    const w = world();
    const starts = freeSlots(w, 'nurse', startOfDay(at(2, 9))).map((s) => s.start);
    expect(starts[0]).toBe(at(2, 8, 0));
    expect(starts[starts.length - 1]).toBe(at(2, 15, 45));
  });

  it('BR-3: Friday ends at 13:00, so a 30-minute slot can start at 12:30 but not 12:45', () => {
    const w = world();
    const starts = freeSlots(w, 'extended', startOfDay(at(4, 9)), 'c-kessler').map((s) => s.start);
    expect(starts).toContain(at(4, 12, 30));
    expect(starts).not.toContain(at(4, 13, 0));
  });

  it('BR-3: a slot that would end after closing time is not offered', () => {
    const w = world();
    const starts = freeSlots(w, 'counseling', startOfDay(at(2, 9))).map((s) => s.start);
    expect(starts).toContain(at(2, 15, 0));
    expect(starts.every((s) => s <= at(2, 15, 0))).toBe(true);
  });

  it('BR-4: the horizon ends 14 days after today and includes that day', () => {
    const w = world();
    const days = bookableDays(w);
    expect(days[0]).toBe(startOfDay(at(0, 0)));
    expect(days[days.length - 1]).toBe(startOfDay(at(14, 0)));
    expect(days.every((d) => weekday(d) <= 5)).toBe(true);
    expect(freeSlots(w, 'general', startOfDay(at(14, 0))).length).toBeGreaterThan(0);
    expect(freeSlots(w, 'general', startOfDay(at(15, 0)))).toEqual([]);
  });

  it('BR-5: the first slot today starts at least 60 minutes after now (10:20), at the boundary', () => {
    const w = world(at(0, 10, 15));
    const starts = freeSlots(w, 'nurse', startOfDay(at(0, 9))).map((s) => s.start);
    expect(starts).toContain(at(0, 11, 15));
    expect(starts).not.toContain(at(0, 11, 0));
  });

  it('BR-5: a slot exactly 60 minutes away is offered, one minute less is not', () => {
    const w = world(at(0, 10, 0));
    expect(checkSlot(w, 'nurse', { clinicianId: 'c-nurse', start: at(0, 11, 0) })).toBe('ok');
    const early = world(at(0, 10, 1));
    expect(checkSlot(early, 'nurse', { clinicianId: 'c-nurse', start: at(0, 11, 0) })).toBe('outsideRules');
  });

  it('MediDesk block: slots in a MediDesk block are not offered', () => {
    const w = world();
    const starts = freeSlots(w, 'general', startOfDay(at(2, 9)), 'c-kessler').map((s) => s.start);
    expect(starts).toContain(at(2, 11, 45));
    expect(starts).not.toContain(at(2, 12, 0));
    expect(freeSlots(w, 'general', startOfDay(at(2, 9)), 'c-haddad').map((s) => s.start)).toContain(at(2, 12, 0));
  });

  it('MediDesk block: a longer slot that runs into a block is not offered', () => {
    const w = world();
    const starts = freeSlots(w, 'extended', startOfDay(at(2, 9)), 'c-kessler').map((s) => s.start);
    expect(starts).toContain(at(2, 11, 30));
    expect(starts).not.toContain(at(2, 12, 0));
  });

  it('R04: a booked slot is not free, and neither is a longer slot that runs into it', () => {
    const w = world();
    const day = startOfDay(at(1, 9));
    const starts = freeSlots(w, 'extended', day, 'c-kessler').map((s) => s.start);
    expect(starts).not.toContain(at(1, 9, 0));
    expect(starts).toContain(at(1, 8, 30));
    expect(starts).toContain(at(1, 9, 30));
  });

  it('R03: free slots are sorted by start and can be filtered by clinician', () => {
    const w = world();
    const day = startOfDay(at(2, 9));
    const all = freeSlots(w, 'general', day);
    expect(all.map((s) => s.start)).toEqual([...all.map((s) => s.start)].sort((a, b) => a - b));
    expect(freeSlots(w, 'general', day, 'c-haddad').every((s) => s.clinicianId === 'c-haddad')).toBe(true);
  });

  it('R06: a canceled booking frees its slot', () => {
    const w = world();
    const lena = w.appointments.find((a) => a.patientId === 'p-lena' && a.start === at(1, 9))!;
    const canceled = { ...w, appointments: w.appointments.map((a) => (a.id === lena.id ? { ...a, status: 'canceled' as const } : a)) };
    expect(freeSlots(canceled, 'general', startOfDay(at(1, 9)), 'c-kessler').map((s) => s.start)).toContain(at(1, 9, 0));
  });

  it('R03: the first day with slots is today while slots remain', () => {
    expect(firstDayWithSlots(world(), 'general')).toBe(startOfDay(at(0, 0)));
  });

  it('R03: the first day with slots skips the weekend', () => {
    expect(firstDayWithSlots(world(at(4, 15, 0)), 'general')).toBe(startOfDay(at(7, 0)));
  });

  it('R03: with no free slot anywhere the first day is null', () => {
    const w = { ...world(), working: [] };
    expect(firstDayWithSlots(w, 'general')).toBeNull();
  });
});
