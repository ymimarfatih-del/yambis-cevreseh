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
    ekran('<p class="mt-3 text-sm leading-relaxed text-white/80">Onaylı e-posta adresinizi yazıp girin.</p>'
      + '<div class="mt-6 space-y-3">'
      + '<form id="g-form" class="space-y-2"><label class="block text-xs font-semibold text-white/80" for="g-eposta">E-posta adresi</label>'
      + '<input id="g-eposta" type="email" required autocomplete="email" class="w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/40" placeholder="ornek@firma.com">'
      + '<button type="submit" class="w-full rounded-xl bg-baret px-5 py-3 text-sm font-extrabold text-ink-900 hover:brightness-105">Giriş yap</button></form>'
      + '<p id="g-mesaj" role="status" class="min-h-[1.25rem] text-center text-xs text-white/80">' + yazi(mesaj || '') + '</p></div>');
    const msj = (t) => { document.getElementById('g-mesaj').textContent = t; };
    document.getElementById('g-form').onsubmit = async (e) => {
      e.preventDefault();
      const eposta = document.getElementById('g-eposta').value.trim();
      if (!eposta) return;
      const dugme = e.submitter || e.target.querySelector('[type=submit]'); dugme.disabled = true;
      msj('Giriş yapılıyor…');
      try {
        const r = await fetch(FONKSIYON + '?islem=giris', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: AYAR.supabaseAnonKey }, body: JSON.stringify({ eposta }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.token_hash) { msj(j.mesaj || 'Giriş yapılamadı.'); dugme.disabled = false; return; }
        const { error } = await sb.auth.verifyOtp({ token_hash: j.token_hash, type: 'magiclink' });
        if (error) { msj('Giriş yapılamadı: ' + error.message); dugme.disabled = false; return; }
        location.reload();
      } catch (er) { msj('Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.'); dugme.disabled = false; }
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

  // çıkışta bu tarayıcıdaki kopyalar silinir (kayıtlar hesapta durur); aynı bilgisayarda giren başka kişi görmez
  async function yerelTemizle() {
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) { const a = localStorage.key(i); if (a && a.startsWith('ybs-dosyalar-')) localStorage.removeItem(a); }
      await new Promise((r) => { const q = indexedDB.deleteDatabase('ybs-belgeler'); q.onsuccess = q.onerror = q.onblocked = () => r(); });
    } catch { /* temizlenemezse de çıkış yapılır */ }
  }

  function cikisDugmesi(eposta) {
    const kutu = document.createElement('div');
    kutu.className = 'no-print fixed right-3 top-3 z-[95] flex gap-2';
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-sm hover:bg-white';
    d.textContent = 'Çıkış'; d.title = eposta + ' hesabından çık';
    d.onclick = async () => { await yerelTemizle(); await sb.auth.signOut(); location.reload(); };
    kutu.appendChild(d);
    document.body.appendChild(kutu);
    const h = document.createElement('button');
    h.type = 'button'; h.className = 'rounded-full bg-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-red-700';
    h.textContent = 'Hata bildir'; h.title = 'Gördüğünüz bir hatayı yöneticiye bildirin';
    h.onclick = hataBildirEkrani;
    kutu.insertBefore(h, d);
    sb.rpc('yonetici_mi').then(async ({ data }) => {
      if (!data) return;
      bildirimDugmesi = document.createElement('button');
      bildirimDugmesi.type = 'button'; bildirimDugmesi.className = 'rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-red-700 shadow-sm ring-1 ring-red-300 hover:bg-white';
      bildirimDugmesi.textContent = 'Bildirimler'; bildirimDugmesi.title = 'Kullanıcıların gönderdiği hata bildirimleri';
      bildirimDugmesi.onclick = bildirimlerEkrani;
      kutu.insertBefore(bildirimDugmesi, h);
      const y = document.createElement('button');
      y.type = 'button'; y.className = 'rounded-full bg-baret px-3 py-1.5 text-xs font-bold text-ink-900 shadow-sm hover:brightness-105';
      y.textContent = 'Kişiler'; y.title = 'Onaylı kişileri ve günlük sınırları yönet';
      y.onclick = kisilerEkrani;
      kutu.insertBefore(y, d);
      const n = await bildirimSay();
      if (n) bildirimBalonu(n + ' yeni hata bildirimi var. Görmek için tıklayın.', bildirimlerEkrani);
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

  /* ---------- herkes: Hata bildir ---------- */
  const pencere = (id, baslik, aciklama, govde) => {
    const p = document.createElement('div');
    p.id = id;
    p.className = 'no-print fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:p-8';
    p.innerHTML = '<section role="dialog" aria-modal="true" class="w-full max-w-3xl rounded-2xl bg-white p-5 text-ink-900 shadow-xl sm:p-7">'
      + '<div class="flex items-start justify-between gap-4"><div><h2 class="text-lg font-extrabold">' + yazi(baslik) + '</h2>'
      + '<p class="mt-1 text-xs text-ink-500">' + yazi(aciklama) + '</p></div>'
      + '<button type="button" data-kapat class="rounded-full px-3 py-1 text-sm font-semibold text-ink-700 hover:bg-slate-100" aria-label="Kapat">✕</button></div>' + govde + '</section>';
    document.body.appendChild(p);
    const tus = (e) => { if (e.key === 'Escape') kapat(); };
    const kapat = () => { p.remove(); document.removeEventListener('keydown', tus); };
    document.addEventListener('keydown', tus);
    p.addEventListener('click', (e) => { if (e.target === p || e.target.closest('[data-kapat]')) kapat(); });
    return { p, kapat };
  };

  // görseli en çok 1600 px, JPEG olarak küçültür
  const gorselKucult = (kaynak) => new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const o = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * o); c.height = Math.round(img.height * o);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      res(c.toDataURL('image/jpeg', 0.75));
    };
    img.onerror = () => rej(new Error('Görsel okunamadı'));
    img.src = kaynak;
  });
  const dosyaUrl = (f) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(f); });

  async function ekranYakala() {
    const akis = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser' }, preferCurrentTab: true, audio: false });
    try {
      const v = document.createElement('video');
      v.srcObject = akis; v.muted = true; await v.play();
      await new Promise((r) => setTimeout(r, 400));
      const c = document.createElement('canvas');
      c.width = v.videoWidth; c.height = v.videoHeight;
      c.getContext('2d').drawImage(v, 0, 0);
      return await gorselKucult(c.toDataURL('image/png'));
    } finally { akis.getTracks().forEach((t) => t.stop()); }
  }

  function hataBildirEkrani() {
    if (document.getElementById('ybs-hata')) return;
    const gorseller = [];
    const yakalanabilir = !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia);
    const { p, kapat } = pencere('ybs-hata', 'Hata bildir', 'Gördüğünüz sorunu yazın ve isterseniz ekran görüntüsü ekleyin. Bildirim yöneticiye gider.',
      '<div class="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-ink-700"><p class="font-bold text-ink-900">Nasıl kullanılır?</p>'
      + '<ol class="mt-1 list-decimal space-y-0.5 pl-4">'
      + '<li>Hatayı gördüğünüz ekrandayken bu pencereyi açın.</li>'
      + '<li><b>Ne oldu?</b> kutusuna sorunu yazın: hangi başvuru dosyası ve blok, ne beklediniz, ne gördünüz. Belgeden yanlış okunan bir değer varsa belgede yazan doğru değeri de ekleyin.</li>'
      + '<li>Ekran görüntüsü ekleyin (en çok 3): <b>Ekranın görüntüsünü al</b> düğmesine basıp tarayıcının sorduğu pencerede bu sekmeyi seçin ve <b>Paylaş</b> deyin. Ya da <b>Resim dosyası seç</b> ile kayıtlı bir resmi seçin. Kopyaladığınız bir görüntüyü Ctrl+V ile de yapıştırabilirsiniz.</li>'
      + '<li>Eklenen görüntüyü kaldırmak için köşesindeki ✕ işaretine basın.</li>'
      + '<li><b>Gönder</b> deyin. Bildirim yöneticiye gider; sağ altta "iletildi" yazısı çıkar.</li>'
      + '</ol></div>'
      + '<form id="ybs-h-form" class="mt-4 space-y-3">'
      + '<label class="block text-xs font-semibold text-ink-700">Ne oldu?<textarea id="ybs-h-metin" required maxlength="5000" rows="6" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal" placeholder="Örnek: Ruhsat belgesini yükledim, yapı yüksekliği yanlış okundu. Belgede 24,50 m yazıyor, ekranda 21,50 m çıktı."></textarea></label>'
      + '<div><p class="text-xs font-semibold text-ink-700">Ekran görüntüsü (en çok 3)</p>'
      + '<div class="mt-1 flex flex-wrap gap-2">'
      + (yakalanabilir ? '<button type="button" id="ybs-h-yakala" class="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold hover:bg-slate-100">Ekranın görüntüsünü al</button>' : '')
      + '<label class="cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold hover:bg-slate-100">Resim dosyası seç<input id="ybs-h-dosya" type="file" accept="image/*" multiple class="sr-only"></label>'
      + '</div><p class="mt-1 text-[11px] text-ink-500">Kopyaladığınız bir ekran görüntüsünü bu pencerede Ctrl+V ile de yapıştırabilirsiniz.</p>'
      + '<div id="ybs-h-onizle" class="mt-2 flex flex-wrap gap-2"></div></div>'
      + '<p id="ybs-h-mesaj" role="status" class="min-h-[1.25rem] text-xs text-ink-500"></p>'
      + '<div class="flex justify-end gap-2"><button type="button" data-kapat class="rounded-lg px-4 py-2 text-sm font-semibold text-ink-700 hover:bg-slate-100">Vazgeç</button>'
      + '<button type="submit" class="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700">Gönder</button></div></form>');
    const msj = (t, kotu) => { const m = document.getElementById('ybs-h-mesaj'); if (m) { m.textContent = t; m.style.color = kotu ? '#b91c1c' : ''; } };
    const ciz = () => {
      document.getElementById('ybs-h-onizle').innerHTML = gorseller.map((g, i) => '<div class="relative"><img src="' + g + '" alt="Ekran görüntüsü ' + (i + 1) + '" class="h-24 rounded-lg border border-slate-300 object-cover">'
        + '<button type="button" data-kaldir="' + i + '" class="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-ink-900 text-xs text-white" aria-label="Görseli kaldır">✕</button></div>').join('');
    };
    const ekle = async (url) => {
      if (gorseller.length >= 3) { msj('En çok 3 görsel eklenebilir.', true); return; }
      try { gorseller.push(await gorselKucult(url)); ciz(); msj(''); } catch (e) { msj(e.message, true); }
    };
    document.getElementById('ybs-h-onizle').addEventListener('click', (e) => {
      const b = e.target.closest('[data-kaldir]'); if (!b) return;
      gorseller.splice(Number(b.dataset.kaldir), 1); ciz();
    });
    document.getElementById('ybs-h-dosya').onchange = async (e) => {
      for (const f of [...e.target.files]) if (f.type.startsWith('image/')) await ekle(await dosyaUrl(f));
      e.target.value = '';
    };
    p.addEventListener('paste', async (e) => {
      for (const it of [...(e.clipboardData?.items || [])]) {
        if (it.type.startsWith('image/')) { e.preventDefault(); await ekle(await dosyaUrl(it.getAsFile())); }
      }
    });
    const yb = document.getElementById('ybs-h-yakala');
    if (yb) yb.onclick = async () => {
      if (gorseller.length >= 3) { msj('En çok 3 görsel eklenebilir.', true); return; }
      p.style.visibility = 'hidden';
      try { gorseller.push(await ekranYakala()); ciz(); msj(''); }
      catch (e) { msj(e && e.name === 'NotAllowedError' ? 'Ekran paylaşımına izin verilmedi.' : 'Ekran görüntüsü alınamadı. Resim dosyası seçebilirsiniz.', true); }
      finally { p.style.visibility = ''; }
    };
    document.getElementById('ybs-h-form').onsubmit = async (e) => {
      e.preventDefault();
      const metin = document.getElementById('ybs-h-metin').value.trim();
      if (!metin) { msj('Lütfen sorunu yazın.', true); return; }
      const g = e.submitter || e.target.querySelector('[type=submit]'); g.disabled = true;
      msj('Gönderiliyor…');
      const { error } = await sb.from('hata_bildirimleri').insert({ metin, gorseller, sayfa: location.href.slice(0, 500), tarayici: navigator.userAgent.slice(0, 300) });
      g.disabled = false;
      if (error) { msj('Gönderilemedi: ' + error.message, true); return; }
      kapat();
      bildirimBalonu('Teşekkürler, bildiriminiz yöneticiye iletildi.');
      if (bildirimDugmesi) bildirimSay();
    };
    document.getElementById('ybs-h-metin').focus();
  }

  function bildirimBalonu(t, tikla) {
    const b = document.createElement(tikla ? 'button' : 'div');
    b.className = 'no-print fixed bottom-4 right-4 z-[110] max-w-sm rounded-xl bg-ink-900 px-4 py-3 text-left text-sm text-white shadow-lg';
    b.setAttribute('role', 'status');
    b.textContent = t;
    if (tikla) b.onclick = () => { b.remove(); tikla(); };
    document.body.appendChild(b);
    setTimeout(() => b.remove(), tikla ? 12000 : 5000);
  }

  /* ---------- yönetici: gelen bildirimler ---------- */
  let bildirimDugmesi = null;
  async function bildirimSay() {
    const { count } = await sb.from('hata_bildirimleri').select('id', { count: 'exact', head: true }).eq('okundu', false);
    if (bildirimDugmesi) bildirimDugmesi.textContent = 'Bildirimler' + (count ? ' (' + count + ')' : '');
    return count || 0;
  }

  function bildirimlerEkrani() {
    if (document.getElementById('ybs-bildirim')) return;
    const { p } = pencere('ybs-bildirim', 'Hata bildirimleri', 'Kullanıcıların gönderdiği bildirimler. Okunmamışlar üstte ve kırmızı çizgilidir.',
      '<div id="ybs-b-liste" class="mt-5 space-y-3"><p class="text-sm text-ink-500">Yükleniyor…</p></div>');
    const liste = document.getElementById('ybs-b-liste');
    async function yukle() {
      const { data, error } = await sb.from('hata_bildirimleri').select('id,eposta,metin,gorseller,sayfa,zaman,okundu')
        .order('okundu', { ascending: true }).order('zaman', { ascending: false }).limit(100);
      if (error) { liste.innerHTML = '<p class="text-sm text-red-700">Bildirimler okunamadı: ' + yazi(error.message) + '</p>'; return; }
      liste.innerHTML = (data || []).map((b) => '<article data-id="' + b.id + '" class="rounded-xl border p-4 ' + (b.okundu ? 'border-slate-300 bg-white' : 'border-red-300 border-l-4 border-l-red-600 bg-red-50/40') + '">'
        + '<div class="flex flex-wrap items-baseline justify-between gap-2"><p class="text-sm font-bold break-all">' + yazi(b.eposta) + '</p>'
        + '<p class="text-xs text-ink-500">' + yazi(tarihYaz(b.zaman)) + '</p></div>'
        + '<p class="mt-2 whitespace-pre-wrap text-sm">' + yazi(b.metin) + '</p>'
        + ((b.gorseller || []).length ? '<div class="mt-3 flex flex-wrap gap-2">' + b.gorseller.map((g, i) => /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(g)
          ? '<button type="button" data-buyut="' + i + '" class="block"><img src="' + g + '" alt="Ekran görüntüsü ' + (i + 1) + '" class="h-28 rounded-lg border border-slate-300 object-cover hover:opacity-90"></button>' : '').join('') + '</div>' : '')
        + '<div class="mt-3 flex gap-2">'
        + '<button type="button" data-okundu="' + (b.okundu ? '0' : '1') + '" class="rounded-lg px-2 py-1 text-xs font-semibold text-ozalit hover:bg-slate-100">' + (b.okundu ? 'Okunmadı yap' : 'Okundu yap') + '</button>'
        + '<button type="button" data-sil class="rounded-lg px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50">Sil</button></div></article>').join('')
        || '<p class="text-sm text-ink-500">Henüz bildirim yok.</p>';
      liste._veri = data || [];
    }
    liste.addEventListener('click', async (e) => {
      const a = e.target.closest('article[data-id]'); if (!a) return;
      const id = Number(a.dataset.id);
      const bz = e.target.closest('[data-buyut]');
      if (bz) {
        const kayit = liste._veri.find((x) => x.id === id);
        const g = kayit && kayit.gorseller[Number(bz.dataset.buyut)];
        if (!g) return;
        const t = document.createElement('div');
        t.className = 'fixed inset-0 z-[120] grid place-items-center bg-black/80 p-4';
        t.innerHTML = '<img alt="Ekran görüntüsü" class="max-h-full max-w-full rounded-lg">';
        t.firstChild.src = g;
        t.onclick = () => t.remove();
        document.body.appendChild(t);
        return;
      }
      const ok = e.target.closest('[data-okundu]');
      if (ok) { await sb.from('hata_bildirimleri').update({ okundu: ok.dataset.okundu === '1' }).eq('id', id); await yukle(); bildirimSay(); return; }
      const sil = e.target.closest('[data-sil]');
      if (sil) {
        if (sil.dataset.onay !== '1') { sil.dataset.onay = '1'; sil.textContent = 'Emin misiniz?'; return; }
        await sb.from('hata_bildirimleri').delete().eq('id', id); await yukle(); bildirimSay();
      }
    });
    yukle();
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
