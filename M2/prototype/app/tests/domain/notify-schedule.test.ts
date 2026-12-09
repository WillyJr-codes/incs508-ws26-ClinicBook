import { describe, expect, it } from 'vitest';
import { advance, logView, scheduleFor, setChannel, startOfDay } from '../../src/domain';
import { at, ok, reason, world } from './helpers';

const user = (w: ReturnType<typeof world>, id: string) => w.users.find((u) => u.id === id)!;

describe('reminders and channel', () => {
  it('email is the default channel, and a patient can switch to SMS with a number', () => {
    const w = ok(setChannel(world(), 'p-jonas', 'sms', '0151 000000'));
    expect(w.settings['p-jonas']).toEqual({ channel: 'sms', mobile: '0151 000000' });
    expect(setChannel(world(), 'p-jonas', 'email').ok).toBe(true);
  });

  it('SMS without a mobile number is refused and nothing changes', () => {
    const w = world();
    expect(reason(setChannel(w, 'p-jonas', 'sms'))).toBe('needMobile');
    expect(reason(setChannel(w, 'p-jonas', 'sms', '  '))).toBe('needMobile');
    expect(w.settings).toEqual({});
  });

  it('a saved number is reused when switching back to SMS', () => {
    const sms = ok(setChannel(world(), 'p-jonas', 'sms', '0151 000000'));
    const email = ok(setChannel(sms, 'p-jonas', 'email'));
    expect(ok(setChannel(email, 'p-jonas', 'sms')).settings['p-jonas'].mobile).toBe('0151 000000');
  });

  it('the reminder goes out 24 hours before the start, not earlier', () => {
    const w = world(at(3, 9, 29));
    expect(advance(w, 0).outbox).toHaveLength(0);
    const sent = advance(w, 1);
    expect(sent.outbox).toHaveLength(1);
    expect(sent.outbox[0]).toMatchObject({ kind: 'reminder', start: at(4, 9, 30), clinicianId: 'c-haddad', type: 'general' });
  });

  it('the reminder is sent once', () => {
    const once = advance(world(at(3, 9, 29)), 1);
    expect(advance(once, 60).outbox).toHaveLength(1);
  });

  it('the reminder omits the type of a confidential appointment', () => {
    const sent = advance(world(at(7, 10, 59)), 1);
    expect(sent.outbox[0]).toMatchObject({ kind: 'reminder', type: null, start: at(8, 11) });
  });

  it('the reminder follows the chosen channel', () => {
    const w = ok(setChannel(world(at(3, 9, 29)), 'p-lena', 'sms', '0151 000000'));
    expect(advance(w, 1).outbox[0]).toMatchObject({ channel: 'sms', to: '0151 000000' });
  });

  it('no reminder for a canceled booking', () => {
    const w = world(at(3, 9, 29));
    const canceled = { ...w, appointments: w.appointments.map((a) => (a.start === at(4, 9, 30) ? { ...a, status: 'canceled' as const } : a)) };
    expect(advance(canceled, 5).outbox).toHaveLength(0);
  });

  it('advance moves the clock', () => {
    expect(advance(world(), 90).now).toBe(at(0, 11, 50));
  });
});

describe('schedule views and audit', () => {
  const day = startOfDay(at(0, 9));

  it('reception sees the appointments of all clinicians for the day', () => {
    const w = world();
    const rows = scheduleFor(w, user(w, 'r-jana'), day);
    expect(new Set(rows.map((r) => r.clinicianId).filter(Boolean)).size).toBe(3);
    expect(rows.map((r) => r.start)).toEqual([...rows.map((r) => r.start)].sort((a, b) => a - b));
    expect(rows.find((r) => r.patientName === 'Ben Koch')).toMatchObject({ type: 'general', clinicianId: 'c-kessler', status: 'booked', end: at(0, 9, 45) });
  });

  it('reception sees neither type nor clinician of a confidential appointment', () => {
    const w = world();
    const rows = scheduleFor(w, user(w, 'r-jana'), day);
    const confidential = rows.filter((r) => r.patientName === 'Dina Roth' && r.end - r.start === 50 * 60_000);
    expect(confidential).toHaveLength(1);
    expect(confidential[0]).toMatchObject({ type: null, clinicianId: null });
    expect(rows.filter((r) => r.type === null)).toHaveLength(2);
  });

  it('a clinician sees only their own appointments', () => {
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

  it('a patient gets no schedule rows', () => {
    const w = world();
    expect(scheduleFor(w, user(w, 'p-lena'), day)).toEqual([]);
  });

  it('the day can go 7 days back and up to the horizon, no further', () => {
    const w = world();
    const reception = user(w, 'r-jana');
    const old = w.appointments.find((a) => a.patientId === 'p-ben')!;
    const withOld = { ...w, appointments: [...w.appointments, { ...old, id: 'x1', start: at(-7, 9) }, { ...old, id: 'x2', start: at(-8, 9) }] };
    expect(scheduleFor(withOld, reception, startOfDay(at(-7, 9)))).toHaveLength(1);
    expect(scheduleFor(withOld, reception, startOfDay(at(-8, 9)))).toEqual([]);
    expect(scheduleFor(w, reception, startOfDay(at(15, 9)))).toEqual([]);
  });

  it('canceled appointments are not shown', () => {
    const w = world();
    const a = w.appointments.find((x) => x.patientId === 'p-ben')!;
    const canceled = { ...w, appointments: w.appointments.map((x) => (x.id === a.id ? { ...x, status: 'canceled' as const } : x)) };
    expect(scheduleFor(canceled, user(w, 'r-jana'), day).some((r) => r.patientName === 'Ben Koch')).toBe(false);
  });

  it('a view is logged with the user, time and detail', () => {
    const w = logView(world(), 'r-jana', 'schedule');
    expect(w.audit.at(-1)).toMatchObject({ action: 'view', userId: 'r-jana', at: w.now, detail: 'schedule' });
  });
});
