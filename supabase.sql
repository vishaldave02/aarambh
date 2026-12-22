-- Aarambh 2027: one table, private per user. Paste into Supabase > SQL Editor > Run.
create table if not exists public.kv (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key text not null,
  value jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.kv enable row level security;

drop policy if exists "own rows read"   on public.kv;
drop policy if exists "own rows insert" on public.kv;
drop policy if exists "own rows update" on public.kv;
drop policy if exists "own rows delete" on public.kv;

create policy "own rows read"   on public.kv for select using (auth.uid() = user_id);
create policy "own rows insert" on public.kv for insert with check (auth.uid() = user_id);
create policy "own rows update" on public.kv for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own rows delete" on public.kv for delete using (auth.uid() = user_id);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists kv_touch on public.kv;
create trigger kv_touch before update on public.kv for each row execute function public.touch_updated_at();
