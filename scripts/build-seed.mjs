// Generuje supabase/seed.sql z src/data/seed.json: npm run seed
import { readFileSync, writeFileSync } from 'node:fs';

const content = JSON.parse(readFileSync(new URL('../src/data/seed.json', import.meta.url), 'utf8'));
const sqlText = JSON.stringify(content).replaceAll("'", "''");

writeFileSync(
  new URL('../supabase/seed.sql', import.meta.url),
  `-- Wygenerowane przez scripts/build-seed.mjs\nselect public.replace_content('${sqlText}'::jsonb);\n`,
);
