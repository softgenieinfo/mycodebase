-- Built-for strip: every industry chip links somewhere (default: its blog category)
alter table public.industries add column if not exists link text not null default '';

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
          (select max(updated_at) from offers)))
  )
$$;
grant execute on function public.site_bundle() to anon, authenticated;
select count(*) as industries from public.industries;
