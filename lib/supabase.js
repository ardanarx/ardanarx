import { createClient } from '@supabase/supabase-js';

// Publishable/anon key memang dirancang untuk publik; keamanan data dijaga oleh RLS di Supabase.
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://isqimtsaeuvceijapddj.supabase.co';
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_SrJsbjs-_hunnBhCTlKywA_JxtScx3t';

/** Client untuk Server Components (tanpa sesi login, hanya membaca konten publik). */
export function createServerClient() {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

let browserClient;

/** Client untuk browser (panel admin: login + sesi tersimpan). Satu instance saja agar sesi tidak bentrok. */
export function getBrowserClient() {
  if (!browserClient) browserClient = createClient(SUPABASE_URL, SUPABASE_KEY);
  return browserClient;
}
