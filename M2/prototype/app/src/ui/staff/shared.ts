import { useEffect, useRef, useSyncExternalStore } from 'react';
import { logView } from '../../domain';
import type { Text } from '../../i18n';
import { useApp } from '../../sim/store';
import type { NavItem } from '../Shell';

/** Same breakpoint as the phone layout in styles.css. */
const narrowQuery = '(max-width: 900px)';

function subscribeNarrow(onChange: () => void) {
  const media = window.matchMedia(narrowQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

export function useNarrow(): boolean {
  return useSyncExternalStore(subscribeNarrow, () => window.matchMedia(narrowQuery).matches);
}

export function receptionNav(text: Text): NavItem[] {
  return [
    { route: 'schedule', label: text.staff.nav.schedule, icon: 'calendar' },
    { route: 'book-for', label: text.staff.nav.bookFor, icon: 'user' },
    { route: 'guide', label: text.staff.nav.guide, icon: 'help' },
  ];
}

export function clinicianNav(text: Text): NavItem[] {
  return [{ route: 'my-schedule', label: text.staff.nav.mySchedule, icon: 'calendar' }];
}

/** 2026-12-01, for audit entries. */
export function isoDay(t: number): string {
  const d = new Date(t);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Writes one audit entry (R55) each time `detail` changes, not on every render. */
export function useViewLog(detail: string) {
  const { user, apply } = useApp();
  const logged = useRef<string | null>(null);
  const userId = user?.id;
  useEffect(() => {
    if (!userId || logged.current === detail) return;
    logged.current = detail;
    apply((w) => logView(w, userId, detail));
  }, [detail, userId, apply]);
}
