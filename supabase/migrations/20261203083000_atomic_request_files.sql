create function public.submit_workshop_request(p_request jsonb)
returns table(order_id uuid,order_number text)
language plpgsql security invoker set search_path='' as $$
declare
  request_key text := p_request->>'idempotency_key';
  saved record;
  attachment jsonb;
  file_path text;
begin
  if request_key is null or length(request_key) not between 8 and 128 or request_key !~ '^[a-zA-Z0-9_-]+$' then
    raise exception 'Invalid request key';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(request_key,0));
  select * into strict saved from public.submit_order_request(request_key,p_request->>'full_name',
    p_request->>'phone',p_request->>'whatsapp_phone',p_request->>'email',p_request->>'company_name',
    p_request->>'location',p_request->'items',p_request->>'customer_description',
    nullif(p_request->>'preferred_deadline','')::date,p_request->>'delivery_location','website');
  for attachment in select value from jsonb_array_elements(coalesce(p_request->'uploaded_files','[]')) loop
    file_path := attachment->>'storage_path';
    if file_path is null or split_part(file_path,'/',1)<>'pending' or split_part(file_path,'/',2)<>request_key
       or file_path like '%..%' or not exists (
         select from storage.objects where bucket_id='customer-order-files' and name=file_path
       ) then raise exception 'Reference file is unavailable'; end if;
    insert into public.order_files(order_id,storage_path,original_filename,mime_type,size_bytes)
      select saved.order_id,file_path,attachment->>'original_filename',attachment->>'mime_type',
        (attachment->>'size_bytes')::bigint
      where not exists (select from public.order_files f where f.order_id=saved.order_id and f.storage_path=file_path);
  end loop;
  return query select saved.order_id,saved.order_number;
end;
$$;
revoke all on function public.submit_workshop_request from public,anon,authenticated;
grant execute on function public.submit_workshop_request to service_role;
