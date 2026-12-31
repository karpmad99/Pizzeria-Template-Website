import { useState, type FormEvent } from 'react';
import { repository } from '../data';
import { move, removeAt, replaceAt, validateContent } from '../domain/editing';
import type { MenuCategory, SiteContent } from '../domain/types';
import { CategoryEditor } from './CategoryEditor';
import { Field } from './Field';
import { HoursEditor } from './HoursEditor';

const MORE_LABELS: Record<keyof SiteContent['more'], string> = {
  title: 'Tytuł sekcji', intro: 'Wstęp', foodTitle: 'Jedzenie: tytuł', foodDesc: 'Jedzenie: opis',
  placeTitle: 'Lokal: tytuł', placeDesc: 'Lokal: opis',
};

const newCategory = (): MenuCategory => ({ id: crypto.randomUUID(), name: '', visible: true, priceColumns: [], items: [] });

export function ContentForm({ initial }: { initial: SiteContent }) {
  const [content, setContent] = useState(initial);
  const [status, setStatus] = useState('');

  const update = (patch: Partial<SiteContent>) => {
    setContent((current) => ({ ...current, ...patch }));
    setStatus('');
  };
  const setMenu = (menu: MenuCategory[]) => update({ menu });

  async function submit(event: FormEvent) {
    event.preventDefault();
    const errors = validateContent(content);
    if (errors.length) return setStatus(errors.join(' '));
    setStatus('Zapisywanie…');
    try {
      await repository.save(content);
      setStatus('Zapisano.');
    } catch {
      setStatus('Błąd zapisu. Sprawdź, czy konto ma uprawnienia admina.');
    }
  }

  return (
    <form onSubmit={(event) => void submit(event)} className="space-y-6">
      <fieldset className="space-y-2">
        <legend className="font-semibold text-secondary">Teksty i kontakt</legend>
        <Field label="Opis pod nagłówkiem" value={content.heroDescription} onChange={(heroDescription) => update({ heroDescription })} />
        {(Object.keys(MORE_LABELS) as (keyof SiteContent['more'])[]).map((key) => (
          <Field key={key} label={MORE_LABELS[key]} value={content.more[key]} onChange={(value) => update({ more: { ...content.more, [key]: value } })} />
        ))}
        <Field label="Telefon" value={content.contact.phone} onChange={(phone) => update({ contact: { ...content.contact, phone } })} />
        <Field label="Adres" value={content.contact.address} onChange={(address) => update({ contact: { ...content.contact, address } })} />
      </fieldset>

      <HoursEditor hours={content.hours} onChange={(hours) => update({ hours })} />

      <fieldset className="space-y-3">
        <legend className="font-semibold text-secondary">Menu</legend>
        {content.menu.map((category, index) => (
          <CategoryEditor
            key={category.id}
            category={category}
            onChange={(next) => setMenu(replaceAt(content.menu, index, next))}
            onMove={(step) => setMenu(move(content.menu, index, step))}
            onRemove={() => {
              if (window.confirm(`Usunąć kategorię "${category.name}" razem z pozycjami?`)) setMenu(removeAt(content.menu, index));
            }}
          />
        ))}
        <button type="button" className="rounded-full px-4 py-2 text-sm ring-1 ring-primary/30" onClick={() => setMenu([...content.menu, newCategory()])}>
          Dodaj kategorię
        </button>
      </fieldset>

      <div className="sticky bottom-0 flex items-center gap-4 border-t border-primary/10 bg-white py-3">
        <button type="submit" className="rounded-full bg-secondary px-6 py-2 font-semibold text-white">Zapisz</button>
        <p role="status" className="text-sm">{status}</p>
      </div>
    </form>
  );
}
