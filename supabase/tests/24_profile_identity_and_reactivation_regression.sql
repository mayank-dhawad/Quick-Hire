-- Regression coverage for protected profile metadata and account restoration.
DO $test$
DECLARE
  v_definition text;
  v_using text;
  v_check text;
BEGIN
  IF to_regprocedure('public.protect_profile_identity_fields()') IS NULL THEN
    RAISE EXCEPTION 'Profile identity protection trigger function is missing';
  END IF;

  SELECT pg_get_functiondef('public.protect_profile_identity_fields()'::regprocedure)
  INTO v_definition;
  IF v_definition NOT ILIKE '%OLD.account_status = ''deactivated'' AND NEW.account_status = ''active''%'
     OR v_definition NOT ILIKE '%OLD.created_by%'
     OR v_definition NOT ILIKE '%OLD.is_assisted_profile%'
     OR v_definition NOT ILIKE '%quickhire.claim_rpc%' THEN
    RAISE EXCEPTION 'Profile identity protection does not preserve ownership or account restoration rules';
  END IF;

  SELECT pg_get_expr(polqual, polrelid), pg_get_expr(polwithcheck, polrelid)
  INTO v_using, v_check
  FROM pg_policy
  WHERE polrelid = 'public.profiles'::regclass
    AND polname = 'profiles_update_self_or_assisted';

  IF v_using IS NULL OR v_check IS NULL
     OR v_using NOT ILIKE '%deactivated%'
     OR v_check NOT ILIKE '%deactivated%' THEN
    RAISE EXCEPTION 'Profile update policy does not permit safe self-reactivation';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgrelid = 'public.profiles'::regclass
      AND tgname = 'protect_profile_identity_fields'
      AND NOT tgisinternal
  ) THEN
    RAISE EXCEPTION 'Profile identity protection trigger is not attached';
  END IF;
END;
$test$;

BEGIN;
DO $exercise$
DECLARE
  v_employer uuid := '11111111-1111-1111-1111-111111111111';
  v_worker uuid := '22222222-2222-2222-2222-222222222222';
  v_assisted uuid := gen_random_uuid();
  v_status text;
  v_creator uuid;
  v_assisted_flag boolean;
  v_claimed_by uuid;
  v_name text;
BEGIN
  -- Use the committed CI auth/profile fixtures. Create only the assisted row.
  UPDATE public.profiles
  SET account_status = 'deactivated'
  WHERE id = v_worker;

  INSERT INTO public.profiles (
    id, full_name, phone_number, role, account_status, is_assisted_profile, created_by
  ) VALUES (
    v_assisted, 'CI Assisted Worker', '+919000000002', 'worker', 'active', true, v_employer
  );

  PERFORM set_config('role', 'authenticated', true);
  PERFORM set_config('request.jwt.claim.role', 'authenticated', true);
  PERFORM set_config('request.jwt.claim.sub', v_worker::text, true);

  -- A deactivated account owner must be able to restore their own session.
  UPDATE public.profiles SET account_status = 'active' WHERE id = v_worker;
  SELECT account_status INTO v_status FROM public.profiles WHERE id = v_worker;
  IF v_status IS DISTINCT FROM 'active' THEN
    RAISE EXCEPTION 'A user could not reactivate their own deactivated profile';
  END IF;

  PERFORM set_config('request.jwt.claim.sub', v_employer::text, true);

  -- An employer may edit ordinary fields on their own unclaimed assisted profile.
  UPDATE public.profiles SET full_name = 'CI Assisted Worker Edited' WHERE id = v_assisted;
  UPDATE public.profiles SET account_status = 'suspended' WHERE id = v_assisted;
  UPDATE public.profiles SET created_by = v_worker WHERE id = v_assisted;
  UPDATE public.profiles SET is_assisted_profile = false WHERE id = v_assisted;
  UPDATE public.profiles SET claimed_by_profile_id = v_worker WHERE id = v_assisted;

  SELECT account_status, created_by, is_assisted_profile, claimed_by_profile_id, full_name
  INTO v_status, v_creator, v_assisted_flag, v_claimed_by, v_name
  FROM public.profiles WHERE id = v_assisted;

  IF v_status IS DISTINCT FROM 'active'
     OR v_creator IS DISTINCT FROM v_employer
     OR v_assisted_flag IS DISTINCT FROM true
     OR v_claimed_by IS NOT NULL
     OR v_name IS DISTINCT FROM 'CI Assisted Worker Edited' THEN
    RAISE EXCEPTION 'Assisted profile edit or protected metadata behavior is incorrect';
  END IF;
END;
$exercise$;
ROLLBACK;
