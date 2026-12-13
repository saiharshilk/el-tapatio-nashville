import type { DayHours, DayKey, WeeklyHours } from '../content/business';

export const DAY_KEYS: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** [start, end) in minutes from the start of that day. End may exceed 1440 (after midnight). */
function interval(d: DayHours): [number, number] {
  const start = toMin(d.open);
  let end = toMin(d.close);
  if (end <= start) end += 1440; // closes after midnight (or 24h when equal)
  return [start, end];
}

/** Day index (0=Sun) and minutes since midnight for `now` in the given IANA time zone. */
export function zonedParts(now: Date, timeZone: string): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const minutes = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
  return { day, minutes };
}

export type OpenStatus =
  | { open: true; closesAt: string }
  | { open: false; opensAt?: string; opensDay?: DayKey };

/**
 * Works out whether the place is open now, including hours that run past midnight.
 * Example: Sat 10:00–01:00 → Sunday 00:30 is open (inside Saturday's window).
 */
export function getOpenStatus(hours: WeeklyHours, now: Date, timeZone: string): OpenStatus {
  const { day, minutes } = zonedParts(now, timeZone);

  // 1) Yesterday's window spilling past midnight.
  const yKey = DAY_KEYS[(day + 6) % 7];
  const y = hours[yKey];
  if (y) {
    const [, end] = interval(y);
    if (end > 1440 && minutes < end - 1440) return { open: true, closesAt: y.close };
  }

  // 2) Today's window.
  const tKey = DAY_KEYS[day];
  const today = hours[tKey];
  if (today) {
    const [start, end] = interval(today);
    if (minutes >= start && minutes < end) return { open: true, closesAt: today.close };
    if (minutes < start) return { open: false, opensAt: today.open, opensDay: tKey };
  }

  // 3) Next opening day.
  for (let i = 1; i <= 7; i++) {
    const k = DAY_KEYS[(day + i) % 7];
    const h = hours[k];
    if (h) return { open: false, opensAt: h.open, opensDay: k };
  }
  return { open: false };
}

export function formatTime(hhmm: string, lang: 'en' | 'es'): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const mm = m === 0 ? '' : `:${String(m).padStart(2, '0')}`;
  return lang === 'es' ? `${h12}${mm} ${suffix.toLowerCase() === 'am' ? 'a. m.' : 'p. m.'}` : `${h12}${mm} ${suffix}`;
}
