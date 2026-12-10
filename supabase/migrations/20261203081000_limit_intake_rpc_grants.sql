-- Browsers use challenge-protected Edge functions. Only the service role calls these procedures.
revoke execute on function public.submit_order_request, public.submit_contact_request,
  public.track_order_request, public.check_rate_limit from public, anon, authenticated;
grant execute on function public.submit_order_request, public.submit_contact_request,
  public.track_order_request, public.check_rate_limit to service_role;
