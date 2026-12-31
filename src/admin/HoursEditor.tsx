import { WEEK_DAYS, type WeekDay, type WeeklyHours } from '../domain/types';

const NAMES: Record<WeekDay, string> = {
  mon: 'Poniedziałek', tue: 'Wtorek', wed: 'Środa', thu: 'Czwartek', fri: 'Piątek', sat: 'Sobota', sun: 'Niedziela',
};

interface Props {
  hours: WeeklyHours;
  onChange: (hours: WeeklyHours) => void;
}

export function HoursEditor({ hours, onChange }: Props) {
  return (
    <fieldset className="space-y-2">
      <legend className="font-semibold text-secondary">Godziny otwarcia</legend>
      {WEEK_DAYS.map((day) => {
        const value = hours[day];
        const set = (next: WeeklyHours[WeekDay]) => onChange({ ...hours, [day]: next });
        return (
          <div key={day} className="flex flex-wrap items-center gap-3 text-sm">
            <span className="w-28">{NAMES[day]}</span>
            <label className="flex items-center gap-1">
              <input type="checkbox" checked={value !== null} onChange={(event) => set(event.target.checked ? { opens: '11:00', closes: '22:00' } : null)} />
              Otwarte
            </label>
            {value && (['opens', 'closes'] as const).map((key) => (
              <input
                key={key}
                type="time"
                aria-label={`${NAMES[day]}: ${key === 'opens' ? 'od' : 'do'}`}
                value={value[key]}
                onChange={(event) => set({ ...value, [key]: event.target.value })}
                className="rounded-md px-2 py-1 ring-1 ring-primary/30"
              />
            ))}
          </div>
        );
      })}
    </fieldset>
  );
}
