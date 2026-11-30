-- muzeyyenmerve.com veritabanı şeması
-- Supabase > SQL Editor'e yapıştırıp bir kez çalıştırın. Tekrar çalıştırmak güvenlidir.

create extension if not exists "pgcrypto";

-- Yöneticiler: sadece bu tablodaki kullanıcılar panele yazabilir
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Site ayarları (tek satır, id = 1)
create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.settings (id, data) values (1, '{}'::jsonb) on conflict (id) do nothing;

-- Başarılar (Başarı Duvarı)
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  student text,                 -- menti adı (veli izniyle)
  category text not null default 'Proje',
  summary text,
  body text,
  image_url text,
  happened_on date not null default current_date,
  source text not null default 'manual' check (source in ('manual','instagram','linkedin')),
  source_url text,
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists achievements_pub_idx on public.achievements (published, happened_on desc);

-- Mentörlük programları
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  for_whom text,
  how text,
  duration text,
  summary text,
  body text,
  image_url text,
  sort int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Blog
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  body text,
  image_url text,
  published_on date not null default current_date,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Hakkımda: zaman tüneli, ödüller, basın
create table if not exists public.about_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'timeline' check (kind in ('timeline','award','press')),
  year text,
  title text not null,
  detail text,
  url text,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

-- Sosyal medyadan gelen gönderiler (Instagram otomatik, LinkedIn link ile)
create table if not exists public.social_posts (
  id uuid primary key default gen_random_uuid(),
  source text not null check (source in ('instagram','linkedin')),
  external_id text not null,
  url text not null,
  caption text,
  image_url text,
  posted_at timestamptz,
  status text not null default 'new' check (status in ('new','achievement','hidden')),
  achievement_id uuid references public.achievements(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (source, external_id)
);

-- Başvurular (sadece sunucu yazar, sadece admin okur)
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  parent_name text not null,
  phone text not null,
  email text,
  grade text,
  program text,
  message text,
  kvkk_consent boolean not null,
  parent_consent boolean not null,
  status text not null default 'new' check (status in ('new','contacted','done')),
  created_at timestamptz not null default now()
);

-- Entegrasyon bilgileri (Instagram token). Sadece sunucu (service role) erişir.
create table if not exists public.integrations (
  name text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ===== Satır güvenliği (RLS) =====
alter table public.admins enable row level security;
alter table public.settings enable row level security;
alter table public.achievements enable row level security;
alter table public.programs enable row level security;
alter table public.posts enable row level security;
alter table public.about_items enable row level security;
alter table public.social_posts enable row level security;
alter table public.applications enable row level security;
alter table public.integrations enable row level security;

do $$
declare t text;
begin
  -- Herkese açık okuma
  drop policy if exists "public read" on public.settings;
  create policy "public read" on public.settings for select using (true);
  drop policy if exists "public read" on public.about_items;
  create policy "public read" on public.about_items for select using (true);
  foreach t in array array['achievements','programs','posts'] loop
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('create policy "public read" on public.%I for select using (published or public.is_admin())', t);
  end loop;
  -- Admin her şeyi yönetir
  foreach t in array array['settings','achievements','programs','posts','about_items','social_posts','applications'] loop
    execute format('drop policy if exists "admin all" on public.%I', t);
    execute format('create policy "admin all" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
  drop policy if exists "self read" on public.admins;
  create policy "self read" on public.admins for select using (user_id = auth.uid());
end $$;

-- ===== Fotoğraf deposu =====
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true;

drop policy if exists "media public read" on storage.objects;
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
drop policy if exists "media admin write" on storage.objects;
create policy "media admin write" on storage.objects for insert with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects for update using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects for delete using (bucket_id = 'media' and public.is_admin());
