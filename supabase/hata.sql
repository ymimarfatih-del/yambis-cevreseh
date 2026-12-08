-- Kullanıcı hata bildirimleri (yonetici.sql'den sonra bir kez çalıştırılır).
create table if not exists public.hata_bildirimleri (
  id bigserial primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  eposta text not null default coalesce(auth.jwt() ->> 'email', ''),
  metin text not null check (char_length(metin) between 1 and 5000),
  gorseller text[] not null default '{}',   -- küçültülmüş ekran görüntüleri (data:image/jpeg;base64,...)
  sayfa text,
  tarayici text,
  zaman timestamptz not null default now(),
  okundu boolean not null default false
);
alter table public.hata_bildirimleri enable row level security;

drop policy if exists "onayli kisi bildirir" on public.hata_bildirimleri;
create policy "onayli kisi bildirir" on public.hata_bildirimleri for insert to authenticated
  with check (user_id = auth.uid() and public.onayli_mi()
              and coalesce(array_length(gorseller, 1), 0) <= 3
              and octet_length(array_to_string(gorseller, '')) < 3000000);
drop policy if exists "yonetici okur" on public.hata_bildirimleri;
create policy "yonetici okur" on public.hata_bildirimleri for select to authenticated using (public.yonetici_mi());
drop policy if exists "yonetici isaretler" on public.hata_bildirimleri;
create policy "yonetici isaretler" on public.hata_bildirimleri for update to authenticated
  using (public.yonetici_mi()) with check (public.yonetici_mi());
drop policy if exists "yonetici siler" on public.hata_bildirimleri;
create policy "yonetici siler" on public.hata_bildirimleri for delete to authenticated using (public.yonetici_mi());

grant select, insert, update, delete on public.hata_bildirimleri to authenticated;
grant usage, select on sequence public.hata_bildirimleri_id_seq to authenticated;

-- Şifresiz giriş: sunucu fonksiyonu (oku?islem=giris) onay listesini sunucu anahtarıyla okur
grant select on public.onayli_kisiler to service_role;
