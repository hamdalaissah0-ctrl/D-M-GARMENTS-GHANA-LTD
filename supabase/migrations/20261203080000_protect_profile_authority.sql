-- Preserve staff self-service for contact details while reserving authority
-- changes for active administrators. The existing admin policy stays in force.
create function public.guard_profile_authority() returns trigger
language plpgsql set search_path = '' as $$
begin
  if current_user in ('anon', 'authenticated')
     and (new.id, new.role, new.active) is distinct from (old.id, old.role, old.active)
     and not public.is_admin() then
    raise exception 'Administrator access is required' using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger guard_profile_authority before update on public.profiles
for each row execute function public.guard_profile_authority();
