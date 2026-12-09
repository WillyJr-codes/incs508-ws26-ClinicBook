// Tour state lives outside React so the demo bar can open the tour that App renders next to it.
import { useSyncExternalStore } from 'react';
import type { TourFeature } from './tourPaths';

/** `open` with no `feature` means the path picker is showing. */
export interface TourState { open: boolean; feature: TourFeature | null; step: number }

let state: TourState = { open: false, feature: null, step: 0 };
const listeners = new Set<() => void>();

function set(next: TourState) {
  state = next;
  listeners.forEach((l) => l());
}

export const openTour = () => set({ open: true, feature: null, step: 0 });
export const closeTour = () => set({ open: false, feature: null, step: 0 });
export const showTourStep = (feature: TourFeature, step: number) => set({ open: true, feature, step });

export function useTour(): TourState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}
