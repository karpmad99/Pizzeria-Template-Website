import { isValidDayHours } from './openingHours';
import { WEEK_DAYS, type SiteContent } from './types';

/** Zwraca nową tablicę z elementem przesuniętym o jedno miejsce. */
export function move<T>(list: T[], index: number, step: -1 | 1): T[] {
  const target = index + step;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  [copy[index], copy[target]] = [copy[target]!, copy[index]!];
  return copy;
}

export function replaceAt<T>(list: T[], index: number, value: T): T[] {
  return list.map((entry, position) => (position === index ? value : entry));
}

export function removeAt<T>(list: T[], index: number): T[] {
  return list.filter((_, position) => position !== index);
}

export function validateContent(content: SiteContent): string[] {
  const badHours = WEEK_DAYS.some((day) => {
    const hours = content.hours[day];
    return hours !== null && !isValidDayHours(hours);
  });
  const emptyName = content.menu.some(
    (category) => !category.name.trim() || category.items.some((item) => !item.name.trim()),
  );
  return [
    ...(badHours ? ['Godziny: format 11:00, zamknięcie po otwarciu.'] : []),
    ...(emptyName ? ['Każda kategoria i pozycja musi mieć nazwę.'] : []),
  ];
}
