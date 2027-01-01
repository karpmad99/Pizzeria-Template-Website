import { formatPrice } from '../domain/format';
import type { MenuCategory, MenuItem } from '../domain/types';
import { SectionHeading } from './SectionHeading';

function ItemRow({ item, columns }: { item: MenuItem; columns: string[] }) {
  return (
    <tr className="align-top">
      <th scope="row" className="py-2 pr-3 text-left font-medium">
        {item.name}
        {item.description && <span className="block text-sm font-normal text-text/70">{item.description}</span>}
      </th>
      {(columns.length ? columns : ['']).map((_, index) => (
        <td key={index} className="w-20 whitespace-nowrap py-2 pl-2 text-right font-semibold text-secondary">
          {formatPrice(item.prices[index] ?? '')}
        </td>
      ))}
    </tr>
  );
}

function Category({ category, initiallyOpen }: { category: MenuCategory; initiallyOpen: boolean }) {
  const items = category.items.filter((item) => item.visible);
  return (
    <details open={initiallyOpen} className="rounded-xl bg-white shadow-card ring-1 ring-primary/15">
      <summary className="cursor-pointer px-5 py-4 text-lg font-semibold text-secondary">{category.name}</summary>
      <div className="overflow-x-auto border-t border-primary/10 px-5 py-3">
        <table className="w-full">
          {category.priceColumns.length > 0 && (
            <thead>
              <tr className="text-xs text-text/60">
                <td />
                {category.priceColumns.map((column, index) => (
                  <th key={index} scope="col" className="w-20 pl-2 text-right font-normal">{column}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {items.map((item) => (
              <ItemRow key={item.id} item={item} columns={category.priceColumns} />
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export function MenuSection({ menu }: { menu: MenuCategory[] }) {
  return (
    <section id="menu" className="bg-lightbg/40">
      <img src="/images/dough.webp" alt="" loading="lazy" width="1600" height="600" className="h-48 w-full object-cover sm:h-72" />
      <div className="mx-auto max-w-3xl px-4 py-16">
        <SectionHeading title="Menu" intro="Kliknij w kategorię, aby zobaczyć pozycje." />
        <div className="space-y-4">
          {menu.filter((category) => category.visible).map((category, index) => (
            <Category key={category.id} category={category} initiallyOpen={index === 0} />
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-text/60">Ceny poglądowe. Pełną ofertę sprawdzisz na miejscu.</p>
      </div>
    </section>
  );
}
