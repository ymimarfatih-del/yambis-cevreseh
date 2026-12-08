-- YAMBİS bağımsız site veritabanı kurulumu.
-- Supabase panelinde SQL Editor'e bu dosyanın tamamını yapıştırıp bir kez "Run" deyin.
-- Son satırdaki e-posta adresini kendi adresinizle değiştirmeyi unutmayın.

-- 1) Onaylı kişiler: siteyi yalnız bu listedeki e-posta adresleri kullanabilir
create table if not exists public.onayli_kisiler (
  eposta text primary key,
  gunluk_sinir int not null default 50,       -- kişi başı günlük belge okuma sınırı
  yonetici boolean not null default false,
  not_metni text,
  eklendi timestamptz not null default now()
);
alter table public.onayli_kisiler enable row level security;
-- tabloya yalnız panelden (yönetici) erişilir; kullanıcılar doğrudan okuyamaz

create or replace function public.onayli_mi()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.onayli_kisiler
    where lower(eposta) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
grant execute on function public.onayli_mi() to authenticated;

-- giriş yapan kişinin günlük sınırı; onaylı değilse null
create or replace function public.benim_sinirim()
returns int language sql stable security definer set search_path = public as $$
  select gunluk_sinir from public.onayli_kisiler
  where lower(eposta) = lower(coalesce(auth.jwt() ->> 'email', ''))
  limit 1;
$$;
grant execute on function public.benim_sinirim() to authenticated;

-- 2) Başvuru dosyaları ve belge kayıtları (uygulamanın "db" kayıtları)
create table if not exists public.kayitlar (
  user_id uuid not null references auth.users (id) on delete cascade,
  kol text not null,
  doc_id text not null,
  veri jsonb not null,
  guncellendi timestamptz not null default now(),
  primary key (user_id, kol, doc_id)
);
alter table public.kayitlar enable row level security;
drop policy if exists "kendi kayitlari" on public.kayitlar;
create policy "kendi kayitlari" on public.kayitlar for all to authenticated
  using (user_id = auth.uid() and public.onayli_mi())
  with check (user_id = auth.uid() and public.onayli_mi());

-- 3) Belge okuma kullanımı (günlük sınır ve maliyet takibi için). Yalnız sunucu fonksiyonu yazar.
create table if not exists public.kullanim (
  id bigserial primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  oturum text not null,
  zaman timestamptz not null default now(),
  model text,
  girdi_token int,
  cikti_token int
);
create index if not exists kullanim_kisi_zaman on public.kullanim (user_id, zaman);
alter table public.kullanim enable row level security;
drop policy if exists "kendi kullanimi" on public.kullanim;
create policy "kendi kullanimi" on public.kullanim for select to authenticated using (user_id = auth.uid());
drop policy if exists "kendi kullanimini yazar" on public.kullanim;
create policy "kendi kullanimini yazar" on public.kullanim for insert to authenticated with check (user_id = auth.uid() and public.onayli_mi());

-- Yeni Supabase projelerinde tablo izinleri otomatik verilmiyor: giriş yapan kullanıcılara açıkça verilir (satır kuralları yine geçerli)
grant select, insert, update, delete on public.kayitlar to authenticated;
grant select, insert on public.kullanim to authenticated;
grant usage, select on sequence public.kullanim_id_seq to authenticated;

-- 4) Yüklenen belgeler: gizli 'belgeler' kovası, herkes yalnız kendi klasörünü görür
insert into storage.buckets (id, name, public) values ('belgeler', 'belgeler', false)
  on conflict (id) do nothing;
drop policy if exists "kendi belgeleri" on storage.objects;
create policy "kendi belgeleri" on storage.objects for all to authenticated
  using (bucket_id = 'belgeler' and (storage.foldername(name))[1] = auth.uid()::text and public.onayli_mi())
  with check (bucket_id = 'belgeler' and (storage.foldername(name))[1] = auth.uid()::text and public.onayli_mi());

-- 5) İlk onaylı kişi: yönetici (kendi e-posta adresinizi yazın)
insert into public.onayli_kisiler (eposta, yonetici) values ('ORNEK@gmail.com', true)
  on conflict (eposta) do update set yonetici = true;
