# YAMBİS bağımsız site: kurulum

Bu adımlar bir kez yapılır, toplam yaklaşık 30 dakika sürer. Hiçbir gizli anahtar bu depoya yazılmaz ve kimseyle paylaşılmaz.

Site adresi kurulumdan sonra şu olur: `https://ymimarfatih-del.github.io/yambis-cevreseh/`

## 1. Supabase projesi

1. [supabase.com/dashboard](https://supabase.com/dashboard) adresinde **New project** deyin. Bölge olarak **Central EU (Frankfurt)** seçin. Veritabanı şifresini bir yere not edin.
2. Proje açılınca sol menüden **SQL Editor**'ü açın. Bu depodaki [`supabase/schema.sql`](supabase/schema.sql) dosyasının tamamını yapıştırın.
3. Son satırdaki `ORNEK@gmail.com` yerine kendi e-posta adresinizi yazın ve **Run** deyin.
4. **Authentication → URL Configuration** bölümüne gidin:
   - **Site URL**: `https://ymimarfatih-del.github.io/yambis-cevreseh/`
   - **Redirect URLs** listesine aynı adresi ekleyin.

## 2. Claude API anahtarını Supabase'e girin

1. [platform.claude.com](https://platform.claude.com) adresinde **API Keys → Create Key** deyin ve anahtarı kopyalayın.
2. Supabase'de **Edge Functions → Secrets** bölümünü açın ve şu değeri ekleyin:
   - **Name** kutusuna `ANTHROPIC_API_KEY`, **Value** kutusuna kopyaladığınız anahtarı yazın ve **Save** deyin.
3. Model seçmek isterseniz şu değeri de ekleyin:
   - `CLAUDE_MODEL` = `claude-sonnet-5-5` ya da `claude-haiku-5-5`
   - Eklemezseniz en güçlü model olan `claude-opus-5-5` kullanılır.

## 3. GitHub ayarları ve sunucu fonksiyonu

Supabase adresi ve yayınlanabilir anahtar koda eklendi (`scripts/derle.mjs`), GitHub değişkeni gerekmez. GitHub Pages kaynağı **GitHub Actions** olarak ayarlı; `main` dalına her gönderimde site kendiliğinden yayınlanır.

Belge okuma fonksiyonu (`supabase/functions/oku/index.ts`) Supabase panelinden yüklendi: **Edge Functions → oku → Code**. Kodu değiştirdiğinizde aynı yere yapıştırıp **Deploy** deyin. Fonksiyon ayarlarında "JWT doğrulama" kapalı olmalı; oturum kontrolünü fonksiyonun kendisi yapar.

## 4. Kişileri onaylama

Siteye yalnız `onayli_kisiler` tablosundaki e-posta adresleri girebilir. Giriş şifresizdir: onaylı adresi yazan kişi e-posta beklemeden direkt girer (yönetici kararı). Bu yüzden adresi bilen başka biri de o kişi adına girebilir. Onaylı olmayan biri giriş yapınca "henüz onaylanmadı" mesajını görür.

En kolay yol sitenin kendisidir: yönetici olarak giriş yapınca sağ üstte sarı **Kişiler** düğmesi çıkar. Orada e-posta ekleyip çıkarabilir, günlük sınırı değiştirebilir, kişinin bugün kaç belge okuttuğunu ve son giriş zamanını görebilirsiniz. Kullanıcılar üstteki kırmızı **Hata bildir** düğmesiyle sorun yazıp ekran görüntüsü gönderebilir; yönetici girişinde **Bildirimler** düğmesinde ve sağ altta okunmamış sayı görünür. Bu ekranlar için `supabase/yonetici.sql` ve `supabase/hata.sql` dosyalarının SQL Editor'de bir kez çalıştırılmış olması gerekir.

Aynı işler Supabase panelinden de yapılabilir:

- **Kişi eklemek için:** **Table Editor → onayli_kisiler → Insert row** deyin ve e-posta adresini yazın.
- **Kişiyi çıkarmak için:** O kişinin satırını silin.
- **Yönetici yapmak için:** `yonetici` sütununu `true` yapın. Yöneticiler Kişiler ekranından çıkarılamaz.
- **Günlük sınır:** `gunluk_sinir` sütunu kişi başı günlük belge okuma sayısıdır, varsayılan değeri 50'dir.
  - Bir "belge okuma", bir yükleme ya da bir "yeniden oku" işlemidir. Birlikte yüklenen birkaç dosya tek işlem sayılır.
- **Kullanım ve maliyet:** **Table Editor → kullanim** tablosunda kimin ne zaman ne kadar token harcadığı görünür.

## 5. Giriş yöntemleri

- **E-posta ile giriş:** Hazır çalışır. Kişi e-postasına gelen bağlantıya tıklar.
  - Supabase'in kendi e-posta servisi saatte birkaç e-postayla sınırlıdır. Kullanıcı sayısı artınca **Authentication → SMTP Settings** bölümünden kendi e-posta servisinizi bağlayın.
- **Google ile giriş:** Google Cloud'da bir OAuth istemcisi açıp **Authentication → Providers → Google** bölümüne girmek gerekir. Bu adım sonraya bırakılabilir. Ayarlanmadan düğmeye basılırsa hata görünür.

## Eski kayıtları taşıma

claude.ai'deki uygulamada sol menüden **Yedek indir** deyin. Sonra yeni sitede sol menüdeki **Yedeği yükle** düğmesiyle bu dosyayı seçin. Başvuru dosyaları ve belgeler hesabınıza aktarılır.

## Geliştirme notu

Uygulama kodu `src/app.jsx` dosyasında. claude.ai'deki sürümle aynı koddur, yalnız Claude çağrıları `web/giris.js` dosyasındaki sunucu bağlantısına yönlenir. Derlemek için `npm ci && npm run derle` çalıştırın, çıktı `dist/` klasörüne yazılır.
