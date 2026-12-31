import type { ReactNode } from 'react';

const VARIANTS = {
  primary: 'bg-accent text-white shadow-card hover:opacity-95',
  secondary: 'bg-white text-secondary ring-1 ring-secondary/20 hover:bg-lightbg',
};

interface Props {
  href: string;
  variant?: keyof typeof VARIANTS;
  children: ReactNode;
}

export function ButtonLink({ href, variant = 'primary', children }: Props) {
  return (
    <a href={href} className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition ${VARIANTS[variant]}`}>
      {children}
    </a>
  );
}
