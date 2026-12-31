// @vitest-environment node
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import seed from '../src/data/seed.json';

const ADMIN = '00000000-0000-0000-0000-000000000001';
const STRANGER = '00000000-0000-0000-0000-000000000002';

/** Minimum tego, co Supabase daje w gotowym projekcie. */
const SUPABASE_STUB = `
  create role anon; create role authenticated;
  create schema auth;
  create table auth.users (id uuid primary key);
  create function auth.uid() returns uuid language sql stable
    as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  create publication supabase_realtime;
  grant usage on schema public, auth to anon, authenticated;
`;

let db: PGlite;

async function as(role: 'anon' | 'authenticated', uid = '') {
  await db.exec(`reset role; set test.uid = '${uid}'; set role ${role};`);
}

const save = (content: unknown) =>
  db.query('select public.replace_content($1::jsonb)', [JSON.stringify(content)]);

const count = async (table: string) =>
  (await db.query<{ n: number }>(`select count(*)::int as n from public.${table}`)).rows[0]!.n;

beforeAll(async () => {
  db = new PGlite();
  await db.exec(SUPABASE_STUB);
  await db.exec(readFileSync('supabase/migrations/0001_init.sql', 'utf8'));
  await db.exec(`insert into auth.users values ('${ADMIN}'), ('${STRANGER}');
                 insert into public.admins values ('${ADMIN}');`);
  await db.exec(readFileSync('supabase/seed.sql', 'utf8'));
}, 60_000);

describe('uprawnienia w bazie', () => {
  it('gość czyta menu', async () => {
    await as('anon');
    expect(await count('categories')).toBe(seed.menu.length);
  });

  it('gość nie może wywołać zapisu ani zmienić wierszy', async () => {
    await as('anon');
    await expect(save(seed)).rejects.toThrow(/permission denied/);
    await expect(db.exec('delete from public.categories')).rejects.toThrow(/permission denied/);
    expect(await count('categories')).toBe(seed.menu.length);
  });

  it('zalogowany bez roli admina nie może nic zapisać', async () => {
    await as('authenticated', STRANGER);
    await expect(save(seed)).rejects.toThrow(/not allowed/);
    await expect(
      db.exec(`insert into public.categories (name, position) values ('x', 1)`),
    ).rejects.toThrow(/row-level security/);
    await expect(db.exec(`insert into public.admins values ('${STRANGER}')`)).rejects.toThrow(/permission denied/);
  });

  it('admin zapisuje, a gość nie widzi ukrytych pozycji', async () => {
    await as('authenticated', ADMIN);
    const [first, ...rest] = seed.menu;
    await save({ ...seed, menu: [{ ...first!, visible: false }, ...rest] });
    expect(await count('categories')).toBe(seed.menu.length);

    await as('anon');
    expect(await count('categories')).toBe(seed.menu.length - 1);
    const hidden = await db.query(
      'select 1 from public.menu_items where name = $1', [first!.items[0]!.name]);
    expect(hidden.rows).toHaveLength(0);
  });

  it('błąd w środku zapisu nie zostawia połowy danych', async () => {
    await as('authenticated', ADMIN);
    const broken = { ...seed, menu: [{ ...seed.menu[0]!, name: ' ' }] };
    await expect(save(broken)).rejects.toThrow();
    expect(await count('categories')).toBe(seed.menu.length);
  });
});
