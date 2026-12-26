create table public.isabela_daily_activity (
  day date not null default ((now() at time zone 'America/Santo_Domingo')::date),
  slug text not null,
  event text not null check(event in ('qr','profile','phone','whatsapp','directions','website','flyer','directory')),
  lang text not null check(lang in ('en','es')),
  hits bigint not null default 1,
  primary key(day,slug,event,lang)
);
alter table public.isabela_daily_activity enable row level security;
revoke all on public.isabela_daily_activity from public, anon, authenticated;
grant select,insert,update on public.isabela_daily_activity to service_role;
create function public.isabela_count_activity(p_slug text,p_event text,p_lang text)
returns void language sql security invoker set search_path='' as $$
  insert into public.isabela_daily_activity as a(slug,event,lang)
  select p_slug,p_event,p_lang
  where (p_slug='@villa' and p_event in ('flyer','directory'))
    or (p_event not in ('flyer','directory') and exists (
      select 1 from public.isabela_businesses where slug=p_slug and status='listed'))
  on conflict(day,slug,event,lang) do update set hits=a.hits+1;
$$;
revoke all on function public.isabela_count_activity(text,text,text) from public, anon, authenticated;
grant execute on function public.isabela_count_activity(text,text,text) to service_role;
