import { describe, expect, it } from 'vitest';
import { requirements } from '../src/trace/requirements';
import { tourPaths } from '../src/ui/demo/tourPaths';
import { demo as en } from '../src/i18n/en/demo';
import { demo as de } from '../src/i18n/de/demo';
import srs from '../../../SRS.md?raw';

const total = 15;
const id = (n: number) => `R${String(n).padStart(2, '0')}`;
const expectedIds = Array.from({ length: total }, (_, i) => id(i + 1));

describe('traceability list', () => {
  it('has each of R01 to R15 exactly once', () => {
    const ids = requirements.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(expectedIds);
  });

  it('only lists IDs that the SRS defines, and the SRS defines no ID the list lacks', () => {
    const inSrs = [...srs.matchAll(/^(?:\[(?:new|modified|deleted)\] )?(R\d{2}) \(/gm)].map((m) => m[1]);
    expect([...new Set(inSrs)].sort()).toEqual(expectedIds);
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
  it('names only requirements that exist', () => {
    for (const steps of Object.values(tourPaths)) {
      for (const step of steps) for (const rid of step.reqs) expect(expectedIds).toContain(rid);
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
