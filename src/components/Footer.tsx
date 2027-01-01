import { SITE } from '../config/site';
import { phoneHref } from '../domain/format';
import type { SiteContent } from '../domain/types';
import type { Consent } from './useConsent';

export function Footer({ contact, consent }: { contact: SiteContent['contact']; consent: Consent }) {
  return (
    <>
      <footer className="bg-secondary text-sm text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-4 text-center sm:flex-row sm:justify-between">
          <span>{SITE.name} · {contact.address}</span>
          <span className="flex gap-4">
            <a href={phoneHref(contact.phone)}>{contact.phone}</a>
            <button type="button" onClick={consent.reset} className="hover:underline">Zarządzaj zgodami</button>
          </span>
        </div>
      </footer>
      {consent.allowed === null && (
        <div role="region" aria-label="Zgody" className="fixed inset-x-0 bottom-0 z-50 border-t border-primary/10 bg-white p-4">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm">Używamy usług zewnętrznych (np. Mapy Google). Możesz wyrazić zgodę na ich wczytywanie.</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => consent.decide(false)} className="rounded px-4 py-2 text-sm ring-1 ring-primary/30">Tylko niezbędne</button>
              <button type="button" onClick={() => consent.decide(true)} className="rounded bg-secondary px-4 py-2 text-sm text-white">Akceptuję</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
