import { useState } from 'react';

const KEY = 'consent';

/** `null` = użytkownik jeszcze nie wybrał. */
export function useConsent() {
  const [allowed, setAllowed] = useState<boolean | null>(() => {
    const stored = localStorage.getItem(KEY);
    return stored === null ? null : stored === 'true';
  });

  return {
    allowed,
    decide(value: boolean) {
      localStorage.setItem(KEY, String(value));
      setAllowed(value);
    },
    reset() {
      localStorage.removeItem(KEY);
      setAllowed(null);
    },
  };
}

export type Consent = ReturnType<typeof useConsent>;
