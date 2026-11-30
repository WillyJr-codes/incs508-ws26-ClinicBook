import { useApp } from '../../sim/store';

/** Booking text in the voice of the signed-in role: reception moves a patient's appointment, not its own visit. */
export function useBookText() {
  const { text, user } = useApp();
  return user?.role === 'reception' ? { ...text.patient.book, ...text.patient.bookForOther } : text.patient.book;
}
