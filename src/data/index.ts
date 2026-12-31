import { createClient } from '@supabase/supabase-js';
import { createLocalRepository } from './localRepository';
import { createSupabaseRepository } from './supabaseRepository';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;

export const repository = supabase
  ? createSupabaseRepository(supabase)
  : createLocalRepository(window.localStorage);
