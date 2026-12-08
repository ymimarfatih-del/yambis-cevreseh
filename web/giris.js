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
      + '<form id="g-form" class="space-y-2"><label class="block text-xs font-semibold text-white/80" for="g-eposta">E-posta adresi</label>'
      + '<input id="g-eposta" type="email" required autocomplete="email" class="w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/40" placeholder="ornek@firma.com">'
      + '<button type="submit" class="w-full rounded-xl bg-baret px-5 py-3 text-sm font-extrabold text-ink-900 hover:brightness-105">Giriş bağlantısı gönder</button></form>'
      + '<p id="g-mesaj" role="status" class="min-h-[1.25rem] text-center text-xs text-white/80">' + yazi(mesaj || '') + '</p></div>');
    const msj = (t) => { document.getElementById('g-mesaj').textContent = t; };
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
    const kutu = document.createElement('div');
    kutu.className = 'no-print fixed right-3 top-3 z-[95] flex gap-2';
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-sm hover:bg-white';
    d.textContent = 'Çıkış'; d.title = eposta + ' hesabından çık';
    d.onclick = async () => { await sb.auth.signOut(); location.reload(); };
    kutu.appendChild(d);
    document.body.appendChild(kutu);
    sb.rpc('yonetici_mi').then(({ data }) => {
      if (!data) return;
      const y = document.createElement('button');
      y.type = 'button'; y.className = 'rounded-full bg-baret px-3 py-1.5 text-xs font-bold text-ink-900 shadow-sm hover:brightness-105';
      y.textContent = 'Kişiler'; y.title = 'Onaylı kişileri ve günlük sınırları yönet';
      y.onclick = kisilerEkrani;
      kutu.insertBefore(y, d);
    });
  }

  /* ---------- yönetici: Kişiler ekranı ---------- */
  const tarihYaz = (t) => t ? new Date(t).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', dateStyle: 'short', timeStyle: 'short' }) : 'Hiç girmedi';

  function kisilerEkrani() {
    if (document.getElementById('ybs-kisiler')) return;
    const p = document.createElement('div');
    p.id = 'ybs-kisiler';
    p.className = 'no-print fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:p-8';
    p.innerHTML = '<section role="dialog" aria-modal="true" aria-labelledby="ybs-k-baslik" class="w-full max-w-3xl rounded-2xl bg-white p-5 text-ink-900 shadow-xl sm:p-7">'
      + '<div class="flex items-start justify-between gap-4"><div><h2 id="ybs-k-baslik" class="text-lg font-extrabold">Kişiler</h2>'
      + '<p class="mt-1 text-xs text-ink-500">Listedeki e-posta adresleri siteye girebilir. Günlük sınır, bir kişinin bir günde okutabileceği belge sayısıdır.</p></div>'
      + '<button type="button" data-kapat class="rounded-full px-3 py-1 text-sm font-semibold text-ink-700 hover:bg-slate-100" aria-label="Kapat">✕</button></div>'
      + '<form id="ybs-k-form" class="mt-5 flex flex-wrap items-end gap-2 rounded-xl bg-slate-50 p-3">'
      + '<label class="min-w-[14rem] flex-1 text-xs font-semibold text-ink-700">E-posta<input id="ybs-k-eposta" type="email" required class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" placeholder="ornek@firma.com"></label>'
      + '<label class="w-28 text-xs font-semibold text-ink-700">Günlük sınır<input id="ybs-k-sinir" type="number" min="0" max="1000" value="50" required class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal"></label>'
      + '<button type="submit" class="rounded-lg bg-ozalit px-4 py-2 text-sm font-bold text-white hover:brightness-110">Ekle</button></form>'
      + '<p id="ybs-k-mesaj" role="status" class="mt-2 min-h-[1.25rem] text-xs text-ink-500"></p>'
      + '<div class="mt-1 overflow-x-auto"><table class="w-full text-left text-sm"><thead><tr class="border-b border-slate-300 text-xs text-ink-500">'
      + '<th class="py-2 pr-3 font-semibold">E-posta</th><th class="py-2 pr-3 font-semibold">Günlük sınır</th><th class="py-2 pr-3 font-semibold">Bugün</th><th class="py-2 pr-3 font-semibold">Son giriş</th><th class="py-2"></th>'
      + '</tr></thead><tbody id="ybs-k-liste"><tr><td colspan="5" class="py-4 text-ink-500">Yükleniyor…</td></tr></tbody></table></div></section>';
    document.body.appendChild(p);
    const msj = (t, kotu) => { const m = document.getElementById('ybs-k-mesaj'); m.textContent = t; m.style.color = kotu ? '#b91c1c' : ''; };
    const kapat = () => { p.remove(); document.removeEventListener('keydown', tus); };
    const tus = (e) => { if (e.key === 'Escape') kapat(); };
    document.addEventListener('keydown', tus);
    p.addEventListener('click', (e) => { if (e.target === p || e.target.closest('[data-kapat]')) kapat(); });

    async function yukle() {
      const { data, error } = await sb.rpc('kisileri_listele');
      const tb = document.getElementById('ybs-k-liste');
      if (!tb) return;
      if (error) { tb.innerHTML = '<tr><td colspan="5" class="py-4 text-red-700">Liste okunamadı: ' + yazi(error.message) + '</td></tr>'; return; }
      tb.innerHTML = (data || []).map((k) => '<tr class="border-b border-slate-100" data-eposta="' + yazi(k.eposta) + '">'
        + '<td class="py-2 pr-3 break-all">' + yazi(k.eposta) + (k.yonetici ? ' <span class="ml-1 rounded bg-baret/30 px-1.5 py-0.5 text-[10px] font-bold uppercase">Yönetici</span>' : '') + '</td>'
        + '<td class="py-2 pr-3"><input type="number" min="0" max="1000" value="' + yazi(k.gunluk_sinir) + '" data-sinir class="w-20 rounded-lg border border-slate-300 px-2 py-1 text-sm" aria-label="Günlük sınır"></td>'
        + '<td class="py-2 pr-3 whitespace-nowrap">' + yazi(k.bugun || 0) + ' / ' + yazi(k.gunluk_sinir) + '</td>'
        + '<td class="py-2 pr-3 whitespace-nowrap text-xs text-ink-500">' + yazi(tarihYaz(k.son_giris)) + '</td>'
        + '<td class="py-2 whitespace-nowrap text-right"><button type="button" data-kaydet class="rounded-lg px-2 py-1 text-xs font-semibold text-ozalit hover:bg-slate-100">Kaydet</button>'
        + (k.yonetici ? '' : ' <button type="button" data-sil class="rounded-lg px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50">Çıkar</button>') + '</td></tr>').join('')
        || '<tr><td colspan="5" class="py-4 text-ink-500">Listede kimse yok.</td></tr>';
    }

    document.getElementById('ybs-k-form').onsubmit = async (e) => {
      e.preventDefault();
      const ep = document.getElementById('ybs-k-eposta').value.trim().toLowerCase();
      const sn = parseInt(document.getElementById('ybs-k-sinir').value, 10);
      msj('Kaydediliyor…');
      const { error } = await sb.rpc('kisi_kaydet', { p_eposta: ep, p_sinir: sn });
      if (error) { msj('Eklenemedi: ' + error.message, true); return; }
      msj(ep + ' eklendi. Bu kişi siteye kendi e-postasıyla giriş yapabilir.');
      document.getElementById('ybs-k-eposta').value = '';
      yukle();
    };
    document.getElementById('ybs-k-liste').addEventListener('click', async (e) => {
      const tr = e.target.closest('tr[data-eposta]'); if (!tr) return;
      const ep = tr.getAttribute('data-eposta');
      if (e.target.closest('[data-kaydet]')) {
        const sn = parseInt(tr.querySelector('[data-sinir]').value, 10);
        msj('Kaydediliyor…');
        const { error } = await sb.rpc('kisi_kaydet', { p_eposta: ep, p_sinir: sn });
        if (error) { msj('Kaydedilemedi: ' + error.message, true); return; }
        msj(ep + ' için günlük sınır ' + sn + ' yapıldı.'); yukle();
      } else if (e.target.closest('[data-sil]')) {
        const b = e.target.closest('[data-sil]');
        if (b.dataset.onay !== '1') { b.dataset.onay = '1'; b.textContent = 'Emin misiniz?'; return; }
        msj('Çıkarılıyor…');
        const { error } = await sb.rpc('kisi_sil', { p_eposta: ep });
        if (error) { msj('Çıkarılamadı: ' + error.message, true); return; }
        msj(ep + ' listeden çıkarıldı. Artık siteye giremez.'); yukle();
      }
    });
    yukle();
    document.getElementById('ybs-k-eposta').focus();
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
