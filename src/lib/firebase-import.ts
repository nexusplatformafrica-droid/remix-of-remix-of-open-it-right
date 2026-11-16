import { getFirebase } from "@/lib/firebase";
import { normalize, type Doc } from "@/lib/db/core";
import { SCHEMA } from "@/lib/db-schema";
import { stationClient } from "@/lib/db";
import { toDb } from "@/lib/db/supabase-backend";

/**
 * One-time move of all station data from Firebase Firestore into Supabase (Super Admin only, in the browser).
 * Reads every collection with the Super Admin's Firebase sign-in, then writes it through the
 * owner-only `import_rows` database action. Safe to run again: rows are matched by id and refreshed.
 */

export const IMPORT_TABLES = [
  "channels",
  "user_roles",
  "profiles",
  "stream_destinations",
  "live_inputs",
  "engine_tokens",
  "media_folders",
  "media_assets",
  "playlists",
  "playlist_items",
  "recurring_schedules",
  "schedule_entries",
  "graphics_overlays",
  "broadcast_status",
  "broadcast_commands",
  "broadcast_events",
  "stream_health_checks",
  "viewer_sessions",
  "audit_logs",
] as const;

export type ImportResult = { table: string; firebase: number; supabase: number | null; error: string | null };

/** Firestore values (Timestamps, nested maps) → plain JSON values. */
function plain(v: unknown): unknown {
  if (v == null) return v ?? null;
  if (typeof v === "object") {
    const ts = v as { toDate?: () => Date };
    if (typeof ts.toDate === "function") return ts.toDate().toISOString();
    if (Array.isArray(v)) return v.map(plain);
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) out[k] = plain(x);
    return out;
  }
  return v;
}

/** One Firestore document → a complete database row for `table`. */
export function toImportRow(table: string, id: string, data: Record<string, unknown>, nowIso: string): Record<string, unknown> {
  const s = SCHEMA[table];
  const doc = normalize(table, { ...(plain(data) as Record<string, unknown>), id } as Doc);
  const row: Record<string, unknown> = { id };
  for (const c of s?.columns ?? Object.keys(doc)) {
    if (c === "id") continue;
    let v = doc[c];
    if (v == null && s?.now.includes(c)) v = nowIso;
    row[c] = v ?? null;
  }
  return { ...row, ...toDb(table, row), id };
}

function friendly(e: unknown): string {
  const code = (e as { code?: string })?.code ?? "";
  const msg = e instanceof Error ? e.message : String(e);
  if (code === "resource-exhausted" || /quota|RESOURCE_EXHAUSTED/i.test(msg))
    return "Firebase's free daily reading limit is used up. It resets at 11:00 Kampala time — try again after that.";
  if (code === "permission-denied" || /permission/i.test(msg)) return "Access refused. Sign in as the Super Admin with a confirmed email and try again.";
  return msg.replace(/^Firebase: /, "");
}

export async function copyEverythingFromFirebase(onProgress?: (r: ImportResult) => void): Promise<ImportResult[]> {
  const { db: fdb, fsMod: f } = await getFirebase();
  const sb = stationClient();
  const results: ImportResult[] = [];
  const nowIso = new Date().toISOString();
  for (const table of IMPORT_TABLES) {
    const res: ImportResult = { table, firebase: 0, supabase: null, error: null };
    try {
      const snap = await f.getDocs(f.collection(fdb, table));
      const rows: Record<string, unknown>[] = [];
      snap.forEach((d) => rows.push(toImportRow(table, d.id, d.data() as Record<string, unknown>, nowIso)));
      res.firebase = rows.length;
      for (let i = 0; i < rows.length; i += 400) {
        const { error } = await sb.rpc("import_rows", { _table: table, _rows: rows.slice(i, i + 400) });
        if (error) throw new Error(error.message);
      }
      // First sign-in on an empty database adds default graphics; drop those that Firebase does not have.
      if (table === "graphics_overlays" && rows.length) {
        const keep = new Set(rows.map((r) => String(r["id"])));
        const { data: mine } = await sb.from("graphics_overlays").select("id, published_at");
        const extra = (mine ?? []).filter((r: { id: string; published_at: string | null }) => !keep.has(r.id) && !r.published_at).map((r: { id: string }) => r.id);
        if (extra.length) await sb.from("graphics_overlays").delete().in("id", extra);
      }
      const { count } = await sb.from(table).select("id", { count: "exact", head: true });
      res.supabase = count ?? null;
    } catch (e) {
      res.error = friendly(e);
    }
    results.push(res);
    onProgress?.(res);
  }
  return results;
}
