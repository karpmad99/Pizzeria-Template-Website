interface Props {
  subject: string;
  visible: boolean;
  onVisibleChange: (visible: boolean) => void;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
}

export function RowActions({ subject, visible, onVisibleChange, onMove, onRemove }: Props) {
  const button = 'rounded px-2.5 py-1 ring-1 ring-primary/30';
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <label className="flex items-center gap-1">
        <input type="checkbox" checked={visible} onChange={(event) => onVisibleChange(event.target.checked)} />
        Widoczne
      </label>
      <button type="button" aria-label={`Przesuń wyżej: ${subject}`} className={button} onClick={() => onMove(-1)}>↑</button>
      <button type="button" aria-label={`Przesuń niżej: ${subject}`} className={button} onClick={() => onMove(1)}>↓</button>
      <button type="button" aria-label={`Usuń: ${subject}`} className={`${button} text-red-700`} onClick={onRemove}>Usuń</button>
    </div>
  );
}
