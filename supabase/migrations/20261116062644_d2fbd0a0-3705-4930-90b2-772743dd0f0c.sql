CREATE TABLE public.audit_logs (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  action text,
  actor_id text,
  created_at timestamptz DEFAULT now(),
  details jsonb DEFAULT '{}'::jsonb,
  entity text,
  entity_id text
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.audit_logs TO anon, authenticated;
GRANT ALL ON public.audit_logs TO service_role;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.broadcast_commands (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  acknowledged_at timestamptz,
  channel_id text,
  command text,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  issued_by text,
  payload jsonb DEFAULT '{}'::jsonb,
  result text,
  status text DEFAULT 'queued'
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.broadcast_commands TO anon, authenticated;
GRANT ALL ON public.broadcast_commands TO service_role;
ALTER TABLE public.broadcast_commands ENABLE ROW LEVEL SECURITY;
CREATE INDEX broadcast_commands_channel_idx ON public.broadcast_commands(channel_id);
CREATE TABLE public.broadcast_events (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text,
  details jsonb DEFAULT '{}'::jsonb,
  entry_id text,
  event_type text,
  media_id text,
  message text,
  occurred_at timestamptz DEFAULT now(),
  severity text DEFAULT 'info'
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.broadcast_events TO anon, authenticated;
GRANT ALL ON public.broadcast_events TO service_role;
ALTER TABLE public.broadcast_events ENABLE ROW LEVEL SECURITY;
CREATE INDEX broadcast_events_channel_idx ON public.broadcast_events(channel_id);
CREATE TABLE public.broadcast_status (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  active_live_input_id text,
  channel_id text UNIQUE,
  current_entry_id text,
  current_media_id text,
  current_title text,
  destination_status text,
  duration_seconds double precision,
  encoder_status text,
  engine_host text,
  engine_version text,
  last_error text,
  last_heartbeat_at timestamptz,
  next_title text,
  on_air boolean DEFAULT false,
  output_bitrate_kbps double precision,
  output_fps double precision,
  output_resolution text,
  position_seconds double precision,
  source text DEFAULT 'none',
  updated_at timestamptz DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.broadcast_status TO anon, authenticated;
GRANT ALL ON public.broadcast_status TO service_role;
ALTER TABLE public.broadcast_status ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.channels (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  audio_bitrate_kbps double precision DEFAULT 128,
  auto_restart boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  custom_domain text,
  default_quality text DEFAULT 'auto',
  description text,
  hls_segment_seconds double precision DEFAULT 4,
  hls_url text,
  language text DEFAULT 'en',
  live_return_behaviour text DEFAULT 'resume_schedule',
  logo_url text,
  name text,
  output_fps double precision DEFAULT 25,
  output_resolution text DEFAULT '1920x1080',
  player_url text,
  slug text,
  standby_media_id text,
  streaming_provider text,
  timezone text DEFAULT 'Africa/Kampala',
  updated_at timestamptz DEFAULT now(),
  video_bitrate_kbps double precision DEFAULT 4500,
  visibility text DEFAULT 'public',
  website_url text
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.channels TO anon, authenticated;
GRANT ALL ON public.channels TO service_role;
ALTER TABLE public.channels ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.engine_tokens (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text,
  created_at timestamptz DEFAULT now(),
  created_by text,
  email text,
  label text,
  last_used_at timestamptz,
  revoked_at timestamptz,
  token_hash text,
  token_prefix text
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.engine_tokens TO anon, authenticated;
GRANT ALL ON public.engine_tokens TO service_role;
ALTER TABLE public.engine_tokens ENABLE ROW LEVEL SECURITY;
CREATE INDEX engine_tokens_channel_idx ON public.engine_tokens(channel_id);
CREATE TABLE public.graphics_overlays (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text,
  config jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  enabled boolean DEFAULT false,
  kind text,
  name text,
  published_at timestamptz,
  published_config jsonb,
  published_enabled boolean DEFAULT false,
  show_from timestamptz,
  show_until timestamptz,
  updated_at timestamptz DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.graphics_overlays TO anon, authenticated;
GRANT ALL ON public.graphics_overlays TO service_role;
ALTER TABLE public.graphics_overlays ENABLE ROW LEVEL SECURITY;
CREATE INDEX graphics_overlays_channel_idx ON public.graphics_overlays(channel_id);
CREATE TABLE public.live_inputs (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  audio_ok boolean,
  bitrate_kbps double precision,
  channel_id text,
  connected boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  enabled boolean DEFAULT true,
  fps double precision,
  ingest_url text,
  last_seen_at timestamptz,
  name text,
  protocol text DEFAULT 'rtmps',
  resolution text,
  stream_key text,
  updated_at timestamptz DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.live_inputs TO anon, authenticated;
GRANT ALL ON public.live_inputs TO service_role;
ALTER TABLE public.live_inputs ENABLE ROW LEVEL SECURITY;
CREATE INDEX live_inputs_channel_idx ON public.live_inputs(channel_id);
CREATE TABLE public.media_assets (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  archived_at timestamptz,
  audio_info text,
  available boolean DEFAULT true,
  category text DEFAULT 'other',
  channel_id text,
  classification text,
  container text,
  created_at timestamptz DEFAULT now(),
  created_by text,
  description text,
  duration_seconds double precision,
  file_size double precision,
  fingerprint text,
  folder_id text,
  height double precision,
  mime_type text,
  original_filename text,
  source_url text,
  status text DEFAULT 'uploading',
  storage_bucket text,
  storage_key text,
  tags text[] DEFAULT '{}'::text[],
  thumbnail_url text,
  title text,
  updated_at timestamptz DEFAULT now(),
  upload_id text,
  width double precision
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.media_assets TO anon, authenticated;
GRANT ALL ON public.media_assets TO service_role;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
CREATE INDEX media_assets_channel_idx ON public.media_assets(channel_id);
CREATE TABLE public.media_folders (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text,
  created_at timestamptz DEFAULT now(),
  name text,
  parent_id text
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.media_folders TO anon, authenticated;
GRANT ALL ON public.media_folders TO service_role;
ALTER TABLE public.media_folders ENABLE ROW LEVEL SECURITY;
CREATE INDEX media_folders_channel_idx ON public.media_folders(channel_id);
CREATE TABLE public.playlist_items (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  created_at timestamptz DEFAULT now(),
  media_id text,
  playlist_id text,
  position double precision
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.playlist_items TO anon, authenticated;
GRANT ALL ON public.playlist_items TO service_role;
ALTER TABLE public.playlist_items ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.playlists (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text,
  created_at timestamptz DEFAULT now(),
  created_by text,
  kind text DEFAULT 'custom',
  name text,
  notes text,
  published boolean DEFAULT false,
  repeat boolean DEFAULT false,
  shuffle boolean DEFAULT false,
  updated_at timestamptz DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.playlists TO anon, authenticated;
GRANT ALL ON public.playlists TO service_role;
ALTER TABLE public.playlists ENABLE ROW LEVEL SECURITY;
CREATE INDEX playlists_channel_idx ON public.playlists(channel_id);
CREATE TABLE public.profiles (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  created_at timestamptz DEFAULT now(),
  display_name text,
  email text,
  updated_at timestamptz DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO anon, authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.recurring_schedules (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text,
  created_at timestamptz DEFAULT now(),
  created_by text,
  rule jsonb
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.recurring_schedules TO anon, authenticated;
GRANT ALL ON public.recurring_schedules TO service_role;
ALTER TABLE public.recurring_schedules ENABLE ROW LEVEL SECURITY;
CREATE INDEX recurring_schedules_channel_idx ON public.recurring_schedules(channel_id);
CREATE TABLE public.schedule_entries (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  category text DEFAULT 'other',
  channel_id text,
  created_at timestamptz DEFAULT now(),
  created_by text,
  description text,
  ends_at timestamptz,
  is_commercial_break boolean DEFAULT false,
  media_id text,
  mode text DEFAULT 'fixed',
  notes text,
  playlist_id text,
  priority double precision DEFAULT 0,
  published_at timestamptz,
  recurrence_id text,
  starts_at timestamptz,
  status text DEFAULT 'draft',
  thumbnail_url text,
  title text,
  updated_at timestamptz DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.schedule_entries TO anon, authenticated;
GRANT ALL ON public.schedule_entries TO service_role;
ALTER TABLE public.schedule_entries ENABLE ROW LEVEL SECURITY;
CREATE INDEX schedule_entries_channel_idx ON public.schedule_entries(channel_id);
CREATE TABLE public.stream_destinations (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text UNIQUE,
  enabled boolean DEFAULT true,
  provider text DEFAULT 'Wowza Streaming Engine',
  rtmp_url text,
  stream_name text,
  updated_at timestamptz DEFAULT now(),
  username text
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.stream_destinations TO anon, authenticated;
GRANT ALL ON public.stream_destinations TO service_role;
ALTER TABLE public.stream_destinations ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.stream_health_checks (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text,
  checked_at timestamptz DEFAULT now(),
  checked_by text,
  details jsonb DEFAULT '{}'::jsonb,
  status text,
  url text
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.stream_health_checks TO anon, authenticated;
GRANT ALL ON public.stream_health_checks TO service_role;
ALTER TABLE public.stream_health_checks ENABLE ROW LEVEL SECURITY;
CREATE INDEX stream_health_checks_channel_idx ON public.stream_health_checks(channel_id);
CREATE TABLE public.user_roles (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  created_at timestamptz DEFAULT now(),
  email text,
  roles text[] DEFAULT '{}'::text[],
  updated_at timestamptz DEFAULT now(),
  user_id text UNIQUE
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_roles TO anon, authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.viewer_sessions (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  channel_id text,
  country text,
  device text,
  last_seen_at timestamptz DEFAULT now(),
  platform text,
  started_at timestamptz DEFAULT now(),
  user_id text,
  watch_seconds double precision DEFAULT 0
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.viewer_sessions TO anon, authenticated;
GRANT ALL ON public.viewer_sessions TO service_role;
ALTER TABLE public.viewer_sessions ENABLE ROW LEVEL SECURITY;
CREATE INDEX viewer_sessions_channel_idx ON public.viewer_sessions(channel_id);

-- ---------------------------------------------------------------- who is calling (Firebase sign-in)
CREATE OR REPLACE FUNCTION public.fb_uid() RETURNS text LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT CASE WHEN coalesce(auth.jwt()->>'iss','') = 'https://securetoken.google.com/moviemax-tv'
              AND coalesce(auth.jwt()->>'aud','') = 'moviemax-tv'
         THEN nullif(auth.jwt()->>'sub','') END
$$;
CREATE OR REPLACE FUNCTION public.fb_email() RETURNS text LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT CASE WHEN public.fb_uid() IS NOT NULL THEN lower(auth.jwt()->>'email') END
$$;
CREATE OR REPLACE FUNCTION public.fb_is_owner() RETURNS boolean LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT public.fb_uid() IS NOT NULL
     AND public.fb_email() = 'mainplatform.nexus@gmail.com'
     AND coalesce((auth.jwt()->>'email_verified')::boolean, false)
$$;
CREATE OR REPLACE FUNCTION public.fb_has_any(_roles text[]) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.fb_is_owner() OR (public.fb_uid() IS NOT NULL AND EXISTS (
    SELECT 1 FROM public.user_roles r WHERE r.id = public.fb_uid() AND r.roles && _roles))
$$;
CREATE OR REPLACE FUNCTION public.fb_is_staff() RETURNS boolean LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator','media_manager','graphics_designer','advertising_manager','analyst'])
$$;
CREATE OR REPLACE FUNCTION public.fb_staff_or_engine() RETURNS boolean LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator','media_manager','graphics_designer','advertising_manager','analyst','playout_engine'])
$$;

CREATE OR REPLACE FUNCTION public.playlist_is_public(_id text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.schedule_entries e WHERE e.playlist_id = _id AND e.status = 'published')
$$;
CREATE OR REPLACE FUNCTION public.media_is_public(_id text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.schedule_entries e WHERE e.media_id = _id AND e.status = 'published')
      OR EXISTS (SELECT 1 FROM public.playlist_items i JOIN public.schedule_entries e ON e.playlist_id = i.playlist_id
                 WHERE i.media_id = _id AND e.status = 'published')
      OR EXISTS (SELECT 1 FROM public.channels c WHERE c.standby_media_id = _id)
$$;

-- ---------------------------------------------------------------- station
CREATE POLICY "channels read" ON public.channels FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "channels create" ON public.channels FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_is_owner()));
CREATE POLICY "channels delete" ON public.channels FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));
CREATE POLICY "channels update" ON public.channels FOR UPDATE TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager'])));

CREATE POLICY "destinations read" ON public.stream_destinations FOR SELECT TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator','playout_engine'])));
CREATE POLICY "destinations write" ON public.stream_destinations FOR ALL TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager'])));

CREATE POLICY "health read" ON public.stream_health_checks FOR SELECT TO anon, authenticated USING ((SELECT public.fb_is_staff()));
CREATE POLICY "health create" ON public.stream_health_checks FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator'])));
CREATE POLICY "health delete" ON public.stream_health_checks FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));

-- ---------------------------------------------------------------- broadcast (engine)
CREATE POLICY "status read" ON public.broadcast_status FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "status create" ON public.broadcast_status FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_has_any(ARRAY['playout_engine'])));
CREATE POLICY "status update" ON public.broadcast_status FOR UPDATE TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['playout_engine']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['playout_engine'])));
CREATE POLICY "status delete" ON public.broadcast_status FOR DELETE TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['playout_engine'])));

CREATE POLICY "events read" ON public.broadcast_events FOR SELECT TO anon, authenticated USING ((SELECT public.fb_staff_or_engine()));
CREATE POLICY "events create" ON public.broadcast_events FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_has_any(ARRAY['playout_engine'])));
CREATE POLICY "events delete" ON public.broadcast_events FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));

CREATE POLICY "commands read" ON public.broadcast_commands FOR SELECT TO anon, authenticated USING ((SELECT public.fb_staff_or_engine()));
CREATE POLICY "commands create" ON public.broadcast_commands FOR INSERT TO anon, authenticated WITH CHECK (
  (SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator']))
  AND issued_by = (SELECT public.fb_uid())
  AND status = 'queued'
  AND (command IS DISTINCT FROM 'emergency_takeover' OR (SELECT public.fb_has_any(ARRAY['station_manager']))));
CREATE POLICY "commands update" ON public.broadcast_commands FOR UPDATE TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['playout_engine']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['playout_engine'])));
CREATE POLICY "commands delete" ON public.broadcast_commands FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));

