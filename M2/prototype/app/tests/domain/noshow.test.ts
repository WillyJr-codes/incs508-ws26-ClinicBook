import { describe, expect, it } from 'vitest';
import {
  advance, blockedUntil, canCorrectNoShow, canRecordNoShow, logView, noShowCount, recordAttended, recordNoShow, scheduleFor, setChannel, startOfDay,
} from '../../src/domain';
import { at, ok, reason, world } from './helpers';

const find = (w: ReturnType<typeof world>, patientId: string, start: number) => w.appointments.find((a) => a.patientId === patientId && a.start === start)!;
const user = (w: ReturnType<typeof world>, id: string) => w.users.find((u) => u.id === id)!;

describe('no-shows', () => {
  it('R35: a no-show can be recorded exactly 15 minutes after the start, not before', () => {
    const a = find(world(), 'p-ben', at(0, 9, 30));
    expect(canRecordNoShow(world(at(0, 9, 44)), a)).toBe(false);
    expect(canRecordNoShow(world(at(0, 9, 45)), a)).toBe(true);
    expect(reason(recordNoShow(world(at(0, 9, 44)), 'r-jana', a.id))).toBe('tooEarly');
  });

  it('R34: only reception records attendance or no-show', () => {
    const w = world();
    const a = find(w, 'p-ben', at(0, 9, 30));
    expect(reason(recordNoShow(w, 'u-kessler', a.id))).toBe('notAllowed');
    expect(reason(recordNoShow(w, 'p-ben', a.id))).toBe('notAllowed');
    expect(reason(recordAttended(w, 'u-kessler', a.id))).toBe('notAllowed');
    expect(reason(recordAttended(w, 'p-ben', a.id))).toBe('notAllowed');
  });

  it('R34: reception records a no-show; it is sent to MediDesk (R46) and logged (R55)', () => {
    const w = world();
    const a = find(w, 'p-ben', at(0, 9, 30));
    const after = ok(recordNoShow(w, 'r-jana', a.id));
    expect(find(after, 'p-ben', at(0, 9, 30)).status).toBe('noShow');
    expect(after.medidesk.at(-1)).toMatchObject({ action: 'noShow' });
    expect(after.audit.at(-1)).toMatchObject({ action: 'noShow', userId: 'r-jana' });
  });

  it('R37: the no-show notice goes out, without the type for a confidential booking', () => {
    const w = world(at(0, 11, 20));
    const confidential = find(w, 'p-eli', at(0, 11, 0));
    expect(ok(recordNoShow(w, 'r-jana', confidential.id)).outbox.at(-1)).toMatchObject({ kind: 'noShow', type: null });
    const plain = find(w, 'p-cara', at(0, 11, 30));
    expect(plain.status).toBe('booked');
    const later = world(at(0, 11, 45));
    expect(ok(recordNoShow(later, 'r-jana', plain.id)).outbox.at(-1)).toMatchObject({ kind: 'noShow', type: 'general' });
  });

  it('R34: only a booked appointment can be recorded as a no-show', () => {
    const w = world();
    const attended = find(w, 'p-mara', at(0, 8, 0));
    expect(reason(recordNoShow(w, 'r-jana', attended.id))).toBe('notAllowed');
  });

  it('R34: reception records an appointment as attended', () => {
    const w = world();
    const a = find(w, 'p-ben', at(0, 9, 30));
    const after = ok(recordAttended(w, 'r-jana', a.id));
    expect(find(after, 'p-ben', at(0, 9, 30)).status).toBe('attended');
    expect(after.medidesk.at(-1)).toMatchObject({ action: 'attended' });
    expect(after.outbox).toHaveLength(0);
  });

  it('R36: a no-show becomes attended until the end of its day, and not after', () => {
    const w = world();
    const a = find(w, 'p-anna', at(0, 9, 0));
    expect(canCorrectNoShow(world(at(0, 23, 59)), a)).toBe(true);
    expect(canCorrectNoShow(world(at(1, 0, 0)), a)).toBe(false);
    expect(find(ok(recordAttended(world(at(0, 23, 59)), 'r-jana', a.id)), 'p-anna', at(0, 9)).status).toBe('attended');
    expect(reason(recordAttended(world(at(1, 0, 0)), 'r-jana', a.id))).toBe('tooLate');
  });

  it('R41: the count covers the last 90 days only', () => {
    const w = world();
    expect(noShowCount(w, 'p-nils')).toBe(3);
    expect(noShowCount(w, 'p-lena')).toBe(0);
    expect(noShowCount(world(at(62, 9)), 'p-nils')).toBe(3);
    expect(noShowCount(world(at(62, 9, 1)), 'p-nils')).toBe(2);
  });

  it('R38: three no-shows in 90 days block online booking for 30 days after the latest', () => {
    const w = world();
    expect(blockedUntil(w, 'p-nils')).toBe(at(24, 10, 30));
    expect(blockedUntil(world(at(24, 10, 29)), 'p-nils')).toBe(at(24, 10, 30));
    expect(blockedUntil(world(at(24, 10, 30)), 'p-nils')).toBeNull();
  });

  it('R38: a running block does not end early when an older no-show leaves the 90 days', () => {
    const base = world(at(10, 9));
    const days = [-78, -20, 0];
    const nils = base.appointments.filter((a) => a.patientId === 'p-nils');
    const w = {
      ...base,
      appointments: base.appointments.map((a) => (nils.includes(a) ? { ...a, start: at(days[nils.indexOf(a)], 9) } : a)),
    };
    expect(blockedUntil(w, 'p-nils')).toBe(at(30, 9));
    const later = { ...w, now: at(15, 9) };
    expect(noShowCount(later, 'p-nils')).toBe(2);
    expect(blockedUntil(later, 'p-nils')).toBe(at(30, 9));
  });

  it('R38: two no-shows do not block', () => {
    expect(blockedUntil(world(), 'p-anna')).toBeNull();
    const w = ok(recordNoShow(world(at(0, 9, 45)), 'r-jana', find(world(), 'p-ben', at(0, 9, 30)).id));
    expect(blockedUntil(w, 'p-ben')).toBeNull();
  });

  it('R38: the third no-show blocks the patient', () => {
    const base = world();
    const nils = (id: string) => ({ ...base, appointments: base.appointments.map((a) => (a.id === id ? { ...a, status: 'booked' as const } : a)) });
    const first = base.appointments.find((a) => a.patientId === 'p-nils')!;
    const w = nils(first.id);
    expect(blockedUntil(w, 'p-nils')).toBeNull();
    expect(blockedUntil(ok(recordNoShow(w, 'r-jana', first.id)), 'p-nils')).not.toBeNull();
  });

  it('R39: confidential no-shows do not count toward the block, but count in R41', () => {
    const base = world();
    const nils = base.appointments.filter((a) => a.patientId === 'p-nils');
    const w = { ...base, appointments: base.appointments.map((a) => (a.id === nils[0].id ? { ...a, type: 'counseling' as const, clinicianId: 'c-lindgren' } : a)) };
    expect(noShowCount(w, 'p-nils')).toBe(3);
    expect(blockedUntil(w, 'p-nils')).toBeNull();
  });

  it('R36: correcting a no-show to attended can lift the block', () => {
    const w = world();
    const noShow = w.appointments.filter((a) => a.patientId === 'p-nils').at(-1)!;
    const fixed = ok(recordAttended(world(at(-6, 20)), 'r-jana', noShow.id));
    expect(blockedUntil(fixed, 'p-nils')).toBeNull();
  });
});

