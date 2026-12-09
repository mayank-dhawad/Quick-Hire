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


## Follow-up verification — live catalog comparison (2026-12-09)

A second read-only pass queried the live PostgreSQL catalogs directly. It did not execute DDL, DML, migration repair, or any application writes.

### The five missing migration sources: effect evidence

The original SQL files were not recovered from the current repair branch, the four additional release/audit branches checked, or the GitHub path-history queries. Do not recreate these files from their names alone. The live schema does show the following related effects:

| Production history version | Live evidence | Classification |
|---|---|---|
| `20261123191747` job application evidence columns | `public.job_records.agreement_evidence_type` exists; no public table named `job_applications` was found | Related evidence present; exact source and full intended column set unverified |
| `20261123191816` private bank details owner RLS | `public.profile_private_details` exists with RLS and owner-only SELECT/INSERT/UPDATE policies | Core table/access pattern present; policy semantics differ from the earlier repository migration, which also allowed admins |
| `20261128195205` isolate test accounts | `profiles.is_test_account` exists; `public_worker_directory` and `public_profile_directory` are present; `public_worker_directory` excludes test accounts | Isolation effect present; exact source unavailable |
| `20261128195233` lock test account guard | `protect_test_account_flag()` and its profile trigger exist; function ACL is restricted to postgres | Guard and restricted execute ACL present |
| `20261208191248` worker directory preferred work area | `public_worker_directory` reads `profiles.preferred_work_location` and filters test accounts | View behavior present; exact source unavailable |

These are object-level observations, not proof that the missing migration files are byte-for-byte or semantically identical to the deployed changes. Preserve the live definitions as the source of truth until original SQL is recovered or a reviewed baseline is generated.

### Additional confirmed drift and migration hazards

1. **Payment authorization hardening is not fully deployed.** The live nine-argument `record_direct_payment` function validates assignment/job ownership, completed work, payment amount, payment method, UTR uniqueness, and duplicate references. However, its live body does not enforce that the caller is currently an active Employer, and it does not require a stable payment reference. The repository's `20261128140000_harden_employer_wage_authorization_and_idempotency.sql` adds those checks. Its version is absent from production migration history. This is a real security/behavior delta, not merely ledger drift.
2. **Work-completion trigger is older than the repository version.** The live `enforce_employer_work_completion()` checks that the caller owns the job (or is an admin) and requires a completion timestamp, but it does not check the caller's current Employer role/account status and has no service-role bypass. Compare the repository's replacement before designing a forward-only update.
3. **Role-boundary function differs.** The live `enforce_worker_employer_role_boundary()` has no explicit service-role bypass. The repository's `20261128130000_allow_service_role_role_boundary.sql` adds one. Do not replace this function until the trusted backend call paths and both profile-role triggers have been reviewed together.
4. **Profile identity protections are incomplete.** Production still has `profiles.id -> auth.users.id ON DELETE CASCADE`, a unique constraint on `profiles.phone_number`, and the `profiles.created_by -> auth.users.id` foreign key. The claim reconciliation migration intentionally removes/replaces these constraints to support independent assisted profiles and phone reuse. This must be treated as a data-model migration with explicit orphan, duplicate-phone, and auth-user-deletion analysis—not as a routine additive patch.
5. **Private profile policy differs from the repository baseline.** Live `profile_private_details` policies allow owner-only access. The older repository migration includes admin access in its policy predicates. Preserve the stricter live behavior unless an explicitly reviewed administrator workflow requires otherwise.
6. **Complaints schema already exists and must not be overwritten.** Live `complaints.reporter_id` and `assigned_to` reference `auth.users`; the deployed table also has status/reporter/assignment indexes. The old complaints block inside `20261117170000_add_admin_notifications_and_performance_indexes.sql` describes a different `assigned_to` type and different reporter relationship, and its policy/grant block is not equivalent to the live administrator-managed design. Do not run that file unchanged. The genuinely missing object in that file is `admin_notifications`; prepare a separate, reviewed additive migration for it.
7. **Legacy profile write grants need a dedicated column-privilege review.** Live authenticated column privileges include INSERT/UPDATE on legacy private columns such as bank fields, date of birth, and address, while SELECT privileges are restricted. Review the exact client write paths and synchronization triggers before revoking or changing any grant; do not use a blanket table-level revoke.