CREATE POLICY "inputs read" ON public.live_inputs FOR SELECT TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator','playout_engine'])));
CREATE POLICY "inputs create" ON public.live_inputs FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator'])));
CREATE POLICY "inputs delete" ON public.live_inputs FOR DELETE TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator'])));
CREATE POLICY "inputs update" ON public.live_inputs FOR UPDATE TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator','playout_engine']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','broadcast_operator','playout_engine'])));

CREATE OR REPLACE FUNCTION public.live_inputs_engine_guard() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF public.fb_has_any(ARRAY['station_manager','broadcast_operator']) THEN RETURN NEW; END IF;
  IF NEW.id IS DISTINCT FROM OLD.id OR NEW.channel_id IS DISTINCT FROM OLD.channel_id OR NEW.name IS DISTINCT FROM OLD.name
     OR NEW.protocol IS DISTINCT FROM OLD.protocol OR NEW.stream_key IS DISTINCT FROM OLD.stream_key OR NEW.ingest_url IS DISTINCT FROM OLD.ingest_url
     OR NEW.enabled IS DISTINCT FROM OLD.enabled OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'permission denied: the engine may only report connection details' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER live_inputs_engine_guard BEFORE UPDATE ON public.live_inputs FOR EACH ROW EXECUTE FUNCTION public.live_inputs_engine_guard();

