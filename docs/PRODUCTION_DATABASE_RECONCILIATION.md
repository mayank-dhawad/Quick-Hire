# QuickHire production database reconciliation

**Audit date:** 2026-12-09  
**Scope:** Read-only inspection of the connected QuickHire production Supabase project.  
**Project:** `lskkanszwfonjxyhuojr` (Postgres 17.11, `ap-south-1`)  
**Safety:** No production SQL writes, migration applications, migration repairs, or data changes were performed. The CI database is an isolated local test database, not a staging environment.

## Executive result

The production migration history and repository migration directory are not aligned:

- Repository contains **47** migration SQL files.
- Production records **22** applied migration versions.
- **17** versions overlap.
- **30** repository migration files are not recorded in production history.
- **5** production-recorded versions have no corresponding migration file in the current repository or path history.

This is not a situation where it is safe to run `db push` blindly. The schema contains some objects from migrations not recorded in history, while other features expected by the current app are genuinely absent.

## Production-recorded versions missing from the repository

| Version | Production history name |
|---|---|
| `20261123191747` | `quickhire_job_application_evidence_columns` |
| `20261123191816` | `quickhire_private_bank_details_owner_rls` |
| `20261128195205` | `isolate_quickhire_test_accounts` |
| `20261128195233` | `lock_test_account_guard_function` |
| `20261208191248` | `worker_directory_uses_preferred_work_area` |

A GitHub path-history lookup did not recover source files for these five names. The current database does show related objects for several of them (see below), but their original SQL must not be guessed or recreated from names alone.

## Repository migrations not recorded in production history

The following 30 files exist on the repair branch but are absent from the production migration history. Their effects must be classified as already present, intentionally not released, superseded, or genuinely missing before any migration is applied.

```text
20260830095418_create_quickhire_interest.sql
20261018220000_foundation_schema_bootstrap.sql
20261019000000_add_account_status_to_profiles.sql
20261019120000_ensure_unicode_and_location.sql
20261019130000_unified_base_schema.sql
20261019140000_create_phone_otps.sql
20261022160000_expand_profiles_and_workers_schema.sql
20261023130000_audit_and_rls_security_fix.sql
20261024010000_add_emergency_contacts_to_profiles.sql
20261024020000_deprecate_phone_otps_and_secure_phone_auth.sql
20261024040000_single_admin_dual_auth_security.sql
20261025200000_admin_authentication_upgrade.sql
20261025230000_platform_content_and_security_hardening.sql
20261026000000_fix_worker_profile_location_and_permissions.sql
20261026120000_worker_ratings_and_rehire_history.sql
20261027000000_add_worker_geocoding_and_nearby_search.sql
20261108100000_create_profile_private_details.sql
20261108110000_assisted_worker_claim_and_history.sql
20261108130000_fix_verify_profile_private_parity_authorization.sql
20261117170000_add_admin_notifications_and_performance_indexes.sql
20261119233000_secure_worker_contact_option3.sql
20261124100000_assisted_worker_claim_schema_reconciliation.sql
20261124100500_repair_claimed_worker_history_rls.sql
20261124101000_admin_profile_settlement_status_rpc.sql
20261124101500_validate_job_record_worker_profile.sql
20261125090000_revoke_trigger_function_client_execute.sql
20261125100000_revoke_trigger_only_function_client_execute.sql
20261128130000_allow_service_role_role_boundary.sql
20261128140000_harden_employer_wage_authorization_and_idempotency.sql
20261209111500_restore_self_reactivation_and_assisted_profile_guards.sql
```

## Confirmed production schema observations

### Present

- `public.profile_private_details` exists and has RLS enabled.
- `public.complaints` exists.
- `public.public_worker_directory` exists. Its current definition uses `profiles.preferred_work_location` and filters out test accounts.
- `profiles.is_assisted_profile`, `profiles.created_by`, `profiles.is_test_account`, and `profiles.preferred_work_location` exist.
- `job_records.agreement_evidence_type` exists.
- The `record_direct_payment` RPC has the nine-argument signature including `p_idempotency_key`; its live definition rejects direct machine-rental settlement and enforces employer/completed-assignment checks.
- The test-account guard trigger exists. Its trigger function is not executable by `anon` or `authenticated`.

### Absent

