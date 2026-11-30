// Structure of the guided tour: one path per feature. The step texts live in i18n/*/demo.ts under tour.<feature>.
import type { FeatureId } from '../../trace/requirements';

export type TourFeature = Exclude<FeatureId, 'IF' | 'NF'>;
/** `user` null logs out; `route` is where the step lands; `reqs` are the requirements the step shows. */
export interface TourStep { user: string | null; route: string; reqs: string[] }

export const tourPaths: Record<TourFeature, TourStep[]> = {
  F1: [
    { user: null, route: 'book', reqs: ['R01', 'R44'] },
    { user: 'p-jonas', route: 'book', reqs: ['R02', 'R03', 'R04', 'R05', 'R54'] },
    { user: 'p-jonas', route: 'book', reqs: ['R06', 'R07', 'R08', 'R47'] },
    { user: 'p-jonas', route: 'book', reqs: ['R09'] },
    { user: 'p-jonas', route: 'book', reqs: ['R10', 'R11', 'R45'] },
    { user: 'r-jana', route: 'book-for', reqs: ['R12'] },
  ],
  F2: [
    { user: 'p-lena', route: 'appointments', reqs: ['R13', 'R20'] },
    { user: 'p-lena', route: 'appointments', reqs: ['R19'] },
    { user: 'p-lena', route: 'appointments', reqs: ['R14', 'R18', 'R23'] },
    { user: 'p-lena', route: 'appointments', reqs: ['R15', 'R16'] },
    { user: 'p-lena', route: 'appointments', reqs: ['R17'] },
    { user: 'r-jana', route: 'schedule', reqs: ['R21', 'R22'] },
  ],
  F3: [
    { user: 'p-lena', route: 'reminders', reqs: ['R49', 'R50'] },
    { user: 'p-lena', route: 'reminders', reqs: ['R24', 'R25'] },
  ],
  F4: [
    { user: 'r-jana', route: 'schedule', reqs: ['R26', 'R29', 'R31', 'R32'] },
    { user: 'r-jana', route: 'schedule', reqs: ['R28', 'R33'] },
    { user: 'u-kessler', route: 'my-schedule', reqs: ['R27', 'R30'] },
    { user: 'r-jana', route: 'schedule', reqs: ['R55', 'R46'] },
  ],
  F5: [
    { user: 'r-jana', route: 'schedule', reqs: ['R34', 'R35'] },
    { user: 'r-jana', route: 'schedule', reqs: ['R36', 'R37'] },
    { user: 'p-nils', route: 'book', reqs: ['R38', 'R40'] },
    { user: 'p-nils', route: 'appointments', reqs: ['R39', 'R41'] },
  ],
};

export const tourFeatures = Object.keys(tourPaths) as TourFeature[];
