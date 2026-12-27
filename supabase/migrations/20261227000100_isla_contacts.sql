alter table public.isabela_daily_activity drop constraint isabela_daily_activity_event_check,
add constraint isabela_daily_activity_event_check check(event in ('qr','profile','phone','whatsapp','directions','website','flyer','directory','dr_call_click','us_call_click','wa_click','feature_inquiry'));
create or replace function public.isabela_count_activity(p_slug text,p_event text,p_lang text)
returns void language sql set search_path to '' as $$
insert into public.isabela_daily_activity as a(slug,event,lang)
select p_slug,p_event,p_lang where
(p_slug='@villa' and p_event in ('flyer','directory','dr_call_click','us_call_click','wa_click','feature_inquiry'))
or (p_event in ('qr','profile','phone','whatsapp','directions','website') and exists
(select 1 from public.isabela_businesses where slug=p_slug and status='listed'))
on conflict(day,slug,event,lang) do update set hits=a.hits+1;
$$;