CREATE POLICY "engine tokens read" ON public.engine_tokens FOR SELECT TO anon, authenticated USING ((SELECT public.fb_is_owner()) OR id = (SELECT public.fb_uid()));
CREATE POLICY "engine tokens create" ON public.engine_tokens FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_is_owner()));
CREATE POLICY "engine tokens delete" ON public.engine_tokens FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));
CREATE POLICY "engine tokens update" ON public.engine_tokens FOR UPDATE TO anon, authenticated USING ((SELECT public.fb_is_owner()) OR id = (SELECT public.fb_uid())) WITH CHECK ((SELECT public.fb_is_owner()) OR id = (SELECT public.fb_uid()));

CREATE OR REPLACE FUNCTION public.engine_tokens_self_guard() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF public.fb_is_owner() THEN RETURN NEW; END IF;
  IF (to_jsonb(NEW) - 'last_used_at') IS DISTINCT FROM (to_jsonb(OLD) - 'last_used_at') THEN
    RAISE EXCEPTION 'permission denied: an engine may only mark when it was last used' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER engine_tokens_self_guard BEFORE UPDATE ON public.engine_tokens FOR EACH ROW EXECUTE FUNCTION public.engine_tokens_self_guard();

-- ---------------------------------------------------------------- media & programming
CREATE POLICY "media read" ON public.media_assets FOR SELECT TO anon, authenticated USING ((SELECT public.fb_staff_or_engine()) OR public.media_is_public(id));
CREATE POLICY "media create" ON public.media_assets FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager','advertising_manager'])));
CREATE POLICY "media update" ON public.media_assets FOR UPDATE TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager','advertising_manager']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager','advertising_manager'])));
CREATE POLICY "media delete" ON public.media_assets FOR DELETE TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager'])));

