-- Regression: worker map location must come only from preferred work area and worker coordinates.
DO $$
DECLARE
  v_definition text;
  v_view_oid regclass := 'public.public_worker_directory'::regclass;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'workers'
      AND column_name = 'preferred_work_location'
  ) THEN
    RAISE EXCEPTION 'workers.preferred_work_location is missing';
  END IF;
  SELECT lower(pg_get_viewdef(v_view_oid, true)) INTO v_definition;
  IF position('preferred_work_location' IN v_definition) = 0 THEN
    RAISE EXCEPTION 'public_worker_directory does not expose worker preferred work area';
  END IF;
  IF position('w.latitude' IN v_definition) = 0 OR position('w.longitude' IN v_definition) = 0 THEN
    RAISE EXCEPTION 'public_worker_directory must use worker coordinates';
  END IF;
  IF v_definition ~ 'p\.(latitude|longitude|location|village|city|district|state)' THEN
    RAISE EXCEPTION 'public_worker_directory must not use residential profile fields';
  END IF;
  IF has_table_privilege('anon', v_view_oid, 'SELECT') THEN
    RAISE EXCEPTION 'anonymous users must not read the worker directory';
  END IF;
  IF NOT has_table_privilege('authenticated', v_view_oid, 'SELECT') THEN
    RAISE EXCEPTION 'authenticated users must be able to read the worker directory';
  END IF;
  IF has_function_privilege('anon', 'public.search_nearby_workers(double precision,double precision,double precision,text)', 'EXECUTE') THEN
    RAISE EXCEPTION 'anonymous users must not execute nearby worker search';
  END IF;
END $$;
