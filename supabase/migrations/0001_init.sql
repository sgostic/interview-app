-- Initial schema for the interview app.
-- RLS is intentionally left off for v1 — see README TODOs.

create extension if not exists "pgcrypto";

create table if not exists public.interviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  other_notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  "order" int not null
);

create table if not exists public.answers (
  id uuid primary key default gen_random_uuid(),
  interview_id uuid not null references public.interviews(id) on delete cascade,
  question_id uuid not null references public.questions(id),
  answer_text text,
  created_at timestamptz not null default now()
);

create table if not exists public.segments (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  "order" int not null
);

create table if not exists public.interview_segments (
  id uuid primary key default gen_random_uuid(),
  interview_id uuid not null references public.interviews(id) on delete cascade,
  segment_id uuid not null references public.segments(id),
  created_at timestamptz not null default now(),
  unique (interview_id, segment_id)
);

create index if not exists interviews_created_at_idx
  on public.interviews (created_at desc);

create index if not exists answers_interview_id_idx
  on public.answers (interview_id);

create index if not exists interview_segments_interview_id_idx
  on public.interview_segments (interview_id);
