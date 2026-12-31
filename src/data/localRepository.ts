import type { SiteContent } from '../domain/types';
import type { ContentRepository } from './contentRepository';
import seed from './seed.json';

const STORAGE_KEY = 'pizzeria-demo-content';

/** Tryb demo: działa bez backendu, zmiany widać tylko w tej przeglądarce. */
export function createLocalRepository(storage: Storage): ContentRepository {
  return {
    async load() {
      const stored = storage.getItem(STORAGE_KEY);
      return stored ? (JSON.parse(stored) as SiteContent) : structuredClone(seed as SiteContent);
    },
    async save(content) {
      storage.setItem(STORAGE_KEY, JSON.stringify(content));
    },
    subscribe(onChange) {
      const listener = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) onChange();
      };
      window.addEventListener('storage', listener);
      return () => window.removeEventListener('storage', listener);
    },
  };
}
