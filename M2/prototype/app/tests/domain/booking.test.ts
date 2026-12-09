import { describe, expect, it } from 'vitest';
import {
  book, cancel, canModifyOnline, change, changeCutoff, freeSlots, startOfDay, takeSlot, upcoming,
} from '../../src/domain';
import { at, ok, reason, world } from './helpers';

const lena = (w: ReturnType<typeof world>, start: number) => w.appointments.find((a) => a.patientId === 'p-lena' && a.start === start)!;
const slot = (clinicianId: string, start: number) => ({ clinicianId, start });

describe('book', () => {
  it('R01: a patient books a free slot and the booking is returned (R10)', () => {
    const r = book(world(), 'p-jonas', 'p-jonas', 'general', slot('c-kessler', at(2, 9)));
    const w = ok(r);
    expect(r.ok && r.appointment).toMatchObject({ patientId: 'p-jonas', clinicianId: 'c-kessler', start: at(2, 9), status: 'booked' });
    expect(upcoming(w, 'p-jonas')).toHaveLength(1);
  });

  it('R01: a patient cannot book for another patient', () => {
    expect(reason(book(world(), 'p-jonas', 'p-lena', 'general', slot('c-kessler', at(2, 9))))).toBe('notAllowed');
  });

  it('R01: a clinician cannot book', () => {
    expect(reason(book(world(), 'u-kessler', 'p-jonas', 'general', slot('c-kessler', at(2, 9))))).toBe('notAllowed');
  });

  it('R01: an unknown patient cannot be booked', () => {
    expect(reason(book(world(), 'r-jana', 'p-nobody', 'general', slot('c-kessler', at(2, 9))))).toBe('notAllowed');
  });

  it('R03: counseling is booked online like any other type', () => {
    const w = ok(book(world(), 'p-jonas', 'p-jonas', 'counseling', slot('c-lindgren', at(2, 10))));
    expect(upcoming(w, 'p-jonas')[0].type).toBe('counseling');
  });

  it('R02: a type cannot be booked with a clinician of another role', () => {
    expect(reason(book(world(), 'p-jonas', 'p-jonas', 'nurse', slot('c-kessler', at(2, 9))))).toBe('outsideRules');
  });

  it('R09: booking a slot that is taken is rejected and changes nothing', () => {
    const w = world();
    const r = book(w, 'p-jonas', 'p-jonas', 'general', slot('c-kessler', at(1, 9)));
    expect(reason(r)).toBe('slotTaken');
    expect(w.appointments.filter((a) => a.patientId === 'p-jonas')).toHaveLength(0);
  });

  it('R09: a slot that another patient took a moment ago is rejected', () => {
    const s = slot('c-kessler', at(2, 9));
    const w = takeSlot(world(), 'general', s);
    expect(reason(book(w, 'p-jonas', 'p-jonas', 'general', s))).toBe('slotTaken');
  });

  it('R09: takeSlot does nothing when the slot is not free', () => {
    const w = world();
    expect(takeSlot(w, 'general', slot('c-kessler', at(1, 9)))).toBe(w);
  });

  it('R06: a slot outside opening hours is rejected', () => {
    expect(reason(book(world(), 'p-jonas', 'p-jonas', 'general', slot('c-kessler', at(2, 7, 45))))).toBe('outsideRules');
  });

  it('R07: a slot after the horizon is rejected', () => {
    expect(reason(book(world(), 'p-jonas', 'p-jonas', 'general', slot('c-kessler', at(15, 9))))).toBe('outsideRules');
  });

  it('R08: a slot inside the 60-minute lead time is rejected', () => {
    expect(reason(book(world(), 'p-jonas', 'p-jonas', 'general', slot('c-kessler', at(0, 11, 15))))).toBe('outsideRules');
  });

  it('R47: a slot in a MediDesk block is rejected', () => {
    expect(reason(book(world(), 'p-jonas', 'p-jonas', 'general', slot('c-kessler', at(2, 12))))).toBe('outsideRules');
  });

  it('R38: a blocked patient cannot book online', () => {
    expect(reason(book(world(), 'p-nils', 'p-nils', 'general', slot('c-kessler', at(2, 9))))).toBe('blocked');
  });

  it('R12: reception books for a blocked patient under the same slot rules', () => {
    const s = slot('c-kessler', at(2, 9));
    expect(upcoming(ok(book(world(), 'r-jana', 'p-nils', 'general', s)), 'p-nils')).toHaveLength(1);
    expect(reason(book(world(), 'r-jana', 'p-nils', 'general', slot('c-kessler', at(15, 9))))).toBe('outsideRules');
    expect(reason(book(world(), 'r-jana', 'p-nils', 'general', slot('c-kessler', at(1, 9))))).toBe('slotTaken');
  });

  it('R11: the confirmation names the type, and omits it for counseling', () => {
    const general = ok(book(world(), 'p-jonas', 'p-jonas', 'general', slot('c-kessler', at(2, 9))));
    expect(general.outbox.at(-1)).toMatchObject({ kind: 'booked', type: 'general', channel: 'email', to: 'jonas@example.org' });
    const counseling = ok(book(world(), 'p-jonas', 'p-jonas', 'counseling', slot('c-lindgren', at(2, 10))));
    expect(counseling.outbox.at(-1)).toMatchObject({ kind: 'booked', type: null });
  });

  it('R45: a booking goes to MediDesk, and R55: it is logged with the user and time', () => {
    const w = ok(book(world(), 'r-jana', 'p-jonas', 'general', slot('c-kessler', at(2, 9))));
    expect(w.medidesk.at(-1)).toMatchObject({ action: 'booked', clinicianId: 'c-kessler', start: at(2, 9) });
    expect(w.audit.at(-1)).toMatchObject({ action: 'create', userId: 'r-jana', at: w.now });
  });

  it('R13: upcoming lists only the patient\'s own booked future appointments, sorted', () => {
    const list = upcoming(world(), 'p-lena');
    expect(list.map((a) => a.start)).toEqual([at(1, 9), at(4, 9, 30), at(8, 11)]);
  });
});

