// Structure of the guided tour: one path per feature. The step texts live in i18n/*/demo.ts under tour.<feature>.
import type { FeatureId } from '../../trace/requirements';

export type TourFeature = FeatureId;
/** `user` null logs out; `route` is where the step lands; `reqs` are the requirements the step shows. */
export interface TourStep { user: string | null; route: string; reqs: string[] }

export const tourPaths: Record<TourFeature, TourStep[]> = {
  F1: [
    { user: null, route: 'book', reqs: ['R01'] },
    { user: 'p-jonas', route: 'book', reqs: ['R02', 'R03'] },
    { user: 'p-jonas', route: 'book', reqs: ['R04'] },
    { user: 'p-jonas', route: 'book', reqs: ['R05'] },
    { user: 'p-jonas', route: 'book', reqs: ['R21'] },
  ],
  F2: [
    { user: 'p-lena', route: 'appointments', reqs: ['R06'] },
    { user: 'p-lena', route: 'appointments', reqs: ['R07'] },
    { user: 'p-lena', route: 'appointments', reqs: ['R08'] },
    { user: 'p-lena', route: 'appointments', reqs: ['R22'] },
  ],
  F3: [
    { user: 'p-lena', route: 'reminders', reqs: ['R09', 'R10'] },
  ],
  F4: [
    { user: 'r-jana', route: 'schedule', reqs: ['R11'] },
    { user: 'r-jana', route: 'schedule', reqs: ['R13'] },
    { user: 'u-kessler', route: 'my-schedule', reqs: ['R12'] },
  ],
  F5: [
    { user: 'r-jana', route: 'schedule', reqs: ['R14'] },
    { user: 'p-nils', route: 'book', reqs: ['R15'] },
  ],
  F6: [
    { user: 'r-jana', route: 'book-for', reqs: ['R16', 'R17'] },
    { user: 'r-jana', route: 'schedule', reqs: ['R18'] },
    { user: 'r-jana', route: 'schedule', reqs: ['R19'] },
    { user: 'r-jana', route: 'schedule', reqs: ['R20'] },
  ],
};

export const tourFeatures = Object.keys(tourPaths) as TourFeature[];
