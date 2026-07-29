-- Run this once in the Supabase SQL Editor (Project → SQL Editor → New query → Run)

create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  name text not null,
  program jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = user_id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = user_id);

-- Lets the login screen resolve "username" -> email before calling
-- supabase.auth.signInWithPassword, without exposing the auth.users table.
create or replace function public.get_email_for_username(lookup_username text)
returns text
language sql
security definer
set search_path = public
as $$
  select au.email
  from auth.users au
  join public.profiles p on p.user_id = au.id
  where p.username = lookup_username
  limit 1;
$$;

grant execute on function public.get_email_for_username(text) to anon, authenticated;
