-- NextStep v0.8.0 migration: real Progress + Fees. Safe to re-run.
-- Run once in Supabase SQL Editor (project nextstep-learning).
-- Progress table already exists with own-row RLS; this adds fee linking:
-- a student sees ONLY fee rows whose student_email = their login Gmail.
-- Teacher sees/manages all fees. Nobody else can read fees.

alter table public.profiles add column if not exists school text;
grant update (name, class, school) on public.profiles to authenticated;

alter table public.fees add column if not exists student_email text;
create index if not exists fees_student_email_idx
  on public.fees (lower(student_email));

alter table public.resources drop constraint if exists resources_type_check;
alter table public.resources add constraint resources_type_check
  check (type in ('book','notes','extra_notes','test','extra_paper',
                  'previous_test','handwritten','video'));

alter table public.progress enable row level security;
alter table public.fees enable row level security;

drop policy if exists "own progress" on public.progress;
drop policy if exists "teacher reads progress" on public.progress;
create policy "own progress" on public.progress
  for all to authenticated
  using (auth.uid() = student_id) with check (auth.uid() = student_id);
create policy "teacher reads progress" on public.progress
  for select to authenticated using (public.is_teacher());

drop policy if exists "teacher only fees" on public.fees;
drop policy if exists "teacher manages fees" on public.fees;
drop policy if exists "student reads own fees" on public.fees;
create policy "teacher manages fees" on public.fees
  for all to authenticated
  using (public.is_teacher()) with check (public.is_teacher());
create policy "student reads own fees" on public.fees
  for select to authenticated
  using (student_email is not null
         and lower(student_email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- Placeholders Md asked for (amounts left null = editable in teacher UI,
-- never invented). Inserted only if not already present.
insert into public.fees (student_name, month, amount, paid, note)
select v.student_name, v.month, null, false, v.note
from (values ('Adil','November',null),
             ('Samar','November',null),
             ('Asif','October','via Adil')) as v(student_name, month, note)
where not exists (select 1 from public.fees f
                  where f.student_name = v.student_name and f.month = v.month);

select student_name, month, amount, paid, note, student_email
from public.fees order by created_at;
