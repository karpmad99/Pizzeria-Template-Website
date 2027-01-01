import type { SiteContent } from '../domain/types';
import { SectionHeading } from './SectionHeading';

function Card({ title, text, image }: { title: string; text: string; image: string }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-lightbg/60 text-center shadow-card ring-1 ring-primary/10">
      <img src={image} alt="" loading="lazy" width="900" height="600" className="aspect-[3/2] w-full object-cover" />
      <div className="p-6">
        <h3 className="mb-2 font-display text-2xl font-semibold text-secondary">{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

export function MoreSection({ more }: { more: SiteContent['more'] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading title={more.title} intro={more.intro} />
      <div className="grid gap-8 md:grid-cols-2">
        <Card title={more.foodTitle} text={more.foodDesc} image="/images/food.webp" />
        <Card title={more.placeTitle} text={more.placeDesc} image="/images/place.webp" />
      </div>
    </section>
  );
}
