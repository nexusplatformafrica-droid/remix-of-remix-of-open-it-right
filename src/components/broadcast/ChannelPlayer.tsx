import { useCallback, useEffect, useRef, useState } from "react";
import { HlsPlayer, type PlayerState } from "@/components/broadcast/HlsPlayer";
import { ScheduledPlayer } from "@/components/broadcast/ScheduledPlayer";
import { LiveGraphics } from "@/components/broadcast/LiveGraphics";
import type { PlayoutBundle } from "@/lib/web-playout";

/** How long to wait before trying the station stream again after it was unreachable. */
export const STREAM_RETRY_MS = 60_000;

/** True when the stream should give way to website playout: it failed, or it never started and is already retrying. */
export function streamUnavailable(state: PlayerState, everPlayed: boolean): boolean {
  return state === "offline" || state === "error" || (state === "reconnecting" && !everPlayed);
}

interface Props {
  /** Station HLS stream (already passed through `playbackUrl`). */
  src: string | null;
  web?: { bundle: PlayoutBundle; skewMs: number } | null | undefined;
  poster: string;
  controls?: boolean | undefined;
  offlineLabel?: React.ReactNode;
  onStateChange?: ((s: PlayerState) => void) | undefined;
}

/**
 * Plays the station's HLS stream first (it already carries the on-screen graphics). When the stream
 * can't be reached it falls back to website playout of the published schedule, and tries the stream again
 * every minute.
 */
export function ChannelPlayer({ src, web, poster, controls = true, offlineLabel, onStateChange }: Props) {
  const [down, setDown] = useState(false);
  const played = useRef(false);

  useEffect(() => { setDown(false); played.current = false; }, [src]);
  useEffect(() => {
    if (!down) return;
    const t = setTimeout(() => setDown(false), STREAM_RETRY_MS);
    return () => clearTimeout(t);
  }, [down]);

  const onHls = useCallback((s: PlayerState) => {
    if (s === "playing") played.current = true;
    if (streamUnavailable(s, played.current)) { played.current = false; setDown(true); }
    onStateChange?.(s);
  }, [onStateChange]);

  if (src && !(down && web)) {
    return <HlsPlayer src={src} poster={poster} controls={controls} onStateChange={onHls} offlineLabel={offlineLabel} />;
  }
  if (web) {
    return (
      <ScheduledPlayer bundle={web.bundle} skewMs={web.skewMs} poster={poster} controls={controls} {...(onStateChange ? { onStateChange } : {})} offlineLabel={offlineLabel}>
        <LiveGraphics bundle={web.bundle} skewMs={web.skewMs} />
      </ScheduledPlayer>
    );
  }
  return <HlsPlayer src={null} poster={poster} controls={controls} offlineLabel={offlineLabel} {...(onStateChange ? { onStateChange } : {})} />;
}