### Reconciliation disposition

| Work item | Disposition | Next safe action |
|---|---|---|
| Five production-only history entries | Source missing; related live effects found | Recover authoritative SQL from backups/deployment artifacts, or generate a reviewed live-schema baseline. Do not invent source migrations. |
| Profile private details | Already exists, but policy semantics differ | Keep live owner-only policy; compare all columns, grants, triggers, and RPCs before marking the repo migration superseded. |
| Complaints | Already exists with a different definition from one old migration | Preserve live schema and policies; isolate the admin-notifications DDL from the incompatible complaints block. |
| Assisted-profile claims | Genuinely absent | Treat the 697-line reconciliation migration as a separate high-risk design review; validate FK, phone uniqueness, RLS, claim-proof, and auth deletion effects using a production data inventory with no PII output. |
| Wage/payment hardening | Partially present; active-role and mandatory-reference checks absent | Prepare a minimal forward-only function/trigger replacement from the reviewed repository logic; test in the isolated CI database first. |
| Service-role role provisioning | Live role-boundary trigger lacks bypass | Review both role triggers and all service-role callers; then prepare the smallest safe replacement and privilege plan. |
| Admin notifications | Table absent | Extract only the notification table, RLS, grants, and indexes into a standalone additive migration; do not include the old complaints DDL. |
| Migration history repair | Not yet safe | Do not mark any version applied/reverted until the exact SQL effect is proven. A ledger repair is not a substitute for applying missing schema changes. |

### Recommended execution order

1. Preserve and export the live definitions of all affected tables, constraints, indexes, policies, triggers, functions, and grants into a reviewable baseline artifact (without row data or secrets).
2. Finish exact file-to-live-definition diffs for the payment, role-boundary, private-profile, complaints, and directory migrations.
3. Split incompatible mixed-purpose migrations into minimal forward-only changes on the repair branch; keep original historical files unchanged.
4. Validate the resulting ordered migration set and security regressions on the isolated GitHub CI database.
5. Produce a separate production change plan with preflight assertions, rollback/forward-fix strategy, expected locks, and post-deploy verification queries.
6. Only after explicit release authorization consider production DDL or migration-history repair.

**Current production status:** no production writes, DDL, migration applications, or migration-history repairs were performed during this follow-up.


### Payment migration preflight — aggregate-only result

A final read-only aggregate preflight against the live production tables returned:

- `public.payments` currently contains 0 rows.
- Duplicate normalized UTR groups: 0.
- Worker-wage payment rows missing a stable `payment_reference`: 0.
- `payments_transaction_ref_unique_normalized_idx`: absent.
- `trg_enforce_worker_wage_payment_insert`: absent.
- Existing work-completion trigger: present, calling the older `enforce_employer_work_completion()` definition described above.

This means the specific duplicate-UTR preflight in repository migration `20261128140000` currently has no existing payment rows to reject. It does **not** establish that the full 589-line migration is safe to run unchanged: its other function replacements, trigger dependencies, grants, indexes, and live-vs-repository differences still require review. The empty payment table also means there is no production payment history to use as an end-to-end live regression sample.

### Payment-hardening release recommendation

Treat the repository migration as the reference implementation, but do not blindly apply it. First create a narrowly scoped, forward-only candidate that:
- replaces the existing work-completion trigger function with active-employer and trusted-service-role checks;
- replaces `record_direct_payment` with active-employer and mandatory-reference checks while preserving the live nine-argument signature;
- adds the missing BEFORE INSERT wage-payment guard and normalized UTR unique index;
- preserves the existing rental-payment rejection;
- applies explicit function ACLs without changing unrelated payment, complaint, or profile policies.

Run the candidate on the isolated CI database with positive and negative tests for worker, employer, suspended/deactivated employer, administrator, trusted service-role, duplicate payment reference, mismatched assignment, incomplete work, UTR collision, and machine-rental rejection. Only after that validation should it be included in a separately reviewed production change plan.


## Final read-only production inventory — 2026-12-09

A follow-up catalog and aggregate-only data check was run after the payment preflight. No row-level personal data was selected and no production writes were executed.

### Profile and worker counts

