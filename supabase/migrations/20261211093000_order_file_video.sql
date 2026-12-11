update storage.buckets
set allowed_mime_types = array_append(allowed_mime_types, 'video/mp4')
where id = 'customer-order-files' and not ('video/mp4' = any(allowed_mime_types));

update public.site_settings
set value = jsonb_set(value, '{allowed_mime_types}', (value->'allowed_mime_types') || '["video/mp4"]'::jsonb)
where key = 'upload_limits' and not ((value->'allowed_mime_types') ? 'video/mp4');