describe('reminders and channel', () => {
  it('R49: email is the default channel, and a patient can switch to SMS (R50) with a number', () => {
    const w = ok(setChannel(world(), 'p-jonas', 'sms', '0151 000000'));
    expect(w.settings['p-jonas']).toEqual({ channel: 'sms', mobile: '0151 000000' });
    expect(setChannel(world(), 'p-jonas', 'email').ok).toBe(true);
  });

  it('R50: SMS without a mobile number is refused and nothing changes', () => {
    const w = world();
    expect(reason(setChannel(w, 'p-jonas', 'sms'))).toBe('needMobile');
    expect(reason(setChannel(w, 'p-jonas', 'sms', '  '))).toBe('needMobile');
    expect(w.settings).toEqual({});
  });

  it('R50: a saved number is reused when switching back to SMS', () => {
    const sms = ok(setChannel(world(), 'p-jonas', 'sms', '0151 000000'));
    const email = ok(setChannel(sms, 'p-jonas', 'email'));
    expect(ok(setChannel(email, 'p-jonas', 'sms')).settings['p-jonas'].mobile).toBe('0151 000000');
  });

  it('R24: the reminder goes out 24 hours before the start, not earlier', () => {
    const w = world(at(3, 9, 29));
    expect(advance(w, 0).outbox).toHaveLength(0);
    const sent = advance(w, 1);
    expect(sent.outbox).toHaveLength(1);
    expect(sent.outbox[0]).toMatchObject({ kind: 'reminder', start: at(4, 9, 30), clinicianId: 'c-haddad', type: 'general' });
  });

  it('R24: the reminder is sent once', () => {
    const once = advance(world(at(3, 9, 29)), 1);
    expect(advance(once, 60).outbox).toHaveLength(1);
  });

  it('R25: the reminder omits the type of a confidential appointment', () => {
    const sent = advance(world(at(7, 10, 59)), 1);
    expect(sent.outbox[0]).toMatchObject({ kind: 'reminder', type: null, start: at(8, 11) });
  });

  it('R24: the reminder follows the chosen channel (R49)', () => {
    const w = ok(setChannel(world(at(3, 9, 29)), 'p-lena', 'sms', '0151 000000'));
    expect(advance(w, 1).outbox[0]).toMatchObject({ channel: 'sms', to: '0151 000000' });
  });

  it('R24: no reminder for a canceled booking', () => {
    const w = world(at(3, 9, 29));
    const canceled = { ...w, appointments: w.appointments.map((a) => (a.start === at(4, 9, 30) ? { ...a, status: 'canceled' as const } : a)) };
    expect(advance(canceled, 5).outbox).toHaveLength(0);
  });

  it('R24: advance moves the clock', () => {
    expect(advance(world(), 90).now).toBe(at(0, 11, 50));
  });
});

