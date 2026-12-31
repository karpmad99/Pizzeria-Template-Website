create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table public.site_content (
  id boolean primary key default true check (id),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table public.opening_hours (
  day smallint primary key check (day between 0 and 6), -- 0 = poniedziałek
  opens time,
  closes time,
  check ((opens is null and closes is null) or closes > opens)
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  position int not null,
  visible boolean not null default true,
  price_columns text[] not null default '{}'
);

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  description text not null default '',
  prices text[] not null default '{}',
  position int not null,
  visible boolean not null default true
);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

alter table public.admins enable row level security; -- brak polityk: dostęp tylko z panelu Supabase
alter table public.site_content enable row level security;
alter table public.opening_hours enable row level security;
alter table public.categories enable row level security;
alter table public.menu_items enable row level security;

-- Jawne uprawnienia: nie polegamy na domyślnych ustawieniach projektu.
revoke all on public.admins, public.site_content, public.opening_hours,
  public.categories, public.menu_items from anon, authenticated;
grant select on public.site_content, public.opening_hours,
  public.categories, public.menu_items to anon, authenticated;
grant insert, update, delete on public.site_content, public.opening_hours,
  public.categories, public.menu_items to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

create policy "public read" on public.site_content for select using (true);
create policy "public read" on public.opening_hours for select using (true);
create policy "public read visible" on public.categories for select
  using (visible or public.is_admin());
create policy "public read visible" on public.menu_items for select
  using (public.is_admin() or (visible and exists (
    select 1 from public.categories c where c.id = category_id and c.visible)));

create policy "admin write" on public.site_content for all
  using (public.is_admin()) with check (public.is_admin());
create policy "admin write" on public.opening_hours for all
  using (public.is_admin()) with check (public.is_admin());
create policy "admin write" on public.categories for all
  using (public.is_admin()) with check (public.is_admin());
create policy "admin write" on public.menu_items for all
  using (public.is_admin()) with check (public.is_admin());

-- Zapis całej treści w jednej transakcji. security invoker: RLS nadal obowiązuje.
create function public.replace_content(payload jsonb) returns void
language plpgsql security invoker set search_path = '' as $$
declare
  category record;
  item record;
  new_category uuid;
  day_names constant text[] := array['mon','tue','wed','thu','fri','sat','sun'];
begin
  -- auth.uid() jest puste tylko dla seeda uruchamianego w edytorze SQL.
  if auth.uid() is not null and not public.is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;

  insert into public.site_content (id, data)
  values (true, jsonb_build_object(
    'heroDescription', payload -> 'heroDescription',
    'more', payload -> 'more',
    'contact', payload -> 'contact'))
  on conflict (id) do update set data = excluded.data, updated_at = now();

  delete from public.opening_hours where true;
  insert into public.opening_hours (day, opens, closes)
  select i - 1,
         (payload -> 'hours' -> day_names[i] ->> 'opens')::time,
         (payload -> 'hours' -> day_names[i] ->> 'closes')::time
  from generate_series(1, 7) as i;

  delete from public.categories where true;
  for category in
    select value, ordinality from jsonb_array_elements(payload -> 'menu') with ordinality
  loop
    insert into public.categories (name, position, visible, price_columns)
    values (
      category.value ->> 'name',
      category.ordinality,
      (category.value ->> 'visible')::boolean,
      array(select jsonb_array_elements_text(category.value -> 'priceColumns')))
    returning id into new_category;

    for item in
      select value, ordinality from jsonb_array_elements(category.value -> 'items') with ordinality
    loop
      insert into public.menu_items (category_id, name, description, prices, position, visible)
      values (
        new_category,
        item.value ->> 'name',
        item.value ->> 'description',
        array(select jsonb_array_elements_text(item.value -> 'prices')),
        item.ordinality,
        (item.value ->> 'visible')::boolean);
    end loop;
  end loop;
end;
$$;

revoke execute on function public.replace_content(jsonb) from public, anon;
grant execute on function public.replace_content(jsonb) to authenticated;

alter publication supabase_realtime add table public.site_content;
