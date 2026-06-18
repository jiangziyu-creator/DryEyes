create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  accepted_disclaimer boolean default false,
  accepted_disclaimer_at timestamptz,
  onboarding_complete boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists public.treatments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  type text not null default 'drops',
  frequency text not null default 'daily',
  times text[] not null default '{}',
  custom_times text[] not null default '{}',
  reminder_enabled boolean default true,
  reorder_url text,
  supply_count int,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists public.treatment_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  treatment_id uuid references public.treatments(id) on delete cascade,
  logged_at timestamptz default now(),
  log_date date not null,
  scheduled_time text,
  note text,
  created_at timestamptz default now(),
  unique(user_id, treatment_id, log_date)
);
create table if not exists public.symptom_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  log_date date not null,
  dryness int not null check (dryness between 0 and 10),
  burning int not null check (burning between 0 and 10),
  redness int not null check (redness between 0 and 10),
  light_sensitivity int not null check (light_sensitivity between 0 and 10),
  blurry_vision int not null check (blurry_vision between 0 and 10),
  notes text,
  created_at timestamptz default now(),
  unique(user_id, log_date)
);
create table if not exists public.education_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  education_id text not null,
  completed_at timestamptz default now(),
  unique(user_id, education_id)
);
alter table public.profiles enable row level security;
alter table public.treatments enable row level security;
alter table public.treatment_logs enable row level security;
alter table public.symptom_logs enable row level security;
alter table public.education_progress enable row level security;
create policy "profiles own select" on public.profiles for select using (auth.uid()=id);
create policy "profiles own insert" on public.profiles for insert with check (auth.uid()=id);
create policy "profiles own update" on public.profiles for update using (auth.uid()=id);
create policy "treatments own all" on public.treatments for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "logs own all" on public.treatment_logs for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "symptoms own all" on public.symptom_logs for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "education own all" on public.education_progress for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "support messages own all" on public.support_messages for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "in app notifications own select" on public.in_app_notifications for select using (auth.uid()=user_id);
create or replace function public.handle_new_user() returns trigger as $$ begin insert into public.profiles (id,email) values (new.id,new.email) on conflict (id) do nothing; return new; end; $$ language plpgsql security definer;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

create table if not exists public.support_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  account_email text,
  reply_email text,
  name text,
  topic text,
  type text not null,
  user_message text not null,
  admin_reply text,
  admin_replied_at timestamptz,
  user_reply text,
  user_replied_at timestamptz,
  status text not null default 'open',
  user_seen_reply boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.in_app_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  related_message_id uuid references public.support_messages(id) on delete cascade,
  message text,
  seen boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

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
