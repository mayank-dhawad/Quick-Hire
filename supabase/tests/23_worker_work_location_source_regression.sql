-- Regression: directory must never use residential profile location or unverified coordinates.
DO $$
DECLARE
  v_definition text;
  v_view_oid regclass := 'public.public_worker_directory'::regclass;
  v_options text[];
BEGIN
  SELECT lower(pg_get_viewdef(v_view_oid, true)) INTO v_definition;
  SELECT reloptions INTO v_options FROM pg_class WHERE oid = v_view_oid;

  IF position('p.preferred_work_location' IN v_definition) = 0 THEN
    RAISE EXCEPTION 'directory location must come from profiles.preferred_work_location';
  END IF;
  IF position('w.latitude' IN v_definition) = 0
     OR position('w.longitude' IN v_definition) = 0
     OR position('w.geocoded_address' IN v_definition) = 0 THEN
    RAISE EXCEPTION 'directory coordinates must come from verified worker geocoding';
  END IF;
  IF v_definition ~ 'p\.(location|village|city|district|state|latitude|longitude)' THEN
    RAISE EXCEPTION 'directory must not use residential profile fields or coordinates';
  END IF;
  IF v_definition ~ 'coalesce\s*\(\s*w\.(latitude|longitude)\s*,\s*p\.(latitude|longitude)' THEN
    RAISE EXCEPTION 'directory must not fall back to profile coordinates';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'public_worker_directory'
      AND column_name = 'experience_description'
  ) THEN
    RAISE EXCEPTION 'directory must expose the worker experience description from profiles';
  END IF;
  IF NOT (COALESCE(v_options, ARRAY[]::text[]) @> ARRAY['security_invoker=true']) THEN
    RAISE EXCEPTION 'directory view must run with security_invoker=true';
  END IF;
  IF has_table_privilege('anon', v_view_oid, 'SELECT') THEN
    RAISE EXCEPTION 'anonymous users must not read the worker directory';
  END IF;
  IF NOT has_table_privilege('authenticated', v_view_oid, 'SELECT') THEN
    RAISE EXCEPTION 'authenticated users must be able to read the worker directory';
  END IF;
END $$;