CREATE POLICY "folders read" ON public.media_folders FOR SELECT TO anon, authenticated USING ((SELECT public.fb_is_staff()));
CREATE POLICY "folders write" ON public.media_folders FOR ALL TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager'])));

CREATE POLICY "playlists read" ON public.playlists FOR SELECT TO anon, authenticated USING ((SELECT public.fb_staff_or_engine()) OR public.playlist_is_public(id));
CREATE POLICY "playlists write" ON public.playlists FOR ALL TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager','advertising_manager']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager','advertising_manager'])));

CREATE POLICY "playlist items read" ON public.playlist_items FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "playlist items write" ON public.playlist_items FOR ALL TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager','advertising_manager']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','media_manager','advertising_manager'])));

CREATE POLICY "schedule read" ON public.schedule_entries FOR SELECT TO anon, authenticated USING (status = 'published' OR (SELECT public.fb_staff_or_engine()));
CREATE POLICY "schedule write" ON public.schedule_entries FOR ALL TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','advertising_manager']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','advertising_manager'])));
CREATE INDEX schedule_entries_starts_idx ON public.schedule_entries(channel_id, starts_at);

CREATE POLICY "recurring read" ON public.recurring_schedules FOR SELECT TO anon, authenticated USING ((SELECT public.fb_is_staff()));
CREATE POLICY "recurring write" ON public.recurring_schedules FOR ALL TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','advertising_manager']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','advertising_manager'])));

