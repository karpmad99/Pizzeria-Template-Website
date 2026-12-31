import { WEEK_DAYS, type DayHours, type WeekDay, type WeeklyHours } from './types';

const TIME_ZONE = 'Europe/Warsaw';
const DAY_LABELS: Record<WeekDay, string> = {
  mon: 'pn', tue: 'wt', wed: 'śr', thu: 'czw', fri: 'pt', sat: 'sob', sun: 'ndz',
};

export function toMinutes(time: string): number | null {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(time.trim());
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** Zamknięcie musi być później niż otwarcie (bez pracy po północy). */
export function isValidDayHours({ opens, closes }: DayHours): boolean {
  const start = toMinutes(opens);
  const end = toMinutes(closes);
  return start !== null && end !== null && end > start;
}

/** Dzień tygodnia i minuta doby w strefie lokalu, niezależnie od strefy odwiedzającego. */
export function localMoment(date: Date): { day: WeekDay; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((entry) => entry.type === type)?.value ?? '';
  return {
    day: part('weekday').toLowerCase() as WeekDay,
    minutes: Number(part('hour')) * 60 + Number(part('minute')),
  };
}

export function isOpenAt(hours: WeeklyHours, date: Date): boolean {
  const { day, minutes } = localMoment(date);
  const today = hours[day];
  if (!today || !isValidDayHours(today)) return false;
  return minutes >= toMinutes(today.opens)! && minutes < toMinutes(today.closes)!;
}

export function formatDayHours(day: DayHours | null): string {
  return day ? `${day.opens}–${day.closes}` : 'zamknięte';
}

/** Łączy kolejne dni o tych samych godzinach, np. "pn–czw: 11:00–22:00". */
export function formatWeek(hours: WeeklyHours): string {
  const groups: { from: WeekDay; to: WeekDay; label: string }[] = [];
  for (const day of WEEK_DAYS) {
    const label = formatDayHours(hours[day]);
    const last = groups.at(-1);
    if (last?.label === label) last.to = day;
    else groups.push({ from: day, to: day, label });
  }
  return groups
    .map(({ from, to, label }) => {
      const days = from === to ? DAY_LABELS[from] : `${DAY_LABELS[from]}–${DAY_LABELS[to]}`;
      return `${days}: ${label}`;
    })
    .join(', ');
}
