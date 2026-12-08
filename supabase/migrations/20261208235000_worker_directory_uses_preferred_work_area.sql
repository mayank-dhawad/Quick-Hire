-- Keep worker discovery work-area text separate from residential profile fields.
-- Map coordinates are sourced only from workers.latitude/longitude.
BEGIN;

CREATE OR REPLACE VIEW public.public_worker_directory
WITH (security_invoker = true)
AS
SELECT
    w.id,
    p.full_name,
    w.category,
    w.skills,
    w.experience_years,
    p.daily_wage,
    w.average_rating,
    w.is_available,
    NULLIF(BTRIM(p.preferred_work_location), '') AS location,
    NULL::text AS village,
    NULL::text AS city,
    NULL::text AS district,
    NULL::text AS state,
    p.is_assisted_profile,
    ROUND(w.latitude::numeric, 3)::double precision AS latitude,
    ROUND(w.longitude::numeric, 3)::double precision AS longitude
FROM public.workers w
JOIN public.profiles p ON p.id = w.id
WHERE w.is_available = true
  AND (p.account_status IS NULL OR p.account_status = 'active')
  AND p.role::text = 'worker'
  AND COALESCE(p.is_test_account, false) = false;

REVOKE ALL ON public.public_worker_directory FROM PUBLIC, anon;
GRANT SELECT ON public.public_worker_directory TO authenticated;

COMMENT ON VIEW public.public_worker_directory IS
  'Authenticated worker directory. Work-area text comes from profiles.preferred_work_location; map coordinates come only from workers.latitude/longitude. Residential address fields are excluded.';

COMMIT;
