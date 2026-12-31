interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}

export function Field({ label, value, onChange, type = 'text' }: Props) {
  return (
    <label className="block text-sm">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-md px-3 py-2 ring-1 ring-primary/30"
      />
    </label>
  );
}
