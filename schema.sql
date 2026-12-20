-- NextStep Learning database schema (run in Supabase SQL Editor)
-- Safe to re-run: tables use IF NOT EXISTS, policies are dropped first.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text, email text, class int check (class between 6 and 12),
  role text default 'student' check (role in ('student','teacher')), school text,
  created_at timestamptz default now()
);
create table if not exists public.resources (
  id bigint generated always as identity primary key,
  class int not null, subject text not null, chapter text,
  type text check (type in ('book','notes','test','video')),
  title text not null, url text not null,
  created_at timestamptz default now()
);
create table if not exists public.progress (
  student_id uuid references public.profiles(id) on delete cascade,
  class int, subject text, chapter text, done boolean default false,
  primary key (student_id, class, subject, chapter)
);
create table if not exists public.fees (
  id bigint generated always as identity primary key,
  student_name text not null, student_email text, month text not null, amount numeric,
  paid boolean default false, note text,
  created_at timestamptz default now()
);
create table if not exists public.notices (
  id bigint generated always as identity primary key,
  title text not null, body text, created_at timestamptz default now()
);
-- Extra content sections Md asked for (safe to re-run)
alter table public.resources drop constraint if exists resources_type_check;
alter table public.resources add constraint resources_type_check
  check (type in ('book','notes','extra_notes','test','extra_paper','previous_test','handwritten','video'));

alter table public.profiles enable row level security;
alter table public.resources enable row level security;
alter table public.progress enable row level security;
alter table public.fees enable row level security;
alter table public.notices enable row level security;

-- Teacher check without RLS recursion on profiles
create or replace function public.is_teacher()
returns boolean language sql security definer set search_path = public stable as
$$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'teacher') $$;

-- A student must never promote themselves: they may edit name/class only.
revoke update on public.profiles from authenticated;
grant update (name, class, school) on public.profiles to authenticated;

drop policy if exists "read resources" on public.resources;
drop policy if exists "teacher writes resources" on public.resources;
drop policy if exists "read notices" on public.notices;
drop policy if exists "teacher writes notices" on public.notices;
drop policy if exists "own profile" on public.profiles;
drop policy if exists "read own or teacher profile" on public.profiles;
drop policy if exists "create own student profile" on public.profiles;
drop policy if exists "update own profile" on public.profiles;
drop policy if exists "own progress" on public.progress;
drop policy if exists "teacher reads progress" on public.progress;
drop policy if exists "teacher only fees" on public.fees;
drop policy if exists "teacher manages fees" on public.fees;
drop policy if exists "student reads own fees" on public.fees;

-- Content: signed-in students read, only the teacher publishes
create policy "read resources" on public.resources
  for select to authenticated using (true);
create policy "teacher writes resources" on public.resources
  for all to authenticated using (public.is_teacher()) with check (public.is_teacher());
create policy "read notices" on public.notices
  for select to authenticated using (true);
create policy "teacher writes notices" on public.notices
  for all to authenticated using (public.is_teacher()) with check (public.is_teacher());

-- Profiles: own row only (teacher can see all); new profiles are students
create policy "read own or teacher profile" on public.profiles
  for select to authenticated using (auth.uid() = id or public.is_teacher());
create policy "create own student profile" on public.profiles
  for insert to authenticated with check (auth.uid() = id and role = 'student');
create policy "update own profile" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Progress: students own theirs, teacher can read all
create policy "own progress" on public.progress
  for all to authenticated using (auth.uid() = student_id) with check (auth.uid() = student_id);
create policy "teacher reads progress" on public.progress
  for select to authenticated using (public.is_teacher());

-- Fees: teacher manages all; student reads ONLY rows linked to their Gmail
create policy "teacher manages fees" on public.fees
  for all to authenticated using (public.is_teacher()) with check (public.is_teacher());
create policy "student reads own fees" on public.fees
  for select to authenticated
  using (student_email is not null
         and lower(student_email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- After running this once: sign in as Md, then in the SQL editor promote
-- that one account by its auth id (never by the profile email column,
-- which a student could copy):
-- update public.profiles set role = 'teacher'
-- where id = (select id from auth.users where email = 'YOUR_EMAIL');
