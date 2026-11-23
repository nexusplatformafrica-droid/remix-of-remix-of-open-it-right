/**
 * The station's broadcast server (where the playout engine / OBS pushes the channel).
 * Server-only on purpose: the stream key must never ship in the browser bundle. It is
 * built in so every remix of the project broadcasts to the same server without setup.
 */
export const STATION_DESTINATION = {
  provider: "HostHerb",
  rtmp_url: "rtmps://source.hostherb.com:1936",
  stream_name: "hhv_7eb6d0d5887b2a669a505a9775eeb1cdf477b232d34bf627",
  username: null as string | null,
};

/** Where viewers watch the channel on HostHerb (public links, safe to show anywhere). */
export const STATION_PLAYBACK = {
  hls_url: "https://watch.hostherb.com/tv-257/index.m3u8",
  player_url: "https://watch.hostherb.com/player/tv-257/",
};

/** Destinations written by older versions of the app that should be replaced by the station server. */
export function isLegacyDestination(rtmpUrl: string | null | undefined) {
  return !rtmpUrl || /wowzacontrol\.com/i.test(rtmpUrl);
}

/** The old Wowza viewer link — it stops receiving video once the channel is sent to HostHerb. */
export function isLegacyPlaybackUrl(hlsUrl: string | null | undefined) {
  return !!hlsUrl && /streamlock\.net/i.test(hlsUrl);
}
