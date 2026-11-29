-- Staff accounts: roles owner / admin / editor / sales, an on/off switch per person,
-- and settings for the "Built for growing businesses" strip.

alter table public.admins add column if not exists active boolean not null default true;
alter table public.admins add column if not exists phone text not null default '';
alter table public.admins drop constraint if exists admins_role_check;
alter table public.admins add constraint admins_role_check check (role in ('owner','admin','editor','sales'));

-- role only counts while the person is active
create or replace function public.admin_role() returns text
language sql stable security definer set search_path = public as $$
  select a.role from public.admins a
  where auth.uid() is not null
    and a.active
    and lower(a.email) = lower(coalesce(auth.jwt()->>'email',''))
  limit 1
$$;

-- who may edit website content / blog (not sales)
create or replace function public.can_edit_content() returns boolean
language sql stable security definer set search_path = public as $$
  select public.admin_role() in ('owner','admin','editor')
$$;
-- who may work with leads (not editors)
create or replace function public.can_leads() returns boolean
language sql stable security definer set search_path = public as $$
  select public.admin_role() in ('owner','admin','sales')
$$;
grant execute on function public.can_edit_content() to authenticated;
grant execute on function public.can_leads() to authenticated;

do $$
declare t text;
begin
  foreach t in array array['contacts','services','packages','projects','testimonials','faqs','steps','reasons','industries','pages','categories','posts']
  loop
    execute format('drop policy if exists p_write on public.%I', t);
    execute format('create policy p_write on public.%I for all to authenticated using (public.can_edit_content()) with check (public.can_edit_content())', t);
  end loop;
end $$;

drop policy if exists p_all on public.leads;
create policy p_all on public.leads for all to authenticated using (public.can_leads()) with check (public.can_leads());
drop policy if exists p_all on public.lead_notes;
create policy p_all on public.lead_notes for all to authenticated using (public.can_leads()) with check (public.can_leads());

-- storage: only content roles upload pictures
drop policy if exists media_write on storage.objects;
create policy media_write on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.can_edit_content());
drop policy if exists media_update on storage.objects;
create policy media_update on storage.objects for update to authenticated using (bucket_id = 'media' and public.can_edit_content());
drop policy if exists media_delete on storage.objects;
create policy media_delete on storage.objects for delete to authenticated using (bucket_id = 'media' and public.can_edit_content());

-- team list: everyone on the team can read it; changes go through the staff-admin function (service key)
drop policy if exists p_write on public.admins;

-- strip settings
insert into public.settings(key, value, is_public) values
 ('industries_title', '"Built for growing businesses"', true),
 ('show_industries',  'true', true),
 ('industries_speed', '45', true)
on conflict (key) do nothing;
