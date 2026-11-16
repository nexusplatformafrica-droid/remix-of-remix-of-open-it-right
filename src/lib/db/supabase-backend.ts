import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_CONFIG } from "@/lib/supabase-config";
import { COLUMN_KINDS } from "@/lib/db-columns";
import { SCHEMA } from "@/lib/db-schema";
import type { Backend, Doc, PushFilter } from "@/lib/db/core";

/**
 * The query builder's storage on Supabase. Every request carries the caller's Firebase ID token
 * (or none for visitors), so the database's access rules decide what each person may read or change.
 */

const PAGE = 1000;
const ID_CHUNK = 100;

/** A Supabase client that signs requests with the given Firebase ID token source. */
export function createStationClient(getToken: () => Promise<string | null>): SupabaseClient {
  const key = SUPABASE_CONFIG.publishableKey;
  return createClient(SUPABASE_CONFIG.url, key, {
    accessToken: async () => (await getToken().catch(() => null)) ?? null,
    global: {
      // The publishable key is not a sign-in token: send it only as `apikey`.
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

/** Timestamps come back as "…+00:00"; the app uses ISO "…Z" strings everywhere. */
export function fromDb(table: string, row: Record<string, unknown>): Doc {
  const kinds = COLUMN_KINDS[table] ?? {};
  const out: Record<string, unknown> = { ...row };
  for (const [col, kind] of Object.entries(kinds)) {
    const v = out[col];
    if (kind === "timestamp" && typeof v === "string") {
      const d = new Date(v);
      if (!Number.isNaN(d.getTime())) out[col] = d.toISOString();
    }
  }
  return out as Doc;
}

/** Make values fit their columns (empty or unreadable dates and numbers become empty; unknown fields are dropped). */
export function toDb(table: string, data: Record<string, unknown>): Record<string, unknown> {
  const kinds = COLUMN_KINDS[table] ?? {};
  const known = SCHEMA[table]?.columns;
  const out: Record<string, unknown> = {};
  for (const [col, v] of Object.entries(data)) {
    if (v === undefined) continue;
    if (known && col !== "id" && !known.includes(col)) continue;
    const kind = kinds[col];
    if (kind === "timestamp") {
      if (v == null || v === "") out[col] = null;
      else {
        const d = v instanceof Date ? v : new Date(String(v));
        out[col] = Number.isNaN(d.getTime()) ? null : d.toISOString();
      }
    } else if (kind === "number") {
      if (v == null || v === "") out[col] = null;
      else {
        const n = typeof v === "number" ? v : Number(v);
        out[col] = Number.isFinite(n) ? n : null;
      }
    } else if (kind === "boolean") {
      out[col] = v == null ? null : v === true || v === "true";
    } else out[col] = v;
  }
  return out;
}

class DbFailure extends Error {
  constructor(
    message: string,
    public code: string | undefined,
  ) {
    super(message);
  }
}
const fail = (e: { message: string; code?: string } | null) => {
  if (e) throw new DbFailure(e.message, e.code);
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Q = any;

function applyFilters(q: Q, table: string, filters: PushFilter[]): Q {
  const kinds = COLUMN_KINDS[table] ?? {};
  for (const f of filters) {
    const isTs = kinds[f.field] === "timestamp";
    const val = (v: unknown) => {
      if (!isTs || v == null) return v;
      const d = new Date(String(v));
      return Number.isNaN(d.getTime()) ? v : d.toISOString();
    };
    switch (f.op) {
      case "eq": if (f.value != null) q = q.eq(f.field, val(f.value)); break;
      case "neq": if (f.value != null) q = q.neq(f.field, val(f.value)); break;
      case "gt": if (f.value != null) q = q.gt(f.field, val(f.value)); break;
      case "gte": if (f.value != null) q = q.gte(f.field, val(f.value)); break;
      case "lt": if (f.value != null) q = q.lt(f.field, val(f.value)); break;
      case "lte": if (f.value != null) q = q.lte(f.field, val(f.value)); break;
      case "is": q = q.is(f.field, f.value as null | boolean); break;
      case "notis": q = q.not(f.field, "is", f.value as null | boolean); break;
      case "ilike": q = q.ilike(f.field, String(f.value)); break;
      case "in": q = q.in(f.field, (f.value as unknown[]).map(val)); break;
    }
  }
  return q;
}

export function createSupabaseBackend(client: SupabaseClient): Backend {
  async function selectAll(table: string, filters: PushFilter[]): Promise<Doc[]> {
    const out: Doc[] = [];
    for (let from = 0; ; from += PAGE) {
      const q = applyFilters(client.from(table).select("*"), table, filters).order("id").range(from, from + PAGE - 1);
      const { data, error } = await q;
      fail(error);
      const rows = (data ?? []) as Record<string, unknown>[];
      for (const r of rows) out.push(fromDb(table, r));
      if (rows.length < PAGE) break;
    }
    return out;
  }

  return {
    async list(table, eq, inFilter, pushed) {
      const filters: PushFilter[] = pushed ?? eq.map(([field, value]) => ({ op: "eq" as const, field, value }));
      const inF = inFilter ? [{ op: "in" as const, field: inFilter.field, value: inFilter.values }] : [];
      const rest = filters.filter((f) => f.op !== "in");
      if (!inFilter || inFilter.values.length <= ID_CHUNK) return selectAll(table, [...rest, ...inF]);
      const out: Doc[] = [];
      for (let i = 0; i < inFilter.values.length; i += ID_CHUNK)
        out.push(...(await selectAll(table, [...rest, { op: "in", field: inFilter.field, value: inFilter.values.slice(i, i + ID_CHUNK) }])));
      return out;
    },
    async getMany(table, ids) {
      const uniq = [...new Set(ids.map(String))].filter(Boolean);
      const out: Doc[] = [];
      for (let i = 0; i < uniq.length; i += ID_CHUNK) {
        const { data, error } = await client.from(table).select("*").in("id", uniq.slice(i, i + ID_CHUNK));
        fail(error);
        for (const r of (data ?? []) as Record<string, unknown>[]) out.push(fromDb(table, r));
      }
      return out;
    },
    async set(table, id, data) {
      const row = toDb(table, { ...data, id });
      const { error } = await client.from(table).insert(row);
      if (error?.code === "23505") {
        // Already there: overwrite it, like writing a whole document.
        const { id: _id, ...patch } = row;
        void _id;
        const r = await client.from(table).update(patch).eq("id", id);
        fail(r.error);
        return;
      }
      fail(error);
    },
    async update(table, id, patch) {
      const p = toDb(table, patch);
      if (!Object.keys(p).length) return;
      const { error } = await client.from(table).update(p).eq("id", id);
      fail(error);
    },
    async updateMatching(table, ids, filters, patch) {
      const p = toDb(table, patch);
      if (!ids.length || !Object.keys(p).length) return [];
      const done: string[] = [];
      for (let i = 0; i < ids.length; i += ID_CHUNK) {
        const q = applyFilters(client.from(table).update(p).in("id", ids.slice(i, i + ID_CHUNK)), table, filters).select("id");
        const { data, error } = await q;
        fail(error);
        for (const r of (data ?? []) as { id: string }[]) done.push(r.id);
      }
      return done;
    },
    async remove(table, id) {
      const { error } = await client.from(table).delete().eq("id", id);
      fail(error);
    },
  };
}
