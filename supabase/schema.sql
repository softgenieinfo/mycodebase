-- =====================================================================
-- Softgenie website + admin portal  ·  Supabase schema (run once)
-- Safe to re-run: uses IF NOT EXISTS / OR REPLACE everywhere.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- admins & roles ----------
create table if not exists public.admins (
  email       text primary key,
  name        text not null default '',
  role        text not null default 'admin' check (role in ('owner','admin','editor')),
  created_at  timestamptz not null default now()
);

create or replace function public.admin_role() returns text
language sql stable security definer set search_path = public as $$
  select a.role from public.admins a
  where auth.uid() is not null
    and lower(a.email) = lower(coalesce(auth.jwt()->>'email',''))
  limit 1
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select public.admin_role() is not null
$$;

create or replace function public.is_manager() returns boolean
language sql stable security definer set search_path = public as $$
  select public.admin_role() in ('owner','admin')
$$;

-- ---------- generic updated_at ----------
create or replace function public.touch_updated() returns trigger
language plpgsql as $$
begin
  if (to_jsonb(new) - 'views' - 'updated_at') = (to_jsonb(old) - 'views' - 'updated_at') then
    return new;   -- a page view is not an edit
  end if;
  new.updated_at := now();
  return new;
end $$;

-- ---------- settings (key/value) ----------
create table if not exists public.settings (
  key        text primary key,
  value      jsonb not null default '""'::jsonb,
  is_public  boolean not null default true,
  updated_at timestamptz not null default now()
);

-- ---------- contacts shown on the site ----------
create table if not exists public.contacts (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null check (kind in ('phone','whatsapp','email','address','social','map','hours')),
  label        text not null default '',
  value        text not null,
  icon         text not null default '',
  is_primary   boolean not null default false,
  show_header  boolean not null default false,
  show_footer  boolean not null default true,
  show_contact boolean not null default true,
  visible      boolean not null default true,
  sort         int not null default 0,
  updated_at   timestamptz not null default now()
);

-- ---------- website content ----------
create table if not exists public.services (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  icon        text not null default 'web',
  summary     text not null default '',
  body        text not null default '',
  features    text[] not null default '{}',
  price_from  text not null default '',
  timeline    text not null default '',
  cover_url   text not null default '',
  featured    boolean not null default false,
  visible     boolean not null default true,
  sort        int not null default 0,
  seo_title   text not null default '',
  seo_desc    text not null default '',
  updated_at  timestamptz not null default now()
);

create table if not exists public.packages (
  id           uuid primary key default gen_random_uuid(),
  grp          text not null default 'project' check (grp in ('project','retainer','terms')),
  name         text not null,
  audience     text not null default '',
  price        text not null default '',
  timeline     text not null default '',
  features     text[] not null default '{}',
  tagline      text not null default '',
  highlight    boolean not null default false,
  service_slug text not null default '',
  visible      boolean not null default true,
  sort         int not null default 0,
  updated_at   timestamptz not null default now()
);

