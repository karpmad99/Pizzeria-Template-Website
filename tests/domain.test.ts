import { describe, expect, it } from 'vitest';
import seed from '../src/data/seed.json';
import { move, validateContent } from '../src/domain/editing';
import { formatPrice, phoneHref } from '../src/domain/format';
import { formatWeek, isOpenAt, isValidDayHours } from '../src/domain/openingHours';
import type { SiteContent, WeeklyHours } from '../src/domain/types';

const day = (closes: string) => ({ opens: '11:00', closes });
const hours: WeeklyHours = {
  mon: day('22:00'), tue: day('22:00'), wed: day('22:00'), thu: day('22:00'),
  fri: day('23:00'), sat: day('22:00'), sun: day('22:00'),
};

describe('godziny otwarcia', () => {
  // 2026-01-05 to poniedziałek; zimą Warszawa to UTC+1.
  it.each([
    ['2026-01-05T09:59:00Z', false],
    ['2026-01-05T10:00:00Z', true],
    ['2026-01-05T20:59:00Z', true],
    ['2026-01-05T21:00:00Z', false],
    ['2026-01-09T21:30:00Z', true],
  ])('%s → otwarte: %s', (iso, expected) => {
    expect(isOpenAt(hours, new Date(iso))).toBe(expected);
  });

  it('dzień zamknięty nigdy nie jest otwarty', () => {
    expect(isOpenAt({ ...hours, mon: null }, new Date('2026-01-05T12:00:00Z'))).toBe(false);
  });

  it('grupuje kolejne dni', () => {
    expect(formatWeek(hours)).toBe('pn–czw: 11:00–22:00, pt: 11:00–23:00, sob–ndz: 11:00–22:00');
  });

  it('odrzuca zamknięcie przed otwarciem i błędny format', () => {
    expect(isValidDayHours({ opens: '22:00', closes: '11:00' })).toBe(false);
    expect(isValidDayHours({ opens: '11', closes: '22:00' })).toBe(false);
  });
});

describe('formatowanie', () => {
  it.each([
    ['9 zł', '9,00 zł'],
    ['+15 zł', '+15,00 zł'],
    ['37,50 zł', '37,50 zł'],
    ['', ''],
  ])('cena "%s"', (input, expected) => {
    expect(formatPrice(input)).toBe(expected);
  });

  it('buduje link telefoniczny', () => {
    expect(phoneHref('600 100 200')).toBe('tel:+48600100200');
  });
});

describe('edycja', () => {
  const content = seed as unknown as SiteContent;

  it('przesuwa element i ignoruje wyjście poza listę', () => {
    expect(move([1, 2, 3], 0, 1)).toEqual([2, 1, 3]);
    expect(move([1, 2], 0, -1)).toEqual([1, 2]);
  });

  it('przyjmuje dane startowe, a odrzuca pustą nazwę', () => {
    expect(validateContent(content)).toEqual([]);
    const broken = { ...content, menu: [{ ...content.menu[0]!, name: ' ' }] };
    expect(validateContent(broken)).toHaveLength(1);
  });
});
