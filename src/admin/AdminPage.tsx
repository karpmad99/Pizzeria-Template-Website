import { Link } from 'react-router-dom';
import { supabase } from '../data';
import { useContent } from '../data/useContent';
import { ContentForm } from './ContentForm';
import { LoginForm } from './LoginForm';
import { useSession } from './useSession';

function Editor() {
  const { content, error } = useContent();
  if (!content) return <p role="status">{error ?? 'Wczytywanie…'}</p>;
  return <ContentForm initial={content} />;
}

export function AdminPage() {
  const session = useSession();

  return (
    <main className="mx-auto max-w-4xl space-y-4 p-4">
      <header className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-secondary">Panel edycji</h1>
        <nav className="flex gap-4 text-sm">
          <Link to="/" className="underline">Zobacz stronę</Link>
          {supabase && session && (
            <button type="button" onClick={() => void supabase!.auth.signOut()} className="underline">Wyloguj</button>
          )}
        </nav>
      </header>
      {!supabase && (
        <p className="rounded bg-lightbg p-3 text-sm">
          Tryb demo: bez logowania, zmiany zapisują się tylko w tej przeglądarce.
        </p>
      )}
      {/* Interfejs tylko ukrywa panel. Prawdziwą ochroną zapisu jest RLS w bazie. */}
      {!supabase || session ? <Editor /> : session === null && <LoginForm client={supabase} />}
    </main>
  );
}
