import { formatPrice } from '../domain/format';
import type { MenuCategory, MenuItem } from '../domain/types';

function ItemRow({ item, columns }: { item: MenuItem; columns: string[] }) {
  return (
    <tr className="align-top">
      <th scope="row" className="py-2 pr-3 text-left font-medium">
        {item.name}
        {item.description && <span className="block text-sm font-normal text-text/70">{item.description}</span>}
      </th>
      {(columns.length ? columns : ['']).map((_, index) => (
        <td key={index} className="py-2 pl-2 text-right font-semibold text-secondary">
          {formatPrice(item.prices[index] ?? '')}
        </td>
      ))}
    </tr>
  );
}

function Category({ category }: { category: MenuCategory }) {
  const items = category.items.filter((item) => item.visible);
  return (
    <details className="rounded-xl bg-white ring-1 ring-primary/15">
      <summary className="cursor-pointer px-5 py-4 text-lg font-semibold text-secondary">{category.name}</summary>
      <div className="overflow-x-auto border-t border-primary/10 px-5 py-3">
        <table className="w-full">
          {category.priceColumns.length > 0 && (
            <thead>
              <tr className="text-xs text-text/60">
                <td />
                {category.priceColumns.map((column, index) => (
                  <th key={index} scope="col" className="pl-2 text-right font-normal">{column}</th>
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
    <section id="menu" className="bg-lightbg/40 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-3 font-display text-3xl font-bold text-secondary">Menu</h2>
        <p className="mb-6">Kliknij w kategorię, aby zobaczyć pozycje.</p>
        <div className="space-y-4">
          {menu.filter((category) => category.visible).map((category) => (
            <Category key={category.id} category={category} />
          ))}
        </div>
        <p className="mt-4 text-xs text-text/60">Ceny poglądowe. Pełną ofertę sprawdzisz na miejscu.</p>
      </div>
    </section>
  );
}
