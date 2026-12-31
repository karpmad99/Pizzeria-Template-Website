import type { SupabaseClient } from '@supabase/supabase-js';
import { useState, type FormEvent } from 'react';
import { Field } from './Field';

export function LoginForm({ client }: { client: SupabaseClient }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    const result = await client.auth.signInWithPassword({ email, password });
    setError(result.error ? 'Nieprawidłowe dane logowania.' : '');
  }

  return (
    <form onSubmit={(event) => void submit(event)} className="max-w-sm space-y-3">
      <Field label="E-mail" type="email" value={email} onChange={setEmail} />
      <Field label="Hasło" type="password" value={password} onChange={setPassword} />
      <button type="submit" className="rounded-full bg-secondary px-5 py-2 font-semibold text-white">Zaloguj</button>
      <p role="alert" className="text-sm text-red-600">{error}</p>
    </form>
  );
}
