-- Allow videos (banners, demos) in the media store, up to 50 MB each.
update storage.buckets
set public = true,
    file_size_limit = 52428800,
    allowed_mime_types = array['image/webp','image/jpeg','image/png','image/gif','image/svg+xml','image/avif','video/mp4','video/webm','application/pdf']
where id = 'media';

-- settings for banners (image or video) and the social share picture
insert into public.settings(key, value, is_public) values
 ('hero_media', '""', true),
 ('services_banner', '""', true),
 ('blog_banner', '""', true),
 ('og_image', '""', true)
on conflict (key) do nothing;

select id, file_size_limit, allowed_mime_types from storage.buckets where id = 'media';
