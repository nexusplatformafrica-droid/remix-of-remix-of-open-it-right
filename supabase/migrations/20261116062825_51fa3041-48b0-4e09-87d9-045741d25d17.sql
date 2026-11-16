CREATE SCHEMA IF NOT EXISTS private;
GRANT USAGE ON SCHEMA private TO anon, authenticated, service_role;

ALTER FUNCTION public.fb_has_any(text[]) SET SCHEMA private;
ALTER FUNCTION public.playlist_is_public(text) SET SCHEMA private;
ALTER FUNCTION public.media_is_public(text) SET SCHEMA private;
GRANT EXECUTE ON FUNCTION private.fb_has_any(text[]), private.playlist_is_public(text), private.media_is_public(text) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.fb_is_staff() RETURNS boolean LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT private.fb_has_any(ARRAY['station_manager','broadcast_operator','media_manager','graphics_designer','advertising_manager','analyst'])
$$;
CREATE OR REPLACE FUNCTION public.fb_staff_or_engine() RETURNS boolean LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT private.fb_has_any(ARRAY['station_manager','broadcast_operator','media_manager','graphics_designer','advertising_manager','analyst','playout_engine'])
$$;
CREATE OR REPLACE FUNCTION private.fb_has_any(_roles text[]) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.fb_is_owner() OR (public.fb_uid() IS NOT NULL AND EXISTS (
    SELECT 1 FROM public.user_roles r WHERE r.id = public.fb_uid() AND r.roles && _roles))
$$;
CREATE OR REPLACE FUNCTION public.live_inputs_engine_guard() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF private.fb_has_any(ARRAY['station_manager','broadcast_operator']) THEN RETURN NEW; END IF;
  IF NEW.id IS DISTINCT FROM OLD.id OR NEW.channel_id IS DISTINCT FROM OLD.channel_id OR NEW.name IS DISTINCT FROM OLD.name
     OR NEW.protocol IS DISTINCT FROM OLD.protocol OR NEW.stream_key IS DISTINCT FROM OLD.stream_key OR NEW.ingest_url IS DISTINCT FROM OLD.ingest_url
     OR NEW.enabled IS DISTINCT FROM OLD.enabled OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'permission denied: the engine may only report connection details' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;