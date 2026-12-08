/* YAMBİS bağımsız site: giriş ekranı + uygulamanın beklediği window.claude arayüzünün Supabase ile karşılığı.
   Uygulama kodu (app.js) claude.ai'deki sürümle aynı kalır; yalnız bu dosya farklıdır. */
(function () {
  'use strict';
  const AYAR = window.YAMBIS_AYAR || {};
  const kok = document.getElementById('root');

  const ekran = (html) => {
    kok.innerHTML = '<div class="grid place-items-center p-4" style="min-height:100vh"><section class="sheet w-full max-w-md rounded-3xl bg-ozalit p-7 text-white shadow-lg sm:p-9">'
      + '<p class="text-xs font-bold uppercase tracking-[.2em] text-baret">YAMBİS · Yapı Müteahhitliği</p>'
      + '<h1 class="genis mt-2 text-2xl font-extrabold leading-tight">Müteahhitlik Sınıf Belirleme</h1>' + html + '</section></div>';
  };
  const yazi = (t) => { const d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; };

  if (!AYAR.supabaseUrl || !AYAR.supabaseAnonKey || !window.supabase) {
    ekran('<p class="mt-4 text-sm text-white/80">Site ayarları eksik (Supabase adresi ve anahtarı). Kurulum talimatındaki "GitHub değişkenleri" adımını kontrol edin.</p>');
    return;
  }
  const sb = window.supabase.createClient(AYAR.supabaseUrl, AYAR.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  const FONKSIYON = AYAR.supabaseUrl.replace(/\/$/, '') + '/functions/v1/oku';

  function girisEkrani(mesaj) {
    ekran('<p class="mt-3 text-sm leading-relaxed text-white/80">Devam etmek için giriş yapın. Siteyi yalnız yöneticinin onayladığı kişiler kullanabilir.</p>'
      + '<div class="mt-6 space-y-3">'
      + '<button id="g-google" type="button" class="flex w-full items-center justify-center gap-2 rounded-xl bg-baret px-5 py-3 text-sm font-extrabold text-ink-900 hover:brightness-105">Google ile giriş yap</button>'
      + '<div class="flex items-center gap-3 text-[11px] text-white/50"><span class="h-px flex-1 bg-white/20"></span>ya da<span class="h-px flex-1 bg-white/20"></span></div>'
      + '<form id="g-form" class="space-y-2"><label class="block text-xs font-semibold text-white/80" for="g-eposta">E-posta adresi</label>'
      + '<input id="g-eposta" type="email" required autocomplete="email" class="w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/40" placeholder="ornek@firma.com">'
      + '<button type="submit" class="w-full rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Giriş bağlantısı gönder</button></form>'
      + '<p id="g-mesaj" role="status" class="min-h-[1.25rem] text-center text-xs text-white/80">' + yazi(mesaj || '') + '</p></div>');
    const msj = (t) => { document.getElementById('g-mesaj').textContent = t; };
    document.getElementById('g-google').onclick = async () => {
      const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
      if (error) msj('Google ile giriş başlatılamadı: ' + error.message);
    };
    document.getElementById('g-form').onsubmit = async (e) => {
      e.preventDefault();
      const eposta = document.getElementById('g-eposta').value.trim();
      msj('Gönderiliyor…');
      const { error } = await sb.auth.signInWithOtp({ email: eposta, options: { emailRedirectTo: location.origin + location.pathname, shouldCreateUser: true } });
      msj(error ? 'Gönderilemedi: ' + error.message : 'Giriş bağlantısı ' + eposta + ' adresine gönderildi. E-postadaki bağlantıya tıklayın.');
    };
  }

  function onaysizEkran(eposta) {
    ekran('<p class="mt-4 text-sm leading-relaxed text-white/80"><b>' + yazi(eposta) + '</b> adresi henüz onaylanmadı. Yöneticiye bu adresi iletin; onaylandıktan sonra sayfayı yenileyin.</p>'
      + '<button id="g-cikis" type="button" class="mt-6 w-full rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Başka hesapla giriş yap</button>');
    document.getElementById('g-cikis').onclick = async () => { await sb.auth.signOut(); location.reload(); };
  }

  /* ---------- window.claude karşılığı ---------- */
  const hata = (code, message) => { const e = new Error(message); e.code = code; return e; };
  const blobBase64 = (b) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
  const GORSEL_TURLERI = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  function arayuzKur(kullanici) {
    const uid = kullanici.id;
    const oturumNo = () => 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

    // sample: her claude.use('sample') çağrısı bir "belge okuma" sayılır (günlük sınır bu sayıya göre işler)
    const sampleYap = () => {
      const oturum = oturumNo();
      const sample = async (input, opts) => {
        opts = opts || {};
        const gorseller = [];
        for (const g of (Array.isArray(opts.images) ? opts.images : [])) {
          const tip = GORSEL_TURLERI.includes(g.type) ? g.type : 'image/jpeg';
          gorseller.push({ tip, veri: await blobBase64(g) });
        }
        const { data: { session } } = await sb.auth.getSession();
        if (!session) throw hata('onaysiz', 'Oturumunuz kapanmış. Sayfayı yenileyip yeniden giriş yapın.');
        let r;
        try {
          r = await fetch(FONKSIYON, {
            method: 'POST', signal: opts.signal,
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + session.access_token, apikey: AYAR.supabaseAnonKey },
            body: JSON.stringify({ oturum, input, gorseller }),
          });
        } catch (e) { throw hata('ag', 'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edip yeniden deneyin.'); }
        let x = null; try { x = await r.json(); } catch { /* boş yanıt */ }
        if (!r.ok) { try { window.dispatchEvent(new Event('yambis-hak')); } catch { /* yok */ } }
        if (!r.ok) throw hata((x && x.kod) || 'hata', (x && x.mesaj) || ('Belge okunamadı (sunucu hatası ' + r.status + ').'));
        const sonuc = { text: x.text || '', truncated: !!x.truncated };
        try { window.dispatchEvent(new Event('yambis-hak')); } catch { /* yok */ }
        if (typeof opts.onText === 'function') { try { opts.onText({ text: sonuc.text, delta: sonuc.text }); } catch { /* yok say */ } }
        return sonuc;
      };
      sample.limits = async () => ({ images: true });
      sample.json = async (input, opts) => JSON.parse((await sample(input, opts)).text);
      return sample;
    };

    // bugün kalan belge okuma hakkı (uygulamadaki KalanHak kutusu kullanır)
    window.yambisKalanHak = async () => {
      const simdi = new Date(Date.now() + 3 * 3600 * 1000);
      const bas = new Date(Date.UTC(simdi.getUTCFullYear(), simdi.getUTCMonth(), simdi.getUTCDate()) - 3 * 3600 * 1000).toISOString();
      const [{ data: sinir }, { data: satirlar }] = await Promise.all([
        sb.rpc('benim_sinirim'),
        sb.from('kullanim').select('oturum').eq('user_id', uid).gte('zaman', bas).limit(5000),
      ]);
      if (sinir == null) return null;
      const kullanilan = new Set((satirlar || []).map(r => r.oturum)).size;
      return { sinir: Number(sinir), kullanilan, kalan: Number(sinir) - kullanilan };
    };

    // db: claude.ai db arayüzünün (collection/doc) Supabase 'kayitlar' tablosu karşılığı. Kayıtlar yalnız sahibine görünür (RLS).
    const db = {
      collection: (yol) => {
        const kol = String(yol);
        return {
          get: async () => {
            const { data, error } = await sb.from('kayitlar').select('doc_id, veri').eq('user_id', uid).eq('kol', kol);
            if (error) throw hata('hata', error.message);
            return { docs: (data || []).map(d => ({ id: d.doc_id, exists: true, data: () => d.veri })) };
          },
          doc: (id) => ({
            get: async () => {
              const { data, error } = await sb.from('kayitlar').select('veri').eq('user_id', uid).eq('kol', kol).eq('doc_id', String(id)).maybeSingle();
              if (error) throw hata('hata', error.message);
              return { id, exists: !!data, data: () => (data ? data.veri : undefined) };
            },
            set: async (veri) => {
              const { error } = await sb.from('kayitlar').upsert({ user_id: uid, kol, doc_id: String(id), veri, guncellendi: new Date().toISOString() });
              if (error) throw hata(/quota|size/i.test(error.message) ? 'quota_exceeded' : 'hata', error.message);
            },
            delete: async () => {
              const { error } = await sb.from('kayitlar').delete().eq('user_id', uid).eq('kol', kol).eq('doc_id', String(id));
              if (error) throw hata('hata', error.message);
            },
          }),
        };
      },
    };

    // assets: yüklenen belgeler Supabase Storage 'belgeler' kovasında, kullanıcının kendi klasöründe
    const assets = {
      upload: async (blob) => {
        const id = uid + '/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        const { error } = await sb.storage.from('belgeler').upload(id, blob, { contentType: blob.type || 'application/octet-stream', upsert: false });
        if (error) throw hata('hata', error.message);
        return { id };
      },
      delete: async (id) => { await sb.storage.from('belgeler').remove([id]); },
      indir: async (id) => { const { data, error } = await sb.storage.from('belgeler').download(id); return error ? null : data; },
    };

    const downloads = {
      save: async ({ filename, data }) => {
        const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
        const a = document.createElement('a'); a.href = url; a.download = filename || 'indirilen'; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      },
    };

    const ad = (kullanici.user_metadata && (kullanici.user_metadata.full_name || kullanici.user_metadata.name)) || kullanici.email || 'Hesabım';
    const user = { id: async () => uid, me: async () => ({ id: uid, name: ad }), isOwner: async () => false, canEdit: async () => false, can: async () => null };

    window.claude = {
      use: async (ad) => {
        if (ad === 'sample') return sampleYap();
        if (ad === 'db') return db;
        if (ad === 'assets') return assets;
        if (ad === 'downloads') return downloads;
        if (ad === 'user') return user;
        return null;
      },
    };
    // bu sitede kayıtlar her zaman hesaba bağlıdır
    try { localStorage.setItem('ybs-hesap-bagli', 'true'); } catch { /* yok */ }
  }

  function cikisDugmesi(eposta) {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'no-print fixed right-3 top-3 z-[95] rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-sm hover:bg-white';
    d.textContent = 'Çıkış'; d.title = eposta + ' hesabından çık';
    d.onclick = async () => { await sb.auth.signOut(); location.reload(); };
    document.body.appendChild(d);
  }

  async function basla() {
    ekran('<p class="mt-4 text-sm text-white/70">Yükleniyor…</p>');
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { girisEkrani(); return; }
    const k = session.user;
    const { data: onay, error } = await sb.rpc('onayli_mi');
    if (error) { ekran('<p class="mt-4 text-sm text-white/80">Onay durumu okunamadı: ' + yazi(error.message) + '</p>'); return; }
    if (!onay) { onaysizEkran(k.email); return; }
    arayuzKur(k);
    kok.innerHTML = '';
    cikisDugmesi(k.email || '');
    const s = document.createElement('script'); s.src = 'app.js?v=' + (AYAR.surum || ''); document.body.appendChild(s);
  }

  basla();
})();
