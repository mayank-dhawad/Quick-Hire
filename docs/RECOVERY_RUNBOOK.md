# QuickHire recovery runbook

**Purpose:** Make it straightforward to bring QuickHire back after a long period of inactivity, without changing its current GitHub + Vercel + Supabase architecture.

**Current production Supabase project:** `lskkanszwfonjxyhuojr`  
**Production website:** https://quick-hire-khaki.vercel.app  
**Last database reconciliation audit:** 2026-12-09  
**Safety boundary:** This runbook does not authorize production migrations, migration-history repairs, or deployments.

## 1. If the website is unavailable after a long break

1. Open the Supabase dashboard and select the QuickHire project.
2. If the project is paused, use **Restore/Resume project** in the project settings/dashboard and wait until its status is healthy.
3. Do not create a replacement project just because the existing one is paused.
4. Open the production website and test a read-only page first.
5. Test sign-in with a controlled test account, then check the worker and employer workflows.
6. If the project is already active but requests fail, inspect Supabase project health/logs and Vercel deployment status before changing data or schema.

A paused Free project can be resumed; resuming is different from restoring a deleted project. Do not assume a project can be recovered indefinitely: Supabase's Free-plan restore window is limited (check the current dashboard/documentation before relying on it).

## 2. Keep the source code recoverable

- Keep the GitHub repository as the source of truth for application code and SQL migration files.
- Keep the production-connected branch and the open repair PR clearly identified. Do not assume `main` is the production branch.
- Before making changes, record the current production deployment URL, Git commit SHA, and Supabase project reference.
- Never commit `.env` files, service-role keys, database passwords, or other secrets.
- Vercel deployments are useful rollback points for frontend code, but they are not database backups.

## 3. Make a manual database export (Docker / PostgreSQL 17)

Use a trusted PostgreSQL 17 command-line client (the official `postgres:17` Docker image provides `pg_dump` and `pg_restore`). Obtain the database connection details from the Supabase dashboard. Treat the database password and connection string as secrets.

The verified Windows PowerShell workflow used a Docker container and Supabase's Session Pooler (port 5432):

```powershell
docker run --rm -it `
  -v "${HOME}\QuickHireBackups:/backups" `
  -e PGSSLMODE=require `
  postgres:17 `
  pg_dump -h YOUR_SUPABASE_POOLER_HOST `
  -p 5432 `
  -U YOUR_SUPABASE_DATABASE_USER `
  -d postgres `
  -W `
  --format=custom `
  --no-owner `
  --no-acl `
  --schema=public `
  -f /backups/quickhire-public-YYYYMMDD.dump
