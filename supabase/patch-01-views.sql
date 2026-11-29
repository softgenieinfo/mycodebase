-- A page view only increases posts.views; it must not count as an edit (updated_at) or bump the site version.
create or replace function public.touch_updated() returns trigger
language plpgsql as $$
begin
  if (to_jsonb(new) - 'views' - 'updated_at') = (to_jsonb(old) - 'views' - 'updated_at') then
    return new;
  end if;
  new.updated_at := now();
  return new;
end $$;
