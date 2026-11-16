import type { SupabaseClient } from "@supabase/supabase-js";
import { createDb, type Backend, type Doc } from "@/lib/db/core";
import { createStationClient, createSupabaseBackend, fromDb } from "@/lib/db/supabase-backend";

/**
 * Browser database: the same query builder as on the server, stored in Supabase and signed with
 * the current person's Firebase ID token, so the database's access rules check every request.
 */

const NO_AUDIT = new Set(["audit_logs", "viewer_sessions", "broadcast_status", "broadcast_events", "stream_health_checks", "profiles"]);

let client: SupabaseClient | null = null;
export function stationClient(): SupabaseClient {
  client ??= createStationClient(async () => {
    if (typeof window === "undefined") return null;
    const { getIdToken } = await import("@/lib/firebase");
    return getIdToken();
  });
  return client;
}

let inner: Backend | null = null;
const base = () => (inner ??= createSupabaseBackend(stationClient()));

const backend: Backend = {
  list: (...a) => base().list(...a),
  getMany: (...a) => base().getMany(...a),
  set: (...a) => base().set(...a),
  update: (...a) => base().update(...a),
  remove: (...a) => base().remove(...a),
  updateMatching: (...a) => base().updateMatching!(...a),
  afterWrite({ table, action, rows }) {
    if (NO_AUDIT.has(table) || typeof window === "undefined") return;
    void (async () => {
      try {
        const { currentUser } = await import("@/lib/firebase");
        const uid = (await currentUser())?.id;
        if (!uid) return;
        const ids = rows.map((r) => r.id).slice(0, 20);
        const label = rows.length === 1 ? String(rows[0]?.["title"] ?? rows[0]?.["name"] ?? rows[0]?.["command"] ?? "") : `${rows.length} items`;
        await db.from("audit_logs").insert({ action, entity: table, entity_id: ids[0] ?? null, actor_id: uid, details: { ids, label } });
      } catch {
        /* the audit trail never blocks the action itself */
      }
    })();
  },
};

export const db = createDb(backend);

const FALLBACK_POLL_MS = 30_000;
let channelSeq = 0;

/** Re-run `onChange` whenever rows in a table change (optionally only where field == value). */
export function watchCollection(table: string, onChange: () => void, where?: [string, unknown]): () => void {
  if (typeof window === "undefined") return () => undefined;
  const sb = stationClient();
  const ch = sb
    .channel(`watch-${table}-${++channelSeq}-${Math.random().toString(36).slice(2)}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table, ...(where ? { filter: `${where[0]}=eq.${String(where[1])}` } : {}) },
      () => onChange(),
    )
    .subscribe();
  // Safety net in case live updates are interrupted.
  const timer = setInterval(onChange, FALLBACK_POLL_MS);
  return () => {
    clearInterval(timer);
    void sb.removeChannel(ch);
  };
}

/** Live copy of one row (null when it does not exist). */
export function watchDoc(table: string, id: string, cb: (doc: Doc | null) => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  let cancelled = false;
  const reload = async () => {
    const { data } = await stationClient().from(table).select("*").eq("id", id).maybeSingle();
    if (!cancelled) cb(data ? fromDb(table, data as Record<string, unknown>) : null);
  };
  const stop = watchCollection(table, () => void reload(), ["id", id]);
  return () => {
    cancelled = true;
    stop();
  };
}