| Metric | Live count |
|---|---:|
| Profiles | 21 |
| Assisted profiles | 0 |
| Deactivated profiles | 0 |
| Suspended profiles | 0 |
| Profiles with no phone value | 5 |
| Profiles with a creator reference | 0 |
| Worker rows | 15 |
| Profiles linked to worker rows | 15 |
| Worker rows without a profile | 0 |
| Profiles without a matching Auth user | 0 |
| Creator references without a matching Auth user | 0 |
| Duplicate non-null phone groups | 0 |

The counts show that no assisted-profile rows currently depend on the proposed identity changes, and there are no duplicate phone groups today. They do **not** eliminate the risk of changing Auth-user deletion semantics or removing the profile-to-Auth foreign key. Five profiles have no phone value; preserve these rows and do not infer that they are safe to delete or backfill.

### Current production payment and authorization state

- `public.payments` contains 0 rows.
- No duplicate normalized UTR groups were found.
- The new normalized UTR unique index and wage-payment BEFORE INSERT guard are absent.
- The live `record_direct_payment` function has the expected nine-argument signature and existing assignment/job/completion/overpayment checks, but does not require an active Employer account or a stable payment reference.
- The live `enforce_employer_work_completion()` trigger function checks job ownership/admin and completion timestamp, but not current Employer role/account status and has no trusted service-role bypass.
- The live `enforce_worker_employer_role_boundary()` trigger function has no explicit service-role bypass and remains executable by `anon` and `authenticated`. It is trigger-only; its client EXECUTE grant should be removed as part of a reviewed privilege change, not by blanket revoking unrelated functions.
- Supabase security advisor currently reports 8 SECURITY DEFINER functions executable by authenticated users, leaked-password protection disabled, 28 RLS policies with per-row auth-function evaluation, and 2 multiple-permissive-policy findings. Each SECURITY DEFINER function requires caller/authorization review before changing grants.

### Release disposition

| Area | Current disposition |
|---|---|
| Frontend/application code | CI passed on code commit `87d46b3d02fb018c9ef465d5ea5b2396cef8b0bb` |
| Full repository migration chain | Isolated CI rebuild and all database integrity/security steps passed on that code commit |
| Latest PR-head documentation commit | Preview deployment READY; docs-only commit `417961e19109e5e772e4a6a6902113977827d65d` |
| Assisted-profile production migration | Not approved for production; requires full identity/FK/Auth deletion and RLS review |
| Payment hardening | Candidate migration passed isolated CI, but exact live function/ACL/dependency diff and forward-only release plan remain required |
| Missing migration source recovery | Five original sources remain unavailable; do not fabricate or mark applied |
| Production migration ledger repair | Not safe until every version is matched to exact live object definitions |
| Production deployment | Hold until the database plan is reviewed and the intended branch/deployment impact is confirmed |

### Required order to finish release safely

1. Export a no-row-data schema baseline for all affected objects (tables, constraints, indexes, views, triggers, functions, policies, grants) and retain a recoverable production backup/PITR point.
2. Recover the five missing historical migration SQL files from authoritative deployment artifacts/backups. If recovery is impossible, preserve them as explicitly unreconstructed history and do not invent equivalent migration text.
3. Prepare separate forward-only production migrations: (a) role-boundary/service-role function and trigger ACL correction; (b) wage-payment authorization, mandatory payment reference, insert guard, normalized UTR uniqueness and explicit RPC grants; (c) assisted-profile identity/claim schema and Auth deletion/anonymization semantics; (d) admin-notifications-only schema. Do not run the old mixed complaints migration unchanged.
4. For each migration, document preflight assertions, exact object diffs, lock/availability impact, post-deploy checks, and forward-fix/restore strategy. Test the complete sequence against the isolated CI rebuild and security/integrity suite. The CI database is not production and does not replace a production-like rehearsal.
5. Apply changes only in dependency order after explicit production release authorization. Do not run a blind `supabase db push`, do not mark missing versions applied merely to silence drift, and do not deploy code that depends on an unapplied schema.
6. After schema verification, release the tested application commit through the intended production branch, verify the Vercel production deployment and custom-domain alias, then run authenticated worker/employer/admin smoke tests using controlled test accounts. Never use real user accounts for destructive smoke tests.

**Audit boundary:** This update is documentation of read-only observations. It does not authorize or perform production DDL, DML, migration-history repair, Auth setting changes, or Vercel production promotion.