CREATE POLICY "graphics read" ON public.graphics_overlays FOR SELECT TO anon, authenticated USING (published_enabled = true OR (SELECT public.fb_staff_or_engine()));
CREATE POLICY "graphics write" ON public.graphics_overlays FOR ALL TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager','graphics_designer']))) WITH CHECK ((SELECT public.fb_has_any(ARRAY['station_manager','graphics_designer'])));

-- ---------------------------------------------------------------- people
CREATE POLICY "roles read" ON public.user_roles FOR SELECT TO anon, authenticated USING ((SELECT public.fb_is_owner()) OR id = (SELECT public.fb_uid()));
CREATE POLICY "roles create" ON public.user_roles FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_is_owner()) AND NOT ('super_admin' = ANY (coalesce(roles, '{}'))));
CREATE POLICY "roles update" ON public.user_roles FOR UPDATE TO anon, authenticated USING ((SELECT public.fb_is_owner())) WITH CHECK ((SELECT public.fb_is_owner()) AND NOT ('super_admin' = ANY (coalesce(roles, '{}'))));
CREATE POLICY "roles delete" ON public.user_roles FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));

CREATE POLICY "profiles read" ON public.profiles FOR SELECT TO anon, authenticated USING (id = (SELECT public.fb_uid()) OR (SELECT public.fb_has_any(ARRAY['station_manager'])));
CREATE POLICY "profiles create" ON public.profiles FOR INSERT TO anon, authenticated WITH CHECK (id = (SELECT public.fb_uid()) AND lower(email) = (SELECT public.fb_email()));
CREATE POLICY "profiles update" ON public.profiles FOR UPDATE TO anon, authenticated USING (id = (SELECT public.fb_uid())) WITH CHECK (id = (SELECT public.fb_uid()) AND lower(email) = (SELECT public.fb_email()));
CREATE POLICY "profiles delete" ON public.profiles FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));

