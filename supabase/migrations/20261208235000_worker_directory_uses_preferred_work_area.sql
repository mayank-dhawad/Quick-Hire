-- Worker directory must expose the preferred work area, never residential details.
-- Coordinates are published only after a geocoded work-area save is recorded.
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
    CASE
      WHEN NULLIF(BTRIM(w.geocoded_address), '') IS NOT NULL
       AND NULLIF(BTRIM(p.preferred_work_location), '') IS NOT NULL
       AND w.latitude BETWEEN -90 AND 90
       AND w.longitude BETWEEN -180 AND 180
       AND NOT (w.latitude = 0 AND w.longitude = 0)
      THEN ROUND(w.latitude::numeric, 3)::double precision
      ELSE NULL::double precision
    END AS latitude,
    CASE
      WHEN NULLIF(BTRIM(w.geocoded_address), '') IS NOT NULL
       AND NULLIF(BTRIM(p.preferred_work_location), '') IS NOT NULL
       AND w.latitude BETWEEN -90 AND 90
       AND w.longitude BETWEEN -180 AND 180
       AND NOT (w.latitude = 0 AND w.longitude = 0)
      THEN ROUND(w.longitude::numeric, 3)::double precision
      ELSE NULL::double precision
    END AS longitude,
    p.experience_description
FROM public.workers w
JOIN public.profiles p ON p.id = w.id
WHERE w.is_available = true
  AND (p.account_status IS NULL OR p.account_status = 'active')
  AND p.role::text = 'worker'
  AND COALESCE(p.is_test_account, false) = false;

REVOKE ALL ON public.public_worker_directory FROM PUBLIC, anon;
GRANT SELECT ON public.public_worker_directory TO authenticated;

COMMENT ON VIEW public.public_worker_directory IS
  'Authenticated worker directory. Work-area text comes from profiles.preferred_work_location; map coordinates are exposed only when workers.geocoded_address confirms a saved geocoded work area. Residential address fields and profile coordinates are excluded.';

COMMIT;
