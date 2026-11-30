-- Ek: veli yorumları ve yapay zekâ haber önerileri
-- Supabase > SQL Editor'e yapıştırıp bir kez çalıştırın. Tekrar çalıştırmak güvenlidir.

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  text text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  ai_verdict text,
  ai_reason text,
  created_at timestamptz not null default now()
);
create index if not exists comments_status_idx on public.comments (status, created_at desc);

create table if not exists public.news_suggestions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text,
  url text not null unique,
  source text,
  image_url text,
  published_on date,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

alter table public.comments enable row level security;
alter table public.news_suggestions enable row level security;

drop policy if exists "public read approved" on public.comments;
create policy "public read approved" on public.comments for select using (status = 'approved' or public.is_admin());
drop policy if exists "admin all" on public.comments;
create policy "admin all" on public.comments for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin all" on public.news_suggestions;
create policy "admin all" on public.news_suggestions for all using (public.is_admin()) with check (public.is_admin());
