import type { SiteContent } from '../domain/types';

/** Jedyny punkt, przez który interfejs czyta i zapisuje treść. */
export interface ContentRepository {
  load(): Promise<SiteContent>;
  save(content: SiteContent): Promise<void>;
  /** Zwraca funkcję odpinającą nasłuch. */
  subscribe(onChange: () => void): () => void;
}
