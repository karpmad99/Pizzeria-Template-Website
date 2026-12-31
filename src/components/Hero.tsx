import { SITE } from '../config/site';
import { phoneHref } from '../domain/format';
import { ButtonLink } from './ButtonLink';

export function Hero({ description, phone }: { description: string; phone: string }) {
  return (
    <section className="relative flex min-h-[80svh] items-center">
      <img src="/images/hero.svg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-16">
        <h1 className="mb-4 font-display text-4xl font-extrabold text-white sm:text-6xl">
          {SITE.name}<br />{SITE.city}
        </h1>
        <p className="mb-6 max-w-xl whitespace-pre-line text-lg text-white/90">{description}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={phoneHref(phone)}>Zadzwoń</ButtonLink>
          <ButtonLink href="#menu" variant="secondary">Zobacz menu</ButtonLink>
          <ButtonLink href="#kontakt" variant="secondary">Lokalizacja</ButtonLink>
        </div>
      </div>
    </section>
  );
}
