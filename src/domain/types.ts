export const WEEK_DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
export type WeekDay = (typeof WEEK_DAYS)[number];

export interface DayHours {
  opens: string;
  closes: string;
}

/** `null` oznacza dzień zamknięty. */
export type WeeklyHours = Record<WeekDay, DayHours | null>;

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  prices: string[];
  visible: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  visible: boolean;
  priceColumns: string[];
  items: MenuItem[];
}

export interface SiteContent {
  heroDescription: string;
  more: {
    title: string;
    intro: string;
    foodTitle: string;
    foodDesc: string;
    placeTitle: string;
    placeDesc: string;
  };
  contact: { phone: string; address: string };
  hours: WeeklyHours;
  menu: MenuCategory[];
}
