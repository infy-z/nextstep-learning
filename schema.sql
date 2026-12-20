-- NextStep Learning database schema (run in Supabase SQL Editor)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text, email text, class int check (class between 6 and 12),
  role text default 'student' check (role in ('student','teacher')),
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
  student_name text not null, month text not null, amount numeric,
  paid boolean default false, note text,
  created_at timestamptz default now()
);
create table if not exists public.notices (
  id bigint generated always as identity primary key,
  title text not null, body text, created_at timestamptz default now()
);
alter table public.profiles enable row level security;
alter table public.resources enable row level security;
alter table public.progress enable row level security;
alter table public.fees enable row level security;
alter table public.notices enable row level security;
-- Signed-in students can read content/notices; teacher manages via dashboard policies added next
create policy "read resources" on public.resources for select to authenticated using (true);
create policy "read notices" on public.notices for select to authenticated using (true);
create policy "own profile" on public.profiles for all to authenticated using (auth.uid()=id) with check (auth.uid()=id);
create policy "own progress" on public.progress for all to authenticated using (auth.uid()=student_id) with check (auth.uid()=student_id);
