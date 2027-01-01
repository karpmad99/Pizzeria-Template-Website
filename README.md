# Pizzeria Template Website

Szablon strony pizzerii z panelem edycji menu i godzin otwarcia.
Wszystkie dane i grafiki są przykładowe.

**Demo:** https://pizzeria-template-website.vercel.app/ (panel pod `/admin` wymaga konta).

**Stos:** React, TypeScript, Vite, Tailwind, Supabase (Postgres, Auth, RLS, Realtime), Vitest.

## Uruchomienie

```bash
npm install
npm run dev
```

Bez pliku `.env` działa **tryb demo**: panel pod `/admin` nie wymaga logowania,
a zmiany zostają w przeglądarce.

## Dopasowanie do swojego lokalu

| Co | Gdzie |
|---|---|
| Nazwa i miasto | `src/config/site.ts` oraz tytuł i opis w `index.html` |
| Kolory | `tailwind.config.js` |
| Logo i grafiki | `public/logo.svg`, `public/images/` |
| Teksty, kontakt, godziny, menu | panel `/admin` albo `src/data/seed.json`, a potem `npm run seed` |

## Podłączenie Supabase

1. Załóż projekt na supabase.com.
2. W edytorze SQL uruchom `supabase/migrations/0001_init.sql`, a potem `supabase/seed.sql`.
3. Skopiuj `.env.example` do `.env` i wpisz adres projektu oraz klucz publiczny.
4. Authentication: wyłącz publiczną rejestrację, dodaj użytkownika.
5. Nadaj mu rolę:
   `insert into public.admins select id from auth.users where email = 'TWOJ_EMAIL';`

## Hosting (Vercel)

1. Na vercel.com wybierz **Add New → Project** i zaimportuj to repozytorium.
2. Dodaj zmienne środowiskowe `VITE_SUPABASE_URL` i `VITE_SUPABASE_ANON_KEY`
   (tylko klucz publiczny). Bez nich strona działa w trybie demo.
3. Kliknij **Deploy**. Kolejne wypchnięcia na `main` publikują się same.

Plik `vercel.json` sprawia, że `/admin` działa także po odświeżeniu strony.
Po zmianie zmiennych trzeba ponowić wdrożenie, bo trafiają do aplikacji podczas budowania.

## Sprawdzenia

```bash
npm run lint
npm test
npm run build
```

`tests/rls.test.ts` uruchamia migrację na Postgresie w pamięci (PGlite) z uproszczoną
atrapą schematu `auth` i sprawdza, kto może czytać i zapisywać.

## Decyzje

- Komponenty nie znają Supabase: czytają i zapisują przez `ContentRepository`.
- Reguły (godziny, ceny, walidacja) to czyste funkcje w `src/domain`.
- Zapis to jedna funkcja w bazie, czyli jedna transakcja objęta RLS.
- Godziny liczone są w strefie `Europe/Warsaw`; praca po północy nie jest obsługiwana.
- Ceny są tekstem, żeby dało się wpisać np. „+5 zł”.
- `.npmrc` ma `legacy-peer-deps`, bo npm 10 wywraca się na zależnościach Vitest 4.

## Ograniczenia

- Logowanie, zapis i Realtime sprawdzono ręcznie; nie ma dla nich testów automatycznych.
- Brak testów komponentów, PWA i prerenderingu dla wyszukiwarek.
- Na innym hostingu niż Vercel trzeba samemu przekierować `/admin` na `index.html`.

## Zdjęcia

Darmowe zdjęcia z Unsplash; źródła w `public/images/CREDITS.md`. Podmień je na zdjęcia swojego lokalu pod tymi samymi nazwami.
