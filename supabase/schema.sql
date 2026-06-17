-- CharismaXT Supabase Schema
-- Run this in your Supabase SQL Editor

-- Profiles
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade unique not null,
  name text not null default 'Athlete',
  gender text check (gender in ('man', 'woman', 'prefer_not_to_say')) default 'prefer_not_to_say',
  goals text[] default '{}',
  age integer default 25,
  height_cm numeric default 175,
  weight_kg numeric default 75,
  target_weight_kg numeric default 70,
  activity_level text default 'moderately_active',
  experience text check (experience in ('beginner', 'intermediate', 'advanced')) default 'beginner',
  avatar_url text,
  charisma_score integer default 0,
  streak integer default 0,
  onboarding_done boolean default false,
  created_at timestamptz default now()
);

-- Scans
create table if not exists scans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  photo_url text,
  total_score integer not null,
  jawline integer default 0,
  leanness integer default 0,
  symmetry integer default 0,
  vibe integer default 0,
  tips jsonb default '[]',
  created_at timestamptz default now()
);

-- Exercises
create table if not exists exercises (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  muscle_groups text[] default '{}',
  sets integer default 3,
  reps integer default 10,
  rest_sec integer default 60,
  description text default '',
  gif_placeholder_url text,
  created_at timestamptz default now()
);

-- Workout Plans
create table if not exists workout_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  goal text not null,
  level text not null,
  schedule jsonb default '[]',
  created_at timestamptz default now()
);

-- Workout Logs
create table if not exists workout_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  plan_id uuid references workout_plans(id) on delete set null,
  date date not null default current_date,
  exercises_completed jsonb default '[]',
  duration_min integer default 0,
  completed_at timestamptz default now()
);

-- Meals
create table if not exists meals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  calories numeric not null default 0,
  protein_g numeric default 0,
  carbs_g numeric default 0,
  fat_g numeric default 0,
  logged_at timestamptz default now()
);

-- Daily Logs
create table if not exists daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  date date not null default current_date,
  total_cal numeric default 0,
  protein_g numeric default 0,
  carbs_g numeric default 0,
  fat_g numeric default 0,
  water_ml numeric default 0,
  unique(user_id, date)
);

-- AI Provider Settings
create table if not exists ai_provider_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade unique not null,
  provider text check (provider in ('groq', 'openai', 'anthropic')) default 'groq',
  model_name text default 'llama3-70b-8192',
  updated_at timestamptz default now()
);

-- Row Level Security
alter table profiles enable row level security;
alter table scans enable row level security;
alter table workout_plans enable row level security;
alter table workout_logs enable row level security;
alter table meals enable row level security;
alter table daily_logs enable row level security;
alter table ai_provider_settings enable row level security;

-- RLS Policies (each user sees only their data)
create policy "profiles: own data" on profiles for all using (auth.uid() = user_id);
create policy "scans: own data" on scans for all using (auth.uid() = user_id);
create policy "workout_plans: own data" on workout_plans for all using (auth.uid() = user_id);
create policy "workout_logs: own data" on workout_logs for all using (auth.uid() = user_id);
create policy "meals: own data" on meals for all using (auth.uid() = user_id);
create policy "daily_logs: own data" on daily_logs for all using (auth.uid() = user_id);
create policy "ai_settings: own data" on ai_provider_settings for all using (auth.uid() = user_id);
-- Exercises are public read
alter table exercises enable row level security;
create policy "exercises: read all" on exercises for select using (true);
