/**
 * Where viewers watch the channel on HostHerb (public links, safe to show anywhere).
 * Kept client-safe so every player can swap a retired link for the current one, even before
 * a station manager signs in and the saved channel row is updated.
 */
export const STATION_PLAYBACK = {
  hls_url: "https://watch.hostherb.com/movie-max-d8cd/index.m3u8",
  player_url: "https://watch.hostherb.com/player/movie-max-d8cd/",
};

/** HostHerb channel folders the station used before; they no longer receive video. */
const RETIRED_HOSTHERB_CHANNELS = ["tv-257"];

/** True for a HostHerb watch/player link on a retired channel. */
export function isRetiredHostHerbLink(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const u = new URL(url);
    if (u.hostname !== "watch.hostherb.com") return false;
    const parts = u.pathname.split("/").filter(Boolean);
    return parts.some((p) => RETIRED_HOSTHERB_CHANNELS.includes(p));
  } catch {
    return false;
  }
}

/** The watch link to actually play: retired HostHerb links become the current one. */
export function currentHlsUrl(hlsUrl: string | null | undefined): string | null | undefined {
  return isRetiredHostHerbLink(hlsUrl) ? STATION_PLAYBACK.hls_url : hlsUrl;
}