CREATE POLICY "audit read" ON public.audit_logs FOR SELECT TO anon, authenticated USING ((SELECT public.fb_has_any(ARRAY['station_manager'])));
CREATE POLICY "audit create" ON public.audit_logs FOR INSERT TO anon, authenticated WITH CHECK ((SELECT public.fb_staff_or_engine()) AND actor_id = (SELECT public.fb_uid()));
CREATE POLICY "audit delete" ON public.audit_logs FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));
CREATE INDEX audit_logs_created_idx ON public.audit_logs(created_at);

-- ---------------------------------------------------------------- viewers
CREATE POLICY "viewers read" ON public.viewer_sessions FOR SELECT TO anon, authenticated USING ((SELECT public.fb_is_staff()));
CREATE POLICY "viewers delete" ON public.viewer_sessions FOR DELETE TO anon, authenticated USING ((SELECT public.fb_is_owner()));
CREATE INDEX viewer_sessions_seen_idx ON public.viewer_sessions(channel_id, last_seen_at);

CREATE OR REPLACE FUNCTION public.viewer_heartbeat(_session_id text, _channel_id text, _device text, _platform text, _country text, _watched integer)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE cur public.viewer_sessions%ROWTYPE;
BEGIN
  IF _watched IS NULL OR _watched < 0 OR _watched > 120 OR _session_id IS NULL OR length(_session_id) > 64 THEN RETURN false; END IF;
  SELECT * INTO cur FROM public.viewer_sessions WHERE id = _session_id;
  IF FOUND THEN
    IF cur.channel_id IS DISTINCT FROM _channel_id THEN RETURN false; END IF;
    UPDATE public.viewer_sessions SET last_seen_at = now(), watch_seconds = coalesce(watch_seconds, 0) + _watched WHERE id = _session_id;
    RETURN true;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.channels WHERE id = _channel_id) THEN RETURN false; END IF;
  INSERT INTO public.viewer_sessions (id, channel_id, device, platform, country, started_at, last_seen_at, watch_seconds)
  VALUES (_session_id, _channel_id, left(_device, 20), left(_platform, 40), left(_country, 8), now(), now(), _watched);
  RETURN true;
END $$;

-- ---------------------------------------------------------------- one-time copy from Firebase (Super Admin only)
CREATE OR REPLACE FUNCTION public.import_rows(_table text, _rows jsonb) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE sets text; n integer;
BEGIN
  IF NOT public.fb_is_owner() THEN RAISE EXCEPTION 'permission denied: only the Super Admin can copy data' USING ERRCODE = '42501'; END IF;
  IF _table NOT IN ('audit_logs','broadcast_commands','broadcast_events','broadcast_status','channels','engine_tokens','graphics_overlays',
                    'live_inputs','media_assets','media_folders','playlist_items','playlists','profiles','recurring_schedules',
                    'schedule_entries','stream_destinations','stream_health_checks','user_roles','viewer_sessions') THEN
    RAISE EXCEPTION 'unknown table %', _table;
  END IF;
  SELECT string_agg(format('%I = excluded.%I', column_name, column_name), ', ') INTO sets
    FROM information_schema.columns WHERE table_schema = 'public' AND table_name = _table AND column_name <> 'id';
  EXECUTE format('INSERT INTO public.%I SELECT * FROM jsonb_populate_recordset(NULL::public.%I, $1) ON CONFLICT (id) DO UPDATE SET %s', _table, _table, sets) USING _rows;
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n;
END $$;

CREATE OR REPLACE FUNCTION public.debug_whoami() RETURNS jsonb LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT jsonb_build_object('db_role', current_user, 'uid', public.fb_uid(), 'email', public.fb_email(), 'owner', public.fb_is_owner())
$$;

GRANT EXECUTE ON FUNCTION public.fb_uid(), public.fb_email(), public.fb_is_owner(), public.fb_has_any(text[]), public.fb_is_staff(),
  public.fb_staff_or_engine(), public.playlist_is_public(text), public.media_is_public(text),
  public.viewer_heartbeat(text, text, text, text, text, integer), public.import_rows(text, jsonb), public.debug_whoami() TO anon, authenticated;

ALTER PUBLICATION supabase_realtime ADD TABLE public.broadcast_status, public.broadcast_events, public.broadcast_commands, public.live_inputs;