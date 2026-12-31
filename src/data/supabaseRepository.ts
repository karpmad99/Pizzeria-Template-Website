import type { SupabaseClient } from '@supabase/supabase-js';
import type { DayHours, SiteContent, WeekDay, WeeklyHours } from '../domain/types';
import { WEEK_DAYS } from '../domain/types';
import type { ContentRepository } from './contentRepository';

interface CategoryRow {
  id: string;
  name: string;
  visible: boolean;
  price_columns: string[];
  menu_items: { id: string; name: string; description: string; prices: string[]; visible: boolean }[];
}

interface HoursRow {
  day: number;
  opens: string | null;
  closes: string | null;
}

function toWeeklyHours(rows: HoursRow[]): WeeklyHours {
  const entries = WEEK_DAYS.map((day, index): [WeekDay, DayHours | null] => {
    const row = rows.find((candidate) => candidate.day === index);
    const hours = row?.opens && row.closes
      ? { opens: row.opens.slice(0, 5), closes: row.closes.slice(0, 5) }
      : null;
    return [day, hours];
  });
  return Object.fromEntries(entries) as WeeklyHours;
}

export function createSupabaseRepository(client: SupabaseClient): ContentRepository {
  return {
    async load() {
      const [texts, hours, categories] = await Promise.all([
        client.from('site_content').select('data').single(),
        client.from('opening_hours').select('day, opens, closes'),
        client
          .from('categories')
          .select('id, name, visible, price_columns, menu_items (id, name, description, prices, visible)')
          .order('position')
          .order('position', { referencedTable: 'menu_items' }),
      ]);
      const error = texts.error ?? hours.error ?? categories.error;
      if (error) throw error;

      return {
        ...(texts.data!.data as Pick<SiteContent, 'heroDescription' | 'more' | 'contact'>),
        hours: toWeeklyHours(hours.data as HoursRow[]),
        menu: (categories.data as CategoryRow[]).map(({ price_columns, menu_items, ...category }) => ({
          ...category,
          priceColumns: price_columns,
          items: menu_items,
        })),
      };
    },

    async save(content) {
      const { error } = await client.rpc('replace_content', { payload: content });
      if (error) throw error;
    },

    subscribe(onChange) {
      // Każdy zapis podbija site_content, więc wystarczy nasłuchiwać jednej tabeli.
      const channel = client
        .channel('site-content')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'site_content' }, onChange)
        .subscribe();
      return () => void client.removeChannel(channel);
    },
  };
}
