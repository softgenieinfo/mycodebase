-- Hero slider + live number cards + theme
create table if not exists public.slides (
  id uuid primary key default gen_random_uuid(),
  eyebrow text not null default '', title text not null, highlight text not null default '', body text not null default '',
  cta1_label text not null default 'Start your project', cta1_url text not null default '#contact',
  cta2_label text not null default '', cta2_url text not null default '',
  media_url text not null default '', visual text not null default 'console' check (visual in ('console','chat','speed','orbit','media')),
  visible boolean not null default true, sort int not null default 0, updated_at timestamptz not null default now());
create table if not exists public.stats (
  id uuid primary key default gen_random_uuid(),
  label text not null, sub text not null default '', suffix text not null default '', icon text not null default 'chart',
  source text not null default 'manual' check (source in ('manual','won_projects','clients','enquiries','articles','live_demos','services')),
  value int not null default 0, visible boolean not null default true, sort int not null default 0, updated_at timestamptz not null default now());

do $$ declare t text; begin
  foreach t in array array['slides','stats'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists p_read on public.%I', t);
    execute format('create policy p_read on public.%I for select using (visible or public.is_admin())', t);
    execute format('drop policy if exists p_write on public.%I', t);
    execute format('create policy p_write on public.%I for all to authenticated using (public.can_edit_content()) with check (public.can_edit_content())', t);
    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('drop trigger if exists trg_touch on public.%I', t);
    execute format('create trigger trg_touch before update on public.%I for each row execute function public.touch_updated()', t);
    execute format('drop trigger if exists trg_log on public.%I', t);
    execute format('create trigger trg_log after insert or update or delete on public.%I for each row execute function public.log_change()', t);
  end loop; end $$;

insert into public.slides(eyebrow,title,highlight,body,cta1_label,cta1_url,cta2_label,cta2_url,visual,sort)
select * from (values
 ('Websites · Apps · Software · AI','Rise Beyond Code.','Invent the Next.','We build fast websites, scalable mobile apps, custom software and practical AI solutions that turn your ideas into revenue-generating digital products.','Start your project','#contact','View live demos','#work','console',10),
 ('AI solutions','AI that works','while you sleep.','A WhatsApp and website assistant that answers enquiries, qualifies leads and books calls — every hour of the day.','Explore AI solutions','/services/ai-solutions','See pricing','#packages','chat',20),
 ('Speed & growth','Websites that load fast','and sell more.','Mobile-first pages, UPI checkout and SEO built in. Portfolios live in 3–5 days, business websites in 7–14 days.','Get a free quote','#contact','Read our guides','/blog','speed',30)
) v(eyebrow,title,highlight,body,cta1_label,cta1_url,cta2_label,cta2_url,visual,sort)
where not exists (select 1 from public.slides);

insert into public.stats(label,sub,suffix,icon,source,sort)
select * from (values
 ('Projects completed','Delivered and live','+','rocket','won_projects',10),
 ('Happy clients','Businesses we work with','+','user','clients',20),
 ('Enquiries received','From this website','','chat','enquiries',30),
 ('Guides published','Free on our blog','','doc','articles',40)
) v(label,sub,suffix,icon,source,sort)
where not exists (select 1 from public.stats);

insert into public.settings(key, value, is_public) values
 ('theme', '"royal"', true), ('show_stats', 'true', true), ('slide_seconds', '6', true)
on conflict (key) do nothing;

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
    'industries',  coalesce((select jsonb_agg(f order by f.sort) from (select name,icon,link,sort from industries where visible) f), '[]'),
    'pages',       coalesce((select jsonb_agg(f order by f.sort) from (select slug,title,in_footer,sort from pages where visible) f), '[]'),
    'slides',      coalesce((select jsonb_agg(x order by x.sort) from (select id,eyebrow,title,highlight,body,cta1_label,cta1_url,cta2_label,cta2_url,media_url,visual,sort from slides where visible) x), '[]'),
    'stats',       coalesce((select jsonb_agg(x order by x.sort) from (select label,sub,suffix,icon,source,sort,
                      case source
                        when 'won_projects' then (select count(*) from leads where status = 'won')
                        when 'clients'      then (select count(distinct coalesce(nullif(phone,''), nullif(email,''), id::text)) from leads where status = 'won')
                        when 'enquiries'    then (select count(*) from leads where status <> 'spam')
                        when 'articles'     then (select count(*) from posts where status <> 'draft' and published_at <= now())
                        when 'live_demos'   then (select count(*) from projects where visible)
                        when 'services'     then (select count(*) from services where visible)
                        else value end as value
                      from stats where visible) x), '[]'),
    'offers',      coalesce((select jsonb_agg(o order by o.sort) from (select id,title,body,badge,code,cta_label,cta_url,media_url,theme,placement,ends_at,sort from offers
                      where visible and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at > now())) o), '[]'),
    'posts',       coalesce((select jsonb_agg(p) from (
                      select p.slug,p.title,p.excerpt,p.cover_url,p.published_at,p.read_min,c.name as category,c.slug as category_slug
                      from posts p left join categories c on c.id = p.category_id
                      where p.status in ('published','scheduled') and p.published_at <= now()
                      order by p.featured desc, p.published_at desc limit 3) p), '[]'),
    'v', extract(epoch from greatest(
          (select max(updated_at) from settings),(select max(updated_at) from services),(select max(updated_at) from packages),
          (select max(updated_at) from contacts),(select max(updated_at) from projects),(select max(updated_at) from faqs),
          (select max(updated_at) from posts),(select max(updated_at) from industries),(select max(updated_at) from reasons),
          (select max(updated_at) from steps),(select max(updated_at) from testimonials),(select max(updated_at) from pages),
          (select max(updated_at) from offers),(select max(updated_at) from slides),(select max(updated_at) from stats),
          (select max(updated_at) from leads)))
  )
$$;
grant execute on function public.site_bundle() to anon, authenticated;
select (select count(*) from slides) as slides, (select count(*) from stats) as stats;
