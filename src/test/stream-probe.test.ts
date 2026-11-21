import { describe, expect, it } from "vitest";
import { firstVariantUrl, probeStream } from "@/lib/stream-probe";

const MASTER = "#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=1850000,RESOLUTION=1280x720\n720/index.m3u8\n";
const MEDIA = "#EXTM3U\n#EXT-X-TARGETDURATION:4\n#EXTINF:4.0,\nseg1.ts\n";
const SRC = "https://watch.hostherb.com/tv-257/index.m3u8";

function fakeFetch(pages: Record<string, { status: number; body: string }>) {
  return async (url: string) => {
    const p = pages[url] ?? { status: 404, body: "<h1>Not Found</h1>" };
    return new Response(p.body, { status: p.status });
  };
}

describe("stream probe", () => {
  it("resolves the first quality playlist next to the master", () => {
    expect(firstVariantUrl(MASTER, SRC)).toBe("https://watch.hostherb.com/tv-257/720/index.m3u8");
  });

  it("reports the stream as empty when the master is online but the quality playlist is 404 (nothing being sent)", async () => {
    expect(await probeStream(SRC, fakeFetch({ [SRC]: { status: 200, body: MASTER } }))).toBe(false);
  });

  it("reports the stream as live when the quality playlist has video segments", async () => {
    const f = fakeFetch({ [SRC]: { status: 200, body: MASTER }, "https://watch.hostherb.com/tv-257/720/index.m3u8": { status: 200, body: MEDIA } });
    expect(await probeStream(SRC, f)).toBe(true);
  });

  it("reports the stream as empty when the master itself is missing", async () => {
    expect(await probeStream(SRC, fakeFetch({}))).toBe(false);
  });

  it("returns null when the browser blocks the check, so the player still tries the stream", async () => {
    expect(await probeStream(SRC, async () => { throw new TypeError("Failed to fetch"); })).toBeNull();
  });
});
