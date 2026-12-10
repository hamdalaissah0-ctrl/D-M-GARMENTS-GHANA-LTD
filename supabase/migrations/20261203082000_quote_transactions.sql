create function public.create_staff_quote(p_order uuid, p_items jsonb, p_validity integer, p_notes text)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  new_quote uuid;
  total_amount numeric(12,2);
begin
  if not public.is_staff() then raise exception 'Staff access required'; end if;
  if p_validity is null or p_validity <= 0 or jsonb_typeof(p_items) is distinct from 'array' then
    raise exception 'Invalid quotation';
  end if;
  if jsonb_array_length(p_items) not between 1 and 200 or exists (
    select from jsonb_to_recordset(p_items) as i(description text, quantity numeric, unit_price numeric)
    where nullif(trim(i.description),'') is null or i.quantity is null or i.quantity < 1
      or i.quantity <> trunc(i.quantity) or i.unit_price is null or i.unit_price < 0
      or i.unit_price <> round(i.unit_price,2)
  ) then raise exception 'Invalid quotation line'; end if;
  select sum(i.quantity*i.unit_price) into total_amount
    from jsonb_to_recordset(p_items) as i(quantity numeric, unit_price numeric);
  insert into public.quotes(order_id,subtotal,total,validity_days,notes,created_by)
    values (p_order,total_amount,total_amount,p_validity,p_notes,auth.uid()) returning id into new_quote;
  insert into public.quote_items(quote_id,description,quantity,unit_price,line_total,sort_order)
    select new_quote,trim(item->>'description'),(item->>'quantity')::integer,(item->>'unit_price')::numeric,
      (item->>'quantity')::integer*(item->>'unit_price')::numeric,ordinal-1
    from jsonb_array_elements(p_items) with ordinality as lines(item,ordinal);
  return new_quote;
end;
$$;
create function public.change_staff_quote_status(p_quote uuid,p_status public.quote_status)
returns uuid language plpgsql security invoker set search_path = '' as $$
declare
  linked_order uuid;
  prior_status public.quote_status;
begin
  if not public.is_staff() then raise exception 'Staff access required'; end if;
  select order_id,status into strict linked_order,prior_status from public.quotes where id=p_quote for update;
  if prior_status = p_status then return linked_order; end if;
  update public.quotes set status=p_status,
    sent_at=case when p_status='sent' then now() else sent_at end,
    accepted_at=case when p_status='accepted' then now() else accepted_at end where id=p_quote;
  if p_status='accepted' then
    update public.orders set status='approved' where id=linked_order;
    if not found then raise exception 'Order approval failed'; end if;
  end if;
  return linked_order;
end;
$$;
revoke all on function public.create_staff_quote, public.change_staff_quote_status from public,anon;
grant execute on function public.create_staff_quote, public.change_staff_quote_status to authenticated;
