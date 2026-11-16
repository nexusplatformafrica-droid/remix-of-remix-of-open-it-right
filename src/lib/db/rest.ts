import { createDb } from "@/lib/db/core";
import { createStationClient, createSupabaseBackend } from "@/lib/db/supabase-backend";

/**
 * Server-side database connection (server functions and API routes). Requests carry the caller's
 * Firebase ID token, so the database's access rules apply exactly as in the browser.
 * Without a token, only publicly readable data is reachable.
 */
export function createRest(idToken?: string | null) {
  const client = createStationClient(async () => idToken ?? null);
  const backend = createSupabaseBackend(client);
  return { db: createDb(backend), backend, client };
}

export type Rest = ReturnType<typeof createRest>;
