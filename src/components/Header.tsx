import { SITE } from '../config/site';
import { phoneHref } from '../domain/format';
import { formatDayHours, isOpenAt, localMoment } from '../domain/openingHours';
import type { SiteContent } from '../domain/types';
import { ButtonLink } from './ButtonLink';
import { useNow } from './useNow';

type Props = Pick<SiteContent, 'contact' | 'hours'>;

export function Header({ contact, hours }: Props) {
  const now = useNow();
  const open = isOpenAt(hours, now);

  return (
    <header className="sticky top-0 z-30 border-b border-primary/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex items-center gap-3 font-display text-lg font-bold text-secondary">
          <img src="/logo.svg" alt="" width="56" height="56" className="h-14 w-14 object-contain" />
          {SITE.name}
        </a>
        <p role="status" className="text-right text-xs leading-tight text-text/70">
          <span className={`block font-semibold ${open ? 'text-green-700' : 'text-red-600'}`}>
            {open ? 'OTWARTE' : 'ZAMKNIĘTE'}
          </span>
          Dziś: {formatDayHours(hours[localMoment(now).day])}
        </p>
        <nav className="hidden items-center gap-6 md:flex">
          <a href="#menu" className="font-medium hover:text-secondary">Menu</a>
          <a href="#kontakt" className="font-medium hover:text-secondary">Kontakt</a>
          <ButtonLink href={phoneHref(contact.phone)}>Zadzwoń</ButtonLink>
        </nav>
      </div>
    </header>
  );
}
