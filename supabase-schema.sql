-- HUSH 微醺島：登島者護照與酒精路跑報名表（Supabase SQL Editor 直接貼上執行）

create table if not exists islanders (
  islander_id text primary key,
  nickname text not null,
  email text not null,
  phone text,
  avatar text,
  figure_type text default 'male',
  vibe text,
  is_adult boolean default true,
  updated_at timestamptz default now()
);

create table if not exists pub_crawl_registrations (
  bib_no text primary key,
  event_id text not null,
  islander_id text not null,
  nickname text not null,
  email text not null,
  phone text,
  division text not null,
  note text,
  status text default 'confirmed',
  created_at timestamptz default now()
);

alter table islanders enable row level security;
alter table pub_crawl_registrations enable row level security;

create policy "public_upsert_islanders"
  on islanders for all
  using (true)
  with check (true);

create policy "public_all_regs"
  on pub_crawl_registrations for all
  using (true)
  with check (true);
