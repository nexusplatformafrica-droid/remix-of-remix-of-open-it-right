import { describe, expect, it } from "vitest";
import { fromDb, toDb } from "@/lib/db/supabase-backend";
import { toImportRow } from "@/lib/firebase-import";

describe("Supabase data conversion", () => {
  it("reads database timestamps back as ISO Z strings", () => {
    const row = fromDb("schedule_entries", { id: "a", starts_at: "2026-11-16T10:00:00+00:00", title: "x" });
    expect(row["starts_at"]).toBe("2026-11-16T10:00:00.000Z");
  });

  it("turns empty dates and numbers into empty values and drops unknown fields", () => {
    const out = toDb("schedule_entries", { published_at: "", priority: "3", notes: "n", not_a_column: 1 });
    expect(out).toEqual({ published_at: null, priority: 3, notes: "n" });
  });
});

describe("Copy from Firebase", () => {
  const now = "2026-11-16T07:00:00.000Z";

  it("converts Firebase timestamps and fills missing defaults", () => {
    const ts = { toDate: () => new Date("2026-11-01T08:30:00Z") };
    const row = toImportRow("schedule_entries", "e1", { title: "Film", starts_at: ts, ends_at: "2026-11-01T10:00:00Z" }, now);
    expect(row["id"]).toBe("e1");
    expect(row["starts_at"]).toBe("2026-11-01T08:30:00.000Z");
    expect(row["status"]).toBe("draft");
    expect(row["created_at"]).toBe(now);
  });

  it("keeps a staff member's Firebase id as their roles row id", () => {
    const row = toImportRow("user_roles", "uid123", { roles: ["station_manager"], email: "a@b.c" }, now);
    expect(row["id"]).toBe("uid123");
    expect(row["user_id"]).toBe("uid123");
    expect(row["roles"]).toEqual(["station_manager"]);
  });
});
