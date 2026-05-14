/**
 * Supabase Client Configuration
 *
 * Initializes the Supabase client for SSR (server-side rendering) in Astro.
 * Uses public environment variables to connect to the PostgreSQL database.
 * The anon key provides read-only access enforced by Row Level Security (RLS).
 *
 * Required env vars (see .env.example):
 *   - PUBLIC_SUPABASE_URL
 *   - PUBLIC_SUPABASE_ANON_KEY
 */
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Supabase credentials missing. ' +
    'Set PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY in your .env file or Vercel dashboard.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
