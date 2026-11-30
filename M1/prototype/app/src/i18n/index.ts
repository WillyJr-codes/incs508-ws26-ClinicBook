import type { Lang } from '../domain/types';
import { en, type Text } from './en';
import { de } from './de';

export type { Text };
export const texts: Record<Lang, Text> = { en, de };

const locale = (lang: Lang) => (lang === 'de' ? 'de-DE' : 'en-GB');

/** Date and time formatting for the chosen language. All times are local. */
export function formats(lang: Lang) {
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale(lang), o);
  const time = f({ hour: '2-digit', minute: '2-digit', hour12: false });
  const day = f({ weekday: 'short', day: 'numeric', month: 'short' });
  const longDay = f({ weekday: 'long', day: 'numeric', month: 'long' });
  const weekday = f({ weekday: 'short' });
  return {
    /** 10:15 */
    time: (t: number) => time.format(t),
    /** Thu 3 Dec */
    day: (t: number) => day.format(t).replace(/[,.]/g, ''),
    /** Thursday 3 December */
    longDay: (t: number) => longDay.format(t).replace(/,/g, ''),
    /** Thu */
    weekday: (t: number) => weekday.format(t).replace('.', ''),
    /** Thu 3 Dec, 10:15 */
    dayTime: (t: number) => `${day.format(t).replace(/[,.]/g, '')}, ${time.format(t)}`,
  };
}
export type Formats = ReturnType<typeof formats>;
