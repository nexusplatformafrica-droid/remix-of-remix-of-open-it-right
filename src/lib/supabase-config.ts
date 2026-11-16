/**
 * MOVIE MAX Supabase project. These two values are public by design (the publishable key only
 * reaches what the database's access rules allow) and are kept in code so every copy of this
 * project — Lovable, Cloudflare or any other host — connects to the same station data with no setup.
 * People sign in with Firebase; Supabase is set to trust Firebase sign-ins (Third-party Auth).
 * Never put a secret/service key here.
 */
export const SUPABASE_CONFIG = {
  url: "https://islgimaoyutidvfbkybu.supabase.co",
  publishableKey: "sb_publishable_6K0qbnAeCWunazvMfuAJ7g_tA8rhuq3",
} as const;
