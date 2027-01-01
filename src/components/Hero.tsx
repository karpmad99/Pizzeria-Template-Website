import { SITE } from '../config/site';
import { phoneHref } from '../domain/format';
import { ButtonLink } from './ButtonLink';

export function Hero({ description, phone }: { description: string; phone: string }) {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center text-center">
      <img src="/images/hero.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/55 to-black/75" />
      <div className="relative mx-auto w-full max-w-3xl px-4 py-16">
        <h1 className="mb-4 font-display text-4xl font-extrabold text-white sm:text-6xl">
          {SITE.name}
          <span className="mt-2 block text-2xl font-semibold text-white/85 sm:text-3xl">{SITE.city}</span>
        </h1>
        <p className="mx-auto mb-8 max-w-xl whitespace-pre-line text-lg text-white/90">{description}</p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={phoneHref(phone)}>Zadzwoń</ButtonLink>
          <ButtonLink href="#menu" variant="secondary">Zobacz menu</ButtonLink>
          <ButtonLink href="#kontakt" variant="secondary">Lokalizacja</ButtonLink>
        </div>
      </div>
    </section>
  );
}
