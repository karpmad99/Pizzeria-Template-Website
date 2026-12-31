import { replaceAt } from '../domain/editing';
import type { MenuItem } from '../domain/types';
import { Field } from './Field';
import { RowActions } from './RowActions';

interface Props {
  item: MenuItem;
  columns: string[];
  onChange: (item: MenuItem) => void;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
}

export function ItemEditor({ item, columns, onChange, onMove, onRemove }: Props) {
  const labels = columns.length ? columns : ['Cena'];
  return (
    <div className="space-y-2 rounded-lg p-3 ring-1 ring-primary/10">
      <Field label="Nazwa" value={item.name} onChange={(name) => onChange({ ...item, name })} />
      <Field label="Opis" value={item.description} onChange={(description) => onChange({ ...item, description })} />
      <div className="flex flex-wrap gap-3">
        {labels.map((label, index) => (
          <Field
            key={index}
            label={label || `Cena ${index + 1}`}
            value={item.prices[index] ?? ''}
            onChange={(price) => onChange({ ...item, prices: replaceAt(labels.map((_, i) => item.prices[i] ?? ''), index, price) })}
          />
        ))}
      </div>
      <RowActions
        subject={item.name || 'nowa pozycja'}
        visible={item.visible}
        onVisibleChange={(visible) => onChange({ ...item, visible })}
        onMove={onMove}
        onRemove={onRemove}
      />
    </div>
  );
}