```

Enter the database password only at the interactive prompt. Do not put it in the command, a script, chat, GitHub, or screenshots.

Keep the dump outside the repository, in at least two secure locations. Record the date, project reference, and tool version. Never commit the dump or credentials to Git.

**Important limitation:** This is a public-schema backup, not a complete Supabase disaster-recovery image. It does not back up managed Auth users/settings, Storage object bytes, all Supabase-managed configuration, or necessarily every platform-level setting. It must not be described as a complete backup.

For a more complete recovery set, separately document/export what Supabase supports for:
- Auth configuration: providers, redirect URLs, email/phone settings, templates, and other project Auth settings.
- Auth users: use a supported export/recovery procedure and verify whether credentials/password hashes can actually be restored; do not assume a CSV of user details recreates accounts or passwords.
- Storage: retain the actual object files separately from database metadata, and record bucket names and access policies.
- Edge Functions and secrets: keep function source in Git and securely record/reconfigure secrets outside Git.
- Project settings and external integrations: record the settings needed to recreate the service.

If a supported export path is not available for a category, mark that category as **not independently backed up** rather than implying the SQL dump covers it.

## 4. Verify that a backup is usable

A backup is not verified merely because a file exists.

- Confirm the dump command exits successfully and the file is non-empty.
- Record a SHA-256 checksum and store it with the backup.
- Run `pg_restore --list` to verify the archive can be read.
- Periodically restore the dump into a separate disposable PostgreSQL/Supabase test environment (never over production).
- Check expected tables, row counts, indexes, functions, triggers, and RLS policies after restore.
- Keep a dated verification note with the restore result and any exclusions.

Do not test restoration against the live production database.

### 4.1 Verified QuickHire public-schema backup — 2026-12-13

**Result:** The custom-format dump was readable and was restored into a disposable local Docker PostgreSQL 17 container. All 17 application tables were present after restore. The test did not connect to or write to the live production database.

**Backup artifact (kept outside Git):**
- Local path: `C:\Users\dhawa\QuickHireBackups\quickhire-public-20261213.dump`
- A second copy was placed in a separate safe location by the project owner.
- SHA-256: `0C41FA4313D3F04B5F615AC67A7310E2CC909707BD9EC9503B77C3F7F537CE30`
- Dump format: PostgreSQL custom archive; exported `public` schema only.
- Local Docker PostgreSQL image/tool: PostgreSQL 17 (local `pg_dump/pg_restore` tool reported 17.12; production server had been observed as PostgreSQL 17.11).

**Restore verification:**
- `pg_restore --list` successfully read the archive.
- The disposable restore database contained all 17 expected public tables: `admin_audit_logs`, `admin_users`, `complaints`, `equipment`, `job_records`, `jobs`, `notifications`, `payment_audit_events`, `payments`, `phone_otps`, `profile_private_details`, `profiles`, `rental_records`, `reviews`, `worker_contact_logs`, `worker_contact_rate_limits`, and `workers`.
- Verified sample row counts: `profiles` 21; `workers` 15; `jobs` 11; `job_records` 8; `payments` 0; `reviews` 0.
- A catalog query returned 31 public-schema foreign-key constraints, all with `convalidated = true`.
- The restored `profiles` and `workers` counts matched the 2026-12-09 production inventory.

**Important test caveat:** A vanilla PostgreSQL container does not include Supabase's managed Auth schema, roles, or helper functions. The first restore attempt therefore reported errors. For the local-only test, minimal placeholder roles, an `auth` schema, an `auth.users(id)` table, an `auth.uid()` helper, and the `extensions.uuid-ossp` extension were created. Placeholder Auth IDs were inserted to satisfy restored foreign-key references, and the two remaining Auth foreign keys were then created and validated. These are test scaffolding only; they are not real Supabase Auth accounts and do not prove Auth recovery. The result should be described as a **successful public-schema restore and relational-integrity test with local Auth placeholders**, not as a clean native Supabase restore or a full disaster-recovery test.

The disposable container used for this test was named `quickhire-restore-check`. Keep it until the verification has been documented and any desired additional checks are complete; it can then be removed with `docker rm -f quickhire-restore-check`. Do not remove the backup copies.

## 5. Production database warning for this project

The 2026-12-09 read-only reconciliation found substantial migration-history drift: 47 repository migration files versus 22 production-recorded versions, with 5 production-recorded versions whose original SQL files were not recovered. Some schema objects exist despite missing migration records, and some application features are absent in production.

Therefore:
- **Never run `supabase db push` blindly against production.**
- Never fabricate the five missing historical migrations from their names.
- Never mark a migration as applied just to clear a drift warning.
- Before any production schema change, compare the exact migration SQL with live definitions, test the ordered changes on the isolated CI database, prepare preflight/postflight checks, and obtain explicit release approval.
- The isolated CI database is not a production backup or production-like rehearsal.

See [PRODUCTION_DATABASE_RECONCILIATION.md](./PRODUCTION_DATABASE_RECONCILIATION.md) for the audited drift and required reconciliation sequence.

## 6. Return-to-project checklist

- [ ] Supabase project is active and healthy.
- [ ] Correct Supabase project reference and Vercel environment variables are confirmed.
- [ ] Latest GitHub production-connected branch and deployed commit are identified.
- [ ] Latest Vercel production deployment is Ready.
- [ ] A recent database export exists and its exclusions are understood.
- [ ] Auth, Storage, Edge Function source/secrets, and project settings recovery status is documented.
- [ ] Sign-in works with controlled test accounts.
- [ ] Worker profile read/update and employer job workflows pass smoke tests.
- [ ] No production migration is applied without a separate reviewed release plan and explicit approval.

## 7. What this runbook does not do

It does not keep a Free project awake, automate resumption, create a managed Supabase backup, guarantee recovery of Auth credentials, or authorize production database changes. It is a manual recovery guide for the existing architecture.
