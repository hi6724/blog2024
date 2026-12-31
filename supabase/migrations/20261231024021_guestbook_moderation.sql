-- Preserve all entries. The owner can approve pending entries from Supabase Table Editor.
alter table public.guestbook add column if not exists approved boolean not null default false;
update public.guestbook set approved = true where created_at < '2025-11-29T00:00:00Z';
-- Disable legacy password authentication at the database level too, even on rollback.
update public.guestbook set password_hash = 'disabled:' || gen_random_uuid()::text where notion_page_id is not null;
create index if not exists guestbook_approved_order_idx on public.guestbook (created_at desc, id asc) where approved;
-- Fixed-window server-side rate limit. Store only a keyed hash of the client address.
create table if not exists public.guestbook_rate_limit (
  client_hash text not null,
  window_start timestamptz not null,
  hits integer not null default 1,
  primary key(client_hash, window_start)
);
alter table public.guestbook_rate_limit enable row level security;
revoke all on public.guestbook_rate_limit from public, anon, authenticated;
grant select, insert, update, delete on public.guestbook_rate_limit to service_role;
create or replace function public.take_guestbook_slot(client_key text) returns boolean
language plpgsql security invoker set search_path = '' as $$
declare
  bucket timestamptz := date_bin(interval '10 minutes', now(), timestamptz '2000-01-01');
  n integer;
begin
  delete from public.guestbook_rate_limit where window_start < now() - interval '1 hour';
  insert into public.guestbook_rate_limit(client_hash,window_start,hits) values(client_key,bucket,1)
  on conflict(client_hash,window_start) do update set hits = public.guestbook_rate_limit.hits + 1
  returning hits into n;
  return n <= 5;
end;
$$;
revoke all on function public.take_guestbook_slot(text) from public, anon, authenticated;
grant execute on function public.take_guestbook_slot(text) to service_role;
