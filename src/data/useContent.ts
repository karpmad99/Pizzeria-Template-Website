import { useCallback, useEffect, useState } from 'react';
import type { SiteContent } from '../domain/types';
import { repository } from '.';

export function useContent() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setContent(await repository.load());
      setError(null);
    } catch {
      setError('Nie udało się wczytać treści. Odśwież stronę.');
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { content, error, reload };
}
