-- Yönetici "Kişiler" ekranı için veritabanı fonksiyonları (schema.sql'den sonra bir kez çalıştırılır).
-- Her fonksiyon önce çağıranın yönetici olduğunu kontrol eder.

create or replace function public.yonetici_mi()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.onayli_kisiler
    where lower(eposta) = lower(coalesce(auth.jwt() ->> 'email', '')) and yonetici
  );
$$;
grant execute on function public.yonetici_mi() to authenticated;

create or replace function public.kisileri_listele()
returns table (eposta text, gunluk_sinir int, yonetici boolean, eklendi timestamptz, bugun int, son_giris timestamptz)
language plpgsql stable security definer set search_path = public, auth as $$
begin
  if not public.yonetici_mi() then raise exception 'Yalnız yönetici kullanabilir'; end if;
  return query
    select k.eposta, k.gunluk_sinir, k.yonetici, k.eklendi,
      (select count(distinct u.oturum)::int from public.kullanim u
         where u.user_id = au.id
           and u.zaman >= (date_trunc('day', now() at time zone 'Europe/Istanbul') at time zone 'Europe/Istanbul')),
      au.last_sign_in_at
    from public.onayli_kisiler k
    left join auth.users au on lower(au.email) = lower(k.eposta)
    order by k.yonetici desc, k.eposta;
end;
$$;
grant execute on function public.kisileri_listele() to authenticated;

create or replace function public.kisi_kaydet(p_eposta text, p_sinir int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.yonetici_mi() then raise exception 'Yalnız yönetici kullanabilir'; end if;
  if p_eposta is null or position('@' in p_eposta) < 2 then raise exception 'Geçerli bir e-posta adresi yazın'; end if;
  if p_sinir is null or p_sinir < 0 or p_sinir > 1000 then raise exception 'Günlük sınır 0 ile 1000 arasında olmalı'; end if;
  insert into public.onayli_kisiler (eposta, gunluk_sinir) values (lower(trim(p_eposta)), p_sinir)
    on conflict (eposta) do update set gunluk_sinir = excluded.gunluk_sinir;
end;
$$;
grant execute on function public.kisi_kaydet(text, int) to authenticated;

create or replace function public.kisi_sil(p_eposta text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.yonetici_mi() then raise exception 'Yalnız yönetici kullanabilir'; end if;
  if lower(p_eposta) = lower(coalesce(auth.jwt() ->> 'email', '')) then raise exception 'Kendinizi listeden çıkaramazsınız'; end if;
  delete from public.onayli_kisiler where lower(eposta) = lower(p_eposta) and not yonetici;
end;
$$;
grant execute on function public.kisi_sil(text) to authenticated;