describe('change and cancel', () => {
  it('R14: a patient cancels their own booking before the cutoff and the slot is free again (R18)', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    const after = ok(cancel(w, 'p-lena', a.id));
    expect(lena(after, at(4, 9, 30)).status).toBe('canceled');
    expect(freeSlots(after, 'general', startOfDay(at(4, 9)), 'c-haddad').map((s) => s.start)).toContain(at(4, 9, 30));
  });

  it('R23: the cancel confirmation omits the type of a counseling booking', () => {
    const w = world();
    const after = ok(cancel(w, 'p-lena', lena(w, at(8, 11)).id));
    expect(after.outbox.at(-1)).toMatchObject({ kind: 'canceled', type: null });
  });

  it('BR-1: the cutoff is exactly 24 hours before the start and the boundary still counts as before', () => {
    const a = lena(world(), at(4, 9, 30));
    expect(changeCutoff(a)).toBe(at(3, 9, 30));
    expect(canModifyOnline(world(at(3, 9, 30)), a)).toBe(true);
    expect(canModifyOnline(world(at(3, 9, 31)), a)).toBe(false);
  });

  it('R19: a patient cannot cancel or change inside the cutoff', () => {
    const w = world();
    const a = lena(w, at(1, 9));
    expect(reason(cancel(w, 'p-lena', a.id))).toBe('pastCutoff');
    expect(reason(change(w, 'p-lena', a.id, slot('c-kessler', at(2, 9))))).toBe('pastCutoff');
  });

  it('R20: a patient cannot cancel or change another patient\'s booking', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    expect(reason(cancel(w, 'p-jonas', a.id))).toBe('notAllowed');
    expect(reason(change(w, 'p-jonas', a.id, slot('c-haddad', at(4, 10))))).toBe('notAllowed');
  });

  it('R20: a clinician cannot cancel or change', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    expect(reason(cancel(w, 'u-haddad', a.id))).toBe('notAllowed');
    expect(reason(change(w, 'u-haddad', a.id, slot('c-haddad', at(4, 10))))).toBe('notAllowed');
  });

  it('R21: reception cancels any booking, also inside the cutoff', () => {
    const w = world();
    const after = ok(cancel(w, 'r-jana', lena(w, at(1, 9)).id));
    expect(lena(after, at(1, 9)).status).toBe('canceled');
    expect(after.medidesk.at(-1)).toMatchObject({ action: 'canceled' });
    expect(after.audit.at(-1)).toMatchObject({ action: 'cancel', userId: 'r-jana' });
  });

  it('R22: reception changes any booking, also inside the cutoff', () => {
    const w = world();
    const a = lena(w, at(1, 9));
    const after = ok(change(w, 'r-jana', a.id, slot('c-haddad', at(2, 10))));
    expect(after.appointments.find((x) => x.id === a.id)).toMatchObject({ clinicianId: 'c-haddad', start: at(2, 10), type: 'general' });
  });

  it('R15: a patient changes their own booking to a free slot of the same type', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    const after = ok(change(w, 'p-lena', a.id, slot('c-kessler', at(2, 9))));
    expect(after.appointments.find((x) => x.id === a.id)).toMatchObject({ start: at(2, 9), clinicianId: 'c-kessler', status: 'booked' });
    expect(after.appointments).toHaveLength(w.appointments.length);
    expect(after.outbox.at(-1)).toMatchObject({ kind: 'changed', start: at(2, 9) });
    expect(freeSlots(after, 'general', startOfDay(at(4, 9)), 'c-haddad').map((s) => s.start)).toContain(at(4, 9, 30));
  });

  it('R16: a change obeys the slot rules R06 to R08', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    expect(reason(change(w, 'p-lena', a.id, slot('c-kessler', at(15, 9))))).toBe('outsideRules');
    expect(reason(change(w, 'p-lena', a.id, slot('c-kessler', at(5, 9))))).toBe('outsideRules');
  });

  it('R16: a change cannot move a booking to a clinician of another role', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    expect(reason(change(w, 'p-lena', a.id, slot('c-nurse', at(2, 9))))).toBe('outsideRules');
  });

  it('R17: a failed change leaves the world and the original booking unchanged', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    const r = change(w, 'p-lena', a.id, slot('c-kessler', at(1, 9)));
    expect(reason(r)).toBe('slotTaken');
    expect(w.appointments.find((x) => x.id === a.id)).toEqual(a);
    expect(w.outbox).toHaveLength(0);
    expect(w.medidesk).toHaveLength(0);
  });

  it('R17: a change to the same slot is rejected', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    expect(reason(change(w, 'p-lena', a.id, slot(a.clinicianId, a.start)))).toBe('slotTaken');
  });

  it('R16: a change may use time that only its own old slot occupied', () => {
    const w = ok(book(world(), 'p-jonas', 'p-jonas', 'extended', slot('c-kessler', at(2, 9))));
    const a = w.appointments.at(-1)!;
    const after = ok(change(w, 'p-jonas', a.id, slot('c-kessler', at(2, 9, 30))));
    expect(after.appointments.find((x) => x.id === a.id)!.start).toBe(at(2, 9, 30));
  });

  it('R18: a canceled or attended booking cannot be canceled again', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    const once = ok(cancel(w, 'p-lena', a.id));
    expect(reason(cancel(once, 'r-jana', a.id))).toBe('notAllowed');
  });

  it('R24: a changed booking gets a fresh reminder', () => {
    const w = world();
    const a = lena(w, at(4, 9, 30));
    const reminded = { ...w, appointments: w.appointments.map((x) => (x.id === a.id ? { ...x, reminded: true } : x)) };
    const after = ok(change(reminded, 'p-lena', a.id, slot('c-kessler', at(8, 9))));
    expect(after.appointments.find((x) => x.id === a.id)!.reminded).toBe(false);
  });
});
