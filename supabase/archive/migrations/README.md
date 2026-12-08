# Archived historical migrations

These original migration files are preserved for audit/history only. They were not applied to the connected production database and are intentionally kept outside `supabase/migrations` so a future `supabase db push` cannot execute their legacy worker-column and approximate-centroid logic. Use the current forward migration in `supabase/migrations` for the corrected worker directory.
