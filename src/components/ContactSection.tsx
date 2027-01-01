import { phoneHref } from '../domain/format';
import { formatWeek } from '../domain/openingHours';
import type { SiteContent } from '../domain/types';
import { ButtonLink } from './ButtonLink';
import { SectionHeading } from './SectionHeading';
import type { Consent } from './useConsent';

export function ContactSection({ content, consent }: { content: SiteContent; consent: Consent }) {
  const { phone, address } = content.contact;
  const query = encodeURIComponent(address);

  return (
    <section id="kontakt" className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading title="Kontakt i lokalizacja" />
      <div className="grid gap-8 lg:grid-cols-2">
      <div className="flex flex-col items-center gap-4">
        <dl className="flex w-full flex-1 flex-col justify-center gap-5 rounded-xl bg-lightbg/40 p-6 text-center ring-1 ring-primary/15">
          <div><dt className="font-medium">Telefon</dt><dd><a href={phoneHref(phone)}>{phone}</a></dd></div>
          <div><dt className="font-medium">Godziny otwarcia</dt><dd>{formatWeek(content.hours).split(', ').map((line) => <span key={line} className="block">{line}</span>)}</dd></div>
          <div><dt className="font-medium">Adres</dt><dd>{address}</dd></div>
        </dl>
        <ButtonLink href={phoneHref(phone)}>Zadzwoń teraz</ButtonLink>
      </div>
      <div className="flex flex-col overflow-hidden rounded-xl ring-1 ring-primary/15">
        {consent.allowed ? (
          <iframe title="Mapa dojazdu" loading="lazy" className="min-h-96 w-full flex-1" src={`https://www.google.com/maps?q=${query}&output=embed`} />
        ) : (
          <div className="flex min-h-96 flex-1 flex-col items-center justify-center gap-3 bg-lightbg/70 px-4 text-center text-sm">
            <p>Aby wczytać mapę Google, wyraź zgodę na usługi zewnętrzne.</p>
            <button type="button" onClick={() => consent.decide(true)} className="rounded-full bg-secondary px-4 py-2 font-semibold text-white">
              Wczytaj mapę
            </button>
          </div>
        )}
        <a className="block p-3 text-center text-xs underline" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${query}`}>
          Otwórz w Mapach Google
        </a>
      </div>
      </div>
    </section>
  );
}
