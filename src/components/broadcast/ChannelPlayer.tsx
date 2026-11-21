import { useCallback, useEffect, useRef, useState } from "react";
import { HlsPlayer, type PlayerState } from "@/components/broadcast/HlsPlayer";
import { ScheduledPlayer } from "@/components/broadcast/ScheduledPlayer";
import { LiveGraphics } from "@/components/broadcast/LiveGraphics";
import { probeStream } from "@/lib/stream-probe";
import type { PlayoutBundle } from "@/lib/web-playout";

/** How often to check again whether the station stream is back while the schedule plays. */
export const STREAM_RETRY_MS = 60_000;
/** Give up on a stream that hasn't started showing pictures by then. */
export const STREAM_START_TIMEOUT_MS = 15_000;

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

type Mode = "checking" | "stream" | "down";

/**
 * Plays the station's HLS stream first (it already carries the on-screen graphics). The stream is checked
 * for real video before it is shown, so an empty stream falls straight back to website playout of the
 * published schedule; while the schedule plays the stream is re-checked quietly every minute and only
 * takes over once it has video again, so the schedule is never interrupted for nothing.
 */
export function ChannelPlayer({ src, web, poster, controls = true, offlineLabel, onStateChange }: Props) {
  const [mode, setMode] = useState<Mode>(src ? "checking" : "down");
  const played = useRef(false);
  const started = useRef(false);

  // First check whenever the stream address changes.
  useEffect(() => {
    played.current = false;
    if (!src) { setMode("down"); return; }
    let cancelled = false;
    setMode("checking");
    probeStream(src).then((ok) => { if (!cancelled) setMode(ok === false ? "down" : "stream"); });
    return () => { cancelled = true; };
  }, [src]);

  // While down, keep checking in the background and switch back only when the stream has video.
  useEffect(() => {
    if (mode !== "down" || !src) return;
    let cancelled = false;
    const t = setInterval(() => {
      probeStream(src).then((ok) => { if (!cancelled && ok === true) { played.current = false; setMode("stream"); } });
    }, STREAM_RETRY_MS);
    return () => { cancelled = true; clearInterval(t); };
  }, [mode, src]);

  // A stream that never starts showing pictures counts as down.
  useEffect(() => {
    if (mode !== "stream") return;
    started.current = false;
    const t = setTimeout(() => { if (!started.current) setMode("down"); }, STREAM_START_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [mode]);

  const onHls = useCallback((s: PlayerState) => {
    if (s === "playing" || s === "paused" || s === "buffering") started.current = true;
    if (s === "playing") played.current = true;
    if (streamUnavailable(s, played.current)) { played.current = false; setMode("down"); }
    onStateChange?.(s);
  }, [onStateChange]);

  if (src && mode === "checking") {
    return <HlsPlayer src={null} poster={poster} controls={false} offlineLabel={<div className="label-caps">Connecting to channel…</div>} />;
  }
  if (src && (mode === "stream" || !web)) {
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
