/**
 * Quick check of whether an HLS stream is really carrying video right now. HostHerb keeps the master
 * playlist online even when nothing is being sent, so the quality playlists must be checked too.
 */

/** First quality playlist named in a master playlist, resolved against the master's URL. */
export function firstVariantUrl(master: string, masterUrl: string): string | null {
  const lines = master.split(/\r?\n/).map((l) => l.trim());
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i]?.startsWith("#EXT-X-STREAM-INF")) continue;
    const uri = lines.slice(i + 1).find((l) => l && !l.startsWith("#"));
    if (!uri) return null;
    try { return new URL(uri, masterUrl).toString(); } catch { return null; }
  }
  return null;
}

/** True when a media playlist lists at least one video segment. */
export function hasSegments(playlist: string): boolean {
  return /#EXTINF:/i.test(playlist);
}

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

async function getText(url: string, fetcher: Fetcher, timeoutMs: number): Promise<string | null> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetcher(url, { cache: "no-store", signal: ctrl.signal });
    if (!res.ok) return null;
    const text = await res.text();
    return text.includes("#EXTM3U") ? text : null;
  } finally {
    clearTimeout(t);
  }
}

/**
 * `true` = the stream has video, `false` = it is empty or missing, `null` = could not tell
 * (e.g. the browser blocked the check), in which case the player should simply try it.
 */
export async function probeStream(src: string, fetcher: Fetcher = fetch, timeoutMs = 6000): Promise<boolean | null> {
  try {
    const master = await getText(src, fetcher, timeoutMs);
    if (!master) return false;
    if (hasSegments(master)) return true;
    const variant = firstVariantUrl(master, src);
    if (!variant) return false;
    const media = await getText(variant, fetcher, timeoutMs);
    return !!media && hasSegments(media);
  } catch {
    return null;
  }
}
