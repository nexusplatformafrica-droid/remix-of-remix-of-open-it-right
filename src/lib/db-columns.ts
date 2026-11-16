// Column kinds that need converting between the app and Supabase (generated from src/lib/db-types.ts).
export type ColumnKind = "timestamp" | "number" | "boolean";

export const COLUMN_KINDS: Record<string, Record<string, ColumnKind>> = {
  "audit_logs": {
    "created_at": "timestamp"
  },
  "broadcast_commands": {
    "acknowledged_at": "timestamp",
    "completed_at": "timestamp",
    "created_at": "timestamp"
  },
  "broadcast_events": {
    "occurred_at": "timestamp"
  },
  "broadcast_status": {
    "duration_seconds": "number",
    "last_heartbeat_at": "timestamp",
    "on_air": "boolean",
    "output_bitrate_kbps": "number",
    "output_fps": "number",
    "position_seconds": "number",
    "updated_at": "timestamp"
  },
  "channels": {
    "audio_bitrate_kbps": "number",
    "auto_restart": "boolean",
    "created_at": "timestamp",
    "hls_segment_seconds": "number",
    "output_fps": "number",
    "updated_at": "timestamp",
    "video_bitrate_kbps": "number"
  },
  "engine_tokens": {
    "created_at": "timestamp",
    "last_used_at": "timestamp",
    "revoked_at": "timestamp"
  },
  "graphics_overlays": {
    "created_at": "timestamp",
    "enabled": "boolean",
    "published_at": "timestamp",
    "published_enabled": "boolean",
    "show_from": "timestamp",
    "show_until": "timestamp",
    "updated_at": "timestamp"
  },
  "live_inputs": {
    "audio_ok": "boolean",
    "bitrate_kbps": "number",
    "connected": "boolean",
    "created_at": "timestamp",
    "enabled": "boolean",
    "fps": "number",
    "last_seen_at": "timestamp",
    "updated_at": "timestamp"
  },
  "media_assets": {
    "archived_at": "timestamp",
    "available": "boolean",
    "created_at": "timestamp",
    "duration_seconds": "number",
    "file_size": "number",
    "height": "number",
    "updated_at": "timestamp",
    "width": "number"
  },
  "media_folders": {
    "created_at": "timestamp"
  },
  "playlist_items": {
    "created_at": "timestamp",
    "position": "number"
  },
  "playlists": {
    "created_at": "timestamp",
    "published": "boolean",
    "repeat": "boolean",
    "shuffle": "boolean",
    "updated_at": "timestamp"
  },
  "profiles": {
    "created_at": "timestamp",
    "updated_at": "timestamp"
  },
  "recurring_schedules": {
    "created_at": "timestamp"
  },
  "schedule_entries": {
    "created_at": "timestamp",
    "ends_at": "timestamp",
    "is_commercial_break": "boolean",
    "priority": "number",
    "published_at": "timestamp",
    "starts_at": "timestamp",
    "updated_at": "timestamp"
  },
  "stream_destinations": {
    "enabled": "boolean",
    "updated_at": "timestamp"
  },
  "stream_health_checks": {
    "checked_at": "timestamp"
  },
  "user_roles": {
    "created_at": "timestamp",
    "updated_at": "timestamp"
  },
  "viewer_sessions": {
    "last_seen_at": "timestamp",
    "started_at": "timestamp",
    "watch_seconds": "number"
  }
};
