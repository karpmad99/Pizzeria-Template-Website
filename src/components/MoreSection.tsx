import type { SiteContent } from '../domain/types';

function Card({ title, text, image, alt }: { title: string; text: string; image: string; alt: string }) {
  return (
    <article className="rounded-2xl bg-lightbg/60 p-6 ring-1 ring-primary/10">
      <h3 className="mb-2 font-display text-2xl font-semibold text-secondary">{title}</h3>
      <p className="mb-4">{text}</p>
      <img src={image} alt={alt} loading="lazy" className="h-48 w-full rounded-xl object-cover" />
    </article>
  );
}

export function MoreSection({ more }: { more: SiteContent['more'] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-3 font-display text-3xl font-bold text-secondary">{more.title}</h2>
      <p className="mb-8 max-w-2xl whitespace-pre-line">{more.intro}</p>
      <div className="grid gap-8 md:grid-cols-2">
        <Card title={more.foodTitle} text={more.foodDesc} image="/images/food.svg" alt="" />
        <Card title={more.placeTitle} text={more.placeDesc} image="/images/place.svg" alt="" />
      </div>
    </section>
  );
}