- `profiles.claimed_by_profile_id`.
- `public.assisted_profile_claim_secrets`.
- `public.assisted_profile_claims`.
- `get_claimed_profile_ids(uuid)`.
- `get_claimable_assisted_profiles()`.
- `claim_assisted_worker_profile(uuid,text,text)`.
- `set_assisted_profile_claim_secret(uuid,text)`.
- `protect_profile_identity_fields()`.
- `public.admin_notifications`.

The app's worker-history component calls the assisted-profile claim RPCs but catches failures and falls back to the current profile. Consequently, the screen can still load while claim-based historical continuity is unavailable in production.

### Identity constraints still present

Production currently has:

- `profiles_id_fkey` referencing `auth.users(id)` with `ON DELETE CASCADE`.
- `profiles_created_by_fkey` referencing `auth.users(id)`.
- A unique constraint on `profiles.phone_number`.

The production-compatible `20261124100000_assisted_worker_claim_schema_reconciliation.sql` explicitly drops these constraints as part of a larger assisted-profile design. It also changes profile/worker fields, triggers, functions, and RLS policies. This is a high-impact identity and authorization migration, not a simple additive table creation. It must receive a full line-by-line review and data-impact assessment before approval.

### Trigger-function privilege gap

Read-only privilege checks found:

- `protect_profile_admin_role()` is not executable by `anon` or `authenticated`.
- `protect_test_account_flag()` is not executable by `anon` or `authenticated`.
- `enforce_worker_employer_role_boundary()` **is executable by both `anon` and `authenticated`**. It is a trigger function, and its live definition also differs from the repository's service-role-aware version: the live function has no explicit service-role bypass.

The repo-only migrations `20261128130000_allow_service_role_role_boundary.sql` and related trigger privilege hardening need careful reconciliation with the live function definitions and grants. Do not blanket-revoke or replace security-definer functions without checking their callers and trigger dependencies.

## Migration-specific release notes

1. `20261108100000_create_profile_private_details.sql`: the table and RLS are already present despite the migration not being recorded. Do not re-run blindly.
2. `20261108110000_assisted_worker_claim_and_history.sql`: the claim objects are absent. The later production-compatible reconciliation migration is the relevant candidate for review; the original migration has older constraint and auth-user deletion behavior.
3. `20261117170000_add_admin_notifications_and_performance_indexes.sql`: `admin_notifications` is absent, while `complaints` already exists. Inspect current complaint policies and indexes before deciding how to split or adapt this migration.
4. `20261124100000_assisted_worker_claim_schema_reconciliation.sql`: claim schema and RPCs are absent; identity constraints it intends to change are still present. Treat as high-impact and review its full DDL/RLS/trigger sequence.
5. `20261124100500_repair_claimed_worker_history_rls.sql`: depends on the claim ownership column and helper RPC, both absent.
6. `20261128130000_allow_service_role_role_boundary.sql`: live role-boundary function differs from the branch version and lacks its service-role exception.
7. `20261128140000_harden_employer_wage_authorization_and_idempotency.sql`: the live payment function has the matching signature and major authorization guards, but its complete body and grants still need a formal file-to-database diff.
8. `20261209111500_restore_self_reactivation_and_assisted_profile_guards.sql`: depends on `protect_profile_identity_fields()` and claim metadata that are currently absent; it is not independently deployable.

## Required reconciliation sequence

1. Recover or reconstruct the five missing production migration sources from authoritative Git history/backups or from reviewed live object definitions. Do not invent SQL from migration names.
2. For each of the 30 repository-only migrations, compare its full SQL with live tables, columns, constraints, indexes, functions, triggers, grants, and RLS policies. Mark an item as already present only when the actual live definition matches.
3. Separate true missing feature work (assisted-profile claims and admin notifications) from migration-history bookkeeping.
4. Review high-impact identity and role-boundary migrations in dependency order, including data impact, FK behavior, auth-user deletion, security-definer ownership/search paths, trigger-only function grants, and RLS.
5. Validate the final ordered migration set against the isolated CI database and its full security/integrity tests.
6. Only after a reviewed plan and explicit release approval should any production migration-history repair or schema migration be considered. Never use a blind `db push` as the reconciliation mechanism.

## Supabase CLI v3 caution

The current Supabase CLI v3 workflow is local by default. Hosted commands require an explicit `--remote` target, and hosted mutations require explicit confirmation (including `--yes` in non-interactive runs). Any future CLI procedure must pin/verify the CLI version and explicitly name the intended production target. No such command has been run as part of this audit.

## Audit boundary

This document records read-only observations as of the audit date. It does not authorize a production migration, migration repair, deployment, or data change.
