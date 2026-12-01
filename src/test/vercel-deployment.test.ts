import { readFileSync } from "node:fs";
import { describe, expect, it, vi, afterEach } from "vitest";

vi.mock("@lovable.dev/vite-tanstack-config", () => ({
  defineConfig: (options: unknown) => options,
}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("deployment target", () => {
  it("selects Vercel's server adapter on Vercel", async () => {
    vi.stubEnv("VERCEL", "1");
    const { default: config } = await import("../../vite.config");
    expect(config).toMatchObject({
      nitro: { preset: "vercel" },
      tanstackStart: { server: { entry: "server" } },
    });
  });

  it("preserves Worker hosting outside Vercel", async () => {
    vi.stubEnv("VERCEL", "");
    const { default: config } = await import("../../vite.config");
    expect(config).toMatchObject({ nitro: { preset: "cloudflare-module" } });
  });

  it("lets Nitro supply the Build Output API without a static SPA override", () => {
    const config: unknown = JSON.parse(readFileSync("vercel.json", "utf8"));
    expect(config).toMatchObject({
      framework: null,
      buildCommand: "npm run build",
      installCommand: "bun install --frozen-lockfile",
    });
    expect(config).not.toHaveProperty("rewrites");
    expect(config).not.toHaveProperty("outputDirectory");
  });
});