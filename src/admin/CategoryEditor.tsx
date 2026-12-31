import { move, removeAt, replaceAt } from '../domain/editing';
import type { MenuCategory, MenuItem } from '../domain/types';
import { Field } from './Field';
import { ItemEditor } from './ItemEditor';
import { RowActions } from './RowActions';

interface Props {
  category: MenuCategory;
  onChange: (category: MenuCategory) => void;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
}

const newItem = (): MenuItem => ({ id: crypto.randomUUID(), name: '', description: '', prices: [], visible: true });

export function CategoryEditor({ category, onChange, onMove, onRemove }: Props) {
  const setItems = (items: MenuItem[]) => onChange({ ...category, items });
  const columnsText = category.priceColumns.join('; ');

  return (
    <details className="rounded-xl p-3 ring-1 ring-primary/20">
      <summary className="cursor-pointer font-semibold text-secondary">{category.name || 'Nowa kategoria'}</summary>
      <div className="mt-3 space-y-3">
        <Field label="Nazwa kategorii" value={category.name} onChange={(name) => onChange({ ...category, name })} />
        <Field
          label="Kolumny cen (oddzielone średnikiem)"
          value={columnsText}
          onChange={(text) => onChange({ ...category, priceColumns: text ? text.split(';').map((part) => part.trimStart()) : [] })}
        />
        <RowActions
          subject={category.name || 'nowa kategoria'}
          visible={category.visible}
          onVisibleChange={(visible) => onChange({ ...category, visible })}
          onMove={onMove}
          onRemove={onRemove}
        />
        {category.items.map((item, index) => (
          <ItemEditor
            key={item.id}
            item={item}
            columns={category.priceColumns}
            onChange={(next) => setItems(replaceAt(category.items, index, next))}
            onMove={(step) => setItems(move(category.items, index, step))}
            onRemove={() => setItems(removeAt(category.items, index))}
          />
        ))}
        <button type="button" className="rounded-full bg-secondary px-4 py-2 text-sm text-white" onClick={() => setItems([...category.items, newItem()])}>
          Dodaj pozycję
        </button>
      </div>
    </details>
  );
}
