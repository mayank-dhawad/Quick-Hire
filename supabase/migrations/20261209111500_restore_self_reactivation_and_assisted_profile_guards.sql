-- Keep account restoration compatible with the protected profile identity trigger.
-- Deactivated users may restore their own account; other users cannot alter
-- account status or assisted-profile ownership metadata.
BEGIN;

CREATE OR REPLACE FUNCTION public.protect_profile_identity_fields()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, auth, pg_temp
AS $function$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL OR public.is_admin(v_uid) THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    IF NEW.id = v_uid THEN
      IF NEW.role::text = 'admin' THEN
        RAISE EXCEPTION 'Admin role cannot be self-assigned.'
          USING ERRCODE = '42501';
      END IF;
      NEW.created_by := NULL;
      NEW.is_assisted_profile := false;
      NEW.claimed_by_profile_id := NULL;
    ELSIF NEW.is_assisted_profile IS TRUE THEN
      IF NEW.created_by IS DISTINCT FROM v_uid
         OR NEW.role::text <> 'worker'
         OR NOT public.is_active_profile(v_uid, 'employer') THEN
        RAISE EXCEPTION 'Only an active employer may create an assisted worker profile.'
          USING ERRCODE = '42501';
      END IF;
      NEW.claimed_by_profile_id := NULL;
    ELSE
      RAISE EXCEPTION 'Users may create only their own account profile or an assisted worker profile.'
        USING ERRCODE = '42501';
    END IF;
  ELSE
    IF NEW.id IS DISTINCT FROM OLD.id THEN
      NEW.id := OLD.id;
    END IF;
    IF NEW.role IS DISTINCT FROM OLD.role THEN
      NEW.role := OLD.role;
    END IF;
    IF NEW.created_by IS DISTINCT FROM OLD.created_by THEN
      NEW.created_by := OLD.created_by;
    END IF;
    IF NEW.is_assisted_profile IS DISTINCT FROM OLD.is_assisted_profile THEN
      NEW.is_assisted_profile := OLD.is_assisted_profile;
    END IF;
    IF NEW.claimed_by_profile_id IS DISTINCT FROM OLD.claimed_by_profile_id
       AND current_setting('quickhire.claim_rpc', true) IS DISTINCT FROM 'on' THEN
      NEW.claimed_by_profile_id := OLD.claimed_by_profile_id;
    END IF;

    -- The account owner may deactivate or reactivate their own account.
    -- Administrators retain the ability to suspend or restore any account.
    IF NEW.account_status IS DISTINCT FROM OLD.account_status
       AND NOT (
         OLD.id = v_uid
         AND (
           (OLD.account_status = 'active' AND NEW.account_status = 'deactivated')
           OR (OLD.account_status = 'deactivated' AND NEW.account_status = 'active')
         )
       ) THEN
      NEW.account_status := OLD.account_status;
    END IF;
  END IF;

  RETURN NEW;
END;
$function$;

DROP POLICY IF EXISTS profiles_update_self_or_assisted ON public.profiles;
CREATE POLICY profiles_update_self_or_assisted
ON public.profiles
FOR UPDATE
TO authenticated
USING (
  (id = (SELECT auth.uid()) AND account_status IN ('active', 'deactivated'))
  OR (
    is_assisted_profile IS TRUE
    AND created_by = (SELECT auth.uid())
    AND claimed_by_profile_id IS NULL
    AND public.is_active_profile((SELECT auth.uid()), 'employer')
  )
  OR (
    claimed_by_profile_id = (SELECT auth.uid())
    AND public.is_active_profile((SELECT auth.uid()), 'worker')
  )
  OR public.is_admin((SELECT auth.uid()))
)
WITH CHECK (
  (id = (SELECT auth.uid()) AND account_status IN ('active', 'deactivated'))
  OR (
    is_assisted_profile IS TRUE
    AND created_by = (SELECT auth.uid())
    AND claimed_by_profile_id IS NULL
    AND public.is_active_profile((SELECT auth.uid()), 'employer')
  )
  OR (
    is_assisted_profile IS TRUE
    AND claimed_by_profile_id = (SELECT auth.uid())
    AND public.is_active_profile((SELECT auth.uid()), 'worker')
  )
  OR public.is_admin((SELECT auth.uid()))
);

COMMIT;
