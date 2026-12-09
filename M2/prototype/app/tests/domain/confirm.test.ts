import { describe, expect, it } from 'vitest';
import { book, cancel, change, type Message, type World } from '../../src/domain';
import { en } from '../../src/i18n/en';
import { de } from '../../src/i18n/de';
import { at, ok, world } from './helpers';

const find = (w: World, patientId: string, start: number) => w.appointments.find((a) => a.patientId === patientId && a.start === start)!;
const slot = (clinicianId: string, start: number) => ({ clinicianId, start });

/** A confirmation of a counseling booking that goes out and names no type, in its fields or in the Outbox text. */
function expectConfidential(m: Message | undefined, kind: 'booked' | 'canceled' | 'changed', patientId: string) {
  expect(m).toMatchObject({ kind, patientId, type: null });
  expect(JSON.stringify(m)).not.toMatch(/counseling/i);
  for (const t of [en, de]) {
    const text = t.demo.logs.message[kind]('Tue 8 Dec, 11:00', 'Ms. Eva Lindgren', m!.type ? t.common.types[m!.type].name : null);
    expect(text).not.toContain(en.common.types.counseling.name);
    expect(text).not.toContain(de.common.types.counseling.name);
  }
}

describe('confirmations of a counseling booking', () => {
  it('R21: a patient who books online gets a confirmation that names no type', () => {
    const w = world();
    const after = ok(book(w, 'p-jonas', 'p-jonas', 'counseling', slot('c-lindgren', at(2, 10))));
    expect(after.outbox).toHaveLength(w.outbox.length + 1);
    expectConfidential(after.outbox.at(-1), 'booked', 'p-jonas');
  });

  it('R22: a patient who cancels online gets a confirmation that names no type', () => {
    const w = world();
    const after = ok(cancel(w, 'p-lena', find(w, 'p-lena', at(8, 11)).id));
    expect(after.outbox).toHaveLength(w.outbox.length + 1);
    expectConfidential(after.outbox.at(-1), 'canceled', 'p-lena');
  });

  it('R22: a patient who changes online gets a confirmation that names no type', () => {
    const w = world();
    const after = ok(change(w, 'p-lena', find(w, 'p-lena', at(8, 11)).id, slot('c-lindgren', at(9, 10))));
    expect(after.outbox).toHaveLength(w.outbox.length + 1);
    expectConfidential(after.outbox.at(-1), 'changed', 'p-lena');
  });

  it('R20: reception cancels after the cutoff and the patient gets a confirmation that names no type', () => {
    const w = world();
    const after = ok(cancel(w, 'r-jana', find(w, 'p-eli', at(0, 11)).id));
    expectConfidential(after.outbox.at(-1), 'canceled', 'p-eli');
  });

  it('R20: reception changes after the cutoff and the patient gets a confirmation that names no type', () => {
    const w = world();
    const after = ok(change(w, 'r-jana', find(w, 'p-eli', at(0, 11)).id, slot('c-lindgren', at(2, 10))));
    expectConfidential(after.outbox.at(-1), 'changed', 'p-eli');
  });
});
