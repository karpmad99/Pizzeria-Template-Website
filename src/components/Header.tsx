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
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_auto] items-center justify-between gap-3 px-4 md:grid-cols-[1fr_auto_1fr]">
        <a href="#" className="flex items-center gap-2 font-display text-base font-bold leading-tight text-secondary sm:gap-3 sm:text-lg">
          <img src="/logo.svg" alt="" width="56" height="56" className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12" />
          {SITE.name}
        </a>
        <p role="status" className="text-center text-xs leading-tight text-text/70">
          <span className={`block font-semibold ${open ? 'text-green-700' : 'text-red-600'}`}>
            {open ? 'OTWARTE' : 'ZAMKNIĘTE'}
          </span>
          Dziś: {formatDayHours(hours[localMoment(now).day])}
        </p>
        <nav className="hidden items-center justify-end gap-6 md:flex">
          <a href="#menu" className="font-medium hover:text-secondary">Menu</a>
          <a href="#kontakt" className="font-medium hover:text-secondary">Kontakt</a>
          <ButtonLink href={phoneHref(contact.phone)}>Zadzwoń</ButtonLink>
        </nav>
      </div>
    </header>
  );
}
