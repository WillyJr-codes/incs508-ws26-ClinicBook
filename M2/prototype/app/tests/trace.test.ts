import { describe, expect, it } from 'vitest';
import { requirements } from '../src/trace/requirements';
import { tourPaths } from '../src/ui/demo/tourPaths';
import { demo as en } from '../src/i18n/en/demo';
import { demo as de } from '../src/i18n/de/demo';
import srs from '../../../SRS.md?raw';

const idsIn = (pattern: RegExp) => [...srs.matchAll(pattern)].map((m) => m[1]);
const activeIds = idsIn(/^(?:\[(?:new|modified)\] )?(R\d{2}) \(/gm);
const deletedIds = idsIn(/^\[deleted\] (R\d{2}) \(/gm);
const traceIds = requirements.map((r) => r.id);

describe('traceability list', () => {
  it('lists each ID once', () => {
    expect(new Set(traceIds).size).toBe(traceIds.length);
  });

  it('lists exactly the active requirements of the SRS', () => {
    expect([...traceIds].sort()).toEqual([...activeIds].sort());
  });

  it('lists no requirement that the SRS marks as deleted', () => {
    for (const rid of deletedIds) expect(traceIds).not.toContain(rid);
  });

  it('gives every entry a title and an explanation in both languages', () => {
    for (const r of requirements) {
      expect(r.title.en.trim(), r.id).not.toBe('');
      expect(r.title.de.trim(), r.id).not.toBe('');
      expect(r.how.en.trim(), r.id).not.toBe('');
      expect(r.how.de.trim(), r.id).not.toBe('');
    }
  });

  it('gives every entry a route and a place', () => {
    for (const r of requirements) {
      expect(r.route, r.id).toBeTruthy();
      expect(r.where, r.id).toBeTruthy();
    }
  });

  it('uses no em or en dash in the texts', () => {
    const all = JSON.stringify(requirements) + JSON.stringify([en, de], (_, v) => (typeof v === 'function' ? '' : v));
    expect(all).not.toMatch(/[\u2013\u2014]/);
  });
});

describe('guided tour', () => {
  it('names only requirements in the traceability list', () => {
    for (const steps of Object.values(tourPaths)) {
      for (const step of steps) for (const rid of step.reqs) expect(traceIds).toContain(rid);
    }
  });

  it('has step text in both languages for every step', () => {
    for (const [feature, steps] of Object.entries(tourPaths)) {
      const key = feature as keyof typeof tourPaths;
      expect(en.tour[key].steps, feature).toHaveLength(steps.length);
      expect(de.tour[key].steps, feature).toHaveLength(steps.length);
    }
  });
});