create table if not exists public.projects (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  category   text not null default '',
  summary    text not null default '',
  url        text not null default '',
  cover_url  text not null default '',
  theme      text not null default 's1',
  visible    boolean not null default true,
  sort       int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  role       text not null default '',
  quote      text not null,
  rating     int not null default 5 check (rating between 1 and 5),
  photo_url  text not null default '',
  visible    boolean not null default true,
  sort       int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id         uuid primary key default gen_random_uuid(),
  question   text not null,
  answer     text not null,
  visible    boolean not null default true,
  sort       int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.steps (
  id         uuid primary key default gen_random_uuid(),
  label      text not null default '',
  title      text not null,
  body       text not null default '',
  badge      text not null default '',
  visible    boolean not null default true,
  sort       int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.reasons (
  id         uuid primary key default gen_random_uuid(),
  icon       text not null default 'target',
  title      text not null,
  body       text not null default '',
  visible    boolean not null default true,
  sort       int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.industries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  icon       text not null default 'briefcase',
  visible    boolean not null default true,
  sort       int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.pages (
  id         uuid primary key default gen_random_uuid(),
  slug       text unique not null,
  title      text not null,
  body       text not null default '',
  seo_desc   text not null default '',
  in_footer  boolean not null default true,
  visible    boolean not null default true,
  sort       int not null default 0,
  updated_at timestamptz not null default now()
);

-- ---------- blog ----------
create table if not exists public.categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  description text not null default '',
  sort        int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title        text not null,
  excerpt      text not null default '',
  body         text not null default '',
  cover_url    text not null default '',
  category_id  uuid references public.categories(id) on delete set null,
  tags         text[] not null default '{}',
  author_name  text not null default 'Softgenie Team',
  status       text not null default 'draft' check (status in ('draft','published','scheduled')),
  featured     boolean not null default false,
  published_at timestamptz,
  read_min     int not null default 3,
  views        int not null default 0,
  seo_title    text not null default '',
  seo_desc     text not null default '',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists posts_pub_idx on public.posts (status, published_at desc);

-- ---------- leads / CRM ----------
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  phone       text not null default '',
  email       text not null default '',
  company     text not null default '',
  service     text not null default '',
  budget      text not null default '',
  message     text not null default '',
  source_page text not null default '',
  utm         jsonb not null default '{}'::jsonb,
  status      text not null default 'new' check (status in ('new','contacted','qualified','proposal','won','lost','spam')),
  value       numeric not null default 0,
  follow_up   date,
  assigned_to text not null default '',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists leads_created_idx on public.leads (created_at desc);

create table if not exists public.lead_notes (
  id         uuid primary key default gen_random_uuid(),
  lead_id    uuid not null references public.leads(id) on delete cascade,
  author     text not null default '',
  note       text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text unique not null,
  status     text not null default 'active' check (status in ('active','unsubscribed')),
  created_at timestamptz not null default now()
);

-- ---------- analytics ----------
create table if not exists public.page_views (
  id     bigint generated always as identity primary key,
  ts     timestamptz not null default now(),
  path   text not null,
  ref    text not null default '',
  device text not null default '',
  vid    text not null default '',
  sid    text not null default '',
  lang   text not null default ''
);
create index if not exists page_views_ts_idx on public.page_views (ts desc);

-- ---------- activity log ----------
create table if not exists public.activity_log (
  id        bigint generated always as identity primary key,
  ts        timestamptz not null default now(),
  actor     text not null default '',
  action    text not null,
  entity    text not null,
  entity_id text not null default '',
  detail    text not null default ''
);
create index if not exists activity_ts_idx on public.activity_log (ts desc);

create or replace function public.log_change() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  rid text; lbl text; rec jsonb;
begin
  rec := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
  rid := coalesce(rec->>'id', rec->>'key', rec->>'email', '');
  lbl := coalesce(rec->>'title', rec->>'name', rec->>'question', rec->>'label', rec->>'key', rec->>'email', '');
  if auth.uid() is null and tg_table_name in ('leads','subscribers') then
    insert into activity_log(actor, action, entity, entity_id, detail)
    values ('website', lower(tg_op), tg_table_name, rid, left(lbl, 140));
  elsif auth.uid() is not null then
    insert into activity_log(actor, action, entity, entity_id, detail)
    values (coalesce(auth.jwt()->>'email',''), lower(tg_op), tg_table_name, rid, left(lbl, 140));
  end if;
  return null;
end $$;

-- ---------- triggers ----------
do $$
declare t text;
begin
  foreach t in array array['settings','contacts','services','packages','projects','testimonials','faqs','steps','reasons','industries','pages','categories','posts','leads']
  loop
    execute format('drop trigger if exists trg_touch on public.%I', t);
    execute format('create trigger trg_touch before update on public.%I for each row execute function public.touch_updated()', t);
  end loop;
  foreach t in array array['settings','contacts','services','packages','projects','testimonials','faqs','steps','reasons','industries','pages','categories','posts','leads','subscribers','admins']
  loop
    execute format('drop trigger if exists trg_log on public.%I', t);
    execute format('create trigger trg_log after insert or update or delete on public.%I for each row execute function public.log_change()', t);
  end loop;
end $$;

-- =====================================================================
-- Row Level Security
-- =====================================================================
do $$
declare t text;
begin
  foreach t in array array['admins','settings','contacts','services','packages','projects','testimonials','faqs','steps','reasons','industries','pages','categories','posts','leads','lead_notes','subscribers','page_views','activity_log']
  loop
    execute format('alter table public.%I enable row level security', t);
  end loop;

  -- public-readable content (visible rows) + full access for any admin
  foreach t in array array['contacts','services','packages','projects','testimonials','faqs','steps','reasons','industries','pages']
  loop
    execute format('drop policy if exists p_read on public.%I', t);
    execute format('create policy p_read on public.%I for select using (visible or public.is_admin())', t);
    execute format('drop policy if exists p_write on public.%I', t);
    execute format('create policy p_write on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

drop policy if exists p_read on public.settings;
create policy p_read on public.settings for select using (is_public or public.is_admin());
drop policy if exists p_write on public.settings;
create policy p_write on public.settings for all to authenticated using (public.is_manager()) with check (public.is_manager());

drop policy if exists p_read on public.categories;
create policy p_read on public.categories for select using (true);
drop policy if exists p_write on public.categories;
create policy p_write on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists p_read on public.posts;
create policy p_read on public.posts for select
  using ((status in ('published','scheduled') and published_at <= now()) or public.is_admin());
drop policy if exists p_write on public.posts;
create policy p_write on public.posts for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- private tables: admins only (leads/subscribers: owner+admin, not editors)
drop policy if exists p_all on public.leads;
create policy p_all on public.leads for all to authenticated using (public.is_manager()) with check (public.is_manager());
drop policy if exists p_all on public.lead_notes;
create policy p_all on public.lead_notes for all to authenticated using (public.is_manager()) with check (public.is_manager());
drop policy if exists p_all on public.subscribers;
create policy p_all on public.subscribers for all to authenticated using (public.is_manager()) with check (public.is_manager());
drop policy if exists p_read on public.page_views;
create policy p_read on public.page_views for select to authenticated using (public.is_admin());
drop policy if exists p_read on public.activity_log;
create policy p_read on public.activity_log for select to authenticated using (public.is_admin());

drop policy if exists p_read on public.admins;
create policy p_read on public.admins for select to authenticated using (public.is_admin());
drop policy if exists p_write on public.admins;
create policy p_write on public.admins for all to authenticated
  using (public.admin_role() = 'owner') with check (public.admin_role() = 'owner');

-- =====================================================================
-- Public RPCs (the website uses only these + public selects)
-- =====================================================================

-- one request = everything the home page needs
create or replace function public.site_bundle() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'settings',    coalesce((select jsonb_object_agg(key, value) from settings where is_public), '{}'::jsonb),
    'contacts',    coalesce((select jsonb_agg(c order by c.sort) from (select id,kind,label,value,icon,is_primary,show_header,show_footer,show_contact,sort from contacts where visible) c), '[]'),
    'services',    coalesce((select jsonb_agg(s order by s.sort) from (select slug,title,icon,summary,features,price_from,timeline,cover_url,featured,sort from services where visible) s), '[]'),
    'packages',    coalesce((select jsonb_agg(p order by p.sort) from (select grp,name,audience,price,timeline,features,tagline,highlight,service_slug,sort from packages where visible) p), '[]'),
    'projects',    coalesce((select jsonb_agg(p order by p.sort) from (select title,category,summary,url,cover_url,theme,sort from projects where visible) p), '[]'),
    'testimonials',coalesce((select jsonb_agg(t order by t.sort) from (select name,role,quote,rating,photo_url,sort from testimonials where visible) t), '[]'),
    'faqs',        coalesce((select jsonb_agg(f order by f.sort) from (select question,answer,sort from faqs where visible) f), '[]'),
    'steps',       coalesce((select jsonb_agg(f order by f.sort) from (select label,title,body,badge,sort from steps where visible) f), '[]'),
    'reasons',     coalesce((select jsonb_agg(f order by f.sort) from (select icon,title,body,sort from reasons where visible) f), '[]'),
    'industries',  coalesce((select jsonb_agg(f order by f.sort) from (select name,icon,sort from industries where visible) f), '[]'),
    'pages',       coalesce((select jsonb_agg(f order by f.sort) from (select slug,title,in_footer,sort from pages where visible) f), '[]'),
    'posts',       coalesce((select jsonb_agg(p) from (
                      select p.slug,p.title,p.excerpt,p.cover_url,p.published_at,p.read_min,c.name as category,c.slug as category_slug
                      from posts p left join categories c on c.id = p.category_id
                      where p.status in ('published','scheduled') and p.published_at <= now()
                      order by p.featured desc, p.published_at desc limit 3) p), '[]'),
    'v', extract(epoch from greatest(
          (select max(updated_at) from settings),(select max(updated_at) from services),(select max(updated_at) from packages),
          (select max(updated_at) from contacts),(select max(updated_at) from projects),(select max(updated_at) from faqs),
          (select max(updated_at) from posts),(select max(updated_at) from industries),(select max(updated_at) from reasons),
          (select max(updated_at) from steps),(select max(updated_at) from testimonials),(select max(updated_at) from pages)))
  )
$$;

create or replace function public.submit_lead(p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_name  text := left(trim(coalesce(p->>'name','')), 120);
  v_phone text := left(regexp_replace(coalesce(p->>'phone',''), '[^0-9+ ]', '', 'g'), 20);
  v_email text := left(lower(trim(coalesce(p->>'email',''))), 160);
  v_id uuid;
begin
  if coalesce(p->>'website','') <> '' then              -- honeypot
    return jsonb_build_object('ok', true);
  end if;
  if length(v_name) < 2 or (length(regexp_replace(v_phone,'\D','','g')) < 8 and v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$') then
    raise exception 'Please add your name and a valid phone number or email.';
  end if;
  if (select count(*) from leads where (phone = v_phone and v_phone <> '') and created_at > now() - interval '10 minutes') >= 3 then
    raise exception 'We already have your request. We will contact you soon.';
  end if;
  insert into leads(name, phone, email, company, service, budget, message, source_page, utm)
  values (v_name, v_phone, v_email,
          left(coalesce(p->>'company',''),120), left(coalesce(p->>'service',''),80),
          left(coalesce(p->>'budget',''),60), left(coalesce(p->>'message',''),3000),
          left(coalesce(p->>'source_page',''),200), coalesce(p->'utm','{}'::jsonb))
  returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

create or replace function public.subscribe(p_email text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v text := lower(trim(coalesce(p_email,'')));
begin
  if v !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v) > 160 then raise exception 'Please enter a valid email.'; end if;
  insert into subscribers(email) values (v) on conflict (email) do update set status = 'active';
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.track(p_path text, p_ref text, p_device text, p_vid text, p_sid text, p_lang text default '')
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_path is null or length(p_path) > 300 then return; end if;
  insert into page_views(path, ref, device, vid, sid, lang)
  values (left(p_path,300), left(coalesce(p_ref,''),300), left(coalesce(p_device,''),20),
          left(coalesce(p_vid,''),64), left(coalesce(p_sid,''),64), left(coalesce(p_lang,''),20));
  if p_path like '/blog/%' then
    update posts set views = views + 1 where slug = substring(p_path from 7) and status <> 'draft';
  end if;
end $$;

-- =====================================================================
-- Admin dashboard RPC
-- =====================================================================
create or replace function public.admin_stats(p_days int default 30) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r jsonb; since timestamptz := date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata' - make_interval(days => greatest(p_days,1) - 1);
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  select jsonb_build_object(
    'live',        (select count(distinct vid) from page_views where ts > now() - interval '5 minutes'),
    'views_today', (select count(*) from page_views where ts >= date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata'),
    'visitors_today', (select count(distinct vid) from page_views where ts >= date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata'),
    'views_period',(select count(*) from page_views where ts >= since),
    'visitors_period',(select count(distinct vid) from page_views where ts >= since),
    'leads_new',   (select count(*) from leads where status = 'new'),
    'leads_period',(select count(*) from leads where created_at >= since),
    'leads_won',   (select count(*) from leads where status = 'won' and updated_at >= since),
    'won_value',   (select coalesce(sum(value),0) from leads where status = 'won' and updated_at >= since),
    'followups_due',(select count(*) from leads where follow_up <= (now() at time zone 'Asia/Kolkata')::date and status not in ('won','lost','spam')),
    'subscribers', (select count(*) from subscribers where status = 'active'),
    'posts_live',  (select count(*) from posts where status <> 'draft' and published_at <= now()),
    'posts_draft', (select count(*) from posts where status = 'draft'),
    'daily', coalesce((select jsonb_agg(d order by d.day) from (
        select g.day::date as day,
               (select count(*) from page_views v where (v.ts at time zone 'Asia/Kolkata')::date = g.day::date) as views,
               (select count(distinct vid) from page_views v where (v.ts at time zone 'Asia/Kolkata')::date = g.day::date) as visitors,
               (select count(*) from leads l where (l.created_at at time zone 'Asia/Kolkata')::date = g.day::date) as leads
        from generate_series((since at time zone 'Asia/Kolkata')::date, (now() at time zone 'Asia/Kolkata')::date, interval '1 day') g(day)) d), '[]'),
    'top_pages', coalesce((select jsonb_agg(x) from (select path, count(*) as views, count(distinct vid) as visitors from page_views where ts >= since group by path order by 2 desc limit 8) x), '[]'),
    'top_refs',  coalesce((select jsonb_agg(x) from (select case when ref = '' then 'Direct' else ref end as ref, count(*) as views from page_views where ts >= since group by 1 order by 2 desc limit 8) x), '[]'),
    'devices',   coalesce((select jsonb_agg(x) from (select coalesce(nullif(device,''),'unknown') as device, count(distinct vid) as visitors from page_views where ts >= since group by 1 order by 2 desc) x), '[]'),
    'lead_status', coalesce((select jsonb_agg(x) from (select status, count(*) as n from leads group by status) x), '[]'),
    'lead_services', coalesce((select jsonb_agg(x) from (select coalesce(nullif(service,''),'Not given') as service, count(*) as n from leads where created_at >= since group by 1 order by 2 desc limit 8) x), '[]'),
    'recent_leads', coalesce((select jsonb_agg(x) from (select id,name,phone,service,status,created_at from leads order by created_at desc limit 6) x), '[]'),
    'top_posts', coalesce((select jsonb_agg(x) from (select slug,title,views from posts where status <> 'draft' order by views desc limit 5) x), '[]'),
    'live_pages', coalesce((select jsonb_agg(x) from (select path, count(distinct vid) as n from page_views where ts > now() - interval '5 minutes' group by path order by 2 desc limit 6) x), '[]')
  ) into r;
  return r;
end $$;

grant execute on function public.site_bundle() to anon, authenticated;
grant execute on function public.submit_lead(jsonb) to anon, authenticated;
grant execute on function public.subscribe(text) to anon, authenticated;
grant execute on function public.track(text,text,text,text,text,text) to anon, authenticated;
grant execute on function public.admin_stats(int) to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.is_manager() to authenticated;
grant execute on function public.admin_role() to anon, authenticated;

-- =====================================================================
-- Storage bucket for images (public read, admins write)
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/webp','image/jpeg','image/png','image/gif','image/svg+xml','application/pdf'])
on conflict (id) do update set public = true, file_size_limit = 5242880;

drop policy if exists media_read on storage.objects;
create policy media_read on storage.objects for select using (bucket_id = 'media');
drop policy if exists media_write on storage.objects;
create policy media_write on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
drop policy if exists media_update on storage.objects;
create policy media_update on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists media_delete on storage.objects;
create policy media_delete on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- Table privileges (newer projects grant nothing by default; RLS still filters rows)
grant usage on schema public to anon, authenticated;
grant select on public.settings, public.contacts, public.services, public.packages, public.projects,
  public.testimonials, public.faqs, public.steps, public.reasons, public.industries, public.pages,
  public.categories, public.posts to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Realtime for the admin (new leads appear instantly)
do $$ begin
  begin alter publication supabase_realtime add table public.leads; exception when others then null; end;
  begin alter publication supabase_realtime add table public.page_views; exception when others then null; end;
end $$;
