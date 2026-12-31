-- Weekly import of NEW kelimeh.org products as hidden drafts (active = false). See supabase/functions/import-kelimeh.
create extension if not exists pg_net;
create extension if not exists pg_cron;

-- Partner products already handled (imported, or deleted by the shop on purpose): never imported again.
-- Baseline 2026-12-31: every product on the partner sitemap that day (934), so the 124 books removed from the shop stay out.
create table if not exists public.kelimeh_seen (slug text primary key, seen_at timestamptz not null default now());
alter table public.kelimeh_seen enable row level security;
insert into public.kelimeh_seen (slug) select slug from public.products on conflict do nothing;

-- A short-lived import token, then one call of the edge function in "new only" mode (25 books per call).
create or replace function public.run_kelimeh_import() returns bigint
language plpgsql security definer set search_path = public, extensions as $$
declare t text := encode(extensions.gen_random_bytes(24), 'hex');
begin
  insert into public.import_tokens (token, expires_at) values (t, now() + interval '20 minutes');
  return net.http_post(
    url := 'https://inprtbtaeqcxrwsegzoi.supabase.co/functions/v1/import-kelimeh',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-import-token', t),
    body := jsonb_build_object('newOnly', true, 'limit', 25),
    timeout_milliseconds := 150000
  );
end $$;
revoke all on function public.run_kelimeh_import() from public, anon, authenticated;

-- Every Monday 05:00–05:30 UTC, four calls (up to 100 new books a week).
select cron.schedule('kelimeh-weekly-' || n, (n * 10) || ' 5 * * 1', 'select public.run_kelimeh_import()')
from generate_series(0, 3) n;
