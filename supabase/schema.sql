create extension if not exists pgcrypto;
create table if not exists public.profiles (id uuid primary key references auth.users(id) on delete cascade, email text, accepted_disclaimer boolean default false, onboarding_complete boolean default false, created_at timestamptz default now());
create table if not exists public.treatments (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, name text not null, type text not null default 'drops', frequency text not null default 'daily', times text[] not null default '{}', reminder_enabled boolean default true, reorder_url text, supply_count int, created_at timestamptz default now(), updated_at timestamptz default now());
create table if not exists public.treatment_logs (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, treatment_id uuid references public.treatments(id) on delete cascade, logged_at timestamptz default now(), scheduled_time text, note text);
create table if not exists public.symptom_logs (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, log_date date not null, dryness int not null check (dryness between 0 and 10), redness int not null check (redness between 0 and 10), pain int not null check (pain between 0 and 10), vision_blur int not null check (vision_blur between 0 and 10), notes text, created_at timestamptz default now(), unique(user_id, log_date));
create table if not exists public.education_progress (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, education_id text not null, completed_at timestamptz default now(), unique(user_id, education_id));
alter table public.profiles enable row level security; alter table public.treatments enable row level security; alter table public.treatment_logs enable row level security; alter table public.symptom_logs enable row level security; alter table public.education_progress enable row level security;
create policy "profiles own select" on public.profiles for select using (auth.uid()=id); create policy "profiles own insert" on public.profiles for insert with check (auth.uid()=id); create policy "profiles own update" on public.profiles for update using (auth.uid()=id);
create policy "treatments own all" on public.treatments for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "logs own all" on public.treatment_logs for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "symptoms own all" on public.symptom_logs for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "education own all" on public.education_progress for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create or replace function public.handle_new_user() returns trigger as $$ begin insert into public.profiles (id,email) values (new.id,new.email) on conflict (id) do nothing; return new; end; $$ language plpgsql security definer;
drop trigger if exists on_auth_user_created on auth.users; create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

create table if not exists public.account_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text,
  status text not null default 'requested',
  created_at timestamptz not null default now()
);

alter table public.account_deletion_requests enable row level security;

create policy "Users can request own account deletion"
on public.account_deletion_requests
for insert
to authenticated
with check (auth.uid() = user_id);