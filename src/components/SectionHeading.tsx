/** Wspólny nagłówek sekcji, żeby wszystkie były wyrównane tak samo. */
export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mx-auto mb-10 max-w-2xl text-center">
      <h2 className="font-display text-3xl font-bold text-secondary sm:text-4xl">{title}</h2>
      <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-16 rounded-full bg-accent" />
      {intro && <p className="mt-4 whitespace-pre-line text-text/80">{intro}</p>}
    </header>
  );
}