describe('schedule views and audit', () => {
  const day = startOfDay(at(0, 9));

  it('R29: reception sees the appointments of all clinicians for the day (R31)', () => {
    const w = world();
    const rows = scheduleFor(w, user(w, 'r-jana'), day);
    expect(new Set(rows.map((r) => r.clinicianId).filter(Boolean)).size).toBe(3);
    expect(rows.map((r) => r.start)).toEqual([...rows.map((r) => r.start)].sort((a, b) => a - b));
    expect(rows.find((r) => r.patientName === 'Ben Koch')).toMatchObject({ type: 'general', clinicianId: 'c-kessler', status: 'booked', end: at(0, 9, 45) });
  });

  it('R33: reception sees neither type nor clinician of a confidential appointment', () => {
    const w = world();
    const rows = scheduleFor(w, user(w, 'r-jana'), day);
    const confidential = rows.filter((r) => r.patientName === 'Dina Roth' && r.end - r.start === 50 * 60_000);
    expect(confidential).toHaveLength(1);
    expect(confidential[0]).toMatchObject({ type: null, clinicianId: null });
    expect(rows.filter((r) => r.type === null)).toHaveLength(2);
  });

  it('R30: a clinician sees only their own appointments', () => {
    const w = world();
    const rows = scheduleFor(w, user(w, 'u-kessler'), day);
    const own = w.appointments.filter((a) => a.clinicianId === 'c-kessler' && startOfDay(a.start) === day);
    expect(rows).toHaveLength(own.length);
    expect(rows.every((r) => r.clinicianId === 'c-kessler')).toBe(true);
  });

  it('BR-2: a clinician sees the confidential type of their own appointment', () => {
    const w = world();
    const rows = scheduleFor(w, user(w, 'u-lindgren'), day);
    expect(rows).toHaveLength(2);
    expect(rows.every((r) => r.type === 'counseling' && r.clinicianId === 'c-lindgren')).toBe(true);
  });

  it('R26: a patient gets no schedule rows', () => {
    const w = world();
    expect(scheduleFor(w, user(w, 'p-lena'), day)).toEqual([]);
  });

  it('R32: the day can go 7 days back and up to the horizon, no further', () => {
    const w = world();
    const reception = user(w, 'r-jana');
    const old = w.appointments.find((a) => a.patientId === 'p-nils')!;
    const withOld = { ...w, appointments: [...w.appointments, { ...old, id: 'x1', start: at(-7, 9) }, { ...old, id: 'x2', start: at(-8, 9) }] };
    expect(scheduleFor(withOld, reception, startOfDay(at(-7, 9)))).toHaveLength(1);
    expect(scheduleFor(withOld, reception, startOfDay(at(-8, 9)))).toEqual([]);
    expect(scheduleFor(w, reception, startOfDay(at(15, 9)))).toEqual([]);
  });

  it('R29: canceled appointments are not shown', () => {
    const w = world();
    const a = w.appointments.find((x) => x.patientId === 'p-ben')!;
    const canceled = { ...w, appointments: w.appointments.map((x) => (x.id === a.id ? { ...x, status: 'canceled' as const } : x)) };
    expect(scheduleFor(canceled, user(w, 'r-jana'), day).some((r) => r.patientName === 'Ben Koch')).toBe(false);
  });

  it('R55: a view is logged with the user, time and detail', () => {
    const w = logView(world(), 'r-jana', 'schedule');
    expect(w.audit.at(-1)).toMatchObject({ action: 'view', userId: 'r-jana', at: w.now, detail: 'schedule' });
  });
});
