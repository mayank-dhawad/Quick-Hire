-- Keep the worker/employer role-boundary trigger internal to PostgreSQL.
-- Trigger execution does not require client roles to hold EXECUTE on the function.
BEGIN;

REVOKE ALL PRIVILEGES ON FUNCTION public.enforce_worker_employer_role_boundary()
  FROM PUBLIC, anon, authenticated;

COMMIT;
