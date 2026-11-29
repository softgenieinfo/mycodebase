-- Table privileges for the Data API. Row Level Security policies still decide which rows are visible.
grant usage on schema public to anon, authenticated;
grant select on public.settings, public.contacts, public.services, public.packages, public.projects,
  public.testimonials, public.faqs, public.steps, public.reasons, public.industries, public.pages,
  public.categories, public.posts to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;

-- server role (Edge Functions)
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
alter default privileges in schema public grant all on tables to service_role;
