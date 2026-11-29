-- Offers & ads, managed in the admin. Shown only when visible and inside their dates.
create table if not exists public.offers (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  body        text not null default '',
  badge       text not null default '',
  code        text not null default '',
  cta_label   text not null default 'Claim offer',
  cta_url     text not null default '#contact',
  media_url   text not null default '',
  theme       text not null default 'magenta',
  placement   text not null default 'home' check (placement in ('home','banner','popup','strip')),
  starts_at   timestamptz,
  ends_at     timestamptz,
  visible     boolean not null default true,
  sort        int not null default 0,
  clicks      int not null default 0,
  updated_at  timestamptz not null default now()
);

alter table public.offers enable row level security;
drop policy if exists p_read on public.offers;
create policy p_read on public.offers for select using (
  (visible and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at > now())) or public.is_admin());
drop policy if exists p_write on public.offers;
create policy p_write on public.offers for all to authenticated using (public.can_edit_content()) with check (public.can_edit_content());
grant select on public.offers to anon;
grant select, insert, update, delete on public.offers to authenticated;
grant all on public.offers to service_role;

drop trigger if exists trg_touch on public.offers;
create trigger trg_touch before update on public.offers for each row execute function public.touch_updated();
drop trigger if exists trg_log on public.offers;
create trigger trg_log after insert or update or delete on public.offers for each row execute function public.log_change();

-- count clicks on an offer button (no personal data)
create or replace function public.offer_click(p_id uuid) returns void
language sql security definer set search_path = public as $$
  update offers set clicks = clicks + 1 where id = p_id and visible;
$$;
grant execute on function public.offer_click(uuid) to anon, authenticated;

-- clicks must not count as edits
create or replace function public.touch_updated() returns trigger
language plpgsql as $$
begin
  if (to_jsonb(new) - 'views' - 'clicks' - 'updated_at') = (to_jsonb(old) - 'views' - 'clicks' - 'updated_at') then
    return new;
  end if;
  new.updated_at := now();
  return new;
end $$;

-- include live offers in the one-request bundle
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

insert into public.settings(key, value, is_public) values
 ('offers_title', '"Offers running now"', true),
 ('show_offers', 'true', true)
on conflict (key) do nothing;

select count(*) as offers_table_ready from public.offers;
