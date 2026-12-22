const { useState, useEffect, useRef, useContext, createContext } = React;

/* ============ ikonlar ============ */
const P = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  upload: 'M12 16V4m0 0l-4 4m4-4l4 4M4 16v4h16v-4',
  db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  x: 'M6 6l12 12M18 6L6 18',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  file: 'M7 3h7l5 5v13H7zM14 3v5h5',
  check: 'M5 12l5 5 9-10',
  building: 'M4 21V4h10v17M14 9h6v12M8 8h2M8 12h2M8 16h2M3 21h18',
  users: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 010 6M18 15c2 .6 3 2.2 3 5',
  calc: 'M6 3h12v18H6zM9 7h6M9 11h2M13 11h2M9 15h2M13 15h2',
  landmark: 'M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  hammer: 'M14 6l4 4M5 19l9-9M12 4l3-1 6 6-1 3-3 1-5-5z',
  spin: 'M12 3a9 9 0 109 9',
  right: 'M5 12h14M13 6l6 6-6 6',
  left: 'M19 12H5M11 6l-6 6 6 6',
  alert: 'M12 4l9 16H3zM12 10v4M12 17v.5',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',
  undo: 'M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3',
  download: 'M12 4v12m0 0l-4-4m4 4l4-4M4 17v3h16v-3',
  scale: 'M12 4v16M8 20h8M5 7h14M12 4v3M7 7l-3 7h6zM17 7l-3 7h6zM4 14a3 3 0 006 0M14 14a3 3 0 006 0',
  unlock: 'M6 11h12v9H6zM8 11V8a4 4 0 017.5-1.5',
  store: 'M4 9l1-5h14l1 5M4 9v11h16V9M4 9a3 3 0 006 0 3 3 0 006 0 3 3 0 004 0',
  swap: 'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',
  percent: 'M19 5L5 19M8 6.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM19 17.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  logout: 'M9 4H5v16h4M16 8l4 4-4 4M20 12H9',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  pencil: 'M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
  folder: 'M3 6a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V6z',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
};
const Ik = ({ n, c = 'size-4' }) => (
  <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>
);

/* ============ yerel depolama yardımcıları ============ */
const lsOku = (k, v) => { try { const x = localStorage.getItem(k); return x ? JSON.parse(x) : v; } catch { return v; } };
const lsYaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
// Claude bağlantısı (window.claude) sayfa açıldıktan biraz sonra gelir: gelene kadar (en çok ~15 sn) beklenir; hiç yoksa anlaşılır bir hata verilir ("claude is not defined" yerine)
const CLAUDE_YOK = 'Claude bağlantısı kurulamadı. Belge okuma yalnız uygulama claude.ai üzerinden, Claude hesabınızla oturum açıkken açıldığında çalışır. Bu bilgisayarda claude.ai\'ye giriş yapıp uygulama bağlantısını tarayıcıda yeniden açın (indirilmiş HTML dosyasında ya da başka bir sitede çalışmaz).';
const claudeVar = () => typeof window !== 'undefined' && !!window.claude && typeof window.claude.use === 'function';
const claudeUse = async n => {
  for (let i = 0; i < 60 && !claudeVar(); i++) await new Promise(r => setTimeout(r, 250));
  if (!claudeVar()) throw new Error(CLAUDE_YOK);
  const ns = await window.claude.use(n);
  if (!ns && n === 'sample') throw new Error('Claude analizi bu görünümde kullanılamıyor. claude.ai\'de oturum açık olduğundan emin olup sayfayı yenileyin.');
  return ns;
};

/* ============ belge deposu (IndexedDB) — yüklenen dosyalar tarayıcıda saklanır ============ */
const dbAc = () => new Promise((res, rej) => {
  if (!window.indexedDB) return rej(new Error('Bu tarayıcıda belge depolama kullanılamıyor.'));
  const r = indexedDB.open('ybs-belgeler', 1);
  r.onupgradeneeded = () => {
    const st = r.result.createObjectStore('belgeler', { keyPath: 'id' });
    st.createIndex('proje', 'projeId');
  };
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error || new Error('Belge deposu açılamadı.'));
});
const islemBitti = tx => new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error('İşlem iptal edildi.')); });
async function belgeYerelEkle(kayitlar) {
  const db = await dbAc();
  try { const tx = db.transaction('belgeler', 'readwrite'); kayitlar.forEach(k => tx.objectStore('belgeler').put(k)); await islemBitti(tx); } finally { db.close(); }
}
async function belgeYerelListe() {
  const db = await dbAc();
  try { return await new Promise((res, rej) => { const r = db.transaction('belgeler').objectStore('belgeler').getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); } finally { db.close(); }
}
async function belgeYerelSil(ids) {
  const db = await dbAc();
  try { const tx = db.transaction('belgeler', 'readwrite'); ids.forEach(id => tx.objectStore('belgeler').delete(id)); await islemBitti(tx); } finally { db.close(); }
}
/* Belge bulutu: Claude hesabıyla girişte belgeler hesaba (assets) yüklenir, her cihazda görünür.
   Kayıt: db 'data/users/<uid>' içinde 'b-<belgeId>' dokümanı (meta + assetId); silinen belge 'silindi' işaretiyle kalır ki başka cihaz yeniden yüklemesin. */
const BELGE_BULUT = { kol: null, kid: null, assets: undefined, son: 0, calisan: null };
async function belgeBulutAssets() {
  if (BELGE_BULUT.assets === undefined) { try { BELGE_BULUT.assets = (window.claude && claude.use) ? await claude.use('assets') : null; } catch { BELGE_BULUT.assets = null; } }
  return BELGE_BULUT.assets;
}
async function belgeBulutaYukle(kayitlar) {
  const kol = BELGE_BULUT.kol, as = await belgeBulutAssets();
  if (!kol || !as) return 0;
  let n = 0;
  for (const k of kayitlar) {
    if (!k || !k.blob || k.kullaniciId !== BELGE_BULUT.kid) continue;
    try {
      const r = await as.upload(k.blob);
      await kol().doc('b-' + k.id).set({ belge: 1, id: k.id, projeId: k.projeId, kutu: k.kutu, etiket: k.etiket || '', ad: k.ad, tip: k.tip || '', boyut: k.boyut || 0, tarih: k.tarih || Date.now(), assetId: r.id });
      n++;
    } catch { /* yüklenemeyen belge bir sonraki eşitlemede yeniden denenir */ }
  }
  return n;
}
async function belgeBulutSil(ids) {
  const kol = BELGE_BULUT.kol; if (!kol || !ids.length) return;
  for (const id of ids) {
    try {
      const d = await kol().doc('b-' + id).get();
      const x = d && d.exists !== false && d.data ? d.data() : null;
      if (x && x.assetId) { const as = await belgeBulutAssets(); if (as) await as.delete(x.assetId).catch(() => {}); }
      await kol().doc('b-' + id).set({ belge: 1, id, silindi: 1, tarih: Date.now() });
    } catch { /* sessiz */ }
  }
}
async function belgeBulutEsitle(kid) {
  const kol = BELGE_BULUT.kol;
  if (!kol || BELGE_BULUT.kid !== kid) return;
  const as = await belgeBulutAssets(); if (!as) return;
  const snap = await kol().get();
  const uzak = new Map();
  snap.docs.forEach(d => { const x = d.data(); if (x && x.belge && x.id) uzak.set(x.id, x); });
  const yerel = (await belgeYerelListe()).filter(b => b.kullaniciId === kid);
  const yerelId = new Set(yerel.map(b => b.id));
  // başka cihazda silinenler bu cihazdan da kalkar
  const silinecek = yerel.filter(b => uzak.get(b.id) && uzak.get(b.id).silindi).map(b => b.id);
  if (silinecek.length) await belgeYerelSil(silinecek);
  // bu cihazda olup hesapta olmayanlar hesaba yüklenir
  const yukle = yerel.filter(b => !uzak.has(b.id));
  if (yukle.length) await belgeBulutaYukle(yukle);
  // hesapta olup bu cihazda olmayanlar indirilir
  const yeni = [];
  for (const x of uzak.values()) {
    if (x.silindi || yerelId.has(x.id) || !x.assetId) continue;
    try {
      // bağımsız sitede belge dosyası depodan (Supabase Storage) indirilir
      let bl;
      if (as.indir) { bl = await as.indir(x.assetId); if (!bl) continue; }
      else { const r = await fetch('/_blob/' + x.assetId); if (!r.ok) continue; bl = await r.blob(); }
      const f = new File([bl], x.ad || 'belge', { type: x.tip || bl.type || '' });
      yeni.push({ id: x.id, kullaniciId: kid, projeId: x.projeId, kutu: x.kutu, etiket: x.etiket, ad: x.ad, tip: x.tip || bl.type || '', boyut: x.boyut || bl.size, tarih: x.tarih || Date.now(), blob: f });
    } catch { /* indirilemeyen belge sonra yeniden denenir */ }
  }
  if (yeni.length) await belgeYerelEkle(yeni);
}
async function belgeEkle(kayitlar) {
  await belgeYerelEkle(kayitlar);
  belgeBulutaYukle(kayitlar).catch(() => {});
}
async function belgeListeKullanici(kid) {
  // hesaba bağlıysa (en çok 45 sn'de bir) önce hesapla eşitlenir; eşitleme hatası listeyi engellemez
  if (BELGE_BULUT.kol && BELGE_BULUT.kid === kid && Date.now() - BELGE_BULUT.son > 45000) {
    if (!BELGE_BULUT.calisan) BELGE_BULUT.calisan = belgeBulutEsitle(kid).catch(() => {}).finally(() => { BELGE_BULUT.son = Date.now(); BELGE_BULUT.calisan = null; });
    await BELGE_BULUT.calisan;
  }
  const hepsi = await belgeYerelListe();
  return hepsi.filter(b => b.kullaniciId === kid).sort((a, b) => a.tarih - b.tarih);
}
async function belgeSil(id) {
  await belgeYerelSil([id]);
  await belgeBulutSil([id]);
}
async function belgeSilProje(projeId) {
  const ids = (await belgeYerelListe()).filter(b => b.projeId === projeId).map(b => b.id);
  if (ids.length) await belgeYerelSil(ids);
  if (BELGE_BULUT.kol) {
    try { const snap = await BELGE_BULUT.kol().get(); const uz = []; snap.docs.forEach(d => { const x = d.data(); if (x && x.belge && !x.silindi && x.projeId === projeId) uz.push(x.id); }); await belgeBulutSil([...new Set([...ids, ...uz])]); } catch { /* sessiz */ }
  }
}
const yeniBelgeKaydi = (kullaniciId, projeId, kutu, etiket, f) => ({
  id: 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
  kullaniciId, projeId, kutu, etiket, ad: f.name, tip: f.type || '', boyut: f.size, tarih: Date.now(), blob: f,
});
const Ctx = createContext(null);
const useProje = () => useContext(Ctx);
const projeAnahtar = uid => 'ybs-dosyalar-' + uid;
const oku = uid => { const l = lsOku(projeAnahtar(uid), []); return Array.isArray(l) ? l : []; };
/* ============ Claude hesabı (Google ile giriş yapılmış claude.ai oturumu) + hesaba bağlı bulut kaydı ============ */
const BULUT_PARCA = 180000;
const hashS = x => { let h = 5381; for (let i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0; return h + ':' + x.length; };
async function bulutSikistir(json) {
  try {
    if (typeof CompressionStream === 'undefined') throw new Error('yok');
    const u = new Uint8Array(await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
    let b = ''; for (let i = 0; i < u.length; i += 0x8000) b += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return { kod: 'gz', s: btoa(b) };
  } catch { return { kod: 'raw', s: json }; }
}
async function bulutAc(kod, x) {
  if (kod === 'raw') return x;
  const bin = atob(x), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
}
const BULUT_METIN = { yok: 'Yalnızca bu cihazda kayıtlı', baglaniyor: 'Hesaba bağlanıyor…', bagli: 'Hesabınıza kayıtlı', kaydediyor: 'Kaydediliyor…', 'salt-okunur': 'Yalnızca bu cihazda (yazma izni yok)', dolu: 'Bulut kotası dolu', hata: 'Bulut kaydı yapılamadı; bu cihazda saklı' };
function useBulutEsitleme(kullanici, projeler, setProjeler, bildir) {
  const [durum, setDurum] = useState(kullanici.bulut ? 'baglaniyor' : 'yok');
  const [hazir, setHazir] = useState(false);
  const dbRef = useRef(null), son = useRef(projeler), calisiyor = useRef(false), tekrar = useRef(false);
  const meta = useRef(lsOku('ybs-bulut-' + kullanici.id, null) || { h: {}, n: {}, t: {} });
  son.current = projeler;
  const kol = () => dbRef.current.collection('data/users/' + kullanici.uid);
  const metaYaz = () => lsYaz('ybs-bulut-' + kullanici.id, meta.current);

  useEffect(() => {
    if (!kullanici.bulut) return undefined;
    let iptal = false;
    (async () => {
      try {
        const db = await claudeUse('db');
        if (!db) { setDurum('yok'); return; }
        dbRef.current = db;
        BELGE_BULUT.kol = kol; BELGE_BULUT.kid = kullanici.id; BELGE_BULUT.son = 0;
        const snap = await kol().get();
        const gruplar = new Map();
        snap.docs.forEach(d => { const x = d.data(); if (x && x.pid) { if (!gruplar.has(x.pid)) gruplar.set(x.pid, []); gruplar.get(x.pid).push(x); } });
        const uzak = new Map();
        for (const [pid, l0] of gruplar) {
          const ts = Math.max(...l0.map(x => x.ts || 0)), l = l0.filter(x => x.ts === ts).sort((a, b) => a.i - b.i);
          if (l.length < l[0].n) continue;
          try { uzak.set(pid, { ts, n: l[0].n, proje: JSON.parse(await bulutAc(l[0].kod, l.map(x => x.s).join(''))) }); } catch { /* bozuk kayıt atlanır */ }
        }
        if (iptal) return;
        const M = meta.current, yerel = son.current, sonuc = [];
        let degisti = false;
        const al = (pid, u) => { sonuc.push(u.proje); M.h[pid] = hashS(JSON.stringify(u.proje)); M.t[pid] = u.ts; M.n[pid] = u.n; degisti = true; };
        yerel.forEach(p => {
          const u = uzak.get(p.id);
          if (!u) { if (M.h[p.id]) { degisti = true; return; } sonuc.push(p); return; }  // daha önce eşitlenmiş ama bulutta yok: başka cihazda silinmiş
          if (u.ts > (M.t[p.id] || 0)) al(p.id, u); else sonuc.push(p);
        });
        uzak.forEach((u, pid) => { if (!yerel.some(p => p.id === pid)) al(pid, u); });
        if (degisti) { sonuc.sort((a, b) => (b.olusturma || 0) - (a.olusturma || 0)); setProjeler(sonuc); }
        metaYaz();
        setHazir(true); setDurum('bagli');
        if (uzak.size && degisti) bildir('Başvuru dosyalarınız hesabınızdan yüklendi.');
      } catch (e) { if (!iptal) setDurum('yok'); }
    })();
    return () => { iptal = true; };
  }, []);

  const esitle = async () => {
    const M = meta.current, liste = son.current;
    for (const pid of Object.keys(M.h)) {
      if (liste.some(p => p.id === pid)) continue;
      for (let i = 0; i < (M.n[pid] || 1); i++) await kol().doc(`p-${pid}-${i}`).delete();
      delete M.h[pid]; delete M.n[pid]; delete M.t[pid]; metaYaz();
    }
    for (const p of liste) {
      const json = JSON.stringify(p), h = hashS(json);
      if (M.h[p.id] === h) continue;
      const { kod, s } = await bulutSikistir(json);
      const parcalar = []; for (let i = 0; i < s.length; i += BULUT_PARCA) parcalar.push(s.slice(i, i + BULUT_PARCA));
      if (!parcalar.length) parcalar.push('');
      const ts = Date.now();
      for (let i = 0; i < parcalar.length; i++) await kol().doc(`p-${p.id}-${i}`).set({ pid: p.id, i, n: parcalar.length, ts, kod, s: parcalar[i] });
      for (let i = parcalar.length; i < (M.n[p.id] || 0); i++) await kol().doc(`p-${p.id}-${i}`).delete();
      M.h[p.id] = h; M.n[p.id] = parcalar.length; M.t[p.id] = ts; metaYaz();
    }
  };
  const kaydet = async () => {
    if (calisiyor.current) { tekrar.current = true; return; }
    calisiyor.current = true;
    try {
      do { tekrar.current = false; setDurum('kaydediyor'); await esitle(); } while (tekrar.current);
      setDurum('bagli');
    } catch (e) {
      const k = e && e.code;
      setDurum(k === 'invalid_argument' ? 'salt-okunur' : k === 'quota_exceeded' ? 'dolu' : 'hata');
    } finally { calisiyor.current = false; }
  };
  useEffect(() => {
    if (!hazir) return undefined;
    const t = setTimeout(kaydet, 1800);
    return () => clearTimeout(t);
  }, [projeler, hazir]);
  return durum;
}

/* Claude yanıtından JSON ayıklar; açıklama metni eklenmişse ayıklar, yoksa bir kez daha ister */
function jsonAyikla(metin) {
  const t = String(metin || '').replace(/```json|```/g, '').trim();
  try { return JSON.parse(t); } catch { /* ayıklamayı dene */ }
  const aralik = (a, b) => { const i = t.indexOf(a), j = t.lastIndexOf(b); if (i < 0 || j <= i) return undefined; try { return JSON.parse(t.slice(i, j + 1)); } catch { return undefined; } };
  const dizi = t.indexOf('[') >= 0 && (t.indexOf('{') < 0 || t.indexOf('[') < t.indexOf('{'));
  const v = dizi ? aralik('[', ']') : aralik('{', '}');
  if (v !== undefined) return v;
  const w = dizi ? aralik('{', '}') : aralik('[', ']');
  if (w !== undefined) return w;
  throw new Error(`Claude yanıtı JSON olarak okunamadı: “${t.slice(0, 180)}${t.length > 180 ? '…' : ''}”`);
}
// Claude bir çağrıda en fazla 4 görsel kabul eder: fazlası 4'erli gruplara bölünüp ayrı çağrılır, sonuçlar birleştirilir
const GORSEL_SINIR = 4;
async function jsonIste(sample, komut, secenek) {
  const gor = secenek && Array.isArray(secenek.images) ? secenek.images : [];
  if (gor.length > GORSEL_SINIR) {
    const sonuclar = [];
    for (let i = 0; i < gor.length; i += GORSEL_SINIR) {
      sonuclar.push(await jsonTek(sample, komut + `\n(Belgenin görselleri parça parça verilir; bu çağrıda ${i + 1}-${Math.min(i + GORSEL_SINIR, gor.length)}. görseller var. Yalnızca bu görsellerdeki bilgiyi yaz.)`, { ...secenek, images: gor.slice(i, i + GORSEL_SINIR) }));
    }
    return jsonBirlestir(sonuclar);
  }
  return jsonTek(sample, komut, secenek);
}
function jsonBirlestir(liste) {
  const dolu = liste.filter(x => x != null);
  if (dolu.every(Array.isArray)) return dolu.flat();
  const sonuc = {};
  dolu.forEach(o => {
    if (!o || typeof o !== 'object') return;
    Object.entries(o).forEach(([k, v]) => {
      if (Array.isArray(v)) sonuc[k] = [...(Array.isArray(sonuc[k]) ? sonuc[k] : []), ...v];
      else if (sonuc[k] == null || sonuc[k] === '') sonuc[k] = v;
    });
  });
  return sonuc;
}
// Belge okuma her zaman sayfayı açan kişinin o an açık olan claude.ai hesabıyla yapılır; platform hataları Türkçe yazılır
async function sampleCagir(sample, komut, secenek) {
  try { return await sample(komut, secenek); } catch (e) {
    const k = e && e.code, m = (e && e.message) || '';
    const t = (k === 'gunluk_sinir' || k === 'onaysiz') ? m
      : k === 'rate_limited' ? 'Bu Claude hesabının kullanım limiti doldu. Limit birkaç saat içinde sıfırlanır, sonra yeniden deneyin.'
      : (k === 'not_granted' || k === 'declined') ? 'Bu Claude hesabı belge okuma iznini vermedi. Sayfayı yenileyin, belgeyi yeniden yükleyin ve Claude izin sorarsa onaylayın.'
      : 'Claude belgeyi okuyamadı' + (k ? ' (' + k + ')' : '') + (m ? ': ' + m : '.');
    const h = new Error(t); h.code = k; throw h;
  }
}
async function jsonTek(sample, komut, secenek) {
  const r = await sampleCagir(sample, komut, secenek);
  try { return jsonAyikla(r.text); } catch (e1) {
    const r2 = await sampleCagir(sample, komut + '\n\nÖNEMLİ: Önceki yanıtın JSON değildi. Hiçbir açıklama, uyarı veya yorum yazma; yalnızca istenen JSON\'u döndür. Belgede veri yoksa boş dizi [] ya da alanları null olan JSON döndür.', secenek);
    try { return jsonAyikla(r2.text); } catch { throw e1; }
  }
}

/* ============ belge analizi (Gemini yerine Claude) ============ */
pdfjsLib.GlobalWorkerOptions.workerSrc = 'about:blank';
const gorselBlob = canvas => new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.85));

async function parca(f, gorselVar) {
  const ext = f.name.split('.').pop().toLowerCase();
  if (f.type.startsWith('image/')) {
    if (!gorselVar) throw new Error('Bu ortamda görsel analizi açık değil. Görsel yerine PDF, Excel veya Word deneyin.');
    return { gorseller: [f] };
  }
  if (ext === 'pdf') {
    const pdf = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise;
    let metin = '';
    for (let i = 1; i <= Math.min(pdf.numPages, 40); i++) {
      // tablo satırlarını korumak için metin parçalarını y konumuna göre satırlara, x konumuna göre hücrelere ayır
      const tc = await (await pdf.getPage(i)).getTextContent();
      const satirlar = [];
      tc.items.filter(x => x.str && x.str.trim()).forEach(x => {
        const y = x.transform[5];
        let sr = satirlar.find(r => Math.abs(r.y - y) < 3);
        if (!sr) { sr = { y, p: [] }; satirlar.push(sr); }
        sr.p.push({ x: x.transform[4], w: x.width || 0, t: x.str.trim() });
      });
      satirlar.sort((a, b) => b.y - a.y).forEach(sr => {
        sr.p.sort((a, b) => a.x - b.x);
        let t = '', son = null;
        sr.p.forEach(c => { t += (son === null ? '' : (c.x - son > 4 ? ' | ' : ' ')) + c.t; son = c.x + c.w; });
        metin += t + '\n';
      });
      metin += `\n[sayfa ${i} sonu]\n`;
    }
    { const yalin = metin.replace(/\[sayfa \d+ sonu\]/g, '').replace(/\s/g, '').length;
      if (yalin > 200 && (yalin / Math.min(pdf.numPages, 40) > 120 || !gorselVar)) {
        // kısa resmi formlar (ruhsat, iskan) taranıp metne çevrilmiş olabilir; kutulardaki el yazısı / küçük değerler metinde kaybolur, bu yüzden ilk sayfaların görüntüsü de eklenir
        if (!gorselVar || pdf.numPages > 6) return { metin };
        // ilk sayfa üst ve alt yarı olarak (küçük kutular okunabilsin diye büyük çözünürlükte), ikinci sayfa tek parça
        const gorseller = [];
        for (let i = 1; i <= Math.min(pdf.numPages, 2); i++) {
          const pg = await pdf.getPage(i), vp = pg.getViewport({ scale: i === 1 ? 2.6 : 1.8 });
          const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
          await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
          if (i === 1) {
            const yuk = Math.round(cv.height * 0.55);
            for (const ust of [0, cv.height - yuk]) {
              const k = document.createElement('canvas'); k.width = cv.width; k.height = yuk;
              k.getContext('2d').drawImage(cv, 0, ust, cv.width, yuk, 0, 0, cv.width, yuk);
              gorseller.push(await gorselBlob(k)); k.width = k.height = 0;
            }
          } else gorseller.push(await gorselBlob(cv));
          cv.width = cv.height = 0;
        }
        return { metin, gorseller };
      } }
    if (!gorselVar) throw new Error(`"${f.name}" taranmış bir PDF görünüyor ve görsel analizi bu ortamda kapalı.`);
    const gorseller = [];
    for (let i = 1; i <= Math.min(pdf.numPages, 12); i++) {
      const pg = await pdf.getPage(i), vp = pg.getViewport({ scale: 1.6 });
      const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
      await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      gorseller.push(await gorselBlob(cv)); cv.width = cv.height = 0;
    }
    return { gorseller };
  }
  if (['xlsx', 'xls', 'csv'].includes(ext)) {
    const wb = XLSX.read(await f.arrayBuffer());
    return { metin: wb.SheetNames.map(n => `# Sayfa: ${n}\n${XLSX.utils.sheet_to_csv(wb.Sheets[n])}`).join('\n') };
  }
  if (ext === 'docx') return { metin: (await mammoth.extractRawText({ arrayBuffer: await f.arrayBuffer() })).value };
  throw new Error(`"${f.name}" okunamadı. Eski .doc yerine .docx olarak kaydedip tekrar yükleyin.`);
}

// "1.234,56" / "1234.5" / 1234 gibi değerleri sayıya çevirir (okunamazsa 0)
const sayiTR = v => {
  if (v == null || v === '') return 0;
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  let t = String(v).replace(/[^\d.,-]/g, '');
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if ((t.match(/\./g) || []).length > 1 || /^\d{1,3}\.\d{3}$/.test(t)) t = t.replace(/\./g, '');
  const n = Number(t);
  return Number.isFinite(n) ? n : 0;
};
async function pdfSayfaGorselleri(f, adet) {
  const pdf = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise;
  const out = [];
  for (let i = 1; i <= Math.min(pdf.numPages, adet); i++) {
    const pg = await pdf.getPage(i), vp = pg.getViewport({ scale: 1.8 });
    const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
    await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
    out.push(await gorselBlob(cv)); cv.width = cv.height = 0;
  }
  try { pdf.destroy(); } catch { /* sessiz */ }
  return out;
}

const KABUL = '.pdf,.jpg,.jpeg,.png,.xlsx,.xls,.csv,.docx,.doc';
const boyut = b => (b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.ceil(b / 1024) + ' KB');
const uzanti = ad => (ad.split('.').pop() || '').toLowerCase();
const fmt = n => (Number(n) || 0).toLocaleString('tr-TR', { maximumFractionDigits: 2 });
/* ============ tam ekran belge görüntüleyici ============ */
function BelgeGoruntule({ liste, bas, kapat }) {
  const [i, setI] = useState(bas);
  const [zoom, setZoom] = useState(100);
  const [d, setD] = useState({ yukleniyor: true, hata: '', tur: '', gorseller: [], sayfalar: [], metin: '' });
  const b = liste[i];
  const git = k => setI(x => Math.min(liste.length - 1, Math.max(0, x + k)));

  useEffect(() => {
    const t = e => { if (e.key === 'Escape') kapat(); else if (e.key === 'ArrowRight') git(1); else if (e.key === 'ArrowLeft') git(-1); };
    window.addEventListener('keydown', t);
    return () => window.removeEventListener('keydown', t);
  }, []);

  useEffect(() => {
    let iptal = false; const urller = [];
    setD({ yukleniyor: true, hata: '', tur: '', gorseller: [], sayfalar: [], metin: '' }); setZoom(100);
    (async () => {
      try {
        const ext = uzanti(b.ad);
        if ((b.tip || '').startsWith('image/') || ['jpg', 'jpeg', 'png'].includes(ext)) {
          const u = URL.createObjectURL(b.blob); urller.push(u);
          if (!iptal) setD({ yukleniyor: false, hata: '', tur: 'gorsel', gorseller: [u], sayfalar: [], metin: '' });
        } else if (ext === 'pdf') {
          const pdf = await pdfjsLib.getDocument({ data: await b.blob.arrayBuffer() }).promise;
          const sayfalar = [];
          for (let n = 1; n <= Math.min(pdf.numPages, 60); n++) {
            const pg = await pdf.getPage(n), vp = pg.getViewport({ scale: 1.8 });
            const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
            await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
            sayfalar.push(cv.toDataURL('image/jpeg', 0.88));
            if (iptal) return;
            if (n === 1) setD({ yukleniyor: false, hata: '', tur: 'pdf', gorseller: [], sayfalar: [...sayfalar], metin: pdf.numPages > 60 ? `İlk 60 sayfa gösteriliyor (toplam ${pdf.numPages}).` : '' });
          }
          if (!iptal) setD({ yukleniyor: false, hata: '', tur: 'pdf', gorseller: [], sayfalar, metin: pdf.numPages > 60 ? `İlk 60 sayfa gösteriliyor (toplam ${pdf.numPages}).` : '' });
        } else if (['xlsx', 'xls', 'csv'].includes(ext)) {
          const wb = XLSX.read(await b.blob.arrayBuffer());
          const sayfalar = wb.SheetNames.map(ad => ({ ad, satirlar: XLSX.utils.sheet_to_json(wb.Sheets[ad], { header: 1, defval: '' }).slice(0, 300).map(r => r.slice(0, 30)) }));
          if (!iptal) setD({ yukleniyor: false, hata: '', tur: 'tablo', gorseller: [], sayfalar, metin: '' });
        } else if (ext === 'docx') {
          const metin = (await mammoth.extractRawText({ arrayBuffer: await b.blob.arrayBuffer() })).value;
          if (!iptal) setD({ yukleniyor: false, hata: '', tur: 'metin', gorseller: [], sayfalar: [], metin });
        } else if (!iptal) setD({ yukleniyor: false, hata: 'Bu dosya türü önizlenemiyor (eski .doc dosyaları desteklenmez).', tur: '', gorseller: [], sayfalar: [], metin: '' });
      } catch (e) { if (!iptal) setD({ yukleniyor: false, hata: 'Belge açılamadı: ' + ((e && e.message) || 'bilinmeyen hata'), tur: '', gorseller: [], sayfalar: [], metin: '' }); }
    })();
    return () => { iptal = true; urller.forEach(u => URL.revokeObjectURL(u)); };
  }, [i]);

  const yakinlasabilir = d.tur === 'gorsel' || d.tur === 'pdf';
  const dugme = 'grid size-9 place-items-center rounded-lg text-white hover:bg-white/15 disabled:opacity-30';
  return (
    <div role="dialog" aria-modal="true" aria-label={`Belge: ${b.ad}`} className="fixed inset-0 z-[80] flex flex-col bg-ink-900/97" style={{ backgroundColor: 'rgba(12,22,48,.97)' }}>
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-white">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{b.ad}</p>
          <p className="num truncate text-xs text-ink-300">{b.etiket} · {boyut(b.boyut)} · {i + 1} / {liste.length}</p>
        </div>
        {yakinlasabilir && (
          <div className="flex items-center gap-1">
            <button className={dugme} onClick={() => setZoom(z => Math.max(40, z - 20))} aria-label="Uzaklaştır"><Ik n="minus" /></button>
            <button className="num min-w-12 rounded-lg px-1 text-xs hover:bg-white/15" onClick={() => setZoom(100)} aria-label="Sığdır">%{zoom}</button>
            <button className={dugme} onClick={() => setZoom(z => Math.min(300, z + 20))} aria-label="Yakınlaştır"><Ik n="plus" /></button>
          </div>
        )}
        <button className={dugme} disabled={i === 0} onClick={() => git(-1)} aria-label="Önceki belge"><Ik n="left" /></button>
        <button className={dugme} disabled={i === liste.length - 1} onClick={() => git(1)} aria-label="Sonraki belge"><Ik n="right" /></button>
        <button className={dugme} onClick={kapat} aria-label="Kapat"><Ik n="x" c="size-5" /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3 sm:p-6">
        {d.yukleniyor && <p className="flex items-center justify-center gap-2 pt-20 text-sm text-ink-300"><span className="animate-spin"><Ik n="spin" /></span> Belge açılıyor…</p>}
        {d.hata && <p role="alert" className="mx-auto mt-20 max-w-md rounded-xl bg-white p-4 text-center text-sm text-ink-700">{d.hata}</p>}
        {d.tur === 'gorsel' && <img src={d.gorseller[0]} alt={b.ad} style={{ width: `${zoom}%`, maxWidth: 'none' }} className="mx-auto block h-auto rounded bg-white shadow-xl" />}
        {d.tur === 'pdf' && (
          <div className="mx-auto space-y-4" style={{ width: `${zoom}%`, maxWidth: zoom > 100 ? 'none' : '1100px' }}>
            {d.sayfalar.map((s, k) => <img key={k} src={s} alt={`${b.ad} sayfa ${k + 1}`} className="block h-auto w-full rounded bg-white shadow-xl" />)}
            {d.metin && <p className="text-center text-xs text-ink-300">{d.metin}</p>}
          </div>
        )}
        {d.tur === 'tablo' && (
          <div className="mx-auto max-w-6xl space-y-6">
            {d.sayfalar.map(s => (
              <div key={s.ad}>
                <p className="mb-2 text-sm font-semibold text-white">{s.ad}</p>
                <div className="overflow-x-auto rounded-lg bg-white">
                  <table className="num min-w-full text-xs"><tbody className="divide-y divide-line">
                    {s.satirlar.map((r, a) => <tr key={a}>{r.map((h, c) => <td key={c} className="whitespace-nowrap border-r border-line px-2 py-1">{String(h)}</td>)}</tr>)}
                  </tbody></table>
                </div>
              </div>
            ))}
          </div>
        )}
        {d.tur === 'metin' && <pre className="mx-auto max-w-3xl whitespace-pre-wrap rounded-lg bg-white p-6 font-sans text-sm leading-relaxed">{d.metin || '(Belgede metin bulunamadı)'}</pre>}
      </div>
    </div>
  );
}
const Kart = ({ no, baslik, sag, children, sik, sinif }) => (
  <section className={`rounded-2xl border border-line bg-white p-5 shadow-sm ${sinif || ''}`}>
    <div className={`${sik ? 'mb-2.5' : 'mb-4'} flex items-center justify-between gap-3`}>
      <h3 className="flex items-center gap-2 text-sm font-bold"><span className="num text-xs text-ink-300">{no}</span>{baslik}</h3>
      {sag}
    </div>
    <div className={sik ? 'space-y-2' : 'space-y-4'}>{children}</div>
  </section>
);
const Alan = ({ id, etiket, deger, onDeger, birim, adim = 'any', ek }) => (
  <label className="block min-w-0 text-xs font-semibold text-ink-700" htmlFor={id}>
    {etiket}
    <div className="mt-1 flex items-center rounded-lg border border-line bg-white px-3 py-2 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
      <input id={id} type="number" min="0" step={adim} inputMode="decimal" value={deger || ''} onFocus={e => e.target.select()}
        onKeyDown={e => e.key === 'Enter' && e.preventDefault()} onChange={e => onDeger(e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)))}
        className="num w-full min-w-0 bg-transparent text-sm font-semibold outline-none" />
      {birim && <span className="ml-1.5 shrink-0 text-xs font-semibold text-ink-300">{birim}</span>}
    </div>
    {ek}
  </label>
);
const Uyari = ({ tip = 'amber', baslik, children }) => (
  <div role="alert" className={`flex gap-3 rounded-xl p-4 text-sm ${tip === 'red' ? 'bg-red-50 text-red-900' : 'bg-uyari-50 text-uyari-900'}`}>
    <span className="mt-0.5 shrink-0"><Ik n="alert" c="size-4" /></span>
    <div><b className="block">{baslik}</b><span className="opacity-90">{children}</span></div>
  </div>
);
const Metrik = ({ etiket, deger, alt, vurgu }) => (
  <div className="min-w-0 rounded-xl border border-line bg-white p-4">
    <p className="text-xs text-ink-500">{etiket}</p>
    <p className={`num mt-1 truncate text-xl font-semibold ${vurgu || ''}`}>{deger}</p>
    <p className="mt-0.5 text-[11px] text-ink-500">{alt}</p>
  </div>
);
const YB = (() => {
const OFFICIAL_SOURCES = {
    resmiGazeteUrl: 'https://www.resmigazete.gov.tr/eskiler/2026/02/20260203-4.htm',
    resmiGazeteTitle: '03 Şubat 2026 Tarihli ve 33157 Sayılı Resmî Gazete (2026 Yılı Yapı Yaklaşık Birim Maliyetleri Tebliği)',
    historicalUnitPricesUrl: 'https://yfk.csb.gov.tr/tebligler-iscilikler-i-329',
    historicalUnitPricesTitle: 'ÇŞB YFK Yapı Yaklaşık Birim Maliyetleri Tebliğleri',
    yonetmelikUrl: 'https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=31301&MevzuatTur=7&MevzuatTertip=5',
    yonetmelikTitle: 'Yapı Müteahhitlerinin Sınıflandırılması ve Kayıtlarının Tutulması Hakkında Yönetmelik',
    yiUfeUrl: 'https://www.hakedis.org/endeksler/yi-ufe-yurtici-uretici-fiyat-endeksi',
    yiUfeTitle: 'TÜİK / Hakedis.org Yİ-ÜFE (2003=100) Yurt İçi Üretici Fiyat Endeksi Tablosu',
    qualificationPdfUrl: '/assets/aistudio/Yap-m-M-teahhitli-i-Yeterlilik-Tablosu-03-02-2026-20260205141943_5559adca.pdf',
    qualificationTableTitle: 'Müteahhitlik Sınıflandırma Kriterleri Tablosu (Şubat 2026)',
    jointVentureGuidePdfUrl: '/assets/aistudio/ortak-g-r-s-m-20250603132620-20260205143423_48ae00b2.pdf',
    jointVentureGuideTitle: 'Ortak Girişim Başvuru Evrakları ve Ortaklığın Grubunu Belirleme Esasları (Ek-1, Ek-5, Ek-6, Ek-7)',
    jointVentureMatrixPdfUrl: '/assets/aistudio/ortak-g-r-s-m-yeterl-k-tablosu-20230728102104_f0c95d38.pdf',
    jointVentureMatrixTitle: 'Ortaklıkta Bir Üst Gruba Geçme Kuralları Tablosu (Pilot %60 / Küçük Ortaklar %10)',
};
const ORTAK_GIRISIM_NACE_CODES = [
    '412001',
    '412002',
    '412003',
    '412004',
    '421101',
    '421301',
    '421302',
    '422202',
    '429103',
    '429901',
    '429902',
    '429904',
    '439910',
    '449915',
];
const ORTAK_GIRISIM_REQUIRED_DOCS = [
    {
        order: 1,
        title: 'Ortak Girişim Başvuru Dilekçesi',
        formCode: 'Örnek 2',
        detail: 'Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğüne hitaben ortak girişim unvanı ve adres bilgileriyle imzalanır.',
    },
    {
        order: 2,
        title: 'Yapı Müteahhitliği Yetki Belgesi Numarası Başvuru Formu',
        formCode: 'Ek-1',
        detail: 'Ortak girişim bilgileri, tebligat adresi, KEP/e-posta bilgileri doldurularak pilot/yetkili ortaklarca imzalanır.',
    },
    {
        order: 3,
        title: 'Sicil Durumu Beyannamesi',
        formCode: 'Ek-5',
        detail: 'İflas, konkordato, kamu ihalelerinden yasaklılık ve mesleki faaliyetten men durumu bulunmadığına dair beyan.',
    },
    {
        order: 4,
        title: 'Noter Onaylı Ortaklık Sözleşmesi Aslı',
        detail: 'Ortaklık hisse oranlarını ve pilot/koordinatör ortağı gösteren noter tasdikli iş ortaklığı sözleşmesi aslı.',
    },
    {
        order: 5,
        title: 'Ortak Girişim Beyannamesi',
        formCode: 'Ek-6',
        detail: 'Pilot ortak ve özel ortakların kendi yetki belge numaralarını, gruplarını ve ortaklık oranlarını gösteren imzalı beyanname.',
    },
    {
        order: 6,
        title: 'Bildirim Yükümlülüğü Taahhütnamesi',
        formCode: 'Ek-7',
        detail: 'Başvuru evraklarındaki şartlarda değişiklik olması halinde İl Müdürlüğüne bildirim yapılacağına dair taahhütname.',
    },
    {
        order: 7,
        title: 'Oda Kayıt / Faaliyet Belgesi (Başvuru Yılı İçinde Alınmış Aslı veya E-İmzalı)',
        detail: 'Gerçek kişilerde ilgili inşaat NACE kodlarından en az birini içeren Ticaret/Sanayi veya Esnaf ve Sanatkârlar Odası Faaliyet Belgesi.',
    },
    {
        order: 8,
        title: 'Türkiye Ticaret Sicil Gazetesi (Tüzel Kişiler İçin)',
        detail: 'Şirket ana sözleşmesi ve son ortaklık/temsil yapısını gösteren onaylı veya barkodlu Ticaret Sicil Gazetesi sureti.',
    },
    {
        order: 9,
        title: 'Vergi Mükellefiyet Durum Belgesi',
        detail: 'Gelir İdaresi Başkanlığından (İnteraktif Vergi Dairesi) alınan güncel faal mükellefiyet durum yazısı.',
    },
    {
        order: 10,
        title: 'Kayıtlı Elektronik Posta (KEP) Adresi',
        detail: 'PTT şubelerinden veya yetkili hizmet sağlayıcılardan temin edilmiş aktif KEP adresi.',
    },
    {
        order: 11,
        title: 'Halk Bankası A.Ş. Döner Sermaye Ücret Dekontları',
        detail: 'Başvuruda YAMBİS + Grup Tayin Ücreti (iadesiz); komisyon onayı ve SMS bildirimi sonrasında ise Grup Kayıt Ücreti yatırılır.',
    },
];
const EXPERIENCE_ROLE_LABELS = {
    yuklenici_ekap: 'EKAP Kayıtlı İş Deneyim Belgesi — Yüklenici (B Üst Yapı · %100)',
    iskan_80_dogrulamali: 'Yapı Kullanma İzin Belgesi (İskan) — EKAP Kapsamı Dışı + %80 SGK/Fatura Doğrulamalı (%100)',
    iskan_80_eksik: 'İskan Ruhsatı — EKAP Kaydı Mümkün İş veya %80 SGK/Fatura Doğrulaması Eksik (Geçersiz · 0 TL)',
    kamu_alt_taseron_ekap: 'Kamu Kurumu Onaylı & EKAP Kayıtlı Alt Taşeron İş Deneyim Belgesi (%100)',
    is_denetleme_ekap: 'EKAP Kayıtlı İş Denetleme Belgesi — Şantiye Şefi / Denetim (%20 Değerlendirilir)',
    gecersiz_belge: 'Özel Sektör Alt Taşeron / Tek Başına Yapı Ruhsatı / Kabul Tutanağı / EKAP’sız (Geçersiz · 0 TL)',
};
const OWNERSHIP_STATUS_LABELS = {
    belge_sahibi: 'Belge Sahibi Gerçek veya Tüzel Kişi (Doğrudan Kendi Başvurusu)',
    tuzel_51_1yil_uygun: 'Tüzel Kişilik Ortağı — Belge Sahibi En Az 1 Yıldır >%50 (%51+) Hisseye Sahip (Geçerli)',
    tuzel_51_eksik: 'Tüzel Kişilik Ortağı — Hisse <%51 veya 1 Yıldan Az Ortaklık (Kullanılamaz · 0 TL)',
    sermaye_sirketi_ayrilan_ortak: 'Sermaye Şirketinden (A.Ş./Ltd.) Ayrılan Ortak — Şirket Deneyimi Kullanılamaz (0 TL)',
    sahis_sirketi_ayrilan_ortak: 'Şahıs Şirketinden Ayrılan Ortak (Komanditer Hariç) — Hisse Oranında Şahsi Deneyim',
    devir_kiralama: 'Devir / Kiralama / Satış Yoluyla Başkasına Ait Belge (Kesin Yasak · 0 TL)',
};
// Hakedis.org (https://www.hakedis.org/yapi-yaklasik-maliyetleri/) Resmî Gazete Tebliğleri Yapı Yaklaşık Birim Maliyetleri (TL/m²)
const HISTORICAL_BUILDING_UNIT_PRICES = [
    {
        id: '2026',
        label: '2026 Yılı',
        startDate: '2026-02-03',
        endDate: '2099-12-31',
        rgDate: '2026-02-03',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2017/05/2026_yapi_yaklasik_birim_maliyetleri.pdf',
        prices: {
            'I-A': 2_600, 'I-B': 3_900, 'I-C': 4_200, 'I-D': 4_800,
            'II-A': 8_100, 'II-B': 12_500, 'II-C': 15_100,
            'III-A': 19_800, 'III-B': 21_050, 'III-C': 23_400,
            'IV-A': 26_450, 'IV-B': 33_900, 'IV-C': 40_500,
            'V-A': 42_350, 'V-B': 43_850, 'V-C': 48_750, 'V-D': 53_500, 'V-E': 103_500,
        },
    },
    {
        id: '2025',
        label: '2025 Yılı',
        startDate: '2025-01-31',
        endDate: '2026-02-02',
        rgDate: '2025-01-31',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2025/01/2025_Yapi_Yaklasik_Birim_Maliyetleri.pdf',
        prices: {
            'I-A': 2_100, 'I-B': 3_050, 'I-C': 3_300, 'I-D': 3_900,
            'II-A': 6_600, 'II-B': 10_200, 'II-C': 12_400,
            'III-A': 17_100, 'III-B': 18_200, 'III-C': 19_150,
            'IV-A': 21_500, 'IV-B': 27_500, 'IV-C': 32_600,
            'V-A': 34_400, 'V-B': 35_600, 'V-C': 39_500, 'V-D': 43_400, 'V-E': 86_250,
        },
    },
    {
        id: '2024',
        label: '2024 Yılı',
        startDate: '2024-02-20',
        endDate: '2025-01-30',
        rgDate: '2024-02-20',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2024/02/2024_yapi_yaklasik_birim_maliyetleri.pdf',
        prices: {
            'I-A': 1_450, 'I-B': 2_100,
            'II-A': 3_500, 'II-B': 5_250, 'II-C': 7_750,
            'III-A': 12_250, 'III-B': 14_400,
            'IV-A': 15_300, 'IV-B': 17_400, 'IV-C': 18_700,
            'V-A': 21_300, 'V-B': 22_250, 'V-C': 24_300, 'V-D': 26_800,
        },
    },
    {
        id: '2023-02',
        label: '2023 / 2. Dönem',
        startDate: '2023-08-12',
        endDate: '2024-02-19',
        rgDate: '2023-08-12',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2023/08/2023_2_Donem_yapi_Yaklasik_Birim_Maliyetleri-1.pdf',
        prices: {
            'I-A': 1_050, 'I-B': 1_550,
            'II-A': 2_600, 'II-B': 3_800, 'II-C': 5_350,
            'III-A': 7_500, 'III-B': 9_000,
            'IV-A': 10_200, 'IV-B': 12_050, 'IV-C': 12_450,
            'V-A': 13_800, 'V-B': 16_250, 'V-C': 18_100, 'V-D': 21_400,
        },
    },
    {
        id: '2023-01',
        label: '2023 / 1. Dönem',
        startDate: '2023-02-11',
        endDate: '2023-08-11',
        rgDate: '2023-02-11',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2017/05/2023_yapi_yaklasik_birim_maliyetleri.pdf',
        prices: {
            'I-A': 865, 'I-B': 1_320,
            'II-A': 2_195, 'II-B': 3_200, 'II-C': 3_575,
            'III-A': 4_600, 'III-B': 6_350,
            'IV-A': 6_825, 'IV-B': 8_100, 'IV-C': 8_825,
            'V-A': 10_650, 'V-B': 12_950, 'V-C': 14_350, 'V-D': 16_950,
        },
    },
    {
        id: '2022-03',
        label: '2022 / 3. Dönem',
        startDate: '2022-09-13',
        endDate: '2023-02-10',
        rgDate: '2022-09-13',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2022/09/Yapi_yaklasik_Birim_Maliyetleri_2022_03.pdf',
        prices: {
            'I-A': 650, 'I-B': 990,
            'II-A': 1_650, 'II-B': 2_400, 'II-C': 2_685,
            'III-A': 3_450, 'III-B': 4_650,
            'IV-A': 4_950, 'IV-B': 5_900, 'IV-C': 6_400,
            'V-A': 7_700, 'V-B': 9_350, 'V-C': 10_300, 'V-D': 12_150,
        },
    },
    {
        id: '2022-02',
        label: '2022 / 2. Dönem',
        startDate: '2022-06-21',
        endDate: '2022-09-12',
        rgDate: '2022-06-21',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2017/05/Yapi_Yaklasik_Birim_Maliyetleri_2022_02.pdf',
        prices: {
            'I-A': 605, 'I-B': 910,
            'II-A': 1_500, 'II-B': 2_210, 'II-C': 2_425,
            'III-A': 3_200, 'III-B': 4_275,
            'IV-A': 4_580, 'IV-B': 5_440, 'IV-C': 5_875,
            'V-A': 7_090, 'V-B': 8_595, 'V-C': 9_525, 'V-D': 11_175,
        },
    },
    {
        id: '2022-01',
        label: '2022 / 1. Dönem',
        startDate: '2022-02-18',
        endDate: '2022-06-20',
        rgDate: '2022-02-18',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2022/02/2022-Yapi-yaklasik-birim-maliyetleri.pdf',
        prices: {
            'I-A': 425, 'I-B': 640,
            'II-A': 1_050, 'II-B': 1_550, 'II-C': 1_700,
            'III-A': 2_250, 'III-B': 3_000,
            'IV-A': 3_200, 'IV-B': 3_800, 'IV-C': 4_100,
            'V-A': 4_950, 'V-B': 6_000, 'V-C': 6_650, 'V-D': 7_800,
        },
    },
    {
        id: '2021',
        label: '2021 Yılı',
        startDate: '2021-03-24',
        endDate: '2022-02-17',
        rgDate: '2021-03-24',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2021/03/2021-yapi-yaklasik-birim-maliyetleri.pdf',
        prices: {
            'I-A': 255, 'I-B': 390,
            'II-A': 640, 'II-B': 940, 'II-C': 1_030,
            'III-A': 1_360, 'III-B': 1_800,
            'IV-A': 1_920, 'IV-B': 2_300, 'IV-C': 2_480,
            'V-A': 2_970, 'V-B': 3_600, 'V-C': 4_000, 'V-D': 4_700,
        },
    },
    {
        id: '2020',
        label: '2020 Yılı',
        startDate: '2020-03-10',
        endDate: '2021-03-23',
        rgDate: '2020-03-10',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2020/03/2020-yapi-yaklasik-birim-maliyetleri.pdf',
        prices: {
            'I-A': 210, 'I-B': 310,
            'II-A': 510, 'II-B': 750, 'II-C': 820,
            'III-A': 1_100, 'III-B': 1_450,
            'IV-A': 1_550, 'IV-B': 1_850, 'IV-C': 2_000,
            'V-A': 2_400, 'V-B': 2_900, 'V-C': 3_250, 'V-D': 3_800,
        },
    },
    {
        id: '2019',
        label: '2019 Yılı',
        startDate: '2019-03-16',
        endDate: '2020-03-09',
        rgDate: '2019-03-16',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2017/05/2019-Yapi-yaklasik-birim-maliyetleri.pdf',
        prices: {
            'I-A': 185, 'I-B': 275,
            'II-A': 450, 'II-B': 590, 'II-C': 710,
            'III-A': 980, 'III-B': 1_210,
            'IV-A': 1_270, 'IV-B': 1_470, 'IV-C': 1_630,
            'V-A': 2_010, 'V-B': 2_485, 'V-C': 2_850, 'V-D': 3_360,
        },
    },
    {
        id: '2018',
        label: '2018 Yılı',
        startDate: '2018-04-26',
        endDate: '2019-03-15',
        rgDate: '2018-04-26',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2017/05/2018-yapi-yaklasik-birim-maliyetleri.pdf',
        prices: {
            'I-A': 153, 'I-B': 228,
            'II-A': 369, 'II-B': 483, 'II-C': 578,
            'III-A': 800, 'III-B': 966,
            'IV-A': 1_016, 'IV-B': 1_177, 'IV-C': 1_308,
            'V-A': 1_642, 'V-B': 2_033, 'V-C': 2_331, 'V-D': 2_746,
        },
    },
    {
        id: '2017',
        label: '2017 Yılı',
        startDate: '2017-05-04',
        endDate: '2018-04-25',
        rgDate: '2017-05-04',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2017-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 133, 'I-B': 198,
            'II-A': 320, 'II-B': 419, 'II-C': 502,
            'III-A': 694, 'III-B': 838,
            'IV-A': 882, 'IV-B': 1_021, 'IV-C': 1_135,
            'V-A': 1_425, 'V-B': 1_764, 'V-C': 2_023, 'V-D': 2_383,
        },
    },
    {
        id: '2016',
        label: '2016 Yılı',
        startDate: '2016-04-09',
        endDate: '2017-05-03',
        rgDate: '2016-04-09',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2016-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 118, 'I-B': 180,
            'II-A': 290, 'II-B': 390, 'II-C': 460,
            'III-A': 630, 'III-B': 750,
            'IV-A': 800, 'IV-B': 920, 'IV-C': 1_030,
            'V-A': 1_320, 'V-B': 1_610, 'V-C': 1_835, 'V-D': 2_150,
        },
    },
    {
        id: '2015',
        label: '2015 Yılı',
        startDate: '2015-03-19',
        endDate: '2016-04-08',
        rgDate: '2015-03-19',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2015-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 110, 'I-B': 170,
            'II-A': 270, 'II-B': 370, 'II-C': 430,
            'III-A': 590, 'III-B': 700,
            'IV-A': 750, 'IV-B': 860, 'IV-C': 960,
            'V-A': 1_230, 'V-B': 1_500, 'V-C': 1_710, 'V-D': 2_040,
        },
    },
    {
        id: '2014',
        label: '2014 Yılı',
        startDate: '2014-05-06',
        endDate: '2015-03-18',
        rgDate: '2014-05-06',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2014-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 100, 'I-B': 160,
            'II-A': 250, 'II-B': 350, 'II-C': 400,
            'III-A': 550, 'III-B': 650,
            'IV-A': 700, 'IV-B': 800, 'IV-C': 900,
            'V-A': 1_150, 'V-B': 1_400, 'V-C': 1_600, 'V-D': 1_900,
        },
    },
    {
        id: '2013',
        label: '2013 Yılı',
        startDate: '2013-04-24',
        endDate: '2014-05-05',
        rgDate: '2013-04-24',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2013-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 85, 'I-B': 145,
            'II-A': 235, 'II-B': 320, 'II-C': 370,
            'III-A': 490, 'III-B': 585,
            'IV-A': 650, 'IV-B': 730, 'IV-C': 840,
            'V-A': 1_040, 'V-B': 1_270, 'V-C': 1_450, 'V-D': 1_750,
        },
    },
    {
        id: '2012',
        label: '2012 Yılı',
        startDate: '2012-04-28',
        endDate: '2013-04-23',
        rgDate: '2012-04-28',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2012-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 80, 'I-B': 140,
            'II-A': 225, 'II-B': 305, 'II-C': 360,
            'III-A': 475, 'III-B': 560,
            'IV-A': 615, 'IV-B': 695, 'IV-C': 800,
            'V-A': 1_015, 'V-B': 1_240, 'V-C': 1_400, 'V-D': 1_690,
        },
    },
    {
        id: '2011',
        label: '2011 Yılı',
        startDate: '2011-04-28',
        endDate: '2012-04-27',
        rgDate: '2011-04-28',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2011-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 80, 'I-B': 137,
            'II-A': 216, 'II-B': 297, 'II-C': 343,
            'III-A': 482, 'III-B': 565,
            'IV-A': 625, 'IV-B': 701, 'IV-C': 819,
            'V-A': 1_035, 'V-B': 1_235, 'V-C': 1_415, 'V-D': 1_710,
        },
    },
    {
        id: '2010',
        label: '2010 Yılı',
        startDate: '2010-04-01',
        endDate: '2011-04-27',
        rgDate: '2010-04-01',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2010-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 73, 'I-B': 127,
            'II-A': 201, 'II-B': 276,
            'III-A': 448, 'III-B': 511,
            'IV-A': 577, 'IV-B': 640, 'IV-C': 761,
            'V-A': 945, 'V-B': 1_144, 'V-C': 1_279, 'V-D': 1_559,
        },
    },
    {
        id: '2009',
        label: '2009 Yılı',
        startDate: '2009-03-19',
        endDate: '2010-03-31',
        rgDate: '2009-03-19',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2009-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 71, 'I-B': 123,
            'II-A': 195, 'II-B': 268,
            'III-A': 437, 'III-B': 498,
            'IV-A': 561, 'IV-B': 622, 'IV-C': 746,
            'V-A': 926, 'V-B': 1_122, 'V-C': 1_279, 'V-D': 1_528,
        },
    },
    {
        id: '2008',
        label: '2008 Yılı',
        startDate: '2008-03-26',
        endDate: '2009-03-18',
        rgDate: '2008-03-26',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2008-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 65, 'I-B': 112,
            'II-A': 178, 'II-B': 245,
            'III-A': 399, 'III-B': 455,
            'IV-A': 513, 'IV-B': 568, 'IV-C': 682,
            'V-A': 846, 'V-B': 1_025, 'V-C': 1_169, 'V-D': 1_396,
        },
    },
    {
        id: '2007',
        label: '2007 Yılı',
        startDate: '2007-03-10',
        endDate: '2008-03-25',
        rgDate: '2007-03-10',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2007-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 61, 'I-B': 105,
            'II-A': 167, 'II-B': 230,
            'III-A': 375, 'III-B': 427,
            'IV-A': 482, 'IV-B': 533, 'IV-C': 640,
            'V-A': 794, 'V-B': 962, 'V-C': 1_098, 'V-D': 1_311,
        },
    },
    {
        id: '2006',
        label: '2006 Yılı',
        startDate: '2006-03-12',
        endDate: '2007-03-09',
        rgDate: '2006-03-12',
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2006-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 54, 'I-B': 94,
            'II-A': 149, 'II-B': 205,
            'III-A': 334, 'III-B': 381,
            'IV-A': 430, 'IV-B': 475, 'IV-C': 571,
            'V-A': 708, 'V-B': 858, 'V-C': 979, 'V-D': 1_169,
        },
    },
    {
        id: '2005',
        label: '2005 Yılı',
        startDate: '2005-01-01',
        endDate: '2006-03-11',
        rgDate: null,
        pdfUrl: 'https://www.hakedis.org/wp-content/uploads/2016/11/2005-Yap%C4%B1-Yakla%C5%9F%C4%B1k-Birim-Maliyetleri.pdf',
        prices: {
            'I-A': 51, 'I-B': 89,
            'II-A': 141, 'II-B': 193,
            'III-A': 315, 'III-B': 359,
            'IV-A': 406, 'IV-B': 448, 'IV-C': 539,
            'V-A': 668, 'V-B': 809, 'V-C': 924, 'V-D': 1_103,
        },
    },
];
const YAPI_SINIR_DEGERI_2026 = 1_238_250_000;
const G1_ASGARI_IS_DENEYIMI_2026 = 61_912_500;
const DIPLOMA_YILLIK_DENEYIM_2026 = 6_879_167;
const DIPLOMA_YILLIK_DENEYIM_2024 = 5_668_750;
// Yönetmelik değişikliği (RG 19.12.2026/33465, yürürlük 1.1.2027): kural BAŞVURU TARİHİNE göre seçilir (kullanıcı kararı 22.12.2026).
// 31.12.2026'ya kadarki başvurular eski, 1.1.2027 ve sonrası yeni kuralla hesaplanır. 2027 birim maliyet tebliği çıkınca yapı sınır bedeli güncellenmelidir.
const YENI_KURAL_TARIHI = '2027-01-01';
const yeniKuralMi = (basvuruTarihi) => (normalizeIsoDate(basvuruTarihi) || '') >= YENI_KURAL_TARIHI;
const DIPLOMA_YILLIK_DENEYIM_YENI = Math.round(YAPI_SINIR_DEGERI_2026 * 0.01 * 100) / 100; // 13/2-g: yapı sınır bedelinin %1'i
const ASGARI_CIRO_ORANI_YENI = { A: 0.12, B: 0.12, B1: 0.12, C: 0.10, C1: 0.10, D: 0.10, D1: 0.06, E: 0.06, E1: 0.06 }; // 12/4
// 4/1-k: yapı sınır bedeli = III. ve IV. sınıf birim maliyetlerinin ortalaması × 45.000
const donemYapiSinirBedeli = (donem) => {
    const f = Object.keys(donem.prices).filter((k) => /^(III|IV)-/.test(k)).map((k) => donem.prices[k]).filter((v) => v > 0);
    return f.length ? (f.reduce((t, v) => t + v, 0) / f.length) * 45000 : null;
};
const GECICI_MUTEAHHITLIK_HARCI_2026 = 6_100;
const KOOPERATIF_HARCI_2026 = 13_500;
const BUILDING_UNIT_PRICES_2026 = [
    {
        code: 'I-A',
        shortCode: '1-A',
        groupTitle: 'I. Sınıf A Grubu Yapılar',
        description: 'Basit tarım ve hayvancılık yapıları, 3 m yüksekliğe kadar ihata duvarları, plastik örtülü seralar, çardaklar',
        unitPrice2026: 2_600,
    },
    {
        code: 'I-B',
        shortCode: '1-B',
        groupTitle: 'I. Sınıf B Grubu Yapılar',
        description: 'Küçükbaş hayvan ağılları, cam veya sert plastik örtülü seralar, basit yardımcı yapılar',
        unitPrice2026: 3_900,
    },
    {
        code: 'I-C',
        shortCode: '1-C',
        groupTitle: 'I. Sınıf C Grubu Yapılar',
        description: 'Su depoları, büyükbaş hayvan ahırları, elektrikli araç şarj istasyonları, istinat duvarları',
        unitPrice2026: 4_200,
    },
    {
        code: 'I-D',
        shortCode: '1-D',
        groupTitle: 'I. Sınıf D Grubu Yapılar',
        description: 'Güneş Enerji Santralleri (GES) ve benzeri açık alan enerji yapıları',
        unitPrice2026: 4_800,
    },
    {
        code: 'II-A',
        shortCode: '2-A',
        groupTitle: 'II. Sınıf A Grubu Yapılar',
        description: 'Genel amaçlı depolar, deniz iskeleleri, tarımsal endüstri yapıları, hayvan barınakları',
        unitPrice2026: 8_100,
    },
    {
        code: 'II-B',
        shortCode: '2-B',
        groupTitle: 'II. Sınıf B Grubu Yapılar',
        description: 'Hangarlar, halı sahalar, konteyner kent yapıları, botanik ve tema park yapıları',
        unitPrice2026: 12_500,
    },
    {
        code: 'II-C',
        shortCode: '2-C',
        groupTitle: 'II. Sınıf C Grubu Yapılar',
        description: 'Kırsalda 200 m² altı bağ, dağ, köy ve yayla evleri, tek katlı bungalov yapılar',
        unitPrice2026: 15_100,
    },
    {
        code: 'III-A',
        shortCode: '3-A',
        groupTitle: 'III. Sınıf A Grubu Yapılar',
        description: '3 kata kadar (3 kat dâhil) apartman tipi konutlar, kapalı otoparklar, akaryakıt istasyonları, kreşler',
        unitPrice2026: 19_800,
    },
    {
        code: 'III-B',
        shortCode: '3-B',
        groupTitle: 'III. Sınıf B Grubu Yapılar',
        description: 'Yapı yüksekliği 21,50 m’ye kadar konutlar (3 kat üzeri), küçük iş merkezleri ve idari binalar',
        unitPrice2026: 21_050,
    },
    {
        code: 'III-C',
        shortCode: '3-C',
        groupTitle: 'III. Sınıf C Grubu Yapılar',
        description: 'Yapı yüksekliği 21,50 m – 30,50 m arası konutlar, 200–500 m² müstakil konutlar, okullar, sağlık ocakları',
        unitPrice2026: 23_400,
    },
    {
        code: 'IV-A',
        shortCode: '4-A',
        groupTitle: 'IV. Sınıf A Grubu Yapılar',
        description: 'Yapı yüksekliği 30,50 m – 51,50 m arası konutlar, iş merkezleri, 25.000 m² altı AVM’ler, 1-2 yıldızlı oteller',
        unitPrice2026: 26_450,
    },
    {
        code: 'IV-B',
        shortCode: '4-B',
        groupTitle: 'IV. Sınıf B Grubu Yapılar',
        description: 'Yapı yüksekliği 51,50 m üzeri konutlar, 500 m² ve üzeri müstakil konutlar/villalar, banka ve fakülte binaları',
        unitPrice2026: 33_900,
    },
    {
        code: 'IV-C',
        shortCode: '4-C',
        groupTitle: 'IV. Sınıf C Grubu Yapılar',
        description: '3 ve 4 yıldızlı oteller, büyük alışveriş merkezleri, nitelikli kamu ve ticari kompleks binalar',
        unitPrice2026: 40_500,
    },
    {
        code: 'V-A',
        shortCode: '5-A',
        groupTitle: 'V. Sınıf A Grubu Yapılar',
        description: 'AVM ile birlikte ofis/konut karma kompleks yapıları, büyükelçilik binaları, televizyon ve radyo binaları',
        unitPrice2026: 42_350,
    },
    {
        code: 'V-B',
        shortCode: '5-B',
        groupTitle: 'V. Sınıf B Grubu Yapılar',
        description: 'Kongre merkezleri, müzeler, sergi ve fuar kompleksleri, yüksek donanımlı araştırma laboratuvarları',
        unitPrice2026: 43_850,
    },
    {
        code: 'V-C',
        shortCode: '5-C',
        groupTitle: 'V. Sınıf C Grubu Yapılar',
        description: '5 yıldızlı oteller ve tatil köyleri, tam teşekküllü hastaneler, stadyumlar, havalimanı terminal binaları',
        unitPrice2026: 48_750,
    },
    {
        code: 'V-D',
        shortCode: '5-D',
        groupTitle: 'V. Sınıf D Grubu Yapılar',
        description: 'Opera, bale ve senfoni konser salonları, ileri teknoloji ihtisas ve eğitim araştırma hastaneleri',
        unitPrice2026: 53_500,
    },
    {
        code: 'V-E',
        shortCode: '5-E',
        groupTitle: 'V. Sınıf E Grubu Yapılar',
        description: 'Çok özel donanımlı yüksek teknoloji tesisleri ve özel simgesel büyük ölçekli yapılar',
        unitPrice2026: 103_500,
    },
];
// Hakedis.org / TÜİK Yİ-ÜFE (2003=100) Genel Endeks Tablosu (Ocak = index 0 ... Aralık = index 11)
const YI_UFE_TABLE = {
    2004: [107.17, 107.40, 108.03, 110.49, 115.50, 116.43, 115.56, 116.69, 117.53, 120.43, 120.43, 119.13],
    2005: [118.64, 118.77, 120.27, 121.72, 121.96, 121.38, 120.48, 121.73, 122.68, 123.52, 122.35, 122.30],
    2006: [124.70, 125.02, 125.33, 127.76, 131.30, 136.58, 137.76, 136.73, 136.41, 137.03, 136.63, 136.46],
    2007: [136.39, 137.68, 139.02, 140.13, 140.68, 140.53, 140.62, 141.82, 143.26, 143.07, 144.35, 144.57],
    2008: [145.18, 148.90, 153.62, 160.53, 163.93, 164.46, 166.51, 162.62, 161.16, 162.08, 162.03, 156.29],
    2009: [156.65, 158.48, 158.94, 159.97, 159.89, 161.40, 160.26, 160.93, 161.92, 162.38, 164.48, 165.56],
    2010: [165.58, 166.42, 167.82, 169.45, 170.16, 168.43, 168.13, 169.96, 171.78, 172.39, 173.34, 175.50],
    2011: [177.40, 178.92, 180.95, 183.72, 186.07, 185.55, 185.86, 189.20, 192.20, 197.37, 200.85, 201.98],
    2012: [203.10, 202.91, 203.64, 203.81, 204.89, 201.83, 201.20, 201.71, 203.50, 203.68, 204.36, 204.59],
    2013: [206.91, 206.65, 208.33, 207.27, 209.34, 212.39, 214.50, 214.59, 216.48, 217.97, 219.31, 221.74],
    2014: [229.10, 232.27, 233.98, 234.18, 232.96, 233.09, 234.79, 235.78, 237.79, 239.97, 237.65, 235.84],
    2015: [236.61, 239.46, 241.97, 245.42, 248.15, 248.78, 247.99, 250.43, 254.25, 253.74, 250.13, 249.31],
    2016: [250.67, 250.16, 251.17, 252.47, 256.21, 257.27, 257.81, 258.01, 258.77, 260.94, 266.16, 274.09],
    2017: [284.99, 288.59, 291.58, 293.79, 295.31, 295.52, 297.65, 300.18, 300.90, 306.04, 312.21, 316.48],
    2018: [319.60, 328.17, 333.21, 341.88, 354.85, 365.60, 372.06, 396.62, 439.78, 443.78, 432.55, 422.94],
    2019: [424.86, 425.26, 431.98, 444.85, 456.74, 457.16, 452.63, 449.96, 450.55, 451.31, 450.97, 454.08],
    2020: [462.42, 464.64, 468.69, 474.69, 482.02, 485.37, 490.33, 501.85, 515.13, 533.44, 555.18, 568.27],
    2021: [583.38, 590.52, 614.93, 641.63, 666.79, 693.54, 710.61, 730.28, 741.58, 780.45, 858.43, 1022.25],
    2022: [1129.03, 1210.60, 1321.90, 1423.27, 1548.01, 1652.75, 1738.21, 1780.05, 1865.09, 2011.13, 2026.08, 2021.19],
    2023: [2105.17, 2138.04, 2147.44, 2164.94, 2179.02, 2320.72, 2511.75, 2659.60, 2749.98, 2803.29, 2882.04, 2915.02],
    2024: [3035.59, 3149.03, 3252.79, 3369.98, 3435.96, 3483.25, 3550.88, 3610.51, 3659.84, 3707.10, 3731.43, 3746.52],
    2025: [3861.33, 3943.01, 4017.30, 4128.19, 4230.69, 4334.94, 4409.73, 4518.89, 4632.89, 4708.20, 4747.63, 4783.04],
    2026: [4910.53, 5029.76, 5145.36, 5308.46, 5454.58, 5552.52, 5637.14, 5781.74, 5901.26, 5998.51, 6076.82, null],
};
const TURKISH_MONTHS = [
    'Ocak',
    'Şubat',
    'Mart',
    'Nisan',
    'Mayıs',
    'Haziran',
    'Temmuz',
    'Ağustos',
    'Eylül',
    'Ekim',
    'Kasım',
    'Aralık',
];
// Şubat 2026 Müteahhitlik Sınıflandırma Kriterleri Tablosu (Ekli Resmi Tablo Verileri)
const QUALIFICATION_TABLE_2026 = [
    {
        order: 1,
        group: 'A',
        businessVolumeTl: 371_475_000,
        bankReferenceTl: 123_825_000,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '2 KATI',
        requiredExperienceTl: 2_476_500_000,
        maxJobRatioLabel: 'SINIRSIZ',
        maxJobAmountTl: null,
        maxAreaByClass: { '3-B': null, '3-C': null, '4-A': null, '4-C': null },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 43_500, groupRegistrationTl: 172_500 },
    },
    {
        order: 2,
        group: 'B',
        businessVolumeTl: 260_032_500,
        bankReferenceTl: 86_677_500,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '7/5 KATI',
        requiredExperienceTl: 1_733_550_000,
        maxJobRatioLabel: '1 KATI',
        maxJobAmountTl: 1_733_550_000,
        maxAreaByClass: { '3-B': 82_354, '3-C': 74_083, '4-A': 65_541, '4-C': 42_804 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 33_300, groupRegistrationTl: 130_000 },
    },
    {
        order: 3,
        group: 'B1',
        businessVolumeTl: 222_885_000,
        bankReferenceTl: 74_295_000,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '6/5 KATI',
        requiredExperienceTl: 1_485_900_000,
        maxJobRatioLabel: '1 KATI',
        maxJobAmountTl: 1_485_900_000,
        maxAreaByClass: { '3-B': 70_589, '3-C': 63_500, '4-A': 56_178, '4-C': 36_689 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 29_250, groupRegistrationTl: 115_900 },
    },
    {
        order: 4,
        group: 'C',
        businessVolumeTl: 185_737_500,
        bankReferenceTl: 61_912_500,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '1,00 KATI',
        requiredExperienceTl: 1_238_250_000,
        maxJobRatioLabel: '1 KATI',
        maxJobAmountTl: 1_238_250_000,
        maxAreaByClass: { '3-B': 58_824, '3-C': 52_917, '4-A': 46_815, '4-C': 30_574 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 25_500, groupRegistrationTl: 98_000 },
    },
    {
        order: 5,
        group: 'C1',
        businessVolumeTl: 154_781_250,
        bankReferenceTl: 51_593_750,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '5/6 KATI',
        requiredExperienceTl: 1_031_875_000,
        maxJobRatioLabel: '1 KATI',
        maxJobAmountTl: 1_031_875_000,
        maxAreaByClass: { '3-B': 49_020, '3-C': 44_097, '4-A': 39_012, '4-C': 25_478 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 21_850, groupRegistrationTl: 86_500 },
    },
    {
        order: 6,
        group: 'D',
        businessVolumeTl: 123_825_000,
        bankReferenceTl: 41_275_000,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '2/3 KATI',
        requiredExperienceTl: 825_500_000,
        maxJobRatioLabel: '1 KATI',
        maxJobAmountTl: 825_500_000,
        maxAreaByClass: { '3-B': 39_216, '3-C': 35_278, '4-A': 31_210, '4-C': 20_383 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 20_100, groupRegistrationTl: 73_500 },
    },
    {
        order: 7,
        group: 'D1',
        businessVolumeTl: 92_868_750,
        bankReferenceTl: 30_956_250,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '1/2 KATI',
        requiredExperienceTl: 619_125_000,
        maxJobRatioLabel: '1 KATI',
        maxJobAmountTl: 619_125_000,
        maxAreaByClass: { '3-B': 29_412, '3-C': 26_458, '4-A': 23_407, '4-C': 15_287 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 15_700, groupRegistrationTl: 62_000 },
    },
    {
        order: 8,
        group: 'E',
        businessVolumeTl: 41_275_000,
        bankReferenceTl: 20_637_500,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '1/3 KATI',
        requiredExperienceTl: 412_750_000,
        maxJobRatioLabel: '1,15 KATI',
        maxJobAmountTl: 474_662_500,
        maxAreaByClass: { '3-B': 22_549, '3-C': 20_285, '4-A': 17_946, '4-C': 11_720 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 12_700, groupRegistrationTl: 48_500 },
    },
    {
        order: 9,
        group: 'E1',
        businessVolumeTl: 24_765_000,
        bankReferenceTl: 12_382_500,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '1/5 KATI',
        requiredExperienceTl: 247_650_000,
        maxJobRatioLabel: '4/3 KATI',
        maxJobAmountTl: 330_200_000,
        maxAreaByClass: { '3-B': 15_686, '3-C': 14_111, '4-A': 12_484, '4-C': 8_153 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 10_700, groupRegistrationTl: 41_200 },
    },
    {
        order: 10,
        group: 'F',
        businessVolumeTl: null,
        bankReferenceTl: 6_191_250,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '1/10 KATI',
        requiredExperienceTl: 123_825_000,
        maxJobRatioLabel: '2 KATI',
        maxJobAmountTl: 247_650_000,
        maxAreaByClass: { '3-B': 11_765, '3-C': 10_583, '4-A': 9_363, '4-C': 6_115 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 8_500, groupRegistrationTl: 33_300 },
    },
    {
        order: 11,
        group: 'F1',
        businessVolumeTl: null,
        bankReferenceTl: 5_262_562.5,
        cariOranR1: '0,75',
        ozkaynakOraniR2: '0,15',
        kisaVadeliBorcR3: '0,75',
        boundaryRatioLabel: '17/200 KATI',
        requiredExperienceTl: 105_251_250,
        maxJobRatioLabel: '1,75 KATI',
        maxJobAmountTl: 184_189_687.5,
        maxAreaByClass: { '3-B': 8_750, '3-C': 7_871, '4-A': 6_964, '4-C': 4_548 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 6_800, groupRegistrationTl: 27_750 },
    },
    {
        order: 12,
        group: 'G',
        businessVolumeTl: null,
        bankReferenceTl: 4_333_875,
        cariOranR1: '-',
        ozkaynakOraniR2: '-',
        kisaVadeliBorcR3: '-',
        boundaryRatioLabel: '7/100 KATI',
        requiredExperienceTl: 86_677_500,
        maxJobRatioLabel: '1,50 KATI',
        maxJobAmountTl: 130_016_250,
        maxAreaByClass: { '3-B': 6_177, '3-C': 5_556, '4-A': 4_916, '4-C': 3_210 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 5_650, groupRegistrationTl: 21_750 },
    },
    {
        order: 13,
        group: 'G1',
        businessVolumeTl: null,
        bankReferenceTl: 3_095_625,
        cariOranR1: '-',
        ozkaynakOraniR2: '-',
        kisaVadeliBorcR3: '-',
        boundaryRatioLabel: '1/20 KATI',
        requiredExperienceTl: 61_912_500,
        maxJobRatioLabel: '1,50 KATI',
        maxJobAmountTl: 92_868_750,
        maxAreaByClass: { '3-B': 4_412, '3-C': 3_969, '4-A': 3_511, '4-C': 2_293 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 3_900, groupRegistrationTl: 14_700 },
    },
    {
        order: 14,
        group: 'H',
        businessVolumeTl: null,
        bankReferenceTl: null,
        cariOranR1: '-',
        ozkaynakOraniR2: '-',
        kisaVadeliBorcR3: '-',
        boundaryRatioLabel: '-',
        requiredExperienceTl: 0,
        maxJobRatioLabel: "G1'İN 5/7 KATI",
        maxJobAmountTl: 44_223_214.29,
        maxAreaByClass: { '3-B': 2_101, '3-C': 1_890, '4-A': 1_672, '4-C': 1_092 },
        fees2026: { yambisTl: 17_000, groupAssignmentTl: 2_150, groupRegistrationTl: 7_700 },
    },
];
// Gerçekçi örnek İskan Ruhsatı ve İş Bitirme Belgesi blok veri seti
const SAMPLE_EXTRACTED_BLOCKS = [
    {
        id: 'blk-1452-8-a',
        il: 'Ankara',
        ilce: 'Çankaya',
        mahalle: 'Çayyolu',
        ada: '1452',
        parsel: '8',
        blockName: 'A Blok',
        documentType: 'iskan',
        workType: 'ozel',
        contractType: 'kat_karsiligi_ayristirmali',
        buildingClass: 'IV-A',
        areaM2: 6_450,
        licenseDate: '2021-06-18',
        completionDate: '2023-09-15',
        experienceRole: 'iskan_80_dogrulamali',
        ownershipStatus: 'belge_sahibi',
        sharePercent: 100,
        sourceFileName: '1452_Ada_8_Parsel_A_B_C_Iskan_Ruhsati.pdf',
    },
    {
        id: 'blk-1452-8-b',
        il: 'Ankara',
        ilce: 'Çankaya',
        mahalle: 'Çayyolu',
        ada: '1452',
        parsel: '8',
        blockName: 'B Blok',
        documentType: 'iskan',
        workType: 'ozel',
        contractType: 'kat_karsiligi_ayristirmali',
        buildingClass: 'IV-A',
        areaM2: 6_200,
        licenseDate: '2021-06-18',
        completionDate: '2023-09-15',
        experienceRole: 'iskan_80_dogrulamali',
        ownershipStatus: 'belge_sahibi',
        sharePercent: 100,
        sourceFileName: '1452_Ada_8_Parsel_A_B_C_Iskan_Ruhsati.pdf',
    },
    {
        id: 'blk-1452-8-c',
        il: 'Ankara',
        ilce: 'Çankaya',
        mahalle: 'Çayyolu',
        ada: '1452',
        parsel: '8',
        blockName: 'C Blok (Ticari + Konut)',
        documentType: 'iskan',
        workType: 'ozel',
        contractType: 'kat_karsiligi_ayristirmali',
        buildingClass: 'IV-C',
        areaM2: 3_150,
        licenseDate: '2022-01-14',
        completionDate: '2024-05-20',
        experienceRole: 'iskan_80_dogrulamali',
        ownershipStatus: 'belge_sahibi',
        sharePercent: 100,
        sourceFileName: '1452_Ada_8_Parsel_A_B_C_Iskan_Ruhsati.pdf',
    },
    {
        id: 'blk-2180-14-kamu',
        il: 'Ankara',
        ilce: 'Yenimahalle',
        mahalle: 'Ostim',
        ada: '2180',
        parsel: '14',
        blockName: 'Eğitim Binası A Blok',
        documentType: 'is_bitirme',
        workType: 'resmi',
        contractType: 'standart',
        buildingClass: 'III-C',
        areaM2: 8_900,
        licenseDate: '2023-04-10',
        completionDate: '2025-06-12',
        ekapNo: '2023/418920',
        experienceRole: 'yuklenici_ekap',
        ownershipStatus: 'belge_sahibi',
        sharePercent: 100,
        sourceFileName: '2180_Ada_14_Parsel_Kamu_Is_Bitirme.pdf',
    },
];


const ROMAN_TO_CLASS_MAP = {
    '1A': 'I-A',
    'IA': 'I-A',
    '1B': 'I-B',
    'IB': 'I-B',
    '1C': 'I-C',
    'IC': 'I-C',
    '1D': 'I-D',
    'ID': 'I-D',
    '2A': 'II-A',
    'IIA': 'II-A',
    '2B': 'II-B',
    'IIB': 'II-B',
    '2C': 'II-C',
    'IIC': 'II-C',
    '3A': 'III-A',
    'IIIA': 'III-A',
    '3B': 'III-B',
    'IIIB': 'III-B',
    '3C': 'III-C',
    'IIIC': 'III-C',
    '4A': 'IV-A',
    'IVA': 'IV-A',
    '4B': 'IV-B',
    'IVB': 'IV-B',
    '4C': 'IV-C',
    'IVC': 'IV-C',
    '5A': 'V-A',
    'VA': 'V-A',
    '5B': 'V-B',
    'VB': 'V-B',
    '5C': 'V-C',
    'VC': 'V-C',
    '5D': 'V-D',
    'VD': 'V-D',
    '5E': 'V-E',
    'VE': 'V-E',
};
const ELIGIBLE_EXEMPT_CLASSES = new Set([
    'II-A',
    'II-C',
    'III-A',
    'III-B',
    'IV-A',
]);
// 16/9 listesi: 16.09.2025 (RG 33019) öncesi ve sonrası (madde numaraları tebliğ ekindeki sıra numaralarıdır; sınıf düzeyinde kontrol edilir)
const MUAFIYET_LISTESI_ESKI = { siniflar: new Set(['I-B', 'II-C', 'III-A', 'III-B', 'IV-A']), metin: 'II-C(2), III-A(11), III-B(1) ve IV-A(10) grubu ile tek katlı I-B(4) ve III-A(6) grubu' };
const MUAFIYET_LISTESI_YENI = { siniflar: new Set(['I-B', 'II-A', 'II-B', 'II-C', 'III-A', 'III-B', 'IV-A']), metin: 'I-B(3), II-A(5), II-B(2) ve B(4), II-C(5), III-B(16) ve B(17), IV-A(17) grubu ile tek katlı II-A(2) ve III-A(12) grubu' };
// 16/9: yeterlik aranmaksızın üstlenilen işte sınır, iş tarihinde yürürlükte olan tablodaki "üstlenilebilecek iş tutarı"dır (Yıllara Göre Yeterlik Tabloları, "yapım işi miktarları"; A grubu sınırsız; 0 = o tarihte grup yok)
const YAPIM_ISI_MIKTARLARI = [
    { tarih: "2019-03-16", tutar: { B: 85039552, B1: 0, C: 60742537, C1: 0, D: 40495025, D1: 0, E: 20247512, E1: 0, F: 9111381, F1: 0, G: 6377966, G1: 0, H: 2125989 } },
    { tarih: "2020-03-10", tutar: { B: 91298462, B1: 0, C: 65213187, C1: 0, D: 43475458, D1: 0, E: 21737729, E1: 0, F: 9781978, F1: 0, G: 6847385, G1: 0, H: 2282462 } },
    { tarih: "2020-10-03", tutar: { B: 100170000, B1: 85860000, C: 71550000, C1: 59625000, D: 47700000, D1: 35775000, E: 23850000, E1: 19080000, F: 14310000, F1: 10643063, G: 7512750, G1: 5366250, H: 2981250 } },
    { tarih: "2021-03-24", tutar: { B: 124236000, B1: 106488000, C: 88740000, C1: 73950000, D: 59160000, D1: 44370000, E: 29580000, E1: 23664000, F: 17748000, F1: 13200075, G: 9317700, G1: 6655500, H: 3697500 } },
    { tarih: "2022-02-18", tutar: { B: 206010000, B1: 176580000, C: 147150000, C1: 122625000, D: 98100000, D1: 73575000, E: 49050000, E1: 39240000, F: 29430000, F1: 21888563, G: 15450750, G1: 11036250, H: 6131250 } },
    { tarih: "2022-06-21", tutar: { B: 294462000, B1: 252396000, C: 210330000, C1: 175275000, D: 140220000, D1: 105165000, E: 70110000, E1: 56088000, F: 42066000, F1: 31286588, G: 22084650, G1: 15774750, H: 8763750 } },
    { tarih: "2022-09-13", tutar: { B: 319410000, B1: 273780000, C: 228150000, C1: 190125000, D: 152100000, D1: 114075000, E: 76050000, E1: 60840000, F: 45630000, F1: 33937313, G: 23955750, G1: 17111250, H: 9506250 } },
    { tarih: "2023-02-11", tutar: { B: 437220000, B1: 374760000, C: 312300000, C1: 260250000, D: 208200000, D1: 156150000, E: 104100000, E1: 83280000, F: 62460000, F1: 46454625, G: 32791500, G1: 23422500, H: 13012500 } },
    { tarih: "2023-08-12", tutar: { B: 645120000, B1: 552960000, C: 460800000, C1: 384000000, D: 307200000, D1: 230400000, E: 153600000, E1: 122880000, F: 92160000, F1: 68544000, G: 48384000, G1: 34560000, H: 19200000 } },
    { tarih: "2023-11-14", tutar: { B: 645120000, B1: 552960000, C: 460800000, C1: 384000000, D: 307200000, D1: 230400000, E: 176640000, E1: 122880000, F: 92160000, F1: 68544000, G: 48384000, G1: 34560000, H: 19200000 } },
    { tarih: "2024-02-20", tutar: { B: 983430000, B1: 842940000, C: 702450000, C1: 585375000, D: 468300000, D1: 351225000, E: 269272500, E1: 187320000, F: 140490000, F1: 104489438, G: 73757250, G1: 52683750, H: 29268750 } },
    { tarih: "2025-01-31", tutar: { B: 1428525000, B1: 1224450000, C: 1020375000, C1: 850312500, D: 680250000, D1: 510187500, E: 391143750, E1: 272100000, F: 204075000, F1: 151780781, G: 107139375, G1: 76528125, H: 42515625 } },
    { tarih: "2025-06-01", tutar: { B: 1428525000, B1: 1224450000, C: 1020375000, C1: 850312500, D: 680250000, D1: 510187500, E: 391143750, E1: 272100000, F: 204075000, F1: 151780781, G: 107139375, G1: 76528125, H: 36441964 } },
    { tarih: "2026-02-03", tutar: { B: 1733550000, B1: 1485900000, C: 1238250000, C1: 1031875000, D: 825500000, D1: 619125000, E: 474662500, E1: 330200000, F: 247650000, F1: 184189688, G: 130016250, G1: 92868750, H: 44223214 } },
];
function yapimIsiMiktari(grup, iso) {
    const g = !grup || grup === 'YOK' ? 'H' : grup;
    if (g === 'A') return { tutar: null, tarih: null };
    let satir = YAPIM_ISI_MIKTARLARI[0];
    for (const r of YAPIM_ISI_MIKTARLARI) if (iso && r.tarih <= iso) satir = r;
    const sira = ['B', 'B1', 'C', 'C1', 'D', 'D1', 'E', 'E1', 'F', 'F1', 'G', 'G1', 'H'];
    // o tarihte henüz olmayan ara grup (örn. 2019'da B1) bir alt grubun tutarıyla değerlendirilir
    for (let i = Math.max(0, sira.indexOf(g)); i < sira.length; i++) if (satir.tutar[sira[i]] > 0) return { tutar: satir.tutar[sira[i]], tarih: satir.tarih, grup: sira[i] };
    return { tutar: null, tarih: satir.tarih };
}
const muafiyetListesi = (iso) => (iso && iso < '2025-09-16' ? MUAFIYET_LISTESI_ESKI : MUAFIYET_LISTESI_YENI);
function normalizeBuildingClass(raw) {
    if (!raw)
        return 'III-B';
    // önce "III-A", "III A", "3A", "III. sınıf A grubu" gibi yazımlarda sınıf ve grup harfini birlikte ara
    const duz = String(raw).toLocaleUpperCase('tr-TR').replace(/İ/g, 'I');
    const m = duz.match(/(?:^|[^A-Z0-9])(V|IV|III|II|I|[1-5])[^A-Z0-9]*(?:SINIF[^A-Z0-9]*)?(?:GRUBU?[^A-Z0-9]*)?([A-D])(?![A-Z])/);
    if (m) {
        const k = { '1': 'I', '2': 'II', '3': 'III', '4': 'IV', '5': 'V' }[m[1]] || m[1];
        if (ROMAN_TO_CLASS_MAP[k + m[2]]) return ROMAN_TO_CLASS_MAP[k + m[2]];
    }
    const cleaned = raw
        .toUpperCase()
        .replace(/SINIF|GRUBU|GRUP|YAPI/g, '')
        .replace(/[^A-Z0-9]/g, '');
    if (ROMAN_TO_CLASS_MAP[cleaned]) {
        return ROMAN_TO_CLASS_MAP[cleaned];
    }
    for (const [key, code] of Object.entries(ROMAN_TO_CLASS_MAP)) {
        if (cleaned.includes(key)) {
            return code;
        }
    }
    return 'III-B';
}
function getUnitPriceForClass(code, unitPrices = BUILDING_UNIT_PRICES_2026) {
    const found = unitPrices.find((item) => item.code === code);
    return found ? found.unitPrice2026 : 21_050;
}
// Başvuru tarihine göre yeterlik tablosu: yeni kuralda yalnız asgari ciro oranları değişir, iş deneyimi katsayıları aynıdır
function getYeterlikTablosu(basvuruTarihi) {
    if (!yeniKuralMi(basvuruTarihi)) return QUALIFICATION_TABLE_2026;
    return QUALIFICATION_TABLE_2026.map((t) => ({ ...t, businessVolumeTl: ASGARI_CIRO_ORANI_YENI[t.group] ? Math.round(t.requiredExperienceTl * ASGARI_CIRO_ORANI_YENI[t.group]) : null }));
}
function getMaxJobAmountForAuthGroup(groupCode) {
    if (!groupCode)
        return null;
    if (groupCode === 'YOK') {
        const hTier = QUALIFICATION_TABLE_2026.find((t) => t.group === 'H');
        return hTier?.maxJobAmountTl ?? null;
    }
    const tier = QUALIFICATION_TABLE_2026.find((t) => t.group === groupCode);
    return tier ? tier.maxJobAmountTl : null;
}
function formatYearMonthKey(year, month) {
    const padded = String(month).padStart(2, '0');
    const monthName = TURKISH_MONTHS[month - 1] ?? padded;
    return {
        year,
        month,
        key: `${year}-${padded}`,
        label: `${monthName} ${year}`,
    };
}
function getPreviousYearMonth(period) {
    if (period.month <= 1) {
        return formatYearMonthKey(period.year - 1, 12);
    }
    return formatYearMonthKey(period.year, period.month - 1);
}
function parseLicenseYearMonth(dateStr) {
    if (!dateStr)
        return null;
    const trimmed = dateStr.trim();
    const isoMatch = trimmed.match(/^(\d{4})[-/.](\d{1,2})/);
    if (isoMatch) {
        const year = Number(isoMatch[1]);
        const month = Number(isoMatch[2]);
        if (year >= 1990 && year <= 2100 && month >= 1 && month <= 12) {
            return formatYearMonthKey(year, month);
        }
    }
    const trMatch = trimmed.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
    if (trMatch) {
        const month = Number(trMatch[2]);
        const year = Number(trMatch[3]);
        if (year >= 1990 && year <= 2100 && month >= 1 && month <= 12) {
            return formatYearMonthKey(year, month);
        }
    }
    return null;
}
function normalizeIsoDate(dateStr) {
    if (!dateStr)
        return null;
    const trimmed = dateStr.trim();
    const fullIso = trimmed.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
    if (fullIso) {
        const year = Number(fullIso[1]);
        const month = Number(fullIso[2]);
        const day = Number(fullIso[3]);
        if (year >= 1990 && year <= 2100 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
            return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        }
    }
    const ymIso = trimmed.match(/^(\d{4})[-/.](\d{1,2})$/);
    if (ymIso) {
        const year = Number(ymIso[1]);
        const month = Number(ymIso[2]);
        if (year >= 1990 && year <= 2100 && month >= 1 && month <= 12) {
            return `${year}-${String(month).padStart(2, '0')}-01`;
        }
    }
    const trMatch = trimmed.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
    if (trMatch) {
        const day = Number(trMatch[1]);
        const month = Number(trMatch[2]);
        const year = Number(trMatch[3]);
        if (year >= 1990 && year <= 2100 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
            return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        }
    }
    return null;
}
function subtractYearsFromIsoDate(isoDate, yearsToSubtract) {
    const [yStr, mStr, dStr] = isoDate.split('-');
    const year = Number(yStr) - yearsToSubtract;
    return `${String(year).padStart(4, '0')}-${mStr}-${dStr}`;
}
function isoDateToYearFraction(isoDate) {
    const [yStr, mStr, dStr] = isoDate.split('-');
    const y = Number(yStr) || 2026;
    const m = Number(mStr) || 1;
    const d = Number(dStr) || 1;
    return y + (m - 1) / 12 + (d - 1) / 365.25;
}
const HISTORICAL_CLASS_FALLBACK = {
    'I-C': 'I-B',
    'I-D': 'I-B',
    'II-C': 'II-B',
    'III-C': 'III-B',
    'V-E': 'V-D',
};
// Kullanıcı kuralı: birim fiyat, ruhsat (sözleşme) tarihinden 1 ay önceki tarihte geçerli olan dönemden alınır
function oneMonthBeforeIso(isoDate) {
    const [y, m, d] = isoDate.split('-').map(Number);
    const py = m === 1 ? y - 1 : y, pm = m === 1 ? 12 : m - 1;
    const gun = Math.min(d, new Date(Date.UTC(py, pm, 0)).getUTCDate());
    return `${py}-${String(pm).padStart(2, '0')}-${String(gun).padStart(2, '0')}`;
}
// Kullanıcı kuralı (08.12.2026): geçmiş birim fiyat, binanın BUGÜNKÜ sınıfıyla değil o tarihte girdiği sınıfla alınır.
// 2025 tebliğiyle III-C eklendi ve konut sınıfları kaydı (2024 tebliği, ÇŞB YFK): III-C konut 21,50–30,50 m eskiden IV-A (apartman <30,50 m),
// IV-A konut 30,50–51,50 m eskiden IV-C, IV-B konut >51,50 m eskiden V-A. Eşleştirme konut esaslıdır; blokta "o tarihteki sınıf" elle seçilebilir.
const ESKI_SISTEM_SINIF_DONUSUMU = {
    'III-C': 'IV-A',
    'IV-A': 'IV-C',
    'IV-B': 'V-A',
};
function getHistoricalClassInfo(buildingClass, period, historicalClass) {
    const elle = historicalClass && period.prices[historicalClass] > 0 ? historicalClass : null;
    if (elle)
        return { sinif: elle, kaynak: 'elle' };
    const eskiSistem = !(period.prices['III-C'] > 0);
    if (eskiSistem && ESKI_SISTEM_SINIF_DONUSUMU[buildingClass])
        return { sinif: ESKI_SISTEM_SINIF_DONUSUMU[buildingClass], kaynak: 'donusum' };
    return { sinif: buildingClass, kaynak: 'ayni' };
}
function getHistoricalUnitPriceForLicenseDate(licenseDate, buildingClass, periods = HISTORICAL_BUILDING_UNIT_PRICES, historicalClass) {
    const isoDate0 = normalizeIsoDate(licenseDate);
    if (!isoDate0)
        return null;
    const isoDate = oneMonthBeforeIso(isoDate0);
    const period = periods.find((p) => isoDate >= p.startDate && isoDate <= p.endDate);
    if (!period)
        return null;
    const sinifBilgi = getHistoricalClassInfo(buildingClass, period, historicalClass);
    const direct = period.prices[sinifBilgi.sinif];
    if (typeof direct === 'number' && direct > 0) {
        return {
            unitPrice: direct,
            periodId: period.id,
            periodLabel: period.label + (period.rgDate ? ` · RG ${period.rgDate.split('-').reverse().join('.')}` : ''),
            pdfUrl: period.pdfUrl,
            resolvedClass: sinifBilgi.sinif,
            classSource: sinifBilgi.kaynak,
        };
    }
    const fallbackClass = HISTORICAL_CLASS_FALLBACK[buildingClass];
    if (fallbackClass) {
        const fallbackPrice = period.prices[fallbackClass];
        if (typeof fallbackPrice === 'number' && fallbackPrice > 0) {
            return {
                unitPrice: fallbackPrice,
                periodId: period.id,
                periodLabel: period.label + (period.rgDate ? ` · RG ${period.rgDate.split('-').reverse().join('.')}` : ''),
                pdfUrl: period.pdfUrl,
                resolvedClass: fallbackClass,
                classSource: 'yedek',
            };
        }
    }
    return null;
}
function getYiUfeIndex(year, month, yiUfeTable = YI_UFE_TABLE) {
    const row = yiUfeTable[year];
    if (!row || month < 1 || month > 12)
        return null;
    const val = row[month - 1];
    return typeof val === 'number' && Number.isFinite(val) ? val : null;
}
function getLatestAvailableYiUfe(yiUfeTable = YI_UFE_TABLE) {
    const years = Object.keys(yiUfeTable)
        .map(Number)
        .sort((a, b) => b - a);
    for (const year of years) {
        const row = yiUfeTable[year];
        if (!row)
            continue;
        for (let m = 12; m >= 1; m--) {
            const v = row[m - 1];
            if (typeof v === 'number' && Number.isFinite(v)) {
                return { period: formatYearMonthKey(year, m), value: v };
            }
        }
    }
    return { period: formatYearMonthKey(2026, 10), value: 5998.51 };
}
function getAvailableYiUfeOptions(yiUfeTable = YI_UFE_TABLE) {
    const result = [];
    const years = Object.keys(yiUfeTable)
        .map(Number)
        .sort((a, b) => b - a);
    for (const year of years) {
        const row = yiUfeTable[year];
        if (!row)
            continue;
        for (let m = 12; m >= 1; m--) {
            const v = row[m - 1];
            if (typeof v === 'number' && Number.isFinite(v)) {
                result.push({ period: formatYearMonthKey(year, m), value: v });
            }
        }
    }
    return result;
}
/**
 * 1. Yöntem:
 * Metrekare × Sınıfa Göre 2026 Birim Bedeli × 0,90 Katsayı × 0,85 Katsayı [Resmi işlerde 1,00] × Hisse Oranı
 */
function calculateBlockMethod1(params) {
    const safeArea = Math.max(0, Number(params.areaM2) || 0);
    const unitPrice2026 = getUnitPriceForClass(params.buildingClass, params.unitPrices);
    const reductionFactor = 0.9;
    // Kullanıcı kararı (08.12.2026): resmî işte 1,00; 0,85 yalnız özel (kat/arsa karşılığı) işlerde (Yönerge 46/6) uygulanır
    const sectorCoefficient = params.workType === 'resmi' ? 1.0 : 0.85;
    const shareRatio = Math.min(100, Math.max(0, params.sharePercent ?? 100)) / 100;
    const multiplier = 1;
    const grossAmountTl = safeArea * unitPrice2026;
    const rawPreMultiplier = grossAmountTl * reductionFactor * sectorCoefficient * shareRatio;
    const preMultiplierAmountTl = Math.round(rawPreMultiplier * 100) / 100;
    const calculatedAmountTl = preMultiplierAmountTl;
    return {
        areaM2: safeArea,
        buildingClass: params.buildingClass,
        unitPrice2026,
        reductionFactor,
        sectorCoefficient,
        shareRatio,
        grossAmountTl,
        preMultiplierAmountTl,
        multiplier,
        calculatedAmountTl,
    };
}
/**
 * Beşinci Fıkra Kapsamındaki Deneyim Belgelerinin Güncellenmesinde Katsayı Sınırı:
 * Güncellemede kullanılacak katsayı; işin yapı yaklaşık maliyetindeki değişiklik oranının
 * (Güncel Birim Fiyat / Ruhsat Tarihindeki Birim Fiyat) 0,90 katından az, 1,30 katından fazla olamaz.
 */
function calculateUnitPriceCapAnalysis(params) {
    const unitPrice2026 = getUnitPriceForClass(params.buildingClass, params.unitPrices);
    const minCapMultiplier = 0.9;
    const maxCapMultiplier = 1.3;
    const historicalLookup = getHistoricalUnitPriceForLicenseDate(params.licenseDate, params.buildingClass, params.historicalUnitPrices, params.historicalClass);
    if (!historicalLookup || historicalLookup.unitPrice <= 0) {
        return {
            buildingClass: params.buildingClass,
            resolvedHistoricalClass: params.buildingClass,
            licensePeriodLabel: null,
            unitPrice2026,
            licenseDateUnitPrice: null,
            unitPriceChangeRatio: null,
            minCapMultiplier,
            maxCapMultiplier,
            minAllowedCoefficient: null,
            maxAllowedCoefficient: null,
            rawYiUfeRatio: params.rawYiUfeRatio,
            relativeRatioToUnitPriceChange: null,
            clampedRelativeFactor: null,
            appliedCoefficient: params.rawYiUfeRatio,
            clampStatus: null,
        };
    }
    const licenseDateUnitPrice = historicalLookup.unitPrice;
    // 16/1: eski kuralda işin kendi sınıfının birim fiyat artışı, yeni kuralda (1.1.2027) yapı sınır bedelindeki artış esas alınır
    const eskiDonem = params.yeniKural ? (params.historicalUnitPrices ?? HISTORICAL_BUILDING_UNIT_PRICES).find((p) => p.id === historicalLookup.periodId) : null;
    const eskiSinirBedeli = eskiDonem ? donemYapiSinirBedeli(eskiDonem) : null;
    const unitPriceChangeRatio = params.yeniKural && eskiSinirBedeli ? YAPI_SINIR_DEGERI_2026 / eskiSinirBedeli : unitPrice2026 / licenseDateUnitPrice;
    const minAllowedCoefficient = unitPriceChangeRatio * minCapMultiplier;
    const maxAllowedCoefficient = unitPriceChangeRatio * maxCapMultiplier;
    if (params.rawYiUfeRatio === null || !Number.isFinite(params.rawYiUfeRatio)) {
        return {
            buildingClass: params.buildingClass,
            resolvedHistoricalClass: historicalLookup.resolvedClass,
            licensePeriodLabel: historicalLookup.periodLabel,
            unitPrice2026,
            licenseDateUnitPrice,
            unitPriceChangeRatio,
            minCapMultiplier,
            maxCapMultiplier,
            minAllowedCoefficient,
            maxAllowedCoefficient,
            rawYiUfeRatio: null,
            relativeRatioToUnitPriceChange: null,
            clampedRelativeFactor: null,
            appliedCoefficient: null,
            clampStatus: null,
        };
    }
    const relativeRatioToUnitPriceChange = params.rawYiUfeRatio / unitPriceChangeRatio;
    let clampStatus = 'within_bounds';
    let clampedRelativeFactor = relativeRatioToUnitPriceChange;
    let appliedCoefficient = params.rawYiUfeRatio;
    if (params.rawYiUfeRatio < minAllowedCoefficient) {
        clampStatus = 'clamped_min_090';
        clampedRelativeFactor = minCapMultiplier;
        appliedCoefficient = minAllowedCoefficient;
    }
    else if (params.rawYiUfeRatio > maxAllowedCoefficient) {
        clampStatus = 'clamped_max_130';
        clampedRelativeFactor = maxCapMultiplier;
        appliedCoefficient = maxAllowedCoefficient;
    }
    return {
        buildingClass: params.buildingClass,
        resolvedHistoricalClass: historicalLookup.resolvedClass,
        licensePeriodLabel: historicalLookup.periodLabel,
        unitPrice2026,
        licenseDateUnitPrice,
        unitPriceChangeRatio,
        minCapMultiplier,
        maxCapMultiplier,
        minAllowedCoefficient,
        maxAllowedCoefficient,
        rawYiUfeRatio: params.rawYiUfeRatio,
        relativeRatioToUnitPriceChange,
        clampedRelativeFactor,
        appliedCoefficient,
        clampStatus,
        yeniKural: Boolean(params.yeniKural),
        eskiSinirBedeli,
        guncelSinirBedeli: params.yeniKural ? YAPI_SINIR_DEGERI_2026 : null,
    };
}
/**
 * 2. Yöntem:
 * Yapının Ruhsat Tarihli Maliyeti = Bina Metrekaresi × Ruhsat Tarihindeki Sınıfa Göre Birim Fiyat (Hakedis.org)
 * Endeks Oranı = O Günün Yİ-ÜFE / Ruhsat Tarihindeki Ayın 1 Ay Öncesindeki Yİ-ÜFE (Beşinci fıkra seçiliyse 0,90–1,30 kat sınır kontrollü)
 * Sonuç = Yapının Ruhsat Tarihli Maliyeti × Katsayı × Hisse Oranı
 */
function calculateBlockMethod2(params) {
    const table = params.yiUfeTable ?? YI_UFE_TABLE;
    const safeArea = Math.max(0, Number(params.areaM2) || 0);
    const unitPrice2026 = getUnitPriceForClass(params.buildingClass, params.unitPrices);
    const shareRatio = Math.min(100, Math.max(0, params.sharePercent ?? 100)) / 100;
    const sectorCoefficient = params.workType === 'resmi' ? 1.0 : 0.85; // resmî iş 1,00 · özel iş 0,85 (kullanıcı kararı 08.12.2026)
    const multiplier = 1;
    const isFifthParagraphCapApplied = Boolean(params.applyFifthParagraphCap);
    const latest = getLatestAvailableYiUfe(table);
    let currentMonth = latest.period;
    let currentYiUfe = latest.value;
    if (params.currentPeriodKey) {
        const parsedCurrent = parseLicenseYearMonth(params.currentPeriodKey);
        if (parsedCurrent) {
            const idx = getYiUfeIndex(parsedCurrent.year, parsedCurrent.month, table);
            if (idx !== null) {
                currentMonth = parsedCurrent;
                currentYiUfe = idx;
            }
        }
    }
    const licenseMonth = parseLicenseYearMonth(params.licenseDate);
    if (!licenseMonth) {
        const emptyCap = calculateUnitPriceCapAnalysis({
            buildingClass: params.buildingClass,
            licenseDate: params.licenseDate,
            rawYiUfeRatio: null,
            unitPrices: params.unitPrices,
            historicalUnitPrices: params.historicalUnitPrices,
        });
        return {
            areaM2: safeArea,
            buildingClass: params.buildingClass,
            unitPrice2026,
            licenseDate: params.licenseDate,
            licensePeriodLabel: null,
            licenseResolvedClass: params.buildingClass,
            licenseDateUnitPrice: null,
            licensePdfUrl: null,
            licenseDateCostTl: 0,
            licenseMonth: null,
            licenseBaseYiUfeMonth: null,
            licenseMonthYiUfe: null,
            currentMonth,
            currentYiUfe,
            escalationRatio: null,
            appliedEscalationRatio: null,
            isFifthParagraphCapApplied,
            capAnalysis: emptyCap,
            shareRatio,
            sectorCoefficient,
            rawCalculatedAmountTl: 0,
            preMultiplierAmountTl: 0,
            multiplier,
            calculatedAmountTl: 0,
            warning: 'Geçerli bir ruhsat/lisans tarihi girilmediği için ruhsat tarihli yapı maliyeti ve Yİ-ÜFE endeksi hesaplanamadı.',
        };
    }
    const licenseBaseYiUfeMonth = getPreviousYearMonth(licenseMonth);
    const historicalLookup = getHistoricalUnitPriceForLicenseDate(params.licenseDate, params.buildingClass, params.historicalUnitPrices, params.historicalClass);
    const licenseMonthYiUfe = getYiUfeIndex(licenseBaseYiUfeMonth.year, licenseBaseYiUfeMonth.month, table);
    const rawEscalationRatio = licenseMonthYiUfe !== null && licenseMonthYiUfe > 0
        ? currentYiUfe / licenseMonthYiUfe
        : null;
    const capAnalysis = calculateUnitPriceCapAnalysis({
        buildingClass: params.buildingClass,
        historicalClass: params.historicalClass,
        licenseDate: params.licenseDate,
        rawYiUfeRatio: rawEscalationRatio,
        unitPrices: params.unitPrices,
        historicalUnitPrices: params.historicalUnitPrices,
        yeniKural: params.yeniKural,
    });
    // 16/6: bedel içeren sözleşmeyle yapılan işte iş deneyim belgesinde yazan tutar esas alınır; 16/1 katsayı sınırı ve 0,85 uygulanmaz
    const belgeTutari = params.documentType === 'is_bitirme' ? Math.max(0, Number(params.belgeTutari) || 0) : 0;
    if (belgeTutari > 0) {
        const tutar = rawEscalationRatio === null ? 0 : Math.round(belgeTutari * rawEscalationRatio * shareRatio * 100) / 100;
        return {
            areaM2: safeArea,
            buildingClass: params.buildingClass,
            unitPrice2026,
            licenseDate: params.licenseDate,
            licensePeriodLabel: historicalLookup ? historicalLookup.periodLabel : null,
            licenseResolvedClass: historicalLookup ? historicalLookup.resolvedClass : params.buildingClass,
            licenseDateUnitPrice: historicalLookup ? historicalLookup.unitPrice : null,
            licensePdfUrl: null,
            licenseDateCostTl: belgeTutari,
            licenseMonth,
            licenseBaseYiUfeMonth,
            licenseMonthYiUfe,
            currentMonth,
            currentYiUfe,
            escalationRatio: rawEscalationRatio,
            appliedEscalationRatio: rawEscalationRatio,
            isFifthParagraphCapApplied: false,
            capAnalysis,
            shareRatio,
            sectorCoefficient: 1,
            rawCalculatedAmountTl: tutar,
            preMultiplierAmountTl: tutar,
            multiplier,
            calculatedAmountTl: tutar,
            belgeTutariEsas: true,
            belgeTutari,
            ...(rawEscalationRatio === null ? { warning: `${licenseBaseYiUfeMonth.label} için tabloda Yİ-ÜFE endeks verisi bulunamadı.` } : {}),
        };
    }
    if (!historicalLookup || historicalLookup.unitPrice <= 0) {
        return {
            areaM2: safeArea,
            buildingClass: params.buildingClass,
            unitPrice2026,
            licenseDate: params.licenseDate,
            licensePeriodLabel: null,
            licenseResolvedClass: params.buildingClass,
            licenseDateUnitPrice: null,
            licensePdfUrl: null,
            licenseDateCostTl: 0,
            licenseMonth,
            licenseBaseYiUfeMonth,
            licenseMonthYiUfe,
            currentMonth,
            currentYiUfe,
            escalationRatio: rawEscalationRatio,
            appliedEscalationRatio: null,
            isFifthParagraphCapApplied,
            capAnalysis,
            shareRatio,
            sectorCoefficient,
            rawCalculatedAmountTl: 0,
            preMultiplierAmountTl: 0,
            multiplier,
            calculatedAmountTl: 0,
            warning: `${params.licenseDate} tarihi için ÇŞB yapı yaklaşık birim maliyetleri tebliğlerinde dönem kaydı bulunamadı (2005–2026 desteklenmektedir).`,
        };
    }
    const licenseDateCostTl = Math.round(safeArea * historicalLookup.unitPrice * 100) / 100;
    if (rawEscalationRatio === null || capAnalysis.appliedCoefficient === null) {
        return {
            areaM2: safeArea,
            buildingClass: params.buildingClass,
            unitPrice2026,
            licenseDate: params.licenseDate,
            licensePeriodLabel: historicalLookup.periodLabel,
            licenseResolvedClass: historicalLookup.resolvedClass,
            licenseDateUnitPrice: historicalLookup.unitPrice,
            licensePdfUrl: historicalLookup.pdfUrl,
            licenseDateCostTl,
            licenseMonth,
            licenseBaseYiUfeMonth,
            licenseMonthYiUfe: null,
            currentMonth,
            currentYiUfe,
            escalationRatio: null,
            appliedEscalationRatio: null,
            isFifthParagraphCapApplied,
            capAnalysis,
            shareRatio,
            sectorCoefficient,
            rawCalculatedAmountTl: 0,
            preMultiplierAmountTl: 0,
            multiplier,
            calculatedAmountTl: 0,
            warning: `${licenseBaseYiUfeMonth.label} (ruhsat ayından 1 ay önceki dönem) için tabloda Yİ-ÜFE endeks verisi bulunamadı.`,
        };
    }
    // 'ust' modu: yalnız 1,30 üst sınırı 2. yönteme uygulanır; 0,90 alt sınırı sonucu 1. yöntemle (güncel birim fiyat × 0,90) zaten karşılanır
    const ustSinirli = params.applyFifthParagraphCap === 'ust' && capAnalysis.clampStatus === 'clamped_max_130';
    const appliedEscalationRatio = params.applyFifthParagraphCap === 'ust'
        ? (ustSinirli ? capAnalysis.appliedCoefficient : rawEscalationRatio)
        : isFifthParagraphCapApplied
            ? capAnalysis.appliedCoefficient
            : rawEscalationRatio;
    const rawUnclampedPre = safeArea * historicalLookup.unitPrice * rawEscalationRatio * sectorCoefficient * shareRatio;
    const rawCalculatedAmountTl = Math.round(rawUnclampedPre * 100) / 100;
    const rawPreMultiplier = safeArea * historicalLookup.unitPrice * appliedEscalationRatio * sectorCoefficient * shareRatio;
    const preMultiplierAmountTl = Math.round(rawPreMultiplier * 100) / 100;
    const calculatedAmountTl = preMultiplierAmountTl;
    return {
        areaM2: safeArea,
        buildingClass: params.buildingClass,
        unitPrice2026,
        licenseDate: params.licenseDate,
        licensePeriodLabel: historicalLookup.periodLabel,
        licenseResolvedClass: historicalLookup.resolvedClass,
        licenseDateUnitPrice: historicalLookup.unitPrice,
        licensePdfUrl: historicalLookup.pdfUrl,
        licenseDateCostTl,
        licenseMonth,
        licenseBaseYiUfeMonth,
        licenseMonthYiUfe,
        currentMonth,
        currentYiUfe,
        escalationRatio: rawEscalationRatio,
        appliedEscalationRatio,
        isFifthParagraphCapApplied: params.applyFifthParagraphCap === 'ust' ? ustSinirli : isFifthParagraphCapApplied,
        capAnalysis,
        shareRatio,
        sectorCoefficient,
        rawCalculatedAmountTl,
        preMultiplierAmountTl,
        multiplier,
        calculatedAmountTl,
    };
}
function resolveDefaultExperienceRole(block) {
    if (block.experienceRole)
        return block.experienceRole;
    return block.documentType === 'is_bitirme' ? 'yuklenici_ekap' : 'iskan_80_dogrulamali';
}
function evaluateSingleBlock(block, options) {
    const safeApplicationDate = normalizeIsoDate(options?.applicationDate) || '2026-02-05';
    const resolvedCompletionDate = normalizeIsoDate(block.completionDate) ||
        normalizeIsoDate(block.licenseDate) ||
        safeApplicationDate;
    const resolvedLicenseDate = normalizeIsoDate(block.licenseDate) || resolvedCompletionDate;
    const yeniKural = yeniKuralMi(safeApplicationDate);
    const cutoff15Years = subtractYearsFromIsoDate(safeApplicationDate, 15);
    const cutoff5Years = subtractYearsFromIsoDate(safeApplicationDate, 5);
    const isWithin15Years = resolvedCompletionDate >= cutoff15Years;
    const isWithin5Years = resolvedCompletionDate >= cutoff5Years;
    const ageYearsApprox = Math.max(0, Math.round((isoDateToYearFraction(safeApplicationDate) -
        isoDateToYearFraction(resolvedCompletionDate)) *
        10) / 10);
    const method1 = calculateBlockMethod1({
        areaM2: block.areaM2,
        buildingClass: block.buildingClass,
        workType: block.workType,
        documentType: block.documentType,
        sharePercent: block.sharePercent,
        unitPrices: options?.unitPrices,
    });
    const method2 = calculateBlockMethod2({
        areaM2: block.areaM2,
        buildingClass: block.buildingClass,
        historicalClass: block.ruhsatSinifi || undefined,
        licenseDate: block.licenseDate,
        currentPeriodKey: options?.currentPeriodKey,
        workType: block.workType,
        documentType: block.documentType,
        sharePercent: block.sharePercent,
        // Yönetmelik (ek cümle RG 26.12.2024/32764): 5. fıkraya göre hesaplanan (yapı yaklaşık maliyetli, iskan) işlerde güncelleme katsayısı,
        // aynı endeks tarihlerine göre yapı yaklaşık maliyeti değişiklik oranının 0,90 katından az, 1,30 katından fazla olamaz → kendiliğinden uygulanır
        // Kullanıcı kararı (08.12.2026, yönetmelik denetimi): 1,30 üst sınırı 2. yönteme uygulanır; 0,90 alt sınırının altında kalan Yİ-ÜFE
        // oranına dokunulmaz (2. yöntem ham gösterilir) — alt sınır sonucu zaten 1. yöntemle (güncel birim fiyat × 0,90) karşılanır
        // Yeni kural (1.1.2027): sınırlar yapı sınır bedelindeki artışa göre ve iki yönlü uygulanır; Birim Fiyat yöntemi alt sınıra denk gelmediği için kalkar
        applyFifthParagraphCap: block.documentType === 'is_bitirme' ? false : yeniKural ? true : 'ust',
        yeniKural,
        belgeTutari: block.belgeTutari,
        yiUfeTable: options?.yiUfeTable,
        unitPrices: options?.unitPrices,
        historicalUnitPrices: options?.historicalUnitPrices,
    });
    // tek yöntem: yeni kuralda ya da belgede yazan tutar esas alındığında Birim Fiyat yöntemi karşılaştırmaya girmez
    const tekYontem = yeniKural || Boolean(method2.belgeTutariEsas);
    const acceptedMethod = !tekYontem && method1.calculatedAmountTl >= method2.calculatedAmountTl ? 'method1' : 'method2';
    const rawBaseSelectedTl = acceptedMethod === 'method1'
        ? method1.preMultiplierAmountTl
        : method2.preMultiplierAmountTl;
    const lowerTwoTimesTl = Math.min(method1.calculatedAmountTl, method2.calculatedAmountTl);
    const higherTwoTimesTl = Math.max(method1.calculatedAmountTl, method2.calculatedAmountTl);
    const differenceTl = tekYontem ? 0 : Math.round((higherTwoTimesTl - lowerTwoTimesTl) * 100) / 100;
    const advantagePercent = !tekYontem && lowerTwoTimesTl > 0
        ? Math.round(((higherTwoTimesTl - lowerTwoTimesTl) / lowerTwoTimesTl) * 10000) / 100
        : 0;
    const experienceRole = resolveDefaultExperienceRole(block);
    const ownershipStatus = block.ownershipStatus ?? 'belge_sahibi';
    const notes = [];
    let disqualificationReason = null;
    let roleMultiplier = 1;
    let exemptGroupMultiplier = 1;
    if (tekYontem && !(method2.calculatedAmountTl > 0) && method2.warning)
        disqualificationReason = method2.warning;
    if (method2.belgeTutariEsas)
        notes.push('Bedel içeren sözleşme: iş deneyim belgesinde yazan tutar esas alındı (16/6).');
    else if (yeniKural && block.documentType === 'is_bitirme')
        notes.push('Bedel içeren sözleşmeyse "Belgede yazan tutar" alanını doldurun (16/6); şimdilik alan üzerinden hesaplandı.');
    // 1. 15 Yıl Zaman Aşımı Kontrolü (Uyarı üretilir; hesaplamadan düşülmez)
    if (!isWithin15Years) {
        disqualificationReason = `Bitim/kabul tarihi (${resolvedCompletionDate}) başvuru tarihinden (${safeApplicationDate}) geriye doğru 15 yıldan eski görünüyor. Mevzuat uyarısı korunarak listedeki diğer kayıtlarla birlikte hesaba ve yeterlilik tablosuna dahil edildi.`;
    }
    // 2. EKAP, İskan %80 Doğrulama, Alt Taşeron, İş Denetleme (%20) Kontrolleri
    if (experienceRole === 'iskan_80_eksik') {
        if (!disqualificationReason) {
            disqualificationReason =
                'Yapı Kullanma İzin Belgesi yalnızca EKAP kaydı mümkün olmayan işlerde ve yapı yaklaşık maliyetinin en az %80’inin SGK onaylı iş yeri bildirgesi + fatura örnekleriyle doğrulanması halinde kabul edilir. Uyarı korunarak hesaba ve yeterlilik tablosuna dahil edildi.';
        }
    }
    else if (experienceRole === 'gecersiz_belge') {
        if (!disqualificationReason) {
            disqualificationReason =
                'Özel sektör alt taşeron iş bitirmeleri, belediyelerden alınan tek başına yapı ruhsatları, geçici/kesin kabul tutanakları ve EKAP kayıtsız belgeler standart iş deneyim belgesi yerine geçmez. Uyarı korunarak hesaba ve yeterlilik tablosuna dahil edildi.';
        }
    }
    else if (experienceRole === 'is_denetleme_ekap') {
        roleMultiplier = 0.2;
        notes.push('EKAP kayıtlı İş Denetleme (şantiye şefi vb.) belgesi tutarının %20’si değerlendirildi.');
    }
    else if (experienceRole === 'kamu_alt_taseron_ekap') {
        notes.push('İlgili kamu kurumunca düzenlenmiş EKAP kayıtlı alt taşeron iş deneyimi olarak değerlendirildi.');
    }
    else if (experienceRole === 'iskan_80_dogrulamali') {
        notes.push('EKAP kapsamı dışı iş · Yapı ruhsatı, SGK iş yeri bildirgesi ve %80 fatura doğrulamalı İskan.');
    }
    // 3. Belge Sahipliği, Devir Yasağı ve Tüzel/Sermaye/Şahıs Şirketi Ortaklık Kuralları
    if (ownershipStatus === 'devir_kiralama') {
        if (!disqualificationReason) {
            disqualificationReason =
                'İş deneyim belgeleri belge sahibi gerçek veya tüzel kişiler dışındakiler tarafından kullanılamaz, devredilemez, kiraya verilemez ve satılamaz. Uyarı korunarak hesaba ve yeterlilik tablosuna dahil edildi.';
        }
    }
    else if (ownershipStatus === 'tuzel_51_eksik') {
        if (!disqualificationReason) {
            disqualificationReason =
                'Tüzel kişiliklerde iş deneyiminin kullanılabilmesi için belge sahibinin en az 1 yıldır tüzel kişiliğin yarısından fazla (>%50) hissesine sahip olması ve muhafaza etmesi zorunludur. Uyarı korunarak hesaba ve yeterlilik tablosuna dahil edildi.';
        }
    }
    else if (ownershipStatus === 'sermaye_sirketi_ayrilan_ortak') {
        if (!disqualificationReason) {
            disqualificationReason =
                'Sermaye şirketlerinde (A.Ş./Ltd. Şti.) ortaklığın bittiği durumlarda şirkete ait iş deneyimi ayrılan ortaklar tarafından standart olarak kullanılamaz. Uyarı korunarak hesaba ve yeterlilik tablosuna dahil edildi.';
        }
    }
    else if (ownershipStatus === 'sahis_sirketi_ayrilan_ortak') {
        notes.push(`Şahıs şirketinden ayrılan ortak (komanditer hariç) hissesi oranında (%${block.sharePercent}) şahsi iş deneyimi olarak değerlendirildi.`);
    }
    else if (ownershipStatus === 'tuzel_51_1yil_uygun') {
        notes.push('Tüzel kişilikte en az 1 yıldır >%50 hisse şartı sağlandı.');
    }
    // 4. Yeterlik Aranmaksızın Üstlenilen Yapı Grupları (II-C(2), III-A(11), III-B(1), IV-A(10)) ve 02.12.2019 Öncesi %20 Kuralı
    let priorAuthCapTl = null;
    let wasCappedByPriorAuth = false;
    if (block.isExemptSubGroupJob) {
        const liste = muafiyetListesi(resolvedLicenseDate);
        if (!liste.siniflar.has(block.buildingClass)) {
            if (!disqualificationReason) {
                disqualificationReason = `${block.buildingClass} grubu iş, ruhsat tarihindeki 16/9 listesinde yok. Yeterlik aranmaksızın üstlenilen işlerden yalnızca ${liste.metin} yapıların deneyimi kullanılabilir (16/9${liste === MUAFIYET_LISTESI_YENI ? ', RG 16.09.2025/33019' : ''}).`;
            }
        }
        else {
            notes.push(`16/9 listesi (${liste.metin}) kapsamında; tebliğdeki sıra numarasını kontrol edin.`);
            if (resolvedLicenseDate < '2019-12-02') {
                exemptGroupMultiplier = 0.2;
                notes.push('02.12.2019 tarihinden önce gerçekleştirilen muafiyet grubu yapım işi %20 oranında değerlendirildi.');
            }
            const ym = yapimIsiMiktari(block.priorAuthGroupAtLicense ?? 'H', resolvedLicenseDate);
            priorAuthCapTl = ym.tutar;
            if (ym.tarih) notes.push(`16/9 sınırı: ${resolvedLicenseDate} tarihinde yürürlükteki tablo (${ym.tarih}) · ${(block.priorAuthGroupAtLicense && block.priorAuthGroupAtLicense !== 'YOK') ? block.priorAuthGroupAtLicense + ' grubu' : 'yetki belgesi yok → H grubu'} üstlenilebilecek iş tutarı ${ym.tutar == null ? 'sınırsız' : formatCurrencyTR(ym.tutar)}.`);
        }
    }
    // 16/10: yeşil sertifikalı binaların iş deneyim belgeleri %5 fazlasıyla hesaba katılır
    const yesilCarpan = block.yesilSertifika ? 1.05 : 1;
    if (block.yesilSertifika)
        notes.push('Yeşil sertifikalı bina: iş deneyimi %5 fazlasıyla hesaba katıldı (16/10).');
    let adjustedBase = rawBaseSelectedTl * roleMultiplier * exemptGroupMultiplier * yesilCarpan;
    if (priorAuthCapTl !== null && adjustedBase > priorAuthCapTl) {
        adjustedBase = priorAuthCapTl;
        wasCappedByPriorAuth = true;
        notes.push(`Ruhsat tarihindeki yetki belge grubunun (${block.priorAuthGroupAtLicense ?? 'H'}) üstlenebileceği azami iş tutarı (${formatCurrencyTR(priorAuthCapTl)}) ile sınırlandırıldı.`);
    }
    const baseAcceptedTl = Math.round(adjustedBase * 100) / 100;
    const acceptedAmountTl = baseAcceptedTl;
    const isEligible = disqualificationReason === null && baseAcceptedTl > 0;
    const initialUtilityStatus = !isWithin15Years
        ? 'expired_over_15_years'
        : !isEligible
            ? 'invalid_regulation'
            : 'contributing';
    const initialUtilityNote = disqualificationReason ??
        (notes.length > 0 ? notes.join(' ') : 'Mevzuata uygun geçerli iş deneyim kaydı.');
    return {
        block,
        isSeparatedByKmk634: block.contractType === 'kat_karsiligi_ayristirmali',
        isTopluYapi: block.contractType === 'toplu_yapi',
        method1,
        method2,
        capAnalysis: method2.capAnalysis,
        acceptedMethod,
        tekYontem,
        yeniKural,
        rawBaseSelectedTl,
        baseAcceptedTl,
        acceptedAmountTl,
        differenceTl,
        advantagePercent,
        regulatory: {
            isEligible,
            resolvedCompletionDate,
            isWithin15Years,
            isWithin5Years,
            ageYearsApprox,
            experienceRole,
            ownershipStatus,
            roleMultiplier,
            exemptGroupMultiplier,
            priorAuthCapTl,
            wasCappedByPriorAuth,
            disqualificationReason,
            notes,
        },
        utilityStatus: initialUtilityStatus,
        utilityNote: initialUtilityNote,
    };
}
function buildParcelKey(block) {
    const adaClean = (block.ada || 'Belirtilmedi').trim().toUpperCase();
    const parselClean = (block.parsel || 'Belirtilmedi').trim().toUpperCase();
    const ilClean = (block.il || '').trim().toUpperCase();
    const ilceClean = (block.ilce || '').trim().toUpperCase();
    return `${ilClean}|${ilceClean}|${adaClean}|${parselClean}`;
}
const SEQUENTIAL_BLOCK_LETTERS = [
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'R',
    'S',
    'T',
    'U',
    'V',
    'Y',
    'Z',
];
function extractLeadingBlockLetter(blockName) {
    const trimmed = (blockName || '').trim();
    const match = trimmed.match(/^([A-Za-zÇĞİÖŞÜçğıöşü])(?:\s+Blok|\s*[-.(]|$)/i);
    if (!match)
        return null;
    return match[1].toLocaleUpperCase('tr-TR');
}
/**
 * Aynı Ada ve Parsel için kayıtlı ilk bloğun ruhsat tarihini ve sıradaki blok adını
 * (İlk blok A Blok -> ikinci B Blok -> üçüncü C Blok ...) otomatik hesaplar.
 */
function getParcelAutoDefaults(existingBlocks, query) {
    const adaNorm = (query.ada || '').trim().toUpperCase();
    const parselNorm = (query.parsel || '').trim().toUpperCase();
    if (!adaNorm || !parselNorm) {
        return {
            matchedCount: 0,
            firstBlockName: null,
            firstBlockLicenseDate: null,
            firstBlockCompletionDate: null,
            suggestedBlockName: 'A Blok',
            matchedLocation: null,
        };
    }
    const ilNorm = (query.il || '').trim().toUpperCase();
    const ilceNorm = (query.ilce || '').trim().toUpperCase();
    const exactParcelMatches = existingBlocks.filter((b) => {
        return ((b.ada || '').trim().toUpperCase() === adaNorm &&
            (b.parsel || '').trim().toUpperCase() === parselNorm &&
            (b.il || '').trim().toUpperCase() === ilNorm &&
            (b.ilce || '').trim().toUpperCase() === ilceNorm);
    });
    const matchedBlocks = exactParcelMatches.length > 0
        ? exactParcelMatches
        : existingBlocks.filter((b) => (b.ada || '').trim().toUpperCase() === adaNorm &&
            (b.parsel || '').trim().toUpperCase() === parselNorm);
    if (matchedBlocks.length === 0) {
        return {
            matchedCount: 0,
            firstBlockName: null,
            firstBlockLicenseDate: null,
            firstBlockCompletionDate: null,
            suggestedBlockName: 'A Blok',
            matchedLocation: null,
        };
    }
    const firstBlock = matchedBlocks[0];
    const firstLicenseIso = normalizeIsoDate(firstBlock.licenseDate) || firstBlock.licenseDate || null;
    const firstCompletionIso = normalizeIsoDate(firstBlock.completionDate || firstBlock.licenseDate) ||
        firstLicenseIso;
    const usedLetters = new Set();
    for (const blk of matchedBlocks) {
        const letter = extractLeadingBlockLetter(blk.blockName);
        if (letter) {
            usedLetters.add(letter);
        }
    }
    const firstLetter = extractLeadingBlockLetter(firstBlock.blockName);
    const firstLetterIdx = firstLetter ? SEQUENTIAL_BLOCK_LETTERS.indexOf(firstLetter) : -1;
    const startSearchIdx = firstLetterIdx >= 0 ? firstLetterIdx + 1 : matchedBlocks.length;
    let nextLetter = null;
    for (let i = startSearchIdx; i < SEQUENTIAL_BLOCK_LETTERS.length; i++) {
        const candidate = SEQUENTIAL_BLOCK_LETTERS[i];
        if (!usedLetters.has(candidate)) {
            nextLetter = candidate;
            break;
        }
    }
    if (!nextLetter) {
        for (const candidate of SEQUENTIAL_BLOCK_LETTERS) {
            if (!usedLetters.has(candidate)) {
                nextLetter = candidate;
                break;
            }
        }
    }
    const suggestedBlockName = nextLetter
        ? `${nextLetter} Blok`
        : `${matchedBlocks.length + 1}. Blok`;
    return {
        matchedCount: matchedBlocks.length,
        firstBlockName: firstBlock.blockName,
        firstBlockLicenseDate: firstLicenseIso,
        firstBlockCompletionDate: firstCompletionIso,
        suggestedBlockName,
        matchedLocation: {
            il: firstBlock.il,
            ilce: firstBlock.ilce,
            mahalle: firstBlock.mahalle,
        },
    };
}
/**
 * Toplu yapı niteliğindeki yapıların iş deneyim belgelerinde ruhsat tarihleri arasında
 * en fazla 5 yıl süre olan en yüksek tutarlı alt kümeyi bulur.
 */
function selectBestTopluYapiFiveYearCluster(items) {
    if (items.length <= 1) {
        return { included: items, excludedCount: 0 };
    }
    const withDates = items
        .map((item) => {
        const iso = normalizeIsoDate(item.block.licenseDate) || '2022-01-01';
        return {
            item,
            iso,
            yearFrac: isoDateToYearFraction(iso),
        };
    })
        .sort((a, b) => a.iso.localeCompare(b.iso));
    let bestSum = -1;
    let bestIncluded = [];
    for (let i = 0; i < withDates.length; i++) {
        const startFrac = withDates[i].yearFrac;
        const windowItems = [];
        let windowSum = 0;
        for (let j = i; j < withDates.length; j++) {
            if (withDates[j].yearFrac - startFrac <= 5.001) {
                windowItems.push(withDates[j].item);
                windowSum += withDates[j].item.baseAcceptedTl;
            }
        }
        if (windowSum > bestSum) {
            bestSum = windowSum;
            bestIncluded = windowItems;
        }
    }
    return {
        included: bestIncluded,
        excludedCount: Math.max(0, items.length - bestIncluded.length),
    };
}
function evaluateDiplomaExperience(params) {
    const rawYears = Math.max(0, Math.min(50, Math.floor(Number(params.diplomaYears) || 0)));
    const profession = params.profession ?? (rawYears > 0 ? 'insaat_muhendisi' : 'yok');
    const applicantEntityType = params.applicantEntityType ?? 'sahis';
    const company51FiveYears = Boolean(params.company51FiveYears ?? true);
    const rateBasis = params.diplomaRateBasis ?? '2026';
    const annualRateTl = yeniKuralMi(params.applicationDate) ? DIPLOMA_YILLIK_DENEYIM_YENI : rateBasis === '2024' ? DIPLOMA_YILLIK_DENEYIM_2024 : DIPLOMA_YILLIK_DENEYIM_2026;
    if (profession === 'yok' || rawYears === 0) {
        return {
            profession,
            applicantEntityType,
            company51FiveYears,
            rawYears,
            effectiveYears: 0,
            rateBasis,
            annualRateTl,
            isEligible: false,
            unlockedOver15ByConstructionDoc: false,
            cappedAt15DueToNoConstructionDoc: false,
            disqualificationReason: null,
            calculatedAmountTl: 0,
        };
    }
    if (profession === 'diger') {
        return {
            profession,
            applicantEntityType,
            company51FiveYears,
            rawYears,
            effectiveYears: 0,
            rateBasis,
            annualRateTl,
            isEligible: false,
            unlockedOver15ByConstructionDoc: false,
            cappedAt15DueToNoConstructionDoc: false,
            disqualificationReason: 'Yalnızca Mimar ve İnşaat Mühendisleri diplomalarını iş deneyimi yerine kullanabilir; diğer meslek grupları diploma ile başvuru yapamaz.',
            calculatedAmountTl: 0,
        };
    }
    if (applicantEntityType === 'sirket' && !company51FiveYears) {
        return {
            profession,
            applicantEntityType,
            company51FiveYears,
            rawYears,
            effectiveYears: 0,
            rateBasis,
            annualRateTl,
            isEligible: false,
            unlockedOver15ByConstructionDoc: false,
            cappedAt15DueToNoConstructionDoc: false,
            disqualificationReason: 'Şirketler adına diploma kullanılacağında diploma sahibinin şirketin en az %51 hissesine 5 yıl kesintisiz sahip olması zorunludur.',
            calculatedAmountTl: 0,
        };
    }
    let effectiveYears = rawYears;
    let unlockedOver15ByConstructionDoc = false;
    let cappedAt15DueToNoConstructionDoc = false;
    if (rawYears > 15) {
        if (params.hasValidConstructionExperienceDoc) {
            effectiveYears = rawYears;
            unlockedOver15ByConstructionDoc = true;
        }
        else {
            effectiveYears = 15;
            cappedAt15DueToNoConstructionDoc = true;
        }
    }
    const calculatedAmountTl = Math.round(effectiveYears * annualRateTl * 100) / 100;
    return {
        profession,
        applicantEntityType,
        company51FiveYears,
        rawYears,
        effectiveYears,
        rateBasis,
        annualRateTl,
        isEligible: calculatedAmountTl > 0,
        unlockedOver15ByConstructionDoc,
        cappedAt15DueToNoConstructionDoc,
        disqualificationReason: null,
        calculatedAmountTl,
    };
}
function evaluatePortfolioAndDetermineClass(blocks, options) {
    const safeApplicationDate = normalizeIsoDate(options?.applicationDate) || '2026-02-05';
    const evaluatedBlocks = blocks.map((b) => evaluateSingleBlock(b, {
        applicationDate: safeApplicationDate,
        currentPeriodKey: options?.currentPeriodKey,
        yiUfeTable: options?.yiUfeTable,
        unitPrices: options?.unitPrices,
        historicalUnitPrices: options?.historicalUnitPrices,
    }));
    const validBlocks = evaluatedBlocks.filter((b) => b.regulatory.isEligible);
    const validBlocksCount = validBlocks.length;
    const invalidOrExpiredBlocksCount = evaluatedBlocks.length - validBlocksCount;
    // 16/2 (kullanıcı kararı 08.12.2026): yalnız geçerli ve son 15 yıl içindeki belgeler hesaba girer; geçersiz / 15 yıl dışı belgeler sayılmaz
    const includedBlocks = evaluatedBlocks.filter((b) => b.regulatory.isEligible && b.regulatory.isWithin15Years && b.baseAcceptedTl > 0);
    // Önce aynı parseldeki (Ada / Parsel) tüm ruhsat ve bloklar sözleşme türüne bakılmaksızın tek parsel altında gruplanır
    const allParcelGroups = new Map();
    for (const b of includedBlocks) {
        const pKey = buildParcelKey(b.block);
        const existing = allParcelGroups.get(pKey);
        if (existing) {
            existing.push(b);
        }
        else {
            allParcelGroups.set(pKey, [b]);
        }
    }
    // Toplu yapı işaretli bloklarda 5 yıllık ruhsat aralığı aşımı varsa uyarı için kaydet (hesaptan düşme)
    const topluSpanWarningBlockIds = new Set();
    const allTopluBlocks = includedBlocks.filter((b) => b.isTopluYapi);
    if (allTopluBlocks.length > 1) {
        const clusterCheck = selectBestTopluYapiFiveYearCluster(allTopluBlocks);
        if (clusterCheck.excludedCount > 0) {
            const clusterIncludedIds = new Set(clusterCheck.included.map((b) => b.block.id));
            for (const tb of allTopluBlocks) {
                if (!clusterIncludedIds.has(tb.block.id)) {
                    topluSpanWarningBlockIds.add(tb.block.id);
                }
            }
        }
    }
    // Birden fazla farklı parselde tamamı toplu yapı olan kayıtlar varsa bunları tek toplu yapı kaleminde birleştir;
    // aksi halde her parsel kendi içindeki tüm bloklarıyla tek iş olarak değerlendirilir.
    const multiParcelTopluKeys = [];
    for (const [pKey, pBlocks] of allParcelGroups.entries()) {
        if (pBlocks.every((b) => b.isTopluYapi)) {
            multiParcelTopluKeys.push(pKey);
        }
    }
    const bundleDistinctTopluParcels = multiParcelTopluKeys.length > 1;
    const bundledParcelKeySet = new Set(bundleDistinctTopluParcels ? multiParcelTopluKeys : []);
    const experienceItems = [];
    for (const [pKey, parcelIncludedBlocks] of allParcelGroups.entries()) {
        if (bundledParcelKeySet.has(pKey))
            continue;
        const first = parcelIncludedBlocks[0];
        const parcelBaseSum = Math.round(parcelIncludedBlocks.reduce((acc, b) => acc + b.baseAcceptedTl, 0) * 100) / 100;
        const isParcelWithin5Years = parcelIncludedBlocks.every((b) => b.regulatory.isWithin5Years);
        const parcelFiveYearBaseTl = Math.round(parcelIncludedBlocks.filter((b) => b.regulatory.isWithin5Years).reduce((acc, b) => acc + b.baseAcceptedTl, 0) * 100) / 100;
        const adaParselPrefix = `${first.block.ada || '-'}/${first.block.parsel || '-'}`;
        const label = parcelIncludedBlocks.length > 1
            ? `${adaParselPrefix} Parsel (${parcelIncludedBlocks.length} Ruhsat/Blok — Tek İş)`
            : `${adaParselPrefix} · ${first.block.blockName}`;
        experienceItems.push({
            id: `parcel-job-${pKey}`,
            label,
            kind: parcelIncludedBlocks.length > 1
                ? 'parcel_single_job'
                : first.isSeparatedByKmk634
                    ? 'kmk634_block'
                    : 'single_block',
            blockIds: parcelIncludedBlocks.map((b) => b.block.id),
            baseAmountTl: parcelBaseSum,
            twoTimesAmountTl: Math.round(parcelBaseSum * 2 * 100) / 100,
            isWithin5Years: isParcelWithin5Years,
            fiveYearBaseTl: parcelFiveYearBaseTl,
        });
    }
    let topluYapiBundleInfo = null;
    if (bundleDistinctTopluParcels) {
        const bundledBlocks = multiParcelTopluKeys.flatMap((k) => allParcelGroups.get(k) ?? []);
        // 16/3: ruhsat tarihleri arası en fazla 5 yıl olan belgeler toplanır, toplam grubun azami iş tutarının 3 katını geçemez
        const cluster = selectBestTopluYapiFiveYearCluster(bundledBlocks);
        const clusterBlocks = cluster.included;
        const rawSumBaseTl = Math.round(clusterBlocks.reduce((acc, b) => acc + b.baseAcceptedTl, 0) * 100) / 100;
        const currentGroupMaxJob = options?.currentAuthGroup && options.currentAuthGroup !== 'YOK'
            ? getMaxJobAmountForAuthGroup(options.currentAuthGroup)
            : null;
        const threeTimesAuthCapTl = currentGroupMaxJob !== null ? Math.round(currentGroupMaxJob * 3 * 100) / 100 : null;
        const bundledBaseTl = threeTimesAuthCapTl !== null ? Math.min(rawSumBaseTl, threeTimesAuthCapTl) : rawSumBaseTl;
        const clusterFiveYearRaw = clusterBlocks.filter((b) => b.regulatory.isWithin5Years).reduce((acc, b) => acc + b.baseAcceptedTl, 0);
        const bundledFiveYearTl = Math.round((threeTimesAuthCapTl !== null ? Math.min(clusterFiveYearRaw, threeTimesAuthCapTl) : clusterFiveYearRaw) * 100) / 100;
        topluYapiBundleInfo = {
            includedCount: bundledBlocks.length,
            excludedSpanCount: cluster.excludedCount,
            rawSumBaseTl,
            threeTimesAuthCapTl,
            bundledBaseTl,
        };
        const allWithin5Years = clusterBlocks.every((b) => b.regulatory.isWithin5Years);
        experienceItems.push({
            id: 'toplu-yapi-bundle',
            label: `Toplu Yapı Birleştirilmiş İş Deneyimi (${clusterBlocks.length} Yapı)`,
            kind: 'toplu_yapi_bundle',
            blockIds: clusterBlocks.map((b) => b.block.id),
            baseAmountTl: bundledBaseTl,
            twoTimesAmountTl: Math.round(bundledBaseTl * 2 * 100) / 100,
            isWithin5Years: allWithin5Years,
            fiveYearBaseTl: bundledFiveYearTl,
            note: [
                threeTimesAuthCapTl !== null && rawSumBaseTl > threeTimesAuthCapTl
                    ? `Toplam, mevcut yetki grubunun (${options?.currentAuthGroup}) azami iş tutarının 3 katıyla (${formatCurrencyTR(threeTimesAuthCapTl)}) sınırlandı (16/3).`
                    : null,
                threeTimesAuthCapTl === null ? 'Mevcut yetki grubu seçilmediği için 16/3 üç kat sınırı uygulanamadı.' : null,
                cluster.excludedCount > 0 ? `${cluster.excludedCount} yapı, ruhsat tarihleri arası 5 yılı aştığı için toplu yapı toplamına katılmadı (16/3).` : null,
            ].filter(Boolean).join(' ') || undefined,
        });
    }
    // Değerlendirme Yöntemi 1: Listedeki en büyük tek iş deneyim belgesinin (veya parsel tek işinin) 2 katı
    let maxSingle15YrItem = null;
    for (const item of experienceItems) {
        if (!maxSingle15YrItem || item.baseAmountTl > maxSingle15YrItem.baseAmountTl) {
            maxSingle15YrItem = item;
        }
    }
    const maxSingle15YrBaseTl = maxSingle15YrItem ? maxSingle15YrItem.baseAmountTl : 0;
    const maxSingle15YrItemLabel = maxSingle15YrItem ? maxSingle15YrItem.label : null;
    const portfolioMethod1Single2xTl = Math.round(maxSingle15YrBaseTl * 2 * 100) / 100;
    // Değerlendirme Yöntemi 2: Listedeki işlerin toplamı (En büyük işin 3 katını geçemez; 5 yıl dışı işler uyarıyla dahil edilir)
    // 16/2: yalnız son 5 yılda bitirilen işler toplanır
    const rawLast5YrSumBaseTl = Math.round(experienceItems.reduce((acc, item) => acc + (item.fiveYearBaseTl ?? (item.isWithin5Years ? item.baseAmountTl : 0)), 0) * 100) / 100;
    const threeTimesLargestJobCapTl = Math.round(maxSingle15YrBaseTl * 3 * 100) / 100;
    const portfolioMethod2FiveYear3xCapTl = Math.min(rawLast5YrSumBaseTl, threeTimesLargestJobCapTl);
    const excessOverThreeTimesCapTl = Math.max(0, Math.round((rawLast5YrSumBaseTl - threeTimesLargestJobCapTl) * 100) / 100);
    const winningPortfolioMethod = portfolioMethod1Single2xTl >= portfolioMethod2FiveYear3xCapTl
        ? 'single_2x'
        : 'five_year_sum_3x';
    const blocksTotalAcceptedTl = Math.max(portfolioMethod1Single2xTl, portfolioMethod2FiveYear3xCapTl);
    // Diploma Değerlendirmesi ("İş deneyimi yerine" kullanılır)
    const diploma = evaluateDiplomaExperience({
        profession: options?.profession,
        applicantEntityType: options?.applicantEntityType,
        company51FiveYears: options?.company51FiveYears,
        diplomaYears: options?.diplomaYears,
        diplomaRateBasis: options?.diplomaRateBasis,
        applicationDate: safeApplicationDate,
        hasValidConstructionExperienceDoc: includedBlocks.length > 0,
    });
    const diplomaContributionTl = diploma.calculatedAmountTl;
    const winningOverallSource = diplomaContributionTl > blocksTotalAcceptedTl ? 'diploma' : 'work_experience';
    const grandTotalExperienceTl = Math.max(blocksTotalAcceptedTl, diplomaContributionTl);
    // Her bloğun sonuca fayda / uyarı durumunu işaretle (Uyarılar korunur, tüm bloklar hesaba dahildir)
    const winningItemIds = new Set();
    if (winningOverallSource === 'work_experience') {
        if (winningPortfolioMethod === 'single_2x' && maxSingle15YrItem) {
            for (const bid of maxSingle15YrItem.blockIds)
                winningItemIds.add(bid);
        }
        else if (winningPortfolioMethod === 'five_year_sum_3x') {
            for (const b of includedBlocks) {
                if (b.regulatory.isWithin5Years)
                    winningItemIds.add(b.block.id);
            }
        }
    }
    let firstValidUnlockedId = null;
    if (winningOverallSource === 'diploma' && diploma.unlockedOver15ByConstructionDoc) {
        firstValidUnlockedId = (validBlocks[0] ?? includedBlocks[0])?.block.id ?? null;
    }
    for (const b of evaluatedBlocks) {
        const sameParcelCount = allParcelGroups.get(buildParcelKey(b.block))?.length ?? 1;
        const parcelPrefixNote = sameParcelCount > 1
            ? `Aynı parseldeki (${b.block.ada}/${b.block.parsel}) ${sameParcelCount} ruhsat/blok tek iş olarak birleştirildi.`
            : '';
        if (!b.regulatory.isWithin15Years) {
            b.utilityStatus = 'expired_over_15_years';
            b.utilityNote = [
                parcelPrefixNote,
                b.regulatory.disqualificationReason ??
                    'Belge onay tarihi başvurudan 15 yıldan eski; hesaba katılmadı (16/2).',
            ]
                .filter(Boolean)
                .join(' ');
        }
        else if (!b.regulatory.isEligible) {
            b.utilityStatus = 'invalid_regulation';
            b.utilityNote = [
                parcelPrefixNote,
                b.regulatory.disqualificationReason ??
                    'Mevzuat şartı sağlanmadığı için hesaba katılmadı.',
            ]
                .filter(Boolean)
                .join(' ');
        }
        else if (topluSpanWarningBlockIds.has(b.block.id)) {
            b.utilityStatus = 'five_year_span_warning';
            b.utilityNote = [
                parcelPrefixNote,
                'Toplu yapı ruhsat tarihleri arası 5 yılı aştığı için toplu yapı toplamına katılmadı (16/3).',
            ]
                .filter(Boolean)
                .join(' ');
        }
        else if (winningOverallSource === 'diploma') {
            if (b.block.id === firstValidUnlockedId) {
                b.utilityStatus = 'unlocks_diploma_15plus';
                b.utilityNote =
                    'Diploma iş deneyimi esas alındı; bu yapım belgesi diplomanın 15 yıl üzeri süresinin hesaba katılmasını sağladı.';
            }
            else {
                b.utilityStatus = 'redundant_smaller_doc';
                b.utilityNote =
                    'Belge yeterlilik tablosuna dahil edildi; ancak diploma tutarı evrak deneyiminden daha yüksek olduğu için nihai sınıf diploma üzerinden belirlendi.';
            }
        }
        else if (winningItemIds.has(b.block.id)) {
            if (winningPortfolioMethod === 'five_year_sum_3x' &&
                !b.regulatory.isWithin5Years) {
                b.utilityStatus = 'five_year_span_warning';
                b.utilityNote = [
                    parcelPrefixNote,
                    'Bitim tarihi son 5 yıl dışında olmakla birlikte (5–15 yıl arası) uyarı korunarak toplama ve yeterlilik tablosuna dahil edildi.',
                ]
                    .filter(Boolean)
                    .join(' ');
            }
            else if (winningPortfolioMethod === 'five_year_sum_3x' &&
                excessOverThreeTimesCapTl > 0 &&
                !maxSingle15YrItem?.blockIds.includes(b.block.id)) {
                b.utilityStatus = 'capped_by_3x';
                b.utilityNote =
                    'Toplam iş deneyimi hesabına dahil edildi; en büyük işin 3 katı üst sınırı uygulandı.';
            }
            else {
                b.utilityStatus = 'contributing';
                const combinedNotes = [parcelPrefixNote, ...b.regulatory.notes].filter(Boolean);
                b.utilityNote =
                    combinedNotes.length > 0
                        ? combinedNotes.join(' ')
                        : 'Nihai iş deneyim tutarına ve yeterlilik tablosuna doğrudan katkı sağlıyor.';
            }
        }
        else {
            b.utilityStatus = 'redundant_smaller_doc';
            b.utilityNote = !b.regulatory.isWithin5Years
                ? 'Bitim tarihi son 5 yıl dışında olduğu için son 5 yıl toplamına katılmadı (16/2); yalnız en büyük iş × 2 yönteminde aday.'
                : 'Bu blok son 5 yıl toplamı hesabına dahil; ancak en büyük tek iş × 2 yöntemi daha yüksek sonuç verdiği için nihai sınıf o tutar üzerinden belirlendi.';
        }
    }
    const nonContributingBlocksCount = evaluatedBlocks.filter((b) => b.utilityStatus === 'redundant_smaller_doc' ||
        b.utilityStatus === 'five_year_span_warning' ||
        b.utilityStatus === 'expired_over_15_years' ||
        b.utilityStatus === 'invalid_regulation').length;
    // Parsel Gruplaması
    const parcelMap = new Map();
    for (const item of evaluatedBlocks) {
        const key = buildParcelKey(item.block);
        let group = parcelMap.get(key);
        if (!group) {
            const locationPrefix = [item.block.il, item.block.ilce].filter(Boolean).join(' / ');
            const adaParselLabel = `${item.block.ada || '-'} Ada / ${item.block.parsel || '-'} Parsel`;
            group = {
                parcelKey: key,
                il: item.block.il,
                ilce: item.block.ilce,
                mahalle: item.block.mahalle,
                ada: item.block.ada,
                parsel: item.block.parsel,
                title: locationPrefix ? `${locationPrefix} · ${adaParselLabel}` : adaParselLabel,
                blocks: [],
                hasKmk634SeparatedBlocks: false,
                totalAreaM2: 0,
                totalMethod1Tl: 0,
                totalMethod2Tl: 0,
                totalBaseAcceptedTl: 0,
                totalAcceptedTl: 0,
            };
            parcelMap.set(key, group);
        }
        group.blocks.push(item);
        if (item.isSeparatedByKmk634) {
            group.hasKmk634SeparatedBlocks = true;
        }
        group.totalAreaM2 = Math.round((group.totalAreaM2 + item.block.areaM2) * 100) / 100;
        group.totalMethod1Tl =
            Math.round((group.totalMethod1Tl + item.method1.calculatedAmountTl) * 100) / 100;
        group.totalMethod2Tl =
            Math.round((group.totalMethod2Tl + item.method2.calculatedAmountTl) * 100) / 100;
        group.totalBaseAcceptedTl =
            Math.round((group.totalBaseAcceptedTl + item.baseAcceptedTl) * 100) / 100;
        group.totalAcceptedTl =
            Math.round((group.totalAcceptedTl + item.acceptedAmountTl) * 100) / 100;
    }
    const parcels = Array.from(parcelMap.values());
    const kmk634SeparatedCount = evaluatedBlocks.filter((b) => b.isSeparatedByKmk634).length;
    // Tablo A'dan H'ye azalan sırada (order 1 = A ... order 14 = H)
    let earnedIndex = QUALIFICATION_TABLE_2026.length - 1;
    for (let i = 0; i < QUALIFICATION_TABLE_2026.length; i++) {
        if (grandTotalExperienceTl >= QUALIFICATION_TABLE_2026[i].requiredExperienceTl) {
            earnedIndex = i;
            break;
        }
    }
    const earnedTier = QUALIFICATION_TABLE_2026[earnedIndex];
    const nextTier = earnedIndex > 0 ? QUALIFICATION_TABLE_2026[earnedIndex - 1] : null;
    let shortfallToNextTl = 0;
    let progressToNextPercent = 100;
    if (nextTier) {
        shortfallToNextTl = Math.max(0, Math.round((nextTier.requiredExperienceTl - grandTotalExperienceTl) * 100) / 100);
        const span = nextTier.requiredExperienceTl - earnedTier.requiredExperienceTl;
        const gainedInSpan = grandTotalExperienceTl - earnedTier.requiredExperienceTl;
        progressToNextPercent =
            span > 0 ? Math.min(100, Math.max(0, Math.round((gainedInSpan / span) * 1000) / 10)) : 100;
    }
    const method1WinCount = evaluatedBlocks.filter((b) => b.acceptedMethod === 'method1').length;
    const method2WinCount = evaluatedBlocks.filter((b) => b.acceptedMethod === 'method2').length;
    return {
        applicationDate: safeApplicationDate,
        parcels,
        allBlocks: evaluatedBlocks,
        validBlocksCount,
        invalidOrExpiredBlocksCount,
        nonContributingBlocksCount,
        kmk634SeparatedCount,
        topluYapiBundleInfo,
        experienceItems,
        maxSingle15YrItemLabel,
        maxSingle15YrBaseTl,
        portfolioMethod1Single2xTl,
        rawLast5YrSumBaseTl,
        threeTimesLargestJobCapTl,
        excessOverThreeTimesCapTl,
        portfolioMethod2FiveYear3xCapTl,
        winningPortfolioMethod,
        blocksTotalAcceptedTl,
        diploma,
        diplomaYears: diploma.effectiveYears,
        diplomaContributionTl,
        winningOverallSource,
        grandTotalExperienceTl,
        earnedTier,
        nextTier,
        shortfallToNextTl,
        progressToNextPercent,
        method1WinCount,
        method2WinCount,
    };
}
function formatCurrencyTR(value, showDecimals = true) {
    if (value === null || value === undefined || !Number.isFinite(value)) {
        return '-';
    }
    return (new Intl.NumberFormat('tr-TR', {
        minimumFractionDigits: showDecimals ? 2 : 0,
        maximumFractionDigits: showDecimals ? 2 : 0,
    }).format(value) + ' TL');
}
function formatNumberTR(value, fractionDigits = 2) {
    if (value === null || value === undefined || !Number.isFinite(value)) {
        return '-';
    }
    return new Intl.NumberFormat('tr-TR', {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
    }).format(value);
}
const JOINT_VENTURE_GROUPS_ASC = [
    'H',
    'G1',
    'G',
    'F1',
    'F',
    'E1',
    'E',
    'D1',
    'D',
    'C1',
    'C',
    'B1',
    'B',
    'A',
];
function getQualificationTierByGroup(group) {
    const found = QUALIFICATION_TABLE_2026.find((t) => t.group === group);
    return found ?? QUALIFICATION_TABLE_2026[QUALIFICATION_TABLE_2026.length - 1];
}
/**
 * Ortaklığın grubunu belirleme esaslarına göre her ortağın esas alınan asgari iş deneyim tutarı:
 * - G1..A grupları için kendi grubunun asgari iş deneyim tutarı (`requiredExperienceTl`)
 * - H grubu için: "H grubunun asgari iş deneyim tutarı olarak üstlenebileceği azami iş tutarının 3/5'i esas alınır."
 */
function getEffectiveMinimumExperienceForGroup(group) {
    const tier = getQualificationTierByGroup(group);
    if (group === 'H') {
        const maxJob = tier.maxJobAmountTl ?? 0;
        return Math.round(((maxJob * 3) / 5) * 100) / 100;
    }
    return tier.requiredExperienceTl;
}
function determineEarnedTierForPilotAndMinors(pilotExpTl, minorExpsTl) {
    // A (order 1) -> G1 (order 13) sırasıyla kontrol et; hiçbiri sağlanmazsa H (order 14)
    for (const tier of QUALIFICATION_TABLE_2026) {
        if (tier.group === 'H') {
            return tier;
        }
        const req60 = tier.requiredExperienceTl * 0.6;
        const req10 = tier.requiredExperienceTl * 0.1;
        // +1 TL tolerans (1/3 * 0.6 = 1/5 ve 5/6 * 0.6 = 1/2 gibi tam kesirlerde IEEE-754 kaymasını önler)
        const pilotOk = pilotExpTl + 1 >= req60;
        const minorsOk = minorExpsTl.every((mExp) => mExp + 1 >= req10);
        if (pilotOk && minorsOk) {
            return tier;
        }
    }
    return QUALIFICATION_TABLE_2026[QUALIFICATION_TABLE_2026.length - 1];
}
function computeRecommendedShares(partners, pilotId) {
    const n = partners.length;
    if (n === 0)
        return [];
    if (n === 1)
        return [100];
    const totalExp = partners.reduce((acc, p) => acc + p.effectiveExpTl, 0);
    let rawShares = totalExp > 0
        ? partners.map((p) => (p.effectiveExpTl / totalExp) * 100)
        : partners.map(() => 100 / n);
    // Ortak sayısı <= 9 ise özel ortakların her birine en az %10 hisse tabanı ver (pilot en yüksek kalacak şekilde)
    const pilotIndex = Math.max(0, partners.findIndex((p) => p.id === pilotId));
    if (n <= 9) {
        const minFloor = 10;
        let deficit = 0;
        for (let i = 0; i < n; i++) {
            if (i !== pilotIndex && rawShares[i] < minFloor) {
                deficit += minFloor - rawShares[i];
                rawShares[i] = minFloor;
            }
        }
        if (deficit > 0) {
            // Açığı önce pilottan ve taban üstündeki diğer ortaklardan orantılı düş
            const adjustableIndices = rawShares
                .map((s, idx) => ({ s, idx }))
                .filter(({ s, idx }) => (idx === pilotIndex ? s > minFloor + 2 : s > minFloor));
            const adjustableCapacity = adjustableIndices.reduce((acc, { s, idx }) => acc + (s - (idx === pilotIndex ? minFloor + 2 : minFloor)), 0);
            if (adjustableCapacity >= deficit && adjustableCapacity > 0) {
                for (const { s, idx } of adjustableIndices) {
                    const cap = s - (idx === pilotIndex ? minFloor + 2 : minFloor);
                    rawShares[idx] -= deficit * (cap / adjustableCapacity);
                }
            }
        }
    }
    // Pilot ortağın hissesi, ortaklık oranları belirtildiğinde mevzuat gereği en yüksek hisse olmalıdır
    const maxMinorShare = Math.max(...rawShares.filter((_, idx) => idx !== pilotIndex), 0);
    if (rawShares[pilotIndex] <= maxMinorShare) {
        if (n === 2) {
            rawShares[pilotIndex] = 51;
            rawShares[1 - pilotIndex] = 49;
        }
        else {
            // Eşit veya yakın hisselerde pilota küçük bir fark verip kalanını diğerlerinden eşit düş
            const targetPilot = Math.min(90, Math.floor(maxMinorShare) + 2);
            const needed = targetPilot - rawShares[pilotIndex];
            if (needed > 0) {
                rawShares[pilotIndex] = targetPilot;
                const deductionEach = needed / (n - 1);
                for (let i = 0; i < n; i++) {
                    if (i !== pilotIndex) {
                        rawShares[i] = Math.max(0.01, rawShares[i] - deductionEach);
                    }
                }
            }
        }
    }
    // Toplamı tam 100,00 olacak şekilde 2 haneye yuvarla
    const rounded = rawShares.map((s) => Math.round(s * 100) / 100);
    const sumOthers = rounded.reduce((acc, s, idx) => (idx === pilotIndex ? acc : acc + s), 0);
    rounded[pilotIndex] = Math.max(0.01, Math.round((100 - sumOthers) * 100) / 100);
    return rounded;
}
/**
 * 14x14 "Ortaklıkta Bir Üst Gruba Geçme Kuralları" resmi tablosunu hesaplayarak üretir.
 * Satırlar: Küçük Ortaklar (%10) [H -> A]
 * Sütunlar: Pilot Ortak (%60) [H -> A]
 */
function buildJointVentureUpgradeMatrix() {
    const cells = {};
    for (const minorGroup of JOINT_VENTURE_GROUPS_ASC) {
        cells[minorGroup] = {};
        const minorExp = getEffectiveMinimumExperienceForGroup(minorGroup);
        for (const pilotGroup of JOINT_VENTURE_GROUPS_ASC) {
            const pilotExp = getEffectiveMinimumExperienceForGroup(pilotGroup);
            const earned = determineEarnedTierForPilotAndMinors(pilotExp, [minorExp]);
            cells[minorGroup][pilotGroup] = earned.group;
        }
    }
    return {
        groupsAsc: JOINT_VENTURE_GROUPS_ASC,
        cells,
    };
}
function evaluateJointVenture(rawPartners, options) {
    const shareMode = options?.shareMode ?? 'auto';
    const unitPrices = options?.unitPrices ?? BUILDING_UNIT_PRICES_2026;
    const safePartners = rawPartners.length > 0
        ? rawPartners
        : [
            {
                id: 'jv-default-1',
                name: '1. Müteahhit',
                group: 'F',
                entityType: 'sirket',
                manualSharePercent: 100,
            },
        ];
    const enriched = safePartners.map((p, idx) => {
        const tier = getQualificationTierByGroup(p.group);
        const effectiveExperienceTl = getEffectiveMinimumExperienceForGroup(p.group);
        return {
            partner: {
                ...p,
                name: p.name.trim() || `${idx + 1}. Müteahhit`,
            },
            tier,
            effectiveExperienceTl,
            isHGroupThreeFifthsApplied: p.group === 'H',
        };
    });
    // En yüksek belge grubuna sahip ortağı bul (order küçüldükçe grup büyür: A=1 ... H=14)
    const minOrder = Math.min(...enriched.map((e) => e.tier.order));
    const tiedHighestGroup = enriched.filter((e) => e.tier.order === minOrder);
    const defaultHighestPartner = tiedHighestGroup.find((e) => e.partner.id === options?.preferredPilotId) ??
        tiedHighestGroup[0];
    const isSingleContractor = enriched.length === 1;
    let pilotId = defaultHighestPartner.partner.id;
    let shares = [100];
    let pilotSelectionRuleNote = '';
    let manualShareWarning = null;
    let rawManualShareSum = 100;
    if (isSingleContractor) {
        pilotId = enriched[0].partner.id;
        shares = [100];
        rawManualShareSum = 100;
        pilotSelectionRuleNote =
            'Tek müteahhit modunda (%100 münferit üstlenim) müteahhidin kendi yetki belge grubu ve azami iş kapasitesi esas alınmıştır.';
    }
    else if (shareMode === 'auto') {
        pilotId = defaultHighestPartner.partner.id;
        shares = computeRecommendedShares(enriched.map((e) => ({ id: e.partner.id, effectiveExpTl: e.effectiveExperienceTl })), pilotId);
        pilotSelectionRuleNote =
            'En yüksek belge grubuna sahip ortak Pilot/Koordinatör Ortak seçildi; ortaklık hisseleri asgari iş deneyim ağırlıklarına göre (Pilot en yüksek hisseli ve özel ortaklar ≥%10 olacak biçimde) otomatik dengelendi.';
    }
    else if (shareMode === 'equal') {
        const n = enriched.length;
        const preferredExists = enriched.find((e) => e.partner.id === options?.preferredPilotId);
        pilotId = preferredExists
            ? preferredExists.partner.id
            : defaultHighestPartner.partner.id;
        const baseEqual = Math.round((100 / n) * 100) / 100;
        shares = enriched.map(() => baseEqual);
        const pilotIdx = Math.max(0, enriched.findIndex((e) => e.partner.id === pilotId));
        const othersSum = shares.reduce((acc, s, idx) => (idx === pilotIdx ? acc : acc + s), 0);
        shares[pilotIdx] = Math.round((100 - othersSum) * 100) / 100;
        pilotSelectionRuleNote =
            preferredExists && preferredExists.tier.order > minOrder
                ? 'Eşit hisseli ortaklıkta aksi beyan seçeneğiyle seçtiğiniz ortak Pilot/Koordinatör Ortak olarak esas alındı (Ek-6).'
                : 'Ek-6 Ortak Girişim Beyannamesinde oran belirtilmeyen / eşit hisseli ortaklıklarda mevzuat gereği belge grubu en yüksek olan ortak Pilot/Koordinatör Ortak kabul edilir.';
    }
    else {
        // Manuel hisse oranı modu
        const rawValues = enriched.map((e) => Math.max(0, Number(e.partner.manualSharePercent) || 0));
        rawManualShareSum = Math.round(rawValues.reduce((a, b) => a + b, 0) * 100) / 100;
        if (rawManualShareSum <= 0) {
            const n = enriched.length;
            const eq = Math.round((100 / n) * 100) / 100;
            shares = enriched.map(() => eq);
            shares[0] = Math.round((100 - eq * (n - 1)) * 100) / 100;
            pilotId = defaultHighestPartner.partner.id;
            manualShareWarning =
                'Girilen manuel hisse toplamı %0 olduğu için hisseler geçici olarak eşit kabul edildi. Lütfen toplamı %100 olacak şekilde hisse giriniz.';
        }
        else {
            if (Math.abs(rawManualShareSum - 100) > 0.05) {
                manualShareWarning = `Girilen manuel hisselerin toplamı %${formatNumberTR(rawManualShareSum, 2)} (Resmî sözleşmede toplam tam %100,00 olmalıdır; hesaplamada oranlar %100 bazına normalize edildi).`;
            }
            const normalized = rawValues.map((v) => (v / rawManualShareSum) * 100);
            const maxShare = Math.max(...normalized);
            const maxHolders = enriched.filter((_, idx) => Math.abs(normalized[idx] - maxShare) < 1e-6);
            if (maxHolders.length === 1) {
                pilotId = maxHolders[0].partner.id;
                pilotSelectionRuleNote =
                    'Ortaklık oranları belirlendiği için mevzuat gereği en yüksek hisseye sahip ortak otomatik olarak Pilot/Koordinatör Ortak kabul edildi.';
            }
            else {
                const chosenTie = maxHolders.find((h) => h.partner.id === options?.preferredPilotId) ??
                    maxHolders.reduce((best, cur) => (cur.tier.order < best.tier.order ? cur : best));
                pilotId = chosenTie.partner.id;
                pilotSelectionRuleNote =
                    'En yüksek hisse oranına sahip ortaklar eşit hisseli olduğu için aralarından belge grubu en yüksek (veya beyan edilen) ortak Pilot/Koordinatör Ortak kabul edildi.';
            }
            const pilotIdx = Math.max(0, enriched.findIndex((e) => e.partner.id === pilotId));
            shares = normalized.map((s) => Math.round(s * 100) / 100);
            const sumOthers = shares.reduce((acc, s, idx) => (idx === pilotIdx ? acc : acc + s), 0);
            shares[pilotIdx] = Math.max(0, Math.round((100 - sumOthers) * 100) / 100);
        }
    }
    const pilotRaw = enriched.find((e) => e.partner.id === pilotId) ?? enriched[0];
    const minorRaws = enriched.filter((e) => e.partner.id !== pilotRaw.partner.id);
    const earnedTier = isSingleContractor
        ? pilotRaw.tier
        : determineEarnedTierForPilotAndMinors(pilotRaw.effectiveExperienceTl, minorRaws.map((m) => m.effectiveExperienceTl));
    // En yüksek gruplu ortak pilot olsaydı ulaşılabilecek en iyi sınıf
    const optimalMinors = enriched.filter((e) => e.partner.id !== defaultHighestPartner.partner.id);
    const optimalPossibleTier = isSingleContractor
        ? defaultHighestPartner.tier
        : determineEarnedTierForPilotAndMinors(defaultHighestPartner.effectiveExperienceTl, optimalMinors.map((m) => m.effectiveExperienceTl));
    let pilotOptimizationWarning = null;
    if (!isSingleContractor && optimalPossibleTier.order < earnedTier.order) {
        pilotOptimizationWarning = `Dikkat: Daha düşük belge grubuna sahip "${pilotRaw.partner.name}" (${pilotRaw.partner.group} Grubu) en yüksek hisseyle Pilot Ortak yapıldığı için ortaklık sınıfı ${earnedTier.group} Grubunda kaldı. "${defaultHighestPartner.partner.name}" (${defaultHighestPartner.partner.group} Grubu) en yüksek hisseli Pilot Ortak yapılırsa ortaklık ${optimalPossibleTier.group} Grubuna yükselir.`;
    }
    const pilotRequired60Tl = isSingleContractor
        ? earnedTier.requiredExperienceTl
        : Math.round(earnedTier.requiredExperienceTl * 0.6 * 100) / 100;
    const minorRequired10Tl = isSingleContractor
        ? 0
        : Math.round(earnedTier.requiredExperienceTl * 0.1 * 100) / 100;
    const maxJobAmountTl = earnedTier.maxJobAmountTl;
    const price3B = getUnitPriceForClass('III-B', unitPrices);
    const price4A = getUnitPriceForClass('IV-A', unitPrices);
    const evaluatedPartners = enriched.map((item, idx) => {
        const isPilot = item.partner.id === pilotRaw.partner.id;
        const sharePercent = shares[idx] ?? 0;
        const requiredThresholdRatio = isSingleContractor ? 1.0 : isPilot ? 0.6 : 0.1;
        const requiredThresholdTl = isSingleContractor
            ? earnedTier.requiredExperienceTl
            : isPilot
                ? pilotRequired60Tl
                : minorRequired10Tl;
        const coverageRatio = requiredThresholdTl > 0
            ? Math.round((item.effectiveExperienceTl / requiredThresholdTl) * 100) / 100
            : null;
        const partnerJobCapacityTl = maxJobAmountTl !== null
            ? Math.round(maxJobAmountTl * (sharePercent / 100) * 100) / 100
            : null;
        const partnerArea3BM2 = partnerJobCapacityTl !== null ? Math.round(partnerJobCapacityTl / price3B) : null;
        const partnerArea4AM2 = partnerJobCapacityTl !== null ? Math.round(partnerJobCapacityTl / price4A) : null;
        return {
            partner: item.partner,
            tier: item.tier,
            effectiveExperienceTl: item.effectiveExperienceTl,
            isHGroupThreeFifthsApplied: item.isHGroupThreeFifthsApplied,
            isPilot,
            roleLabel: isSingleContractor
                ? 'Münferit Müteahhit (%100)'
                : isPilot
                    ? 'Pilot / Koordinatör Ortak (%60 Şartı)'
                    : 'Özel / Küçük Ortak (%10 Şartı)',
            sharePercent,
            requiredThresholdRatio,
            requiredThresholdTl,
            coverageRatio,
            partnerJobCapacityTl,
            partnerArea3BM2,
            partnerArea4AM2,
        };
    });
    const pilotPartner = evaluatedPartners.find((p) => p.isPilot) ?? evaluatedPartners[0];
    const minorPartners = evaluatedPartners.filter((p) => !p.isPilot);
    const smallestMinorPartner = minorPartners.length > 0
        ? minorPartners.reduce((lowest, cur) => cur.tier.order > lowest.tier.order ? cur : lowest)
        : null;
    const highestGroupPartner = evaluatedPartners.find((p) => p.partner.id === defaultHighestPartner.partner.id) ??
        pilotPartner;
    const stepsUpgradedOverPilot = Math.max(0, pilotPartner.tier.order - earnedTier.order);
    // Bir üst gruba neden çıkılamadığının (sınırlayıcı faktör) analizi
    let limitingFactor = 'single_contractor';
    let limitingExplanation = '';
    if (isSingleContractor) {
        limitingFactor = 'single_contractor';
        if (earnedTier.group === 'A') {
            limitingExplanation =
                'A Grubu en üst müteahhitlik sınıfıdır; üstlenilecek yapım işi tutarı ve metrekare açısından herhangi bir üst sınır bulunmamaktadır (SINIRSIZ).';
        }
        else {
            const nextTierUp = QUALIFICATION_TABLE_2026[earnedTier.order - 2];
            limitingExplanation = `Münferit ${earnedTier.group} Grubu müteahhit tek sözleşmede en fazla ${formatCurrencyTR(earnedTier.maxJobAmountTl)} yapım işi üstlenebilir. Bir üst sınıf olan ${nextTierUp.group} Grubuna ortaklıkla geçmek için ikinci bir yetki belgeli müteahhit ekleyebilirsiniz.`;
        }
    }
    else if (earnedTier.group === 'A') {
        limitingFactor = 'none_max_a';
        limitingExplanation =
            'Ortak girişim en üst sınıf olan A Grubuna ulaşmıştır (%60 Pilot ve %10 Özel Ortak şartları eksiksiz sağlandı). Üstlenilecek yapım işi SINIRSIZDIR.';
    }
    else {
        const nextTier = QUALIFICATION_TABLE_2026[earnedTier.order - 2]; // order is 1-based
        const nextPilot60 = nextTier.requiredExperienceTl * 0.6;
        const nextMinor10 = nextTier.requiredExperienceTl * 0.1;
        const pilotFailsNext = pilotPartner.effectiveExperienceTl + 1 < nextPilot60;
        const failingMinors = minorPartners.filter((m) => m.effectiveExperienceTl + 1 < nextMinor10);
        if (pilotFailsNext && failingMinors.length > 0) {
            limitingFactor = 'both_60_and_10';
            limitingExplanation = `Bir üst grup olan ${nextTier.group} Grubu için hem Pilot Ortağın %60 şartı (${formatCurrencyTR(nextPilot60)}) hem de ${failingMinors.map((f) => f.partner.name).join(', ')} ortağın %10 şartı (${formatCurrencyTR(nextMinor10)}) aşılmaktadır.`;
        }
        else if (pilotFailsNext) {
            limitingFactor = 'pilot_60';
            limitingExplanation = `Bir üst grup olan ${nextTier.group} Grubuna geçişi Pilot Ortak (%60 iş deneyim şartı: ${formatCurrencyTR(nextPilot60)}) sınırlandırmaktadır; özel ortakların %10 kapasitesi yeterlidir.`;
        }
        else {
            limitingFactor = 'minor_10';
            limitingExplanation = `Pilot Ortağın kapasitesi daha üst gruba yetmektedir; ancak bir üst grup olan ${nextTier.group} Grubu için gerekli %10 asgari deneyim şartı (${formatCurrencyTR(nextMinor10)}), ${failingMinors.map((f) => `${f.partner.name} (${f.partner.group})`).join(', ')} tarafından sağlanamadığı için ortaklık ${earnedTier.group} Grubunda kalmıştır.`;
        }
    }
    const buildingClassCapacities = unitPrices.map((u) => {
        const maxTotalAreaM2 = maxJobAmountTl !== null ? Math.round(maxJobAmountTl / u.unitPrice2026) : null;
        const pilotShareAreaM2 = maxJobAmountTl !== null
            ? Math.round((maxJobAmountTl * (pilotPartner.sharePercent / 100)) / u.unitPrice2026)
            : null;
        return {
            code: u.code,
            shortCode: u.shortCode,
            groupTitle: u.groupTitle,
            description: u.description,
            unitPrice2026: u.unitPrice2026,
            maxTotalAreaM2,
            pilotShareAreaM2,
        };
    });
    const yambisTl = earnedTier.fees2026.yambisTl;
    const groupAssignmentTl = earnedTier.fees2026.groupAssignmentTl;
    const upfrontNonRefundableTotalTl = yambisTl + groupAssignmentTl;
    const postApprovalSmsRegistrationTl = earnedTier.fees2026.groupRegistrationTl;
    return {
        isSingleContractor,
        shareMode,
        partners: evaluatedPartners,
        pilotPartner,
        smallestMinorPartner,
        highestGroupPartner,
        earnedTier,
        optimalPossibleTier,
        stepsUpgradedOverPilot,
        pilotRequired60Tl,
        minorRequired10Tl,
        limitingFactor,
        limitingExplanation,
        pilotSelectionRuleNote,
        pilotOptimizationWarning,
        manualShareWarning,
        rawManualShareSum,
        maxJobAmountTl,
        buildingClassCapacities,
        feesSummary2026: {
            yambisTl,
            groupAssignmentTl,
            upfrontNonRefundableTotalTl,
            postApprovalSmsRegistrationTl,
            grandTotalFeesTl: upfrontNonRefundableTotalTl + postApprovalSmsRegistrationTl,
        },
    };
}
/**
 * Bilgi Amaçlı B.F. ve Yİ-ÜFE Oran Kıyaslaması (Tutar hesabını etkilemez):
 * B.F. = (Güncel Birim Fiyat / Ruhsat Tarihindeki Birim Fiyat) × 0,90
 */
function compareBfAndYiUfeRatios(params) {
    const { unitPriceCurrent, unitPriceAtLicense, yiUfeRatio } = params;
    const bfRatio = typeof unitPriceAtLicense === 'number' &&
        Number.isFinite(unitPriceAtLicense) &&
        unitPriceAtLicense > 0 &&
        Number.isFinite(unitPriceCurrent) &&
        unitPriceCurrent > 0
        ? (unitPriceCurrent / unitPriceAtLicense) * 0.9
        : null;
    const validYiUfe = typeof yiUfeRatio === 'number' && Number.isFinite(yiUfeRatio) ? yiUfeRatio : null;
    if (bfRatio === null || validYiUfe === null) {
        return {
            unitPriceCurrent,
            unitPriceAtLicense,
            bfRatio,
            yiUfeRatio: validYiUfe,
            largerSource: null,
            comparisonSummary: 'Ruhsat tarihi birim fiyatı veya Yİ-ÜFE endeksi bulunamadığı için B.F. ve Yİ-ÜFE kıyaslaması hesaplanamadı.',
        };
    }
    const epsilon = 1e-9;
    const bfFormatted = formatNumberTR(bfRatio, 6);
    const yiUfeFormatted = formatNumberTR(validYiUfe, 6);
    if (Math.abs(bfRatio - validYiUfe) <= epsilon) {
        return {
            unitPriceCurrent,
            unitPriceAtLicense,
            bfRatio,
            yiUfeRatio: validYiUfe,
            largerSource: 'equal',
            comparisonSummary: `B.F. (${bfFormatted}) = Yİ-ÜFE (${yiUfeFormatted}) — İki oran birbirine eşit`,
        };
    }
    if (bfRatio > validYiUfe) {
        return {
            unitPriceCurrent,
            unitPriceAtLicense,
            bfRatio,
            yiUfeRatio: validYiUfe,
            largerSource: 'bf',
            comparisonSummary: `B.F. (${bfFormatted}) > Yİ-ÜFE (${yiUfeFormatted}) — B.F. oranı daha büyük`,
        };
    }
    return {
        unitPriceCurrent,
        unitPriceAtLicense,
        bfRatio,
        yiUfeRatio: validYiUfe,
        largerSource: 'yi_ufe',
        comparisonSummary: `Yİ-ÜFE (${yiUfeFormatted}) > B.F. (${bfFormatted}) — Yİ-ÜFE oranı daha büyük`,
    };
}
/**
 * 1. Yöntem sonuç tutarının hangi sayısal işlemlerle bulunduğunu açıklar.
 */
function formatMethod1CalculationFormula(method1) {
    const parts = [
        `${formatNumberTR(method1.areaM2, 2)} m²`,
        `${formatNumberTR(method1.unitPrice2026, 2)} TL`,
        formatNumberTR(method1.reductionFactor, 2),
        formatNumberTR(method1.sectorCoefficient, 2),
    ];
    if (Math.abs(method1.shareRatio - 1) > 1e-9) {
        const sharePct = Math.round(method1.shareRatio * 10000) / 100;
        parts.push(`%${formatNumberTR(sharePct, sharePct % 1 === 0 ? 0 : 2)}`);
    }
    return parts.join(' × ');
}
/**
 * 1. Yöntem sayısal formülündeki her bir terimin adını aynı sırayla açıklar.
 */
function formatMethod1CalculationLabels(method1) {
    const sectorLabel = Math.abs(method1.sectorCoefficient - 1) <= 1e-9
        ? 'Resmî İş Katsayısı'
        : 'Özel İş Katsayısı';
    const labels = [
        'İnşaat Alanı',
        '2026 Birim Fiyatı',
        'Sabit Katsayı',
        sectorLabel,
    ];
    if (Math.abs(method1.shareRatio - 1) > 1e-9) {
        labels.push('Hisse Oranı');
    }
    return `(${labels.join(' × ')})`;
}
/**
 * 2. Yöntem sonuç tutarının hangi sayısal işlemlerle bulunduğunu açıklar.
 */
function formatMethod2CalculationFormula(method2) {
    if (method2.belgeTutariEsas && method2.appliedEscalationRatio !== null)
        return [`${formatNumberTR(method2.belgeTutari, 2)} TL`, `(${formatNumberTR(method2.currentYiUfe, 2)} ÷ ${formatNumberTR(method2.licenseMonthYiUfe, 2)})`,
            ...(Math.abs(method2.shareRatio - 1) > 1e-9 ? [`%${formatNumberTR(method2.shareRatio * 100, 2)}`] : [])].join(' × ');
    if (method2.licenseDateUnitPrice === null ||
        method2.appliedEscalationRatio === null ||
        method2.licenseMonthYiUfe === null) {
        return 'Ruhsat tarihi veya Yİ-ÜFE verisi eksik';
    }
    const isClampedByFifthParagraph = method2.isFifthParagraphCapApplied &&
        method2.capAnalysis.clampStatus !== null &&
        method2.capAnalysis.clampStatus !== 'within_bounds';
    const ratioPart = isClampedByFifthParagraph
        ? `${formatNumberTR(method2.appliedEscalationRatio, 6)} (5. Fıkra)`
        : `(${formatNumberTR(method2.currentYiUfe, 2)} ÷ ${formatNumberTR(method2.licenseMonthYiUfe, 2)})`;
    const parts = [
        `${formatNumberTR(method2.areaM2, 2)} m²`,
        `${formatNumberTR(method2.licenseDateUnitPrice, 2)} TL`,
        ratioPart,
    ];
    if (method2.sectorCoefficient != null && Math.abs(method2.sectorCoefficient - 1) > 1e-9) {
        parts.push(formatNumberTR(method2.sectorCoefficient, 2));
    }
    if (Math.abs(method2.shareRatio - 1) > 1e-9) {
        const sharePct = Math.round(method2.shareRatio * 10000) / 100;
        parts.push(`%${formatNumberTR(sharePct, sharePct % 1 === 0 ? 0 : 2)}`);
    }
    return parts.join(' × ');
}
/**
 * 2. Yöntem sayısal formülündeki her bir terimin adını aynı sırayla açıklar.
 */
function formatMethod2CalculationLabels(method2) {
    if (method2.belgeTutariEsas && method2.appliedEscalationRatio !== null)
        return `(Belgede Yazan Tutar × (Güncel Yİ-ÜFE ÷ 1 Ay Önceki Yİ-ÜFE)${Math.abs(method2.shareRatio - 1) > 1e-9 ? ' × Hisse Oranı' : ''})`;
    if (method2.licenseDateUnitPrice === null ||
        method2.appliedEscalationRatio === null ||
        method2.licenseMonthYiUfe === null) {
        return null;
    }
    const isClampedByFifthParagraph = method2.isFifthParagraphCapApplied &&
        method2.capAnalysis.clampStatus !== null &&
        method2.capAnalysis.clampStatus !== 'within_bounds';
    const ratioLabel = isClampedByFifthParagraph
        ? '5. Fıkra Sınır Katsayısı'
        : '(Güncel Yİ-ÜFE ÷ 1 Ay Önceki Yİ-ÜFE)';
    const labels = ['İnşaat Alanı', 'Ruhsat Birim Fiyatı', ratioLabel];
    if (method2.sectorCoefficient != null && Math.abs(method2.sectorCoefficient - 1) > 1e-9) {
        labels.push('Özel İş Katsayısı');
    }
    if (Math.abs(method2.shareRatio - 1) > 1e-9) {
        labels.push('Hisse Oranı');
    }
    return `(${labels.join(' × ')})`;
}

return { YENI_KURAL_TARIHI, yeniKuralMi, getYeterlikTablosu, DIPLOMA_YILLIK_DENEYIM_YENI, OFFICIAL_SOURCES, ORTAK_GIRISIM_NACE_CODES, ORTAK_GIRISIM_REQUIRED_DOCS, EXPERIENCE_ROLE_LABELS, OWNERSHIP_STATUS_LABELS, HISTORICAL_BUILDING_UNIT_PRICES, YAPI_SINIR_DEGERI_2026, G1_ASGARI_IS_DENEYIMI_2026, DIPLOMA_YILLIK_DENEYIM_2026, DIPLOMA_YILLIK_DENEYIM_2024, GECICI_MUTEAHHITLIK_HARCI_2026, KOOPERATIF_HARCI_2026, BUILDING_UNIT_PRICES_2026, YI_UFE_TABLE, TURKISH_MONTHS, QUALIFICATION_TABLE_2026, SAMPLE_EXTRACTED_BLOCKS, ROMAN_TO_CLASS_MAP, ELIGIBLE_EXEMPT_CLASSES, normalizeBuildingClass, getUnitPriceForClass, getMaxJobAmountForAuthGroup, formatYearMonthKey, getPreviousYearMonth, parseLicenseYearMonth, normalizeIsoDate, subtractYearsFromIsoDate, isoDateToYearFraction, HISTORICAL_CLASS_FALLBACK, ESKI_SISTEM_SINIF_DONUSUMU, getHistoricalUnitPriceForLicenseDate, getYiUfeIndex, getLatestAvailableYiUfe, getAvailableYiUfeOptions, calculateBlockMethod1, calculateUnitPriceCapAnalysis, calculateBlockMethod2, resolveDefaultExperienceRole, evaluateSingleBlock, buildParcelKey, SEQUENTIAL_BLOCK_LETTERS, extractLeadingBlockLetter, getParcelAutoDefaults, selectBestTopluYapiFiveYearCluster, evaluateDiplomaExperience, evaluatePortfolioAndDetermineClass, formatCurrencyTR, formatNumberTR, JOINT_VENTURE_GROUPS_ASC, getQualificationTierByGroup, getEffectiveMinimumExperienceForGroup, determineEarnedTierForPilotAndMinors, computeRecommendedShares, buildJointVentureUpgradeMatrix, evaluateJointVenture, compareBfAndYiUfeRatios, formatMethod1CalculationFormula, formatMethod1CalculationLabels, formatMethod2CalculationFormula, formatMethod2CalculationLabels };
})();


/* ============ YAMBİS MÜTEAHHİTLİK SINIF BELİRLEME VE ORTAKLIK — "YAMBİS Müteahhitlik Sınıf Belirleme" uygulamasından taşındı ============
   Hesap motoru (iş deneyimi Yöntem 1/2, Yİ-ÜFE, diploma, grup tespiti, ortak girişim) kaynak koddan olduğu gibi çevrildi (YB nesnesi). */
const YB_GRUPLAR = ['YOK', 'H', 'G1', 'G', 'F1', 'F', 'E1', 'E', 'D1', 'D', 'C1', 'C', 'B1', 'B', 'A'];
const YB_BELGE = [['iskan', 'İskan belgesi'], ['is_bitirme', 'İş bitirme belgesi']];
const YB_IS = [['ozel', 'Özel iş'], ['resmi', 'Resmi iş']];
const YB_SOZLESME = [['standart', 'Standart'], ['kat_karsiligi_ayristirmali', 'Kat karşılığı (ayrıştırmalı)'], ['toplu_yapi', 'Toplu yapı']];
const YB_MESLEK = [['yok', 'Yok'], ['mimar', 'Mimar'], ['insaat_muhendisi', 'İnşaat mühendisi'], ['diger', 'Diğer']];
const YB_PAY = [['auto', 'Otomatik'], ['equal', 'Eşit'], ['manual', 'Elle']];
const ybGirdi = 'mt-1 w-full min-w-0 rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20';
const ybTL = (v, d = 0) => YB.formatCurrencyTR(v, d > 0);
const ybMn = v => (Number(v) / 1e6).toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' Mn ₺';
const ybVarsayilan = () => ({
  adim: 'blok', blocks: [], ortaklar: [], payModu: 'auto', pilot: null, acikBlok: null,
  b: { applicationDate: new Date().toISOString().slice(0, 10), applicantEntityType: 'sahis', currentAuthGroup: 'YOK', profession: 'yok', diplomaYears: 0, company51FiveYears: true, diplomaRateBasis: '2026', currentPeriodKey: '' },
});

// hangi yönetmelik kuralının uygulandığını başvuru tarihine göre söyler
function YbKuralNotu({ t }) {
  const yeni = YB.yeniKuralMi(t);
  return (
    <p className={`mb-3 rounded-lg border px-3 py-2 text-xs leading-relaxed ${yeni ? 'border-brand bg-brand-soft text-brand-dark' : 'border-line bg-paper text-ink-700'}`}>
      {yeni
        ? <><b>Yeni yönetmelik uygulanıyor</b> (RG 19.12.2026/33465, başvuru 1.1.2027 ve sonrası). Tutarlar 2026 yapı sınır bedeliyle hesaplanır; 2027 bedeli yayımlanınca değişir.</>
        : <><b>31.12.2026'ya kadar geçerli kurallar uygulanıyor.</b> Yeni yönetmeliğe göre sonucu görmek için başvuru tarihini 1.1.2027 veya sonrası yapın.</>}
    </p>
  );
}
function YbAlan({ etiket, children, cls = '' }) {
  return <label className={`block min-w-0 text-xs font-semibold text-ink-700 ${cls}`}>{etiket}{children}</label>;
}

// Hesapta ruhsat tarihi yerine iskan belgesindeki müteahhit sözleşme tarihi esas alınır (girilmişse)
// iskanda yapı sahibi (31. kutu) ile yapı müteahhidi (36. kutu) karşılaştırması: ikisi de yazılı ve farklıysa uyarı
const ybAdNorm = s => String(s || '').toLocaleUpperCase('tr-TR').replace(/[^0-9A-ZÇĞİÖŞÜ]/g, '');
const ybNo = s => String(s || '').replace(/\D/g, '');
// önce T.C. kimlik / vergi numaralarına bakılır: ikisi de yazılıysa numara aynıysa aynı kişi kabul edilir; numara yoksa adlar karşılaştırılır
const ybSahipFarkli = b => {
  if (!b) return false;
  const t1 = ybNo(b.yapiSahibiTc), t2 = ybNo(b.yapiMuteahhidiTc);
  if (t1 && t2) return t1 !== t2;
  return !!(b.yapiSahibi && b.yapiMuteahhidi && ybAdNorm(b.yapiSahibi) !== ybAdNorm(b.yapiMuteahhidi));
};
// blokları yapı müteahhidine göre gruplar: önce T.C./vergi no, numarasız blok aynı adlı gruba katılır; müteahhidi okunmayanlar key '' grubunda
const ybMuteahhitGruplari = bl => {
  const gruplar = [], adla = new Map();
  const liste = bl || [];
  const yerlestir = b => {
    const tc = ybNo(b.yapiMuteahhidiTc), ad = ybAdNorm(b.yapiMuteahhidi);
    let g = tc ? gruplar.find(x => x.tc === tc) : (ad ? adla.get(ad) : gruplar.find(x => !x.key));
    if (!g) {
      g = { key: tc || ad || '', ad: (tc || ad) ? (b.yapiMuteahhidi || '—') : 'Müteahhidi okunmayan bloklar', tc, bloklar: [] };
      gruplar.push(g);
    }
    if (ad && !adla.has(ad)) adla.set(ad, g);
    if ((!g.ad || g.ad === '—') && b.yapiMuteahhidi) g.ad = b.yapiMuteahhidi;
    g.bloklar.push(b);
  };
  liste.filter(b => ybNo(b.yapiMuteahhidiTc)).forEach(yerlestir);
  liste.filter(b => !ybNo(b.yapiMuteahhidiTc)).forEach(yerlestir);
  const sira = new Map(liste.map((b, i) => [b.id, i]));
  return gruplar.map(g => ({ ...g, bloklar: g.bloklar.sort((a, b) => (sira.get(a.id) || 0) - (sira.get(b.id) || 0)) }))
    .sort((a, b) => (a.key ? 0 : 1) - (b.key ? 0 : 1) || (sira.get(a.bloklar[0].id) || 0) - (sira.get(b.bloklar[0].id) || 0));
};
// bloklardaki yapı müteahhitleri (T.C./vergi no, yoksa ad ile tekilleştirilir)
const ybMuteahhitler = bl => ybMuteahhitGruplari(bl).filter(g => g.key)
  .map(g => ({ ad: g.ad, tc: g.tc, bloklar: g.bloklar.map(b => `${b.blockName || 'Blok'} (${b.ada || '—'}/${b.parsel || '—'})`) }));
// farklı müteahhit varsa sonuç her müteahhit için kendi blokları ile ayrı hesaplanır
const ybMutSonuclari = (blocks, opts, secKey) => {
  const hesapla = bl => YB.evaluatePortfolioAndDetermineClass(ybHesapBloklari(bl), opts);
  const g = ybMuteahhitGruplari(blocks);
  if (g.filter(x => x.key).length < 2) {
    let s = null, hata = '';
    try { if ((blocks || []).length) s = hesapla(blocks); } catch (e) { hata = (e && e.message) || 'Hesaplanamadı.'; }
    return { ayri: false, liste: [], sec: null, s, hata };
  }
  const liste = g.map(x => { try { return { ...x, s: hesapla(x.bloklar), hata: '' }; } catch (e) { return { ...x, s: null, hata: (e && e.message) || 'Hesaplanamadı.' }; } });
  const sec = liste.find(x => x.key === secKey) || liste[0];
  return { ayri: true, liste, sec, s: sec.s, hata: sec.hata };
};
const YbMuteahhitUyari = ({ liste }) => liste.length > 1 ? (
  <Uyari tip="red" baslik={`Yüklenen evraklarda ${liste.length} farklı yapı müteahhidi var · sonuçlar müteahhide göre ayrıldı`}>
    <ul className="mt-1 space-y-0.5">{liste.map(m => <li key={m.tc + m.ad}><b>{m.ad}</b>{m.tc ? <span className="num"> · T.C./VKN {m.tc}</span> : null}: {m.bloklar.join(', ')}</li>)}</ul>
    <p className="mt-1">Yetki belgesi her müteahhit için yalnızca kendi adına olan bloklarla hesaplanır; <b>Yeterlik Sonucu</b> sekmesinde her müteahhidin sonucu ayrı gösterilir. Yanlışlıkla yüklenen evrak varsa silin ya da bloklarda müteahhit bilgisini düzeltin.</p>
  </Uyari>) : null;
const ybKimlik = (ad, tc) => `${ad || '—'}${ybNo(tc) ? ` (T.C./VKN ${ybNo(tc)})` : ''}`;
// Geçmiş birim fiyatın hangi sınıftan alındığını açıklar (bugünkü sınıf ≠ o tarihteki sınıf ise)
// Kullanıcı isteği (08.12.2026): "1./2. yöntem nasıl hesaplandı" adımları açılır pencerede gösterilir
function YbAdimPencere({ baslik, adimlar, blok }) {
  const [acik, setAcik] = React.useState(false);
  React.useEffect(() => {
    if (!acik) return;
    const tus = e => { if (e.key === 'Escape') { e.stopPropagation(); setAcik(false); } };
    window.addEventListener('keydown', tus, true);
    return () => window.removeEventListener('keydown', tus, true);
  }, [acik]);
  const liste = adimlar.filter(Boolean);
  return (
    <>
      <button type="button" onClick={() => setAcik(true)} aria-haspopup="dialog"
        className="mt-3 inline-flex w-full items-center justify-between gap-2 rounded-xl border border-ink/15 bg-paper/70 px-3.5 py-2.5 text-left text-sm font-bold text-ink-900 hover:border-brand hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
        <span>{baslik[0].toLocaleUpperCase('tr') + baslik.slice(1)}</span>
        <span className="shrink-0 rounded-md bg-ink px-2 py-0.5 text-[11px] font-semibold text-white">{liste.length} adım · Aç</span>
      </button>
      {acik && ReactDOM.createPortal((
        <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-ink/60 p-4 sm:items-center" onMouseDown={e => { if (e.target === e.currentTarget) setAcik(false); }}>
          <div role="dialog" aria-modal="true" aria-label={baslik} className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 rounded-t-2xl bg-ink px-5 py-3.5 text-white">
              <div className="min-w-0">
                <p className="text-xs text-white/70">{blok}</p>
                <h3 className="text-lg font-extrabold">{baslik[0].toLocaleUpperCase('tr') + baslik.slice(1)}</h3>
              </div>
              <button type="button" autoFocus onClick={() => setAcik(false)} className="shrink-0 rounded-lg bg-white/10 px-3 py-1.5 text-sm font-semibold hover:bg-white/20" aria-label="Kapat">Kapat ✕</button>
            </div>
            <ol className="space-y-3 p-5">
              {liste.map((a, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
                  <span className="min-w-0 flex-1 border-b border-line pb-3">
                    <span className="block font-semibold text-ink-900">{a.e}</span>
                    <span className="num block break-words text-[15px] text-ink-800">{a.h}</span>
                    {a.not && <span className="mt-0.5 block text-xs text-ink-500">{a.not}</span>}
                  </span>
                </li>))}
            </ol>
          </div>
        </div>
      ), document.body)}
    </>
  );
}
const ybSinifNotu = (blok, m2) => {
  const o = m2 && m2.licenseResolvedClass;
  if (!o || !m2.licenseDateUnitPrice) return '';
  if (blok.ruhsatSinifi && blok.ruhsatSinifi === o) return ` · o tarihteki sınıf elle seçildi: ${o} (bugün ${blok.buildingClass})`;
  if (o === blok.buildingClass) return '';
  if (YB.ESKI_SISTEM_SINIF_DONUSUMU[blok.buildingClass] === o) return ` · bugün ${blok.buildingClass} olan konutlar o tarihteki tebliğde ${o} sınıfındaydı (2025 öncesi sınıflandırma)`;
  return ` · ${blok.buildingClass} o tarihte tebliğde yoktu, ${o} fiyatı alındı`;
};
// Kullanıcı isteği (08.12.2026): YAMBİS'te tüm blok listeleri alfabetik (tr, sayısal: A, A2, A10, B, C, Ç), eşitse ada/parsel
const ybBlokKarsilastir = (a, b) => String(a.blockName || '').localeCompare(String(b.blockName || ''), 'tr', { numeric: true, sensitivity: 'base' })
  || `${a.ada || ''}/${a.parsel || ''}`.localeCompare(`${b.ada || ''}/${b.parsel || ''}`, 'tr', { numeric: true });
const ybBlokSirala = bl => [...(bl || [])].sort(ybBlokKarsilastir);
const ybSonucSirala = rl => [...(rl || [])].sort((x, y) => ybBlokKarsilastir(x.block, y.block));
// Yİ-ÜFE dönemi seçilmemişse başvuru tarihinden bir önceki ay (tabloda varsa), yoksa en son yayımlanan ay
const ybDonem = b => {
  if (b && b.currentPeriodKey) return b.currentPeriodKey;
  const d = YB.normalizeIsoDate(b && b.applicationDate);
  if (d) {
    const [y, m] = d.split('-').map(Number); const py = m === 1 ? y - 1 : y, pm = m === 1 ? 12 : m - 1;
    if (YB.getYiUfeIndex(py, pm) != null) return YB.formatYearMonthKey(py, pm).key;
  }
  return YB.getLatestAvailableYiUfe().period.key;
};
// Yapı sahibi ile yapı müteahhidi aynı kişiyse (T.C./vergi no, yoksa ad) sözleşme tarihi yerine ilk yapı ruhsat tarihi esas alınır (16/5, ÇŞB uygulaması)
const ybAyniKisi = b => {
  if (!b) return false;
  const t1 = ybNo(b.yapiSahibiTc), t2 = ybNo(b.yapiMuteahhidiTc);
  if (t1 && t2) return t1 === t2;
  return !!(b.yapiSahibi && b.yapiMuteahhidi && ybAdNorm(b.yapiSahibi) === ybAdNorm(b.yapiMuteahhidi));
};
// hesapta esas alınan tarih: sahip = müteahhit ise ilk ruhsat tarihi, değilse müteahhit sözleşme tarihi (yoksa ruhsat tarihi)
const ybHesapTarihi = b => {
  if (!b) return { t: '', ad: 'Sözleşme' };
  if (b.licenseDate && (ybAyniKisi(b) || !b.contractDate)) return { t: b.licenseDate, ad: 'Ruhsat' };
  return { t: b.contractDate || '', ad: 'Sözleşme' };
};
const ybHesapBloklari = bl => bl.map(b => {
  if (!b.contractDate) return b;
  if (ybAyniKisi(b) && b.licenseDate) return { ...b, contractDate: '', _sozlesmeTarihi: b.contractDate, _ruhsatEsas: true };
  return { ...b, licenseDate: b.contractDate };
});
// toplam iş deneyiminin hangi kuraldan geldiğini tek cümleyle açıklar
const ybToplamNotu = s => {
  if (!s) return '';
  const m1 = s.portfolioMethod1Single2xTl, m2 = s.portfolioMethod2FiveYear3xCapTl;
  if (s.winningOverallSource === 'diploma') return `Diploma deneyimi ${ybTL(s.diplomaContributionTl)}; belgelerden bulunan ${ybTL(s.blocksTotalAcceptedTl)} daha düşük olduğu için diploma esas alındı.`;
  if (s.winningPortfolioMethod === 'single_2x') return `En büyük iş × 2 → ${s.maxSingle15YrItemLabel ? s.maxSingle15YrItemLabel + ': ' : ''}${ybTL(s.maxSingle15YrBaseTl)} × 2 = ${ybTL(m1)}. Son 5 yıl toplamı (${ybTL(m2)}) daha düşük kaldı.`;
  const sinirli = s.rawLast5YrSumBaseTl > s.threeTimesLargestJobCapTl;
  return `Son 5 yıl toplamı → son 5 yılda biten işlerin toplamı ${ybTL(s.rawLast5YrSumBaseTl)}${sinirli ? `, en büyük işin 3 katıyla (${ybTL(s.maxSingle15YrBaseTl)} × 3 = ${ybTL(s.threeTimesLargestJobCapTl)}) sınırlandı` : ` (en büyük işin 3 katı ${ybTL(s.threeTimesLargestJobCapTl)} sınırını aşmadı)`}. En büyük iş × 2 (${ybTL(m1)}) daha düşük kaldı.`;
};
// üstünde bekleyince (ya da klavyeyle odaklanınca) açılan açıklama balonu
const YbIpucu = ({ metin, children }) => (
  <span className="group relative inline-flex">
    {children}
    <span role="tooltip" className="pointer-events-none invisible absolute bottom-full left-0 z-50 mb-1 w-[22rem] max-w-[80vw] whitespace-pre-line rounded-lg bg-ink-900 px-3 py-2 text-[11px] font-normal leading-relaxed text-white opacity-0 shadow-lg transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">{metin}</span>
  </span>
);
const YB_IPUCU_169 = `Yönetmelik 16/9: Gerçek ve tüzel kişilerin yapım işlerinde benzer iş grupları listesinin "(B) Üst yapı (Bina) işleri" başlığı altındaki I., II. ve III. Grup kapsamında yaptığı işlerle ilgili deneyimini gösteren iş bitirme, iş durum, iş denetleme ve iş yönetme belgeleri iş deneyimi olarak kabul edilir. Yapı yaklaşık birim maliyetleri listesinde I-B(3), II-A(5), II-B(2) ve B(4), II-C(5), III-B(16) ve B(17), IV-A(17) grubu ile tek katlı II-A(2) ve III-A(12) grubu yapılar 16 ncı maddenin dokuzuncu fıkrasına göre değerlendirilir (RG 16.09.2025-33019). Mezuniyet belgeleri bakımından inşaat mühendisliği ve mimarlık bölümleri benzer iş grubuna denk sayılır.

Programda: işin tarihinde yürürlükte olan yeterlik tablosundaki "üstlenilebilecek iş tutarı" sınır alınır (Yıllara Göre Yeterlik Tabloları). Grup, "Ruhsat tarihindeki yetki grubu" alanından; yetki belgesi yoksa H grubu esas alınır. 02.12.2019 öncesi işler %20 oranında değerlendirilir.`;
const YB_IPUCU_1610 = `Yönetmelik 16/10: Yeşil sertifikalı binalara ait iş deneyim belgeleri %5 fazlasıyla değerlendirilir.

Programda: işaretlenirse bu bloğun kabul edilen iş deneyimi 1,05 ile çarpılır.`;
const ybYontemOrani = r => (r && r.method1 && r.method2 && r.method1.calculatedAmountTl > 0 && r.method2.calculatedAmountTl > 0 ? r.method2.calculatedAmountTl / r.method1.calculatedAmountTl : null);
const ybTarih = t => (t ? String(t).split('-').reverse().join('.') : '');
// Kullanıcı kararı (08.12.2026): "o tarihteki sınıf" = ruhsatta/iskanda yazan sınıf. Bugünkü sınıf ruhsattaki bilgilerden bulunur:
// 2025 öncesi tebliğde konut ise yükseklikten (≤21,50 aynı · 21,50–30,50 III-C · 30,50–51,50 IV-A · >51,50 IV-B), yükseklik yoksa eski→yeni eşleştirmeyle (IV-A→III-C, IV-C→IV-A, V-A→IV-B).
const YB_ESKI_TERS = { 'IV-A': 'III-C', 'IV-C': 'IV-A', 'V-A': 'IV-B' };
const ybEskiSistemMi = t => {
  const iso = YB.normalizeIsoDate(t); if (!iso) return false;
  const [y, m, d] = iso.split('-').map(Number); const py = m === 1 ? y - 1 : y, pm = m === 1 ? 12 : m - 1;
  const o = `${py}-${String(pm).padStart(2, '0')}-${String(Math.min(d, 28)).padStart(2, '0')}`;
  const p = YB.HISTORICAL_BUILDING_UNIT_PRICES.find(x => o >= x.startDate && o <= x.endDate);
  return !!p && !(p.prices['III-C'] > 0);
};
const ybBugunkuSinif = (ruhsat, tarih, yukseklik, konut) => {
  if (!ruhsat) return { sinif: ruhsat, not: '' };
  if (!ybEskiSistemMi(tarih)) return { sinif: ruhsat, not: `Ruhsatta ${ruhsat}; tarih 2025 tebliğinden sonra, bugün de ${ruhsat}` };
  const h = Number(yukseklik) || 0;
  if (konut === false || !['III-A', 'III-B', 'IV-A', 'IV-C', 'V-A'].includes(ruhsat)) return { sinif: ruhsat, not: `Ruhsatta ${ruhsat} (2025 öncesi tebliğ); konut dışı / sınıf değişmedi, bugün de ${ruhsat}` };
  if (konut === true && h > 0) {
    const s = h > 51.5 ? 'IV-B' : h > 30.5 ? 'IV-A' : h > 21.5 ? 'III-C' : (['III-A', 'III-B'].includes(ruhsat) ? ruhsat : 'III-B');
    return { sinif: s, not: `Ruhsatta ${ruhsat} (2025 öncesi tebliğ) · konut, yapı yüksekliği ${String(h).replace('.', ',')} m → bugünkü sınıf ${s}` };
  }
  const s = YB_ESKI_TERS[ruhsat] || ruhsat;
  return { sinif: s, not: s === ruhsat ? `Ruhsatta ${ruhsat} (2025 öncesi tebliğ), bugün de ${s}` : `Ruhsatta ${ruhsat} (2025 öncesi tebliğ) · konut kabul edildi, yükseklik okunmadı → bugünkü sınıf ${s} (yükseklik girerseniz kesinleşir)` };
};
// Kullanıcı isteği (08.12.2026): kabul edilmeyen bloğun nedeni açıkça yazılır
const ybRedNedeni = r => {
  const g = r.regulatory || {}, b = r.block || {}, n = [];
  if (!g.isEligible) n.push(g.disqualificationReason || `Belge geçerli sayılmadı (deneyim türü: ${YB.EXPERIENCE_ROLE_LABELS[b.experienceRole] || b.experienceRole || '—'}; sahiplik: ${YB.OWNERSHIP_STATUS_LABELS[b.ownershipStatus] || b.ownershipStatus || '—'})`);
  if (g.isEligible && !g.isWithin15Years) n.push(`Belge son 15 yıl içinde değil (iş bitim tarihi ${ybTarih(b.completionDate) || '—'}); Yönetmelik 16/2 gereği 15 yılı geçen belgeler sayılmaz`);
  if (g.isEligible && g.isWithin15Years && !(r.baseAcceptedTl > 0)) {
    const eks = [!(Number(b.areaM2) > 0) && !(b.documentType === 'is_bitirme' && Number(b.belgeTutari) > 0) && 'inşaat alanı', !b.licenseDate && !b.contractDate && 'ruhsat / sözleşme tarihi', !(Number(b.sharePercent) > 0) && 'hisse oranı'].filter(Boolean);
    n.push(r.utilityNote || (eks.length ? `Hesaplanan iş deneyimi 0 TL; eksik bilgi: ${eks.join(', ')}` : 'Hesaplanan iş deneyimi 0 TL'));
  }
  return n.join(' · ') || r.utilityNote || 'Neden belirlenemedi';
};

// Ortak girişim cetveli: girilen müteahhitlere göre pilot sütunu, özel ortak satırı ve sonuç hücresi seçili gelir
function YbOrtakCetveli({ ortak, kazanilan }) {
  const jv = React.useMemo(() => YB.buildJointVentureUpgradeMatrix(), []);
  const coklu = !!ortak && !ortak.isSingleContractor && ortak.partners.length > 1;
  const pilot = coklu ? ortak.partners.find(p => p.isPilot) : null;
  const kucukler = coklu ? ortak.partners.filter(p => !p.isPilot) : [];
  const enKucuk = kucukler.length ? kucukler.reduce((a, c) => (c.tier.order > a.tier.order ? c : a)) : null;
  const pG = pilot ? pilot.partner.group : null, mG = enKucuk ? enKucuk.partner.group : null;
  const kG = coklu ? ortak.earnedTier.group : kazanilan;
  const digerKucuk = new Set(kucukler.map(p => p.partner.group));
  return (
    <div>
      {coklu ? (
        <div className="mb-3 grid gap-2 sm:grid-cols-3">
          <div className="rounded-xl border-2 border-uyari-500 bg-uyari-50 p-3"><p className="text-[11px] font-bold uppercase tracking-wider text-uyari-800">Pilot ortak (%60)</p><p className="text-sm font-bold">{pilot.partner.name || '—'} · <span className="num">{pG} Grubu</span></p></div>
          <div className="rounded-xl border-2 border-uyari-500 bg-uyari-50 p-3"><p className="text-[11px] font-bold uppercase tracking-wider text-uyari-800">Özel ortak (%10){kucukler.length > 1 ? ' · en düşük grup esas' : ''}</p><p className="text-sm font-bold">{enKucuk.partner.name || '—'} · <span className="num">{mG} Grubu</span></p></div>
          <div className="rounded-xl bg-ink p-3 text-white"><p className="text-[11px] font-bold uppercase tracking-wider text-ink-300">Ortak girişim grubu</p><p className="num text-lg font-extrabold text-amber-300">{kG} Grubu</p></div>
        </div>
      ) : <p className="mb-3 text-xs text-ink-500">Ortak girişim seçimi için “Ortak Girişim” sekmesinde en az iki müteahhit girin; pilot ve özel ortak grubu bu cetvelde seçili görünür.</p>}
      <p className="mb-3 text-xs text-ink-500">Satır: özel ortak (%10) grubu · Sütun: pilot ortak (%60) grubu · Hücre: ortak girişimin kazandığı grup. <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-800">Yeşil</span> hücrelerde ortaklık pilot grubun bir üstüne çıkar.</p>
      <div className="overflow-auto rounded-xl border border-line">
        <table className="w-full min-w-[640px] border-collapse text-center">
          <thead>
            <tr><th className="bg-ink px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-white">Özel ↓ / Pilot →</th>{jv.groupsAsc.map(g => <th key={g} className={`px-2 py-2 text-sm font-extrabold ${g === pG ? 'bg-amber-500 text-white' : 'bg-ink text-white'}`}>{g}</th>)}</tr>
          </thead>
          <tbody>{jv.groupsAsc.map(m => (
            <tr key={m} className="border-t border-line/60">
              <th className={`px-3 py-2 text-left text-sm font-extrabold ${m === mG ? 'bg-amber-500 text-white' : digerKucuk.has(m) ? 'bg-uyari-100 text-uyari-800' : 'bg-brand-soft text-brand-dark'}`}>{m}</th>
              {jv.groupsAsc.map(p => {
                const c = jv.cells[m][p]; const yuk = c !== p; const sec = coklu && m === mG && p === pG;
                const sut = coklu && p === pG, sat = coklu && m === mG;
                return <td key={p} className={`num px-2 py-2 text-sm ${sec ? 'bg-amber-400 text-base font-black text-ink-900 outline outline-4 -outline-offset-4 outline-amber-600' : yuk ? 'bg-emerald-100 font-extrabold text-emerald-800' : 'text-ink-500'} ${!sec && (sut || sat) ? 'bg-uyari-50' : ''}`}>{sec ? '★ ' : ''}{c}</td>;
              })}
            </tr>))}</tbody>
        </table>
      </div>
    </div>
  );
}

/* ---- YAMBİS müteahhit dosyaları: her müteahhit için türlerine göre ayrı evrak arşivi (iş deneyimi okumasına girmez) ---- */
const YB_MUT_TURLER = [
  ['yetki', 'Mevcut yetki belgesi'], ['vergi', 'Vergi levhası'], ['sicil', 'Ticaret sicil gazetesi'], ['imza', 'İmza sirküleri / beyannamesi'],
  ['oda', 'Oda kayıt belgesi'], ['diploma', 'Diploma'], ['sgk', 'SGK belgeleri'], ['diger', 'Diğer'],
];
const ybMutKutu = (key, tur) => `yambis-mut|${key}|${tur}`;
const ybMutAyir = kutu => { const [, key, tur] = String(kutu || '').split('|'); return { key: key || '', tur: tur || 'diger' }; };
const ybMutKey = (ad, tc) => ybNo(tc) || ('ad-' + ybAdNorm(ad));
function YbMuteahhitDosyalari({ K, yaz }) {
  const { aktif, kullanici, bildir } = useProje();
  const [dosyalar, setDosyalar] = useState([]);
  const [goster, setGoster] = useState(null);   // { liste, bas }
  const [silId, setSilId] = useState(null);
  const [yeni, setYeni] = useState(null);       // { ad, tc } elle müteahhit ekleme formu
  const [acik, setAcik] = useState(null);       // açık müteahhit anahtarı
  const yenile = async () => { try { const h = await belgeListeKullanici(kullanici.id); setDosyalar(h.filter(b => b.projeId === aktif.id && String(b.kutu || '').startsWith('yambis-mut|'))); } catch { setDosyalar([]); } };
  useEffect(() => { yenile(); }, [aktif.id]);
  // müteahhitler: bloklardan okunanlar + elle eklenenler + dosyası olup listede olmayanlar
  const liste = [];
  const ekle = (key, ad, tc, elle) => { if (!key) return; const v = liste.find(x => x.key === key); if (v) { if (!v.tc && tc) v.tc = tc; return; } liste.push({ key, ad: ad || 'Müteahhit', tc: tc || '', elle }); };
  ybMuteahhitler(K.blocks).forEach(m => ekle(ybMutKey(m.ad, m.tc), m.ad, m.tc, false));
  (K.muteahhitler || []).forEach(m => ekle(m.key, m.ad, m.tc, true));
  dosyalar.forEach(d => { const { key } = ybMutAyir(d.kutu); if (!liste.some(x => x.key === key)) { const et = String(d.etiket || '').split(' · '); ekle(key, et[2] || 'Müteahhit', /^\d+$/.test(key) ? key : '', true); } });
  const acikKey = acik && liste.some(x => x.key === acik) ? acik : (liste[0] || {}).key;
  const yukle = async (m, tur, files) => {
    if (!files.length) return;
    const turAd = (YB_MUT_TURLER.find(t => t[0] === tur) || [, 'Diğer'])[1];
    try { await belgeEkle(files.map(f => yeniBelgeKaydi(kullanici.id, aktif.id, ybMutKutu(m.key, tur), `Müteahhit evrakı · ${turAd} · ${m.ad}`, f))); await yenile(); bildir(`${files.length} dosya ${m.ad} için ${turAd.toLocaleLowerCase('tr-TR')} olarak kaydedildi`); }
    catch { bildir('Dosya kaydedilemedi'); }
  };
  const sil = async d => { try { await belgeSil(d.id); await yenile(); bildir('Dosya silindi'); } catch { bildir('Dosya silinemedi'); } setSilId(null); };
  const muteahhitEkle = () => {
    const ad = (yeni.ad || '').trim(), tc = ybNo(yeni.tc); if (!ad) { bildir('Müteahhit adını yazın'); return; }
    const key = ybMutKey(ad, tc);
    if (liste.some(x => x.key === key)) { setAcik(key); setYeni(null); return; }
    yaz({ muteahhitler: [...(K.muteahhitler || []), { key, ad, tc }] }); setAcik(key); setYeni(null);
  };
  const muteahhitKaldir = m => { if (dosyalar.some(d => ybMutAyir(d.kutu).key === m.key)) { bildir('Önce bu müteahhidin dosyalarını silin'); return; } yaz({ muteahhitler: (K.muteahhitler || []).filter(x => x.key !== m.key) }); };
  const m = liste.find(x => x.key === acikKey);
  const mDosya = m ? dosyalar.filter(d => ybMutAyir(d.kutu).key === m.key) : [];
  return (
    <Kart no="" baslik={`Müteahhit Dosyaları (${dosyalar.length})`} sag={<button type="button" onClick={() => setYeni(yeni ? null : { ad: '', tc: '' })} className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-white hover:bg-ink-700"><Ik n="plus" c="size-3.5" />Müteahhit ekle</button>}>
      <p className="text-xs text-ink-500">Müteahhide ait evrakları (yetki belgesi, vergi levhası, ticaret sicil gazetesi, imza sirküleri…) buraya türüne göre ayrı ayrı yükleyin. Bu dosyalar iş deneyimi hesabına girmez, yalnızca saklanır; istediğiniz zaman açıp silebilirsiniz.</p>
      {yeni && (
        <div className="flex flex-wrap items-end gap-2 rounded-xl border border-line bg-paper p-3">
          <label className="min-w-[14rem] flex-1 text-xs font-semibold text-ink-700">Müteahhit adı / unvanı<input autoFocus value={yeni.ad} onChange={e => setYeni({ ...yeni, ad: e.target.value })} className={ybGirdi + ' mt-1'} /></label>
          <label className="w-48 text-xs font-semibold text-ink-700">T.C. / vergi no<input inputMode="numeric" value={yeni.tc} onChange={e => setYeni({ ...yeni, tc: ybNo(e.target.value) })} className={ybGirdi + ' mt-1'} /></label>
          <button type="button" onClick={muteahhitEkle} className="rounded-lg bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand-dark">Ekle</button>
          <button type="button" onClick={() => setYeni(null)} className="rounded-lg px-3 py-2 text-xs font-semibold text-ink-500 hover:bg-white">Vazgeç</button>
        </div>
      )}
      {!liste.length && !yeni && <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-sm text-ink-500">Henüz müteahhit yok. Belgelerden okunan müteahhitler burada kendiliğinden görünür; ya da <b>Müteahhit ekle</b> ile ekleyin.</p>}
      {liste.length > 0 && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Müteahhitler">
          {liste.map(x => { const n = dosyalar.filter(d => ybMutAyir(d.kutu).key === x.key).length, sec = x.key === acikKey; return (
            <button key={x.key} type="button" role="tab" aria-selected={sec} onClick={() => setAcik(x.key)} className={`rounded-xl border-2 px-3 py-2 text-left ${sec ? 'border-ink-900 bg-ink-900 text-white' : 'border-line bg-white text-ink-900 hover:bg-paper'}`}>
              <b className={`block text-sm ${sec ? 'text-baret' : ''}`}>{x.ad}</b><span className={`num block text-[11px] ${sec ? 'text-white/60' : 'text-ink-500'}`}>{x.tc ? `T.C./VKN ${x.tc} · ` : ''}{n} dosya</span>
            </button>); })}
        </div>
      )}
      {m && (
        <div className="overflow-hidden rounded-xl border-2 border-ink-900">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-ink-900 px-4 py-2.5 text-white">
            <span><span className="text-[11px] font-bold uppercase tracking-wide text-white/60">Müteahhit</span> <b className="ml-1 text-baret">{m.ad}</b>{m.tc && <span className="num ml-2 text-xs text-white/70">T.C./VKN {m.tc}</span>}</span>
            {m.elle && <button type="button" onClick={() => muteahhitKaldir(m)} className="text-xs font-semibold text-white/70 underline hover:text-white">Müteahhidi listeden kaldır</button>}
          </div>
          <ul className="divide-y divide-line">
            {YB_MUT_TURLER.map(([tur, turAd]) => { const l = mDosya.filter(d => ybMutAyir(d.kutu).tur === tur); return (
              <li key={tur} className="flex flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-start">
                <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-64">
                  <span className={`text-sm font-bold ${l.length ? 'text-ink-900' : 'text-ink-500'}`}>{l.length > 0 && <span className="mr-1.5 inline-grid size-4 place-items-center rounded-full bg-emerald-500 align-middle text-white"><Ik n="check" c="size-3" /></span>}{turAd}</span>
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-1 text-xs font-semibold text-ink-700 hover:bg-paper"><Ik n="upload" c="size-3.5" />Yükle
                    <input type="file" multiple accept={KABUL} hidden onChange={e => { const f = Array.from(e.target.files || []); e.target.value = ''; yukle(m, tur, f); }} /></label>
                </div>
                <div className="min-w-0 flex-1">{l.length === 0 ? <p className="py-1 text-xs text-ink-300">Dosya yok</p> : <ul className="grid gap-1.5 md:grid-cols-2">{l.map((d, k) => (
                  <li key={d.id} className="flex items-center gap-2 rounded-lg border border-line bg-white p-1.5 pl-2.5">
                    <span className="text-brand"><Ik n="file" c="size-4 shrink-0" /></span>
                    <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{d.ad}</p><p className="num truncate text-[11px] text-ink-500">{boyut(d.boyut)} · {new Date(d.tarih).toLocaleDateString('tr-TR')}</p></div>
                    <button type="button" onClick={() => setGoster({ liste: l, bas: k })} className="rounded-lg bg-brand px-2.5 py-1 text-xs font-bold text-white hover:bg-brand-dark">Aç</button>
                    {silId === d.id
                      ? <span className="flex items-center gap-1"><button type="button" onClick={() => sil(d)} className="rounded bg-red-600 px-2.5 py-1 text-xs font-bold text-white">Sil</button><button type="button" onClick={() => setSilId(null)} className="rounded px-1.5 py-1 text-xs text-ink-500 hover:bg-paper">Vazgeç</button></span>
                      : <button type="button" onClick={() => setSilId(d.id)} aria-label={`${d.ad} dosyasını sil`} className="rounded p-1.5 text-ink-300 hover:bg-red-50 hover:text-red-600"><Ik n="trash" c="size-4" /></button>}
                  </li>))}</ul>}</div>
              </li>); })}
          </ul>
        </div>
      )}
      {goster && ReactDOM.createPortal(<BelgeGoruntule liste={goster.liste} bas={goster.bas} kapat={() => setGoster(null)} />, document.body)}
    </Kart>
  );
}

function Yambis() {
  const { aktif, hesapKaydet, bildir, kullanici } = useProje();
  const kayit = aktif.hesaplar['yambis'] || {};
  const K = { ...ybVarsayilan(), ...(kayit.girdi || {}), b: { ...ybVarsayilan().b, ...((kayit.girdi || {}).b || {}) } };
  const son = YB.getLatestAvailableYiUfe();
  const donemler = YB.getAvailableYiUfeOptions();
  const donem = ybDonem(K.b);
  const maliyetGrup = aktif.veri.gerekenGrup || null;
  const [yukleniyor, setYukleniyor] = useState(false);
  // belge okuma ilerlemesi: { y: yüzde, adim: metin }; süresi bilinmeyen adımlarda çubuk hedefe yavaşça yaklaşır
  const [ilerleme, setIlerleme] = useState(null);
  const surunme = useRef(null);
  const ilerlet = (bas, son, sn, adim) => {
    if (surunme.current) clearInterval(surunme.current);
    const t0 = Date.now();
    setIlerleme({ y: bas, adim });
    if (son > bas) surunme.current = setInterval(() => setIlerleme({ y: bas + (son - bas) * (1 - Math.exp(-(Date.now() - t0) / 1000 / sn)), adim }), 400);
  };
  useEffect(() => () => { if (surunme.current) clearInterval(surunme.current); }, []);
  const [okuHata, setOkuHata] = useState('');
  const [detay, setDetay] = useState(null);
  const [evraklar, setEvraklar] = useState([]);
  const [evrakGoster, setEvrakGoster] = useState(null);
  const [evrakSil, setEvrakSil] = useState(null);
  const [tabloAcik, setTabloAcik] = useState(false);
  const [sonucSekme, setSonucSekme] = useState('mut');
  const [diplomaEvrak, setDiplomaEvrak] = useState([]);
  const [diplomaOkunuyor, setDiplomaOkunuyor] = useState(false);
  const [diplomaHata, setDiplomaHata] = useState('');
  const [diplomaGoster, setDiplomaGoster] = useState(null);
  const evrakYenile = async () => {
    try { const h = await belgeListeKullanici(kullanici.id); setEvraklar(h.filter(b => b.projeId === aktif.id && b.kutu === 'yambis')); setDiplomaEvrak(h.filter(b => b.projeId === aktif.id && b.kutu === 'yambis-diploma')); } catch { setEvraklar([]); setDiplomaEvrak([]); }
  };
  useEffect(() => { evrakYenile(); }, [aktif.id]);
  // Akıllı Belge Yükleme'den gelen ve henüz okunmamış YAMBİS belgeleri modül açılınca kendiliğinden okunur
  const denenen = useRef(new Set());
  const okunmamis = evraklar.filter(b => !(K.okunan || []).includes(b.id) && !K.blocks.some(x => (x.evrakIds || []).includes(b.id)));
  const yeniOku = (liste, zorla) => {
    const l = liste.filter(b => zorla || !denenen.current.has(b.id));
    if (!l.length || yukleniyor) return;
    l.forEach(b => denenen.current.add(b.id));
    belgeOku(l.map(b => (b.blob instanceof File ? b.blob : new File([b.blob], b.ad, { type: b.tip || '' }))), l);
  };
  useEffect(() => { if (okunmamis.length) yeniOku(okunmamis); }, [okunmamis.map(b => b.id).join()]);
  const [sefOkunuyor, setSefOkunuyor] = useState(false);
  const [eksikOkunuyor, setEksikOkunuyor] = useState(false);
  const [sefHata, setSefHata] = useState('');
  const sefDenendi = useRef(false);
  const sefEksik = K.blocks.filter(b => !b.santiyeOkundu && (b.evrakIds || []).some(id => evraklar.some(e => e.id === id)));
  const santiyeOku = async (hepsi) => {
    const hedef = hepsi ? K.blocks.filter(b => (b.evrakIds || []).some(id => evraklar.some(e => e.id === id))) : sefEksik;
    if (!hedef.length || sefOkunuyor) return;
    setSefOkunuyor(true); setSefHata('');
    try {
      const sample = await claudeUse('sample');
      if (!sample) throw new Error('Claude analizi bu görünümde kullanılamıyor.');
      const gorselVar = !!(sample.limits && (await sample.limits()).images);
      const ids = [...new Set(hedef.flatMap(b => b.evrakIds || []))];
      const dosyalar = evraklar.filter(e => ids.includes(e.id)).map(b => (b.blob instanceof File ? b.blob : new File([b.blob], b.ad, { type: b.tip || '' })));
      let metin = '', gorseller = [];
      for (const f of dosyalar) {
        const pp = await parca(f, gorselVar);
        metin += `\n--- BELGE: ${f.name} ---\n` + (pp.metin ? pp.metin.slice(0, 30000) : '');
        if (pp.gorseller) gorseller.push(...pp.gorseller.slice(0, 8 - gorseller.length));
      }
      if (gorselVar && metin.replace(/---[^\n]*---/g, '').trim().length < 200) {
        for (const f of dosyalar.filter(f => f.name.toLowerCase().endsWith('.pdf'))) { if (gorseller.length >= 8) break; gorseller.push(...(await pdfSayfaGorselleri(f, 3)).slice(0, 8 - gorseller.length)); }
      }
      const liste = hedef.map((b, i) => ({ sira: i, blockName: b.blockName, ada: b.ada, parsel: b.parsel }));
      const cev = await jsonIste(sample, `Aşağıdaki iskan (yapı kullanma izin) belgelerinde her yapı/blok için ŞANTİYE ŞEFİ bölümünü oku.
Yalnızca JSON dizisi döndür: [{"sira":sayı,"santiyeSefi":"adı soyadı" veya null,"santiyeSefiTc":"T.C. kimlik no, yalnız rakam" veya null,"santiyeSefiUnvan":"unvanı / mesleği (örn. İnşaat Mühendisi, Mimar)" veya null,"santiyeSefiSicil":"oda sicil no" veya null}]. Bulamadığını null yaz, tahmin etme. Fenni mesulü ya da yapı denetim personelini şantiye şefi diye verme.
Bloklar: ${JSON.stringify(liste)}
${metin}`, gorseller.length ? { images: gorseller.slice(0, GORSEL_SINIR), cache: false } : { cache: false });
      const dz = (Array.isArray(cev) ? cev : [cev]).filter(Boolean);
      const map = new Map(dz.map(x => [Number(x.sira), x]));
      yaz({ blocks: K.blocks.map(b => {
        const i = hedef.findIndex(h => h.id === b.id); if (i < 0) return b;
        const x = map.get(i) || (dz.length === 1 ? dz[0] : null) || {};
        return { ...b, santiyeOkundu: true,
          santiyeSefi: b.santiyeSefi || (x.santiyeSefi ? String(x.santiyeSefi).trim() : ''), santiyeSefiTc: b.santiyeSefiTc || ybNo(x.santiyeSefiTc),
          santiyeSefiUnvan: b.santiyeSefiUnvan || (x.santiyeSefiUnvan ? String(x.santiyeSefiUnvan).trim() : ''), santiyeSefiSicil: b.santiyeSefiSicil || (x.santiyeSefiSicil ? String(x.santiyeSefiSicil).trim() : '') };
      }) });
    } catch (e) { setSefHata((e && e.message) || 'Şantiye şefi okunamadı.'); }
    finally { setSefOkunuyor(false); }
  };
  useEffect(() => { if (K.adim === 'sonuc' && sonucSekme === 'santiye' && sefEksik.length && !sefDenendi.current) { sefDenendi.current = true; santiyeOku(false); } }, [K.adim, sonucSekme, sefEksik.length]);
  const diplomaOku = async (f, kayit) => {
    if (!f || diplomaOkunuyor) return;
    setDiplomaOkunuyor(true); setDiplomaHata('');
    try {
      let k = kayit;
      if (!k) { k = yeniBelgeKaydi(kullanici.id, aktif.id, 'yambis-diploma', 'Diploma', f); try { await belgeEkle([k]); await evrakYenile(); } catch { /* saklanamazsa okuma sürer */ } }
      const sample = await claudeUse('sample');
      if (!sample) throw new Error('Claude analizi bu görünümde kullanılamıyor.');
      const gorselVar = !!(sample.limits && (await sample.limits()).images);
      const pp = await parca(f, gorselVar);
      let gorseller = pp.gorseller ? pp.gorseller.slice(0, GORSEL_SINIR) : [];
      if (gorselVar && !gorseller.length && f.name.toLowerCase().endsWith('.pdf')) gorseller = (await pdfSayfaGorselleri(f, 2)).slice(0, GORSEL_SINIR);
      const x = await jsonIste(sample, `Ekteki belge bir üniversite diploması, geçici mezuniyet belgesi ya da e-Devlet YÖK mezun belgesidir. Bilgileri oku.
Yalnızca JSON nesnesi döndür: {"adSoyad":metin veya null,"tc":"T.C. kimlik no, yalnız rakam" veya null,"universite":metin veya null,"fakulte":metin veya null,"bolum":"bölüm / program adı" veya null,"meslek":"mimar" | "insaat_muhendisi" | "diger" (bölüm Mimarlık ise mimar, İnşaat Mühendisliği ise insaat_muhendisi, başka bölümse diger),"mezuniyetTarihi":"YYYY-MM-DD" veya null,"diplomaNo":metin veya null,"derece":"lisans / yüksek lisans / doktora" veya null}. Bulamadığını null yaz, tahmin etme. Mezuniyet tarihi diploma tarihi ya da mezuniyet tarihidir; doğum tarihini verme.
${pp.metin ? pp.metin.slice(0, 20000) : ''}`, gorseller.length ? { images: gorseller, cache: false } : { cache: false });
      const v = x || {};
      const mt = YB.normalizeIsoDate(v.mezuniyetTarihi);
      const meslek = ['mimar', 'insaat_muhendisi', 'diger'].includes(v.meslek) ? v.meslek : null;
      const patch = { diplomaEvrakId: k.id };
      if (v.adSoyad) patch.diplomaSahibi = String(v.adSoyad).trim();
      if (ybNo(v.tc)) patch.diplomaTc = ybNo(v.tc);
      if (v.universite) patch.diplomaUniversite = String(v.universite).trim();
      if (v.bolum) patch.diplomaBolum = String(v.bolum).trim();
      if (v.diplomaNo) patch.diplomaNo = String(v.diplomaNo).trim();
      if (meslek) patch.profession = meslek;
      if (mt) { patch.mezuniyetTarihi = mt; patch.diplomaYears = ybTamYil(mt, K.b.applicationDate); }
      bYaz(patch);
      const eks = [!v.adSoyad && 'ad soyad', !mt && 'mezuniyet tarihi', !meslek && 'bölüm'].filter(Boolean);
      if (eks.length) setDiplomaHata(`Diplomadan okunamadı: ${eks.join(', ')}. Bu alanları elle girin.`);
      else bildir('Diploma okundu.');
    } catch (e) { setDiplomaHata((e && e.message) || 'Diploma okunamadı.'); }
    finally { setDiplomaOkunuyor(false); }
  };
  const diplomaSil = async id => { try { await belgeSil(id); } catch { /* sessiz */ } if (K.b.diplomaEvrakId === id) bYaz({ diplomaEvrakId: '' }); await evrakYenile(); };
  useEffect(() => {
    if (!tabloAcik) return undefined;
    const t = e => { if (e.key === 'Escape') setTabloAcik(false); };
    window.addEventListener('keydown', t);
    return () => window.removeEventListener('keydown', t);
  }, [tabloAcik]);

  const R = ybMutSonuclari(K.blocks, { ...K.b, currentPeriodKey: donem }, K.sonucMut);
  const sonuc = R.s, hata = R.hata;
  let ortak = null, ortakHata = '';
  const ortaklar = K.ortaklar.length ? K.ortaklar : [];
  try { if (ortaklar.length) ortak = YB.evaluateJointVenture(ortaklar, { shareMode: K.payModu, preferredPilotId: K.pilot }); } catch (e) { ortakHata = (e && e.message) || 'Ortaklık hesaplanamadı.'; }

  const ozetle = (nK, s, o, r) => ({
    blokSayisi: nK.blocks.length, kazanilanGrup: s ? s.earnedTier.group : null, toplamIsDeneyimiTL: s ? Math.round(s.grandTotalExperienceTl) : null,
    sonrakiGrup: s && s.nextTier ? s.nextTier.group : null, ortakGirisimGrubu: o ? o.earnedTier.group : null,
    ...(r && r.ayri ? { muteahhit: r.sec.ad, muteahhitler: r.liste.map(x => ({ ad: x.ad, tc: x.tc, blok: x.bloklar.length, grup: x.s ? x.s.earnedTier.group : null })) } : {}),
  });
  const yaz = patch => {
    const nK = { ...K, ...patch };
    let o = null;
    const r = ybMutSonuclari(nK.blocks, { ...nK.b, currentPeriodKey: ybDonem(nK.b) }, nK.sonucMut);
    const s = r.s;
    try { if (nK.ortaklar.length) o = YB.evaluateJointVenture(nK.ortaklar, { shareMode: nK.payModu, preferredPilotId: nK.pilot }); } catch { /* arayüzde gösterilir */ }
    hesapKaydet('yambis', { girdi: nK, ozet: ozetle(nK, s, o, r) });
  };
  const bYaz = patch => yaz({ b: { ...K.b, ...patch } });
  const blokYaz = (id, patch) => yaz({ blocks: K.blocks.map(x => (x.id === id ? { ...x, ...patch, ...(Array.isArray(x.eksik) ? { eksik: x.eksik.filter(k => !(k in patch)) } : {}) } : x)) });
  const yeniId = () => 'blk-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const yeniBlok = (o = {}) => ({
    id: yeniId(), il: aktif.veri.il || '', ilce: aktif.veri.ilce || '', mahalle: aktif.veri.mahalle || '', ada: aktif.veri.ada || '', parsel: aktif.veri.parsel || '',
    blockName: 'Blok', documentType: 'iskan', workType: 'ozel', contractType: 'standart', buildingClass: 'IV-A', areaM2: 0, licenseDate: '', contractDate: '', completionDate: '', belgeTutari: 0,
    experienceRole: 'iskan_80_dogrulamali', ownershipStatus: 'belge_sahibi', sharePercent: 100, ...o,
  });
  // önceden belgeden okunmuş bloklarda: belgede yazan sınıf ruhsattaki sınıf yapılır, bugünkü sınıf ondan bulunur (bir kez)
  useEffect(() => {
    if (!K.blocks.some(b => !b.sinifCevrildi && (b.evrakIds || []).length)) return;
    yaz({ blocks: K.blocks.map(b => {
      if (b.sinifCevrildi || !(b.evrakIds || []).length) return b;
      const r = b.ruhsatSinifi || b.buildingClass, bg = ybBugunkuSinif(r, ybHesapTarihi(b).t, b.yapiYuksekligi, b.konutMu ?? null);
      return { ...b, ruhsatSinifi: r, buildingClass: bg.sinif || b.buildingClass, sinifNotu: bg.not, sinifCevrildi: true };
    }) });
  }, [aktif.id]);
  const sinifYenidenBul = (b, patch) => {
    const n = { ...b, ...patch }, r = n.ruhsatSinifi;
    if (!r) return patch;
    const bg = ybBugunkuSinif(r, ybHesapTarihi(n).t, n.yapiYuksekligi, n.konutMu ?? null);
    return { ...patch, buildingClass: bg.sinif, sinifNotu: bg.not };
  };
  const blokEkle = () => { const b = yeniBlok({ blockName: `Blok ${K.blocks.length + 1}` }); yaz({ blocks: [...K.blocks, b], acikBlok: b.id }); };

  const belgeOku = async (files, mevcut) => {
    setOkuHata(''); setYukleniyor(true); ilerlet(2, 9, 4, 'Belgeler kaydediliyor');
    try {
      let kayitIds = mevcut ? mevcut.map(k => ({ id: k.id, ad: k.ad })) : [];
      if (!mevcut) try {
        const kayitlar = files.map(f => yeniBelgeKaydi(kullanici.id, aktif.id, 'yambis', 'YAMBİS evrakı', f));
        await belgeEkle(kayitlar);
        kayitIds = kayitlar.map(k => ({ id: k.id, ad: k.ad }));
        await evrakYenile();
      } catch { /* evrak saklanamazsa okuma yine devam eder */ }
      const sample = await claudeUse('sample');
      if (!sample) throw new Error('Claude analizi bu görünümde kullanılamıyor.');
      const gorselVar = !!(sample.limits && (await sample.limits()).images);
      let metin = '', gorseller = [];
      for (const [fi, f] of files.entries()) {
        ilerlet(10 + Math.round(25 * fi / files.length), 10 + Math.round(25 * (fi + 1) / files.length), 3, `Belgeler hazırlanıyor (${fi + 1} / ${files.length})`);
        const p = await parca(f, gorselVar);
        metin += `\n--- BELGE: ${f.name} ---\n` + (p.metin ? p.metin.slice(0, 40000) : '');
        if (p.gorseller) { metin += `[görseller: ${gorseller.length + 1}-${gorseller.length + p.gorseller.length}]`; gorseller.push(...p.gorseller.slice(0, 12 - gorseller.length)); }
      }
      const komut = `Aşağıdaki iskan (yapı kullanma izin) belgesi, yapı ruhsatı veya iş bitirme belgelerinden her yapı/blok için bir kayıt çıkar.
Yalnızca JSON dizisi döndür. Bulamadığın alan için null yaz, tahmin etme. Tarihleri YYYY-MM-DD ver.
Bir belgenin hem metni hem görseli verildiyse metin taramadan otomatik çıkarılmıştır ve numaralı kutulardaki değerler eksik ya da yanlış olabilir: numaralı kutuları görselden oku, metin ile görsel çelişirse görseli esas al. İlk sayfa üst yarı ve alt yarı olarak iki ayrı görselde verilir. Romen rakamlarındaki I çubuklarını tek tek say (I, II, III ve IV'ü karıştırma).
Yapı inşaat alanını "toplam inşaat alanı", "yapı inşaat alanı", "toplam alan", "brüt alan", "yapı alanı", "kat alanları toplamı" gibi ifadelerin yanında ara; metrekare (m²) cinsinden, yalnızca sayı olarak ver (örn. 1250.75). Birden çok katın alanı ayrı verilmişse ve toplam yazmıyorsa topla.
Müteahhit sözleşme tarihini (contractDate) yapı ruhsatındaki 41 numaralı satırdan al: YAPI MÜTEAHHİDİ bölümündeki "Sözleşme Tarihi". Bu tarihi yapı ruhsat tarihiyle (licenseDate) karıştırma. Ruhsat yoksa iskan belgesinde yazan müteahhit sözleşme tarihini kullan.
İskan belgesinde (yapı kullanma izin belgesi) numaralı kutulardan oku: yapiSahibi = 31 numaralı kutudaki YAPI SAHİBİ adı / unvanı (yapiSahibiTc = aynı kutudaki T.C. kimlik no ya da vergi no), yapiMuteahhidi = 36 numaralı kutudaki YAPI MÜTEAHHİDİ adı / unvanı (yapiMuteahhidiTc = aynı kutudaki T.C. kimlik no ya da vergi no), ada = 4 numaralı kutu, parsel = 5 numaralı kutu, licenseDate = 13 numaralı kutudaki İLK yapı ruhsat tarihi (birden çok ruhsat tarihi varsa en eskisi), completionDate = 10 numaralı kutudaki BELGE ONAY TARİHİ. İskan belgesindeki ŞANTİYE ŞEFİ bölümünden: santiyeSefi = şantiye şefinin adı soyadı, santiyeSefiTc = T.C. kimlik no (yalnız rakam), santiyeSefiUnvan = unvanı/mesleği (örn. İnşaat Mühendisi, Mimar), santiyeSefiSicil = oda sicil no.
Her kayıt: {"il":metin,"ilce":metin,"mahalle":metin,"ada":metin,"parsel":metin,"blockName":metin,"buildingClass":"belgede (ruhsat / iskan) yazılı yapı sınıfı, olduğu gibi (örn. IV-A, III-B); bugünkü tebliğe çevirme. Yapı sınıfı iskan belgesinde (ve ruhsat formunda) 75 numaralı kutuda (Yapının sınıfı, örn. III) ve 76 numaralı kutuda (Yapının grubu, örn. A) yazar: bu iki kutuyu görselden harf harf oku ve birleştir (örn. III ve A → III-A); grup harfini komşu satır ya da sütundan alma, A ile B'yi karıştırma","yapiYuksekligi":sayı (belgedeki yapı yüksekliği, m) veya null,"katSayisi":sayı veya null,"konutMu":true / false / null (yapının kullanım amacı konut / apartman ise true),"areaM2":sayı (yapı inşaat alanı, m²),"licenseDate":"ilk yapı ruhsat tarihi (iskanda 13 numaralı kutu)","contractDate":"yapı ruhsatının 41 numaralı satırındaki müteahhit sözleşme tarihi (ruhsat yoksa iskan belgesindeki müteahhit sözleşme tarihi)","completionDate":"iş bitim tarihi = iskan belgesinin 10 numaralı kutusundaki belge onay tarihi","yapiSahibi":"yapı sahibi adı/unvanı (iskanda 31 numaralı kutu)","yapiMuteahhidi":"yapı müteahhidi adı/unvanı (iskanda 36 numaralı kutu)","yapiSahibiTc":"yapı sahibinin T.C. kimlik / vergi no (yalnız rakam)","yapiMuteahhidiTc":"yapı müteahhidinin T.C. kimlik / vergi no (yalnız rakam)","santiyeSefi":"iskandaki şantiye şefi adı soyadı","santiyeSefiTc":"şantiye şefi T.C. (yalnız rakam)","santiyeSefiUnvan":"şantiye şefi unvanı","santiyeSefiSicil":"şantiye şefi oda sicil no","documentType":"iskan veya is_bitirme","belgeTutari":sayı veya null (yalnız iş bitirme / iş deneyim belgesinde yazan belge tutarı, TL; iskanda null),"sourceFile":"kaydın okunduğu BELGE dosya adı"}
${metin}`;
      ilerlet(35, 82, 25 + 8 * files.length, 'Belgeler okunuyor');
      const ham = await jsonIste(sample, komut, gorseller.length ? { images: gorseller, cache: false } : { cache: false });
      ilerlet(82, 95, 20, 'Okunan bilgiler kontrol ediliyor');
      const hamListe = (Array.isArray(ham) ? ham : [ham]).filter(Boolean);
      // Metinde açıkça yazan alanı yakala (tek bloklu belgelerde Claude kaçırırsa)
      if (hamListe.length === 1 && !sayiTR(hamListe[0].areaM2)) {
        const m = metin.match(/(?:toplam\s+|yapı\s+|brüt\s+)?(?:inşaat|insaat)\s+alan[ıi]\s*(?:\(m[²2]\))?\s*[:\-–]?\s*([\d.,]+)/i) || metin.match(/(?:toplam|brüt)\s+alan\s*(?:\(m[²2]\))?\s*[:\-–]?\s*([\d.,]+)/i);
        if (m && sayiTR(m[1]) > 0) hamListe[0].areaM2 = sayiTR(m[1]);
      }
      // Müteahhit sözleşme tarihi: ruhsatın 41 numaralı satırı ("41 … Sözleşme Tarihi 12.03.2021") metinden yakalanır
      if (hamListe.length === 1 && !YB.normalizeIsoDate(hamListe[0].contractDate)) {
        const m41 = metin.match(/(?:^|[\s|])41\s*[.\-)]?\s*[^\d\n]{0,70}?(\d{1,2}[./-]\d{1,2}[./-]\d{4})/);
        if (m41) { const [g, a, y] = m41[1].split(/[./-]/); const iso = `${y}-${a.padStart(2, '0')}-${g.padStart(2, '0')}`; if (YB.normalizeIsoDate(iso)) hamListe[0].contractDate = iso; }
      }
      // Sözleşme tarihi ya da iskan kutuları (ada, parsel, ilk ruhsat tarihi, belge onay tarihi) eksikse: sayfalar görsel olarak okutulup numaralı kutular sorulur
      const kutuEksik = h => !YB.normalizeIsoDate(h.contractDate) || !YB.normalizeIsoDate(h.licenseDate) || !YB.normalizeIsoDate(h.completionDate) || !h.ada || !h.parsel || !h.yapiSahibi || !h.yapiMuteahhidi;
      if (gorselVar && hamListe.some(kutuEksik)) {
        try {
          const gor3 = [];
          for (const f of files.filter(f => f.name.toLowerCase().endsWith('.pdf'))) { if (gor3.length >= 8) break; gor3.push(...(await pdfSayfaGorselleri(f, 4)).slice(0, 8 - gor3.length)); }
          if (gor3.length) {
            const eksik = hamListe.map((h, i) => ({ sira: i, blockName: h.blockName || null, ada: h.ada || null, parsel: h.parsel || null })).filter((_, i) => kutuEksik(hamListe[i]));
            const r3 = await sample(`Ekteki yapı ruhsatı / iskan (yapı kullanma izin) belgesi görsellerinde aşağıdaki yapılar için numaralı kutuları oku:
- contractDate: yapı ruhsatının 41 numaralı satırı, YAPI MÜTEAHHİDİ bölümündeki "Sözleşme Tarihi" (ruhsat tarihini verme)
- ada: iskan belgesinin 4 numaralı kutusu; parsel: 5 numaralı kutusu
- licenseDate: iskan belgesinin 13 numaralı kutusundaki ilk yapı ruhsat tarihi (birden çoksa en eskisi)
- completionDate: iskan belgesinin 10 numaralı kutusundaki belge onay tarihi
- yapiSahibi: iskan belgesinin 31 numaralı kutusundaki yapı sahibi adı / unvanı; yapiMuteahhidi: 36 numaralı kutusundaki yapı müteahhidi adı / unvanı
- yapiSahibiTc / yapiMuteahhidiTc: aynı kutulardaki T.C. kimlik no ya da vergi no (yalnız rakam)
Yalnızca JSON dizisi döndür: [{"sira":sayı,"contractDate":"YYYY-MM-DD" veya null,"ada":metin veya null,"parsel":metin veya null,"yapiSahibi":metin veya null,"yapiMuteahhidi":metin veya null,"yapiSahibiTc":metin veya null,"yapiMuteahhidiTc":metin veya null,"licenseDate":"YYYY-MM-DD" veya null,"completionDate":"YYYY-MM-DD" veya null}]. Bulamadığını null yaz, tahmin etme.\n${JSON.stringify(eksik)}`, { images: gor3.slice(0, GORSEL_SINIR), cache: false });
            const dz = jsonAyikla(r3.text);
            (Array.isArray(dz) ? dz : []).forEach(x => {
              const h = x && hamListe[x.sira]; if (!h) return;
              ['contractDate', 'licenseDate', 'completionDate'].forEach(k => { if (!YB.normalizeIsoDate(h[k]) && YB.normalizeIsoDate(x[k])) h[k] = x[k]; });
              ['ada', 'parsel', 'yapiSahibi', 'yapiMuteahhidi', 'yapiSahibiTc', 'yapiMuteahhidiTc'].forEach(k => { if (!h[k] && x[k]) h[k] = String(x[k]).trim(); });
            });
          }
        } catch { /* görsel deneme başarısızsa blok kırmızı kalır, elle girilir */ }
      }
      // Alan hâlâ yoksa: PDF sayfalarını görsel olarak okutarak yeniden dene
      if (gorselVar && hamListe.some(h => !sayiTR(h.areaM2))) {
        try {
          const pdfler = files.filter(f => f.name.toLowerCase().endsWith('.pdf'));
          const gor2 = [];
          for (const f of pdfler) { if (gor2.length >= 8) break; gor2.push(...(await pdfSayfaGorselleri(f, 4)).slice(0, 8 - gor2.length)); }
          if (gor2.length) {
            const eksik = hamListe.map((h, i) => ({ sira: i, blockName: h.blockName || null, ada: h.ada || null, parsel: h.parsel || null })).filter((_, i) => !sayiTR(hamListe[i].areaM2));
            const r2 = await sample(`Ekteki belge görsellerinde aşağıdaki yapıların inşaat alanını (m²) bul. Yalnızca JSON dizisi döndür: [{"sira":sayı,"areaM2":sayı veya null}]. Belgede yoksa null yaz, tahmin etme. Alanlar "toplam inşaat alanı", "yapı alanı", "brüt alan" gibi ifadelerle geçebilir.\n${JSON.stringify(eksik)}`, { images: gor2.slice(0, GORSEL_SINIR), cache: false });
            const dz = jsonAyikla(r2.text);
            (Array.isArray(dz) ? dz : []).forEach(x => { if (x && hamListe[x.sira] && sayiTR(x.areaM2) > 0) hamListe[x.sira].areaM2 = sayiTR(x.areaM2); });
          }
        } catch { /* ikinci deneme başarısızsa uyarı verilir */ }
      }
      ilerlet(96, 96, 0, 'Bloklar oluşturuluyor');
      const uyarilar = [];
      const liste = hamListe.map((h, i) => {
        const ad = h.blockName || `Blok ${K.blocks.length + i + 1}`;
        const sinif = YB.normalizeBuildingClass(h.buildingClass);
        const lic = YB.normalizeIsoDate(h.licenseDate), sozlesme = YB.normalizeIsoDate(h.contractDate), bit = YB.normalizeIsoDate(h.completionDate);
        const alan = sayiTR(h.areaM2);
        const yuk = sayiTR(h.yapiYuksekligi), konutMu = h.konutMu === true ? true : h.konutMu === false ? false : null;
        const bg = ybBugunkuSinif(sinif, ybHesapTarihi({ ...h, contractDate: sozlesme || '', licenseDate: lic || '' }).t, yuk, konutMu);
        const eksik = [];
        if (!(alan > 0)) eksik.push('areaM2');
        if (!sinif) eksik.push('buildingClass');
        if (!sozlesme) eksik.push('contractDate');
        if (!lic) eksik.push('licenseDate');
        if (!bit) eksik.push('completionDate');
        if (!h.ada) eksik.push('ada');
        if (!h.parsel) eksik.push('parsel');
        if (eksik.length) uyarilar.push({ blok: ad, eksik });
        return yeniBlok({
          il: h.il || aktif.veri.il || '', ilce: h.ilce || aktif.veri.ilce || '', mahalle: h.mahalle || '', ada: h.ada ? String(h.ada) : '', parsel: h.parsel ? String(h.parsel) : '',
          blockName: ad, buildingClass: bg.sinif || sinif || 'IV-A', ruhsatSinifi: sinif || '', sinifNotu: bg.not, yapiYuksekligi: yuk || 0, konutMu, sinifCevrildi: true, areaM2: alan,
          licenseDate: lic || '', contractDate: sozlesme || '', completionDate: bit || '',
          yapiSahibi: h.yapiSahibi ? String(h.yapiSahibi).trim() : '', yapiMuteahhidi: h.yapiMuteahhidi ? String(h.yapiMuteahhidi).trim() : '',
          yapiSahibiTc: ybNo(h.yapiSahibiTc), yapiMuteahhidiTc: ybNo(h.yapiMuteahhidiTc),
          santiyeSefi: h.santiyeSefi ? String(h.santiyeSefi).trim() : '', santiyeSefiTc: ybNo(h.santiyeSefiTc), santiyeSefiUnvan: h.santiyeSefiUnvan ? String(h.santiyeSefiUnvan).trim() : '', santiyeSefiSicil: h.santiyeSefiSicil ? String(h.santiyeSefiSicil).trim() : '', santiyeOkundu: true,
          documentType: h.documentType === 'is_bitirme' ? 'is_bitirme' : 'iskan', belgeTutari: h.documentType === 'is_bitirme' ? (sayiTR(h.belgeTutari) || 0) : 0, workType: h.workType === 'resmi' ? 'resmi' : 'ozel',
          experienceRole: h.documentType === 'is_bitirme' ? 'yuklenici_ekap' : 'iskan_80_dogrulamali', sharePercent: Number(h.sharePercent) > 0 ? Number(h.sharePercent) : 100,
          eksik,
          evrakIds: (() => { const sf = String(h.sourceFile || ''); const m = sf ? kayitIds.filter(k => k.ad === sf || sf.includes(k.ad) || k.ad.includes(sf)) : []; return (m.length ? m : kayitIds).map(k => k.id); })(),
        });
      });
      if (!liste.length) throw new Error('Belgede blok bilgisi bulunamadı.');
      // yeniden okumada aynı evraktan önce oluşmuş blokların yerine yenileri gelir (çift blok oluşmaz)
      const yenidenIds = new Set(mevcut ? kayitIds.map(k => k.id) : []);
      const eskiler = K.blocks.filter(b => !(b.evrakIds || []).some(id => yenidenIds.has(id)));
      yaz({ blocks: [...eskiler, ...liste], okunan: [...new Set([...(K.okunan || []), ...kayitIds.map(k => k.id)])] });
      bildir(`${liste.length} blok belgeden okundu.${uyarilar.length ? ` ${uyarilar.length} blokta okunamayan bilgi var; kırmızı blokları açıp girin.` : ' Lütfen değerleri kontrol edin.'}`);
    } catch (e) { setOkuHata((e && e.message) || 'Belge okunamadı.'); } finally { if (surunme.current) clearInterval(surunme.current); setIlerleme(null); setYukleniyor(false); }
  };

  // Kullanıcı isteği (08.12.2026): okunamayan bilgiler için belge, yalnız eksik alanlara odaklanılarak yeniden okunur;
  // istenirse daha net bir dosya yüklenip o bloka bağlanır ve ondan okunur. Yalnız boş alanlar doldurulur.
  const EKSIK_TARIF = {
    areaM2: 'areaM2: toplam yapı inşaat alanı (m², yalnız sayı; "toplam inşaat alanı", "yapı alanı", "brüt alan" yanında; katlar ayrı verilmişse topla)',
    buildingClass: 'buildingClass: belgede yazılı yapı sınıfı, olduğu gibi (örn. IV-A, III-B). İskan / ruhsat formunda 75 numaralı kutudaki sınıfı ve 76 numaralı kutudaki grup harfini görselden harf harf oku ve birleştir (örn. III ve A → III-A); A ile B\'yi karıştırma',
    contractDate: 'contractDate: yapı ruhsatının 41 numaralı satırı, YAPI MÜTEAHHİDİ bölümündeki "Sözleşme Tarihi" (ruhsat tarihini verme)',
    licenseDate: 'licenseDate: iskan belgesinin 13 numaralı kutusundaki ilk yapı ruhsat tarihi (birden çoksa en eskisi)',
    completionDate: 'completionDate: iskan belgesinin 10 numaralı kutusundaki belge onay tarihi',
    ada: 'ada: iskan belgesinin 4 numaralı kutusu',
    parsel: 'parsel: iskan belgesinin 5 numaralı kutusu',
  };
  const eksikOku = async (hedef, yeniDosya) => {
    if (eksikOkunuyor || yukleniyor || !hedef.length) return;
    setEksikOkunuyor(true); setOkuHata('');
    try {
      const sample = await claudeUse('sample');
      if (!sample) throw new Error('Claude analizi bu görünümde kullanılamıyor.');
      const gorselVar = !!(sample.limits && (await sample.limits()).images);
      let ekKayit = null;
      if (yeniDosya) {
        ekKayit = yeniBelgeKaydi(kullanici.id, aktif.id, 'yambis', 'YAMBİS evrakı', yeniDosya);
        denenen.current.add(ekKayit.id);
        await belgeEkle([ekKayit]); await evrakYenile();
      }
      const dosyaOf = e => (e.blob instanceof File ? e.blob : new File([e.blob], e.ad, { type: e.tip || '' }));
      const sonuc = {};
      for (const b of hedef) {
        const eks = (b.eksik || []).filter(k => EKSIK_TARIF[k]);
        if (!eks.length) continue;
        const dosyalar = yeniDosya ? [yeniDosya] : evraklar.filter(e => (b.evrakIds || []).includes(e.id)).map(dosyaOf);
        if (!dosyalar.length) continue;
        let metin = '', gor = [];
        for (const f of dosyalar) {
          const pdf = f.name.toLowerCase().endsWith('.pdf');
          try { const p = await parca(f, gorselVar); if (p.metin) metin += `\n--- BELGE: ${f.name} ---\n` + p.metin.slice(0, 30000); if (p.gorseller && !pdf) gor.push(...p.gorseller); } catch { /* görselle devam */ }
          if (pdf && gorselVar) gor.push(...(await pdfSayfaGorselleri(f, 6)));
        }
        gor = gor.slice(0, 8);
        const komut = `Ekteki yapı ruhsatı / iskan (yapı kullanma izin) belgesinde "${b.blockName || 'Blok'}" (ada ${b.ada || '?'}, parsel ${b.parsel || '?'}) için önceki okumada bulunamayan bilgileri ara. Yalnız aşağıdaki alanlara odaklan; belgenin her yerini dikkatle tara: numaralı kutular, tablolar, küçük yazılar, damga ve el yazısı alanları, sayfa kenarları. Görsel bulanıksa rakamları dikkatle oku.
${eks.map(k => '- ' + EKSIK_TARIF[k]).join('\n')}
Yalnız JSON nesnesi döndür: {${eks.map(k => `"${k}":...`).join(',')}}. Tarihleri YYYY-MM-DD ver. Belgede gerçekten yoksa null yaz, tahmin etme.
${metin}`;
        const x = await jsonIste(sample, komut, gor.length ? { images: gor, cache: false } : { cache: false });
        const v = (Array.isArray(x) ? x[0] : x) || {};
        const patch = {};
        eks.forEach(k => {
          if (k === 'areaM2') { const n = sayiTR(v.areaM2); if (n > 0) patch.areaM2 = n; }
          else if (k === 'buildingClass') { if (v.buildingClass) patch.ruhsatSinifi = YB.normalizeBuildingClass(String(v.buildingClass)); }
          else if (['contractDate', 'licenseDate', 'completionDate'].includes(k)) { const d = YB.normalizeIsoDate(v[k] ? String(v[k]) : ''); if (d) patch[k] = d; }
          else if (v[k]) patch[k] = String(v[k]).trim();
        });
        sonuc[b.id] = patch;
      }
      let doldu = 0, kalan = 0;
      const yeni = K.blocks.map(b => {
        const p = sonuc[b.id];
        if (!p && !(ekKayit && hedef.some(h => h.id === b.id))) return b;
        const n = { ...b, ...(p || {}) };
        if (p && (p.ruhsatSinifi || p.contractDate || p.licenseDate) && (n.ruhsatSinifi || n.buildingClass)) {
          const bg = ybBugunkuSinif(n.ruhsatSinifi || n.buildingClass, ybHesapTarihi(n).t, n.yapiYuksekligi, n.konutMu ?? null);
          n.buildingClass = bg.sinif || n.buildingClass; n.sinifNotu = bg.not; n.sinifCevrildi = true;
        }
        const once = (b.eksik || []).length;
        n.eksik = (b.eksik || []).filter(k => !(p && (k in p || (k === 'buildingClass' && p.ruhsatSinifi))));
        if (ekKayit) n.evrakIds = [...new Set([...(b.evrakIds || []), ekKayit.id])];
        doldu += once - n.eksik.length; kalan += n.eksik.length;
        return n;
      });
      yaz({ blocks: yeni, ...(ekKayit ? { okunan: [...new Set([...(K.okunan || []), ekKayit.id])] } : {}) });
      bildir(doldu ? `${doldu} eksik bilgi belgeden okundu.${kalan ? ` ${kalan} bilgi hâlâ okunamadı; daha net bir dosya yükleyin ya da elle girin.` : ''}` : 'Eksik bilgiler yine okunamadı. Daha net bir dosya yükleyin ya da elle girin.');
    } catch (e) { setOkuHata((e && e.message) || 'Belge yeniden okunamadı.'); }
    finally { setEksikOkunuyor(false); }
  };
  const eksikBloklar = K.blocks.filter(b => Array.isArray(b.eksik) && b.eksik.some(k => EKSIK_TARIF[k]));

  const blokSilEvrakla = async b => {
    const kalan = K.blocks.filter(x => x.id !== b.id);
    yaz({ blocks: kalan });
    const tutulan = new Set(kalan.flatMap(x => x.evrakIds || []));
    const sil = (b.evrakIds || []).filter(id => !tutulan.has(id));
    if (!sil.length) return;
    try { for (const id of sil) await belgeSil(id); await evrakYenile(); bildir(`Blok ve ${sil.length} evrak silindi`); } catch { bildir('Blok silindi; evrak silinemedi'); }
  };
  const ortakEkle = () => yaz({ ortaklar: [...K.ortaklar, { id: 'jv-' + Date.now().toString(36) + K.ortaklar.length, name: '', group: 'F', entityType: 'sirket', authCertNo: '' }] });
  const ortakYaz = (id, patch) => yaz({ ortaklar: K.ortaklar.map(o => (o.id === id ? { ...o, ...patch } : o)) });
  const grupSirasi = g => YB_GRUPLAR.indexOf(g);

  const SEKMELER = [['blok', 'Başvuru ve Bloklar', 'file'], ['sonuc', 'Yeterlik Sonucu', 'landmark'], ['ortak', 'Ortak Girişim', 'users'], ['tablo', 'Referans Tabloları', 'grid']];
  const secenek = (liste) => liste.map(([v, a]) => <option key={v} value={v}>{a}</option>);

  return (
    <div className="space-y-5">
      <div role="tablist" className="flex gap-1 overflow-x-auto rounded-xl border border-line bg-white p-1">
        {SEKMELER.map(([k, ad, ik]) => (
          <button key={k} role="tab" aria-selected={K.adim === k} onClick={() => yaz({ adim: k })}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${K.adim === k ? 'bg-brand text-white' : 'text-ink-700 hover:bg-paper'}`}>
            <Ik n={ik} c="size-4" />{ad}
          </button>
        ))}
      </div>

      {K.adim === 'blok' && (
        <div className="space-y-5">
          <KalanHak />
          <section className="rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-uyari-50 to-white p-5 shadow-md sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold uppercase tracking-widest text-uyari-700">Belgeler</div>
                {yukleniyor && ilerleme && (
                  <div className="mt-2 max-w-xl">
                    <div className="flex items-baseline justify-between gap-3 text-xs font-semibold text-ink-700"><span>{ilerleme.adim}…</span><span className="tabular-nums text-sm font-extrabold text-ink">%{Math.min(99, Math.round(ilerleme.y))}</span></div>
                    <div className="mt-1 h-3 overflow-hidden rounded-full bg-white ring-1 ring-amber-300" role="progressbar" aria-label="Belge okuma ilerlemesi" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(ilerleme.y)}>
                      <div className="h-full rounded-full bg-amber-400 transition-[width] duration-500 ease-out" style={{ width: `${Math.min(99, ilerleme.y)}%` }} />
                    </div>
                  </div>
                )}
                <h3 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">{yukleniyor ? 'Belgeler okunuyor…' : evraklar.length ? `${evraklar.length} YAMBİS belgesi yüklü` : 'YAMBİS belgelerini yükleyin, bloklar otomatik dolsun'}</h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-700">İskan (yapı kullanma izni), yapı ruhsatı ve iş bitirme / iş deneyim belgelerini buradan yükleyin. Belgeler okunur, her yapı için bir blok kaydı oluşturulur ve belgeler bu başvuru dosyasında saklanır.</p>
              </div>
              <div className="flex shrink-0 flex-col items-stretch gap-2">
                <label className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-ink-900 shadow hover:bg-amber-300 ${yukleniyor ? 'pointer-events-none opacity-60' : ''}`}><Ik n="upload" c="size-5" />{yukleniyor ? 'Okunuyor…' : 'Belge yükle'}<input type="file" multiple accept={KABUL} hidden onChange={ev => { const f = Array.from(ev.target.files || []); ev.target.value = ''; if (f.length) belgeOku(f); }} /></label>
                {evraklar.length > 0 && <button type="button" disabled={yukleniyor} onClick={() => yeniOku(okunmamis.length ? okunmamis : evraklar, true)} className="rounded-xl border border-line bg-white px-4 py-2 text-xs font-semibold text-ink-700 hover:bg-paper disabled:opacity-60">{yukleniyor ? 'Okunuyor…' : okunmamis.length ? `Okunmamış ${okunmamis.length} belgeyi oku` : 'Tüm belgeleri yeniden oku'}</button>}
              </div>
            </div>
          </section>
          {okuHata && <Uyari tip="red" baslik="Belge okunamadı">{okuHata}</Uyari>}
          <YbMuteahhitUyari liste={ybMuteahhitler(K.blocks)} />
          {(() => {
            // Dosyalar: YAMBİS evrakları müteahhit → ada / parsel başlıklarında; bloğa bağlanmamış dosyalar ayrı
            const gruplar = new Map();
            const bagli = new Set();
            // aynı müteahhit bir blokta T.C./VKN ile, diğerinde yalnız adla okunduysa tek başlık altında toplanır
            const adTc = new Map();
            K.blocks.forEach(bl => { const tc = ybNo(bl.yapiMuteahhidiTc), ad = ybAdNorm(bl.yapiMuteahhidi); if (tc && ad && !adTc.has(ad)) adTc.set(ad, tc); });
            ybBlokSirala(K.blocks).forEach(bl => {
              const ids = (bl.evrakIds || []).filter(id => evraklar.some(e => e.id === id));
              if (!ids.length) return;
              const mk = ybNo(bl.yapiMuteahhidiTc) || adTc.get(ybAdNorm(bl.yapiMuteahhidi)) || ybAdNorm(bl.yapiMuteahhidi) || '—';
              if (!gruplar.has(mk)) gruplar.set(mk, { ad: bl.yapiMuteahhidi || 'Müteahhit belirtilmemiş', tc: /^\d+$/.test(mk) ? mk : '', parseller: new Map() });
              const g = gruplar.get(mk), pk = `${bl.ada || '—'} / ${bl.parsel || '—'}`;
              if (!g.parseller.has(pk)) g.parseller.set(pk, { yer: [bl.il, bl.ilce, bl.mahalle].filter(Boolean).join(' / '), bloklar: [], dosyalar: new Set() });
              const pp = g.parseller.get(pk); pp.bloklar.push(bl.blockName || 'Blok'); ids.forEach(id => { pp.dosyalar.add(id); bagli.add(id); });
            });
            // Kullanıcı isteği (08.12.2026): müteahhitler, ada/parseller ve dosyalar alfabetik (tr, sayısal) sırada
            const abc = (x, y) => String(x || '').localeCompare(String(y || ''), 'tr', { numeric: true, sensitivity: 'base' });
            const dosyaSirala = l => [...l].sort((x, y) => abc(x.ad, y.ad));
            const serbest = dosyaSirala(evraklar.filter(e => !bagli.has(e.id)));
            const dosyaSatir = e => { const k = evraklar.findIndex(x => x.id === e.id); return (
              <li key={e.id} className="flex items-center gap-3 rounded-lg border border-line bg-white p-2">
                <span className="text-brand"><Ik n="file" c="size-4 shrink-0" /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{e.ad}</p><p className="num truncate text-[11px] text-ink-500">{boyut(e.boyut)} · {new Date(e.tarih).toLocaleDateString('tr-TR')}</p></div>
                <button onClick={() => setEvrakGoster(k)} className="flex items-center gap-1 rounded-lg bg-brand px-2.5 py-1 text-xs font-bold text-white hover:bg-brand-dark"><Ik n="expand" c="size-3.5" />Aç</button>
                {evrakSil === e.id
                  ? <span className="flex items-center gap-1"><button onClick={async () => { try { await belgeSil(e.id); yaz({ blocks: K.blocks.map(x => ((x.evrakIds || []).includes(e.id) ? { ...x, evrakIds: x.evrakIds.filter(i => i !== e.id) } : x)) }); await evrakYenile(); bildir('Dosya silindi; blok bilgileri korundu'); } catch { bildir('Dosya silinemedi'); } setEvrakSil(null); }} className="rounded bg-red-600 px-2.5 py-1 text-xs font-bold text-white">Sil</button><button onClick={() => setEvrakSil(null)} className="rounded px-2 py-1 text-xs text-ink-500 hover:bg-paper">Vazgeç</button></span>
                  : <button onClick={() => setEvrakSil(e.id)} className="rounded p-1.5 text-ink-300 hover:bg-red-50 hover:text-red-600" aria-label={`${e.ad} dosyasını sil`}><Ik n="trash" c="size-4" /></button>}
              </li>); };
            return (
              <Kart no="" baslik={`Dosyalar (${evraklar.length})`} sag={<label className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-white hover:bg-ink-700 ${yukleniyor ? 'pointer-events-none opacity-60' : ''}`}><Ik n="upload" c="size-3.5" />{yukleniyor ? 'Okunuyor…' : 'Dosya yükle'}
                <input type="file" multiple accept={KABUL} hidden onChange={ev => { const f = Array.from(ev.target.files || []); ev.target.value = ''; if (f.length) belgeOku(f); }} /></label>}>
                <p className="text-xs text-ink-500">İskan, yapı ruhsatı ve iş bitirme belgelerini buradan da yükleyebilirsiniz. Yüklenen dosya okunur, bloğu oluşur ve <b>müteahhit → ada / parsel</b> başlığı altında saklanır. Dosyayı silmek blok bilgilerini silmez.</p>
                {!evraklar.length && <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-sm text-ink-500">Henüz dosya yok. Sağ üstteki <b>Dosya yükle</b> ile ekleyin.</p>}
                {[...gruplar.values()].sort((x, y) => abc(x.ad, y.ad)).map(g => (
                  <section key={g.ad + g.tc} className="overflow-hidden rounded-xl border-2 border-ink-900">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 bg-ink-900 px-3.5 py-2 text-white"><span className="text-[11px] font-bold uppercase tracking-wide text-white/60">Müteahhit</span><b className="min-w-0 flex-1 truncate text-base text-baret">{g.ad}</b>{g.tc && <span className="num text-xs text-white/70">T.C./VKN {g.tc}</span>}</div>
                    <div className="space-y-3 p-3">{[...g.parseller.entries()].sort((x, y) => abc(x[0], y[0])).map(([pk, pp]) => (
                      <div key={pk}>
                        <p className="mb-1.5 text-sm font-bold text-ink-900">Ada / Parsel {pk}{pp.yer && <span className="ml-2 text-xs font-normal text-ink-500">{pp.yer}</span>}<span className="ml-2 text-xs font-normal text-ink-500">· {pp.bloklar.join(', ')}</span></p>
                        <ul className="grid gap-1.5 md:grid-cols-2">{dosyaSirala([...pp.dosyalar].map(id => evraklar.find(e => e.id === id)).filter(Boolean)).map(dosyaSatir)}</ul>
                      </div>))}</div>
                  </section>
                ))}
                {serbest.length > 0 && (
                  <section className="rounded-xl border border-dashed border-line p-3">
                    <p className="mb-1.5 text-sm font-bold text-ink-700">Bloğa bağlanmamış dosyalar <span className="text-xs font-normal text-ink-500">· henüz okunmamış ya da okunamamış</span></p>
                    <ul className="grid gap-1.5 md:grid-cols-2">{serbest.map(dosyaSatir)}</ul>
                  </section>
                )}
              </Kart>
            );
          })()}


          <Kart no="1" baslik="Başvuru bilgileri">
            <YbKuralNotu t={K.b.applicationDate} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <YbAlan etiket="Başvuru tarihi"><input type="date" value={K.b.applicationDate} onChange={e => bYaz({ applicationDate: e.target.value, ...(K.b.mezuniyetTarihi ? { diplomaYears: ybTamYil(K.b.mezuniyetTarihi, e.target.value) } : {}) })} className={ybGirdi} /></YbAlan>
              <YbAlan etiket="Başvuran"><select value={K.b.applicantEntityType} onChange={e => bYaz({ applicantEntityType: e.target.value })} className={ybGirdi}><option value="sahis">Gerçek kişi</option><option value="sirket">Tüzel kişi (şirket)</option></select></YbAlan>
              <YbAlan etiket="Mevcut yetki belge grubu"><select value={K.b.currentAuthGroup} onChange={e => bYaz({ currentAuthGroup: e.target.value })} className={ybGirdi}>{YB_GRUPLAR.map(g => <option key={g} value={g}>{g === 'YOK' ? 'Yok' : g + ' Grubu'}</option>)}</select></YbAlan>
              <YbAlan etiket="Yİ-ÜFE dönemi"><select value={donem} onChange={e => bYaz({ currentPeriodKey: e.target.value })} className={ybGirdi}>{donemler.slice(0, 36).map(o => <option key={o.period.key} value={o.period.key}>{o.period.label} · {o.value}</option>)}</select></YbAlan>
              <YbAlan etiket="Diploma / meslek"><select value={K.b.profession} onChange={e => bYaz({ profession: e.target.value })} className={ybGirdi}>{secenek(YB_MESLEK)}</select></YbAlan>
              <YbAlan etiket="Diploma yılı"><input type="number" min="0" max="50" value={K.b.diplomaYears || ''} onChange={e => bYaz({ diplomaYears: Math.max(0, Math.min(50, Math.floor(Number(e.target.value) || 0))) })} className={ybGirdi} /></YbAlan>
              <YbAlan etiket="Diploma oran esası"><select value={YB.yeniKuralMi(K.b.applicationDate) ? '2026' : K.b.diplomaRateBasis} onChange={e => bYaz({ diplomaRateBasis: e.target.value })} className={ybGirdi}><option value="2026">{YB.yeniKuralMi(K.b.applicationDate) ? 'Yapı sınır bedeli × %1' : '2026'}</option>{!YB.yeniKuralMi(K.b.applicationDate) && <option value="2024">2024</option>}</select></YbAlan>
              <label className="flex items-end gap-2 pb-2 text-xs font-semibold text-ink-700"><input type="checkbox" checked={K.b.company51FiveYears} onChange={e => bYaz({ company51FiveYears: e.target.checked })} />Şirkette %51+ ortaklık 5 yılı geçti</label>
            </div>
          </Kart>

          <Kart no="2" baslik={`İş deneyim belgeleri / bloklar (${K.blocks.length})`} sag={
            <div className="flex flex-wrap gap-2">
              {eksikBloklar.length > 0 && <button type="button" disabled={eksikOkunuyor || yukleniyor} onClick={() => eksikOku(eksikBloklar)} className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-60"><Ik n="search" c="size-3.5" />{eksikOkunuyor ? 'Yeniden okunuyor…' : `Okunamayanları yeniden oku (${eksikBloklar.length} blok)`}</button>}
              <button onClick={blokEkle} className="inline-flex items-center gap-1 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark"><Ik n="plus" c="size-3.5" />Blok ekle</button>
            </div>}>
            {K.blocks.length === 0 && <p className="text-sm text-ink-500">İskan veya iş bitirme belgelerindeki yapıları ekleyin; belge yükleyerek otomatik de okutabilirsiniz. Konum bilgileri başvuru dosyası bilgilerinden gelir.</p>}
            <div className="space-y-3">
              {ybBlokSirala(K.blocks).map(b => {
                const acik = K.acikBlok === b.id;
                const mk = Array.isArray(b.eksik) ? b.eksik : [];
                const ADLAR = { areaM2: 'inşaat alanı', buildingClass: 'yapı sınıfı', contractDate: 'müteahhit sözleşme tarihi', licenseDate: 'ruhsat tarihi', completionDate: 'iskan/bitim tarihi', ada: 'ada', parsel: 'parsel' };
                const kz = k => (mk.includes(k) ? ' !border-red-500 !bg-red-50 ring-2 ring-red-300' : '');
                return (
                  <div key={b.id} className={`rounded-xl border ${mk.length ? 'border-2 border-red-500 bg-red-50/40' : 'border-line'}`}>
                    <div className="flex items-center gap-3 px-4 py-2.5">
                      <button onClick={() => yaz({ acikBlok: acik ? null : b.id })} aria-expanded={acik} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                        <span className={`transition ${acik ? 'rotate-90' : ''}`}><Ik n="right" c="size-4" /></span>
                        <span className="min-w-0"><span className="block truncate text-sm font-semibold">{b.blockName || 'Blok'} <span className="font-normal text-ink-500">· {b.ada || '—'} Ada {b.parsel || '—'} Parsel</span></span>
                          <span className="mt-1 flex flex-wrap items-center gap-1.5">
                            <span className="num rounded-md bg-brand px-2.5 py-1 text-sm font-extrabold text-white">Sınıf {b.buildingClass}</span>
                            <span className="num rounded-md bg-ink px-2.5 py-1 text-sm font-extrabold text-white">{fmt(b.areaM2)} m²</span>
                            {(() => { const ht = ybHesapTarihi(b); return <span title={ht.ad === 'Ruhsat' && ybAyniKisi(b) ? 'Yapı sahibi ile müteahhit aynı: hesapta ilk ruhsat tarihi esas alınır' : 'Hesapta esas alınan tarih'} className={`num rounded-md px-2.5 py-1 text-sm font-extrabold ${ht.t ? 'bg-amber-400 text-ink-900' : 'bg-red-100 text-red-700'}`}>{ht.ad}: {ht.t ? ybTarih(ht.t) : 'girilmedi'}</span>; })()}
                          </span>
                          {(b.yapiSahibi || b.yapiMuteahhidi) && <span className="mt-1 block text-xs text-ink-700">Yapı sahibi: <b>{ybKimlik(b.yapiSahibi, b.yapiSahibiTc)}</b> · Yapı müteahhidi: <b>{ybKimlik(b.yapiMuteahhidi, b.yapiMuteahhidiTc)}</b></span>}
                          {ybSahipFarkli(b) && <span className="mt-0.5 block text-xs font-bold text-uyari-700">⚠ Yapı sahibi ile yapı müteahhidi farklı</span>}
                          <span className="num mt-0.5 block text-[11px] text-ink-500">Yapı ruhsat tarihi {b.licenseDate ? ybTarih(b.licenseDate) : '—'}{!b.contractDate && b.licenseDate ? ' · sözleşme tarihi yok, hesapta ruhsat tarihi kullanılıyor' : ''}</span>
                          {b.sinifNotu && <span className="mt-0.5 block text-[11px] font-semibold text-brand-dark">Sınıf: {b.sinifNotu}</span>}
                          {mk.length > 0 && <span className="mt-0.5 block text-xs font-bold text-red-600">⚠ Eksik: {mk.map(k => ADLAR[k]).join(', ')} — açıp girin</span>}</span>
                      </button>
                      {mk.some(k => EKSIK_TARIF[k]) && (
                        <span className="flex shrink-0 flex-col gap-1 sm:flex-row">
                          <button type="button" disabled={eksikOkunuyor || yukleniyor} onClick={() => eksikOku([b])} className="rounded-lg border border-red-300 bg-white px-2.5 py-1 text-[11px] font-bold text-red-700 hover:bg-red-50 disabled:opacity-60">{eksikOkunuyor ? 'Okunuyor…' : 'Yeniden oku'}</button>
                          <label className={`cursor-pointer rounded-lg bg-red-600 px-2.5 py-1 text-center text-[11px] font-bold text-white hover:bg-red-700 ${eksikOkunuyor || yukleniyor ? 'pointer-events-none opacity-60' : ''}`}>Net dosya yükle
                            <input type="file" accept={KABUL} hidden onChange={e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) eksikOku([b], f); }} /></label>
                        </span>
                      )}
                      <button onClick={() => blokSilEvrakla(b)} aria-label="Bloğu sil" className="rounded-lg p-2 text-ink-300 hover:bg-red-50 hover:text-red-600"><Ik n="trash" c="size-4" /></button>
                    </div>
                    {acik && (
                      <div className="grid gap-3 border-t border-line p-4 sm:grid-cols-2 lg:grid-cols-4">
                        <YbAlan etiket="Blok adı"><input value={b.blockName} onChange={e => blokYaz(b.id, { blockName: e.target.value })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="İl"><input value={b.il} onChange={e => blokYaz(b.id, { il: e.target.value })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="İlçe"><input value={b.ilce} onChange={e => blokYaz(b.id, { ilce: e.target.value })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="Mahalle"><input value={b.mahalle} onChange={e => blokYaz(b.id, { mahalle: e.target.value })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="Yapı sahibi (iskan 31. kutu)"><input value={b.yapiSahibi || ''} onChange={e => blokYaz(b.id, { yapiSahibi: e.target.value })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="Yapı sahibi T.C. / vergi no"><input inputMode="numeric" value={b.yapiSahibiTc || ''} onChange={e => blokYaz(b.id, { yapiSahibiTc: ybNo(e.target.value) })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="Yapı müteahhidi (iskan 36. kutu)"><input value={b.yapiMuteahhidi || ''} onChange={e => blokYaz(b.id, { yapiMuteahhidi: e.target.value })} className={`${ybGirdi}${ybSahipFarkli(b) ? ' !border-uyari-500 !bg-uyari-50' : ''}`} /></YbAlan>
                        <YbAlan etiket="Yapı müteahhidi T.C. / vergi no"><input inputMode="numeric" value={b.yapiMuteahhidiTc || ''} onChange={e => blokYaz(b.id, { yapiMuteahhidiTc: ybNo(e.target.value) })} className={`${ybGirdi}${ybSahipFarkli(b) ? ' !border-uyari-500 !bg-uyari-50' : ''}`} /></YbAlan>
                        <YbAlan etiket="Şantiye şefi (iskan)"><input value={b.santiyeSefi || ''} onChange={e => blokYaz(b.id, { santiyeSefi: e.target.value })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="Şantiye şefi T.C."><input inputMode="numeric" value={b.santiyeSefiTc || ''} onChange={e => blokYaz(b.id, { santiyeSefiTc: ybNo(e.target.value) })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="Şantiye şefi unvanı"><input value={b.santiyeSefiUnvan || ''} onChange={e => blokYaz(b.id, { santiyeSefiUnvan: e.target.value })} className={ybGirdi} placeholder="İnşaat Mühendisi / Mimar" /></YbAlan>
                        <YbAlan etiket="Ada (iskan 4. kutu)"><input value={b.ada} onChange={e => blokYaz(b.id, { ada: e.target.value })} className={ybGirdi + kz('ada')} /></YbAlan>
                        <YbAlan etiket="Parsel (iskan 5. kutu)"><input value={b.parsel} onChange={e => blokYaz(b.id, { parsel: e.target.value })} className={ybGirdi + kz('parsel')} /></YbAlan>
                        <YbAlan etiket="Yapı yüksekliği (m · ruhsattan)"><input type="number" min="0" step="any" value={b.yapiYuksekligi || ''} onChange={e => blokYaz(b.id, sinifYenidenBul(b, { yapiYuksekligi: Math.max(0, Number(e.target.value) || 0), ...(Number(e.target.value) > 0 && b.konutMu == null ? { konutMu: true } : {}) }))} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket="Yapı sınıfı (bugünkü tebliğe göre · ruhsattan bulunur)"><select value={b.buildingClass} onChange={e => blokYaz(b.id, { buildingClass: e.target.value })} className={ybGirdi + kz('buildingClass')}>{YB.BUILDING_UNIT_PRICES_2026.map(x => <option key={x.code} value={x.code}>{x.shortCode} · {x.groupTitle.replace(' Grubu Yapılar', '')}</option>)}</select></YbAlan>
                        {(() => {
                          const t = ybHesapTarihi(b).t;
                          const oto = t ? YB.getHistoricalUnitPriceForLicenseDate(t, b.buildingClass) : null;
                          const donem = oto && YB.HISTORICAL_BUILDING_UNIT_PRICES.find(p => p.id === oto.periodId);
                          const siniflar = donem ? Object.keys(donem.prices).filter(k => donem.prices[k] > 0) : [];
                          return (
                            <YbAlan etiket={`Ruhsattaki sınıf = o tarihteki sınıf (${b.contractDate ? 'sözleşme' : 'ruhsat'} −1 ay${donem ? ' · ' + donem.label : ''})`}>
                              <select value={b.ruhsatSinifi || ''} disabled={!donem} onChange={e => blokYaz(b.id, sinifYenidenBul(b, { ruhsatSinifi: e.target.value }))} className={ybGirdi}>
                                <option value="">{oto ? `Otomatik: ${oto.resolvedClass}${oto.resolvedClass !== b.buildingClass ? ` (bugün ${b.buildingClass})` : ''}` : 'Önce tarih girin'}</option>
                                {siniflar.map(k => <option key={k} value={k}>{k} · {YB.formatNumberTR(donem.prices[k], 0)} TL/m²</option>)}
                              </select>
                            </YbAlan>
                          );
                        })()}
                        <YbAlan etiket="İnşaat alanı (m²)"><input type="number" min="0" step="any" value={b.areaM2 || ''} onChange={e => blokYaz(b.id, { areaM2: Math.max(0, Number(e.target.value) || 0) })} className={ybGirdi + kz('areaM2')} /></YbAlan>
                        <YbAlan etiket="Belge türü"><select value={b.documentType} onChange={e => blokYaz(b.id, { documentType: e.target.value, experienceRole: e.target.value === 'is_bitirme' ? 'yuklenici_ekap' : 'iskan_80_dogrulamali' })} className={ybGirdi}>{secenek(YB_BELGE)}</select></YbAlan>
                        {b.documentType === 'is_bitirme' && <YbAlan etiket="Belgede yazan tutar (TL · bedelli sözleşme, 16/6)"><input type="number" min="0" step="any" value={b.belgeTutari || ''} onChange={e => blokYaz(b.id, { belgeTutari: Math.max(0, Number(e.target.value) || 0) })} className={ybGirdi} placeholder="Boşsa alan üzerinden hesaplanır" /></YbAlan>}
                        <YbAlan etiket="İş türü"><select value={b.workType} onChange={e => blokYaz(b.id, { workType: e.target.value })} className={ybGirdi}>{secenek(YB_IS)}</select></YbAlan>
                        <YbAlan etiket="Sözleşme yapısı"><select value={b.contractType || 'standart'} onChange={e => blokYaz(b.id, { contractType: e.target.value })} className={ybGirdi}>{secenek(YB_SOZLESME)}</select></YbAlan>
                        <YbAlan etiket="Hisse oranı (%)"><input type="number" min="0" max="100" step="any" value={b.sharePercent} onChange={e => blokYaz(b.id, { sharePercent: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })} className={ybGirdi} /></YbAlan>
                        <YbAlan etiket={ybAyniKisi(b) ? "Müteahhit sözleşme tarihi (sahip = müteahhit: hesapta ilk ruhsat tarihi esas, 16/5)" : "Müteahhit sözleşme tarihi (hesapta esas · ruhsat 41. satır)"}><input type="date" value={b.contractDate || ''} onChange={e => blokYaz(b.id, { contractDate: e.target.value })} className={ybGirdi + ' !border-uyari-500 !bg-uyari-50 font-bold' + kz('contractDate')} /></YbAlan>
                        <YbAlan etiket="İlk yapı ruhsat tarihi (iskan 13. kutu)"><input type="date" value={b.licenseDate} onChange={e => blokYaz(b.id, { licenseDate: e.target.value })} className={ybGirdi + kz('licenseDate')} /></YbAlan>
                        <YbAlan etiket="İş bitim tarihi (iskan 10. kutu · belge onay)"><input type="date" value={b.completionDate || ''} onChange={e => blokYaz(b.id, { completionDate: e.target.value })} className={ybGirdi + kz('completionDate')} /></YbAlan>
                        <YbAlan etiket="Deneyim türü"><select value={b.experienceRole} onChange={e => blokYaz(b.id, { experienceRole: e.target.value })} className={ybGirdi}>{Object.entries(YB.EXPERIENCE_ROLE_LABELS).map(([v, a]) => <option key={v} value={v}>{a}</option>)}</select></YbAlan>
                        <YbAlan etiket="Sahiplik durumu"><select value={b.ownershipStatus} onChange={e => blokYaz(b.id, { ownershipStatus: e.target.value })} className={ybGirdi}>{Object.entries(YB.OWNERSHIP_STATUS_LABELS).map(([v, a]) => <option key={v} value={v}>{a}</option>)}</select></YbAlan>
                        <YbAlan etiket="Ruhsat tarihindeki yetki grubu"><select value={b.priorAuthGroupAtLicense || 'YOK'} onChange={e => blokYaz(b.id, { priorAuthGroupAtLicense: e.target.value })} className={ybGirdi}>{YB_GRUPLAR.map(g => <option key={g} value={g}>{g === 'YOK' ? 'Yok' : g + ' Grubu'}</option>)}</select></YbAlan>
                        <YbIpucu metin={YB_IPUCU_169}><label className="flex items-end gap-2 pb-2 text-xs font-semibold text-ink-700"><input type="checkbox" checked={!!b.isExemptSubGroupJob} onChange={e => blokYaz(b.id, { isExemptSubGroupJob: e.target.checked })} />Yeterlik aranmaksızın üstlenilen iş (16/9) <span aria-hidden="true" className="grid size-4 place-items-center rounded-full bg-ink-300 text-[10px] text-white">?</span></label></YbIpucu>
                        <YbIpucu metin={YB_IPUCU_1610}><label className="flex items-end gap-2 pb-2 text-xs font-semibold text-ink-700"><input type="checkbox" checked={!!b.yesilSertifika} onChange={e => blokYaz(b.id, { yesilSertifika: e.target.checked })} />Yeşil sertifikalı bina (+%5 · 16/10) <span aria-hidden="true" className="grid size-4 place-items-center rounded-full bg-ink-300 text-[10px] text-white">?</span></label></YbIpucu>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Kart>
        </div>
      )}

      {K.adim === 'sonuc' && (
        <div className="space-y-5">
          <div role="tablist" aria-label="Yeterlik sonucu türü" className="grid gap-2 sm:grid-cols-3">
            {[['mut', 'Müteahhit için', 'Yetki belge grubu, iş deneyim belgeleri', 'landmark'], ['santiye', 'Şantiye şefi için', 'Şantiye şefliği, iş deneyiminin 1/5\'i', 'users'], ['diploma', 'Diploma için', 'Mimar / inşaat mühendisi diploması', 'file']].map(([k, a, alt, ik]) => {
              const sec = sonucSekme === k;
              return (
                <button key={k} type="button" role="tab" aria-selected={sec} onClick={() => setSonucSekme(k)}
                  className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition ${sec ? 'border-ink bg-ink text-white shadow-md' : 'border-line bg-white text-ink-900 hover:border-ink'}`}>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${sec ? 'bg-amber-400 text-ink-900' : 'bg-paper text-ink-700'}`}><Ik n={ik} c="size-4" /></span>
                  <span className="min-w-0"><span className={`block text-base font-extrabold ${sec ? 'text-amber-300' : ''}`}>{a}</span><span className={`block text-[11px] ${sec ? 'text-white/70' : 'text-ink-500'}`}>{alt}</span></span>
                </button>);
            })}
          </div>
          {sonucSekme === 'santiye' && <YbSantiyeSefi K={K} yaz={yaz} donem={donem} oku={santiyeOku} okunuyor={sefOkunuyor} okuHata={sefHata} />}
          {sonucSekme === 'diploma' && <YbDiploma K={K} bYaz={bYaz} evrak={diplomaEvrak} yukle={diplomaOku} sil={diplomaSil} okunuyor={diplomaOkunuyor} okuHata={diplomaHata} goster={i => setDiplomaGoster(i)} belgeVar={!!(sonuc && sonuc.allBlocks.some(b => b.regulatory.isEligible && b.regulatory.isWithin15Years && b.baseAcceptedTl > 0))} belgeTl={sonuc ? sonuc.blocksTotalAcceptedTl : 0} />}
          {sonucSekme === 'mut' && <>
          {hata && <Uyari tip="red" baslik="Hesaplanamadı">{hata}</Uyari>}
          {!sonuc && !hata && <p className="rounded-2xl border border-dashed border-ink-300 bg-white p-8 text-center text-sm text-ink-500">Sonuç için “Başvuru ve Bloklar” sekmesinden belge yükleyin ya da en az bir blok ekleyin.</p>}
          {R.ayri && (
            <section id="yb-mut-sonuc" className="rounded-2xl border-2 border-uyari-400 bg-uyari-50 p-4 sm:p-5">
              <p className="text-base font-extrabold text-ink-900">Yüklenen parsellerde {R.liste.filter(x => x.key).length} farklı yapı müteahhidi var. Sonuçlar müteahhide göre ayrıldı.</p>
              <p className="mt-0.5 text-xs text-ink-700">Her müteahhidin yetki belge grubu yalnızca kendi adına olan bloklarla hesaplandı. Ayrıntısını görmek istediğiniz müteahhidi seçin.</p>
              <div role="tablist" aria-label="Müteahhit seç" className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {R.liste.map(x => {
                  const sec = x.key === R.sec.key;
                  const parseller = [...new Set(ybBlokSirala(x.bloklar).map(b => `${b.ada || '—'}/${b.parsel || '—'}`))].join(', ');
                  return (
                    <button key={x.key || 'yok'} type="button" role="tab" aria-selected={sec} onClick={() => { setDetay(null); yaz({ sonucMut: x.key }); }}
                      className={`rounded-xl border-2 p-3 text-left transition ${sec ? 'border-ink bg-ink text-white shadow-md' : 'border-line bg-white text-ink-900 hover:border-ink'}`}>
                      <span className={`block text-sm font-extrabold ${sec ? 'text-amber-300' : ''} ${x.key ? '' : 'italic'}`}>{sec ? '● ' : ''}{x.ad}</span>
                      <span className={`num block text-[11px] ${sec ? 'text-white/70' : 'text-ink-500'}`}>{x.tc ? `T.C./VKN ${x.tc} · ` : ''}{x.bloklar.length} blok · ada/parsel {parseller}</span>
                      <span className="mt-1.5 flex items-baseline justify-between gap-2">
                        <span className={`num text-2xl font-bold ${sec ? 'text-white' : 'text-ink-900'}`}>{x.s ? `${x.s.earnedTier.group} Grubu` : '—'}</span>
                        <span className={`num text-xs ${sec ? 'text-white/80' : 'text-ink-600'}`}>{x.s ? ybMn(x.s.grandTotalExperienceTl) : (x.hata || '')}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
          {sonuc && (
            <>
              <section className="sheet rounded-2xl bg-ink p-6 text-white">
                <p className="text-[11px] uppercase tracking-wider text-ink-300">Kazanılan yetki belge grubu</p>
                {(() => { const mt = R.ayri ? (R.sec.key ? [{ ad: R.sec.ad, tc: R.sec.tc }] : []) : ybMuteahhitler(K.blocks); return (
                  <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <p className="num text-4xl font-semibold text-amber-300">{sonuc.earnedTier.group} Grubu</p>
                    {mt.length === 1 && <p className="text-2xl font-extrabold text-white">{mt[0].ad}{mt[0].tc && <span className="num ml-2 text-sm font-semibold text-white/60">T.C./VKN {mt[0].tc}</span>}</p>}
                    {mt.length > 1 && <p className="rounded-lg bg-red-600 px-3 py-1 text-sm font-bold text-white">⚠ {mt.length} farklı müteahhit: {mt.map(m => m.ad).join(' · ')}</p>}
                    {R.ayri && <p className="rounded-lg bg-amber-400 px-2.5 py-0.5 text-xs font-extrabold text-ink-900">Ayrı hesap · {R.sec.bloklar.length} blok</p>}
                    {mt.length === 0 && <p className="text-sm text-white/60">Müteahhit adı okunmadı (blok formunda “Yapı müteahhidi” alanını doldurun)</p>}
                  </div>); })()}
                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-base font-semibold text-white/80">Toplam iş deneyimi</span>
                  <span className="num text-3xl font-extrabold text-white">{ybTL(sonuc.grandTotalExperienceTl)}</span>
                  {sonuc.winningOverallSource === 'diploma' && <span className="text-base font-semibold text-white/70">· kaynak: diploma</span>}
                </div>
                <p className="num mt-1 text-sm font-semibold text-amber-300">Nasıl bulundu: {ybToplamNotu(sonuc)}</p>
                {sonuc.winningOverallSource !== 'diploma' && (() => {
                  const bl = ybSonucSirala(sonuc.allBlocks);
                  const say = t => bl.filter(r => (t === 'is_bitirme') === (r.block.documentType === 'is_bitirme')).length;
                  const ozet = [[say('iskan'), 'iskan (yapı kullanma izin belgesi)'], [say('is_bitirme'), 'iş bitirme belgesi']].filter(x => x[0] > 0).map(x => `${x[0]} ${x[1]}`).join(' + ');
                  return (
                    <div className="mt-2">
                      <p className="text-base font-semibold text-white/80">Kaynak: <span className="text-white">{ozet || 'belge yok'}</span></p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {bl.map(r => {
                          const dahil = r.regulatory.isEligible && r.regulatory.isWithin15Years && r.baseAcceptedTl > 0;
                          return <span key={r.block.id} title={dahil ? (r.utilityNote || '') : ybRedNedeni(r)} className={`num rounded-md px-2 py-0.5 text-xs font-bold ${dahil ? 'bg-white/15 text-white' : 'bg-white/5 text-white/40 line-through'}`}>{r.block.blockName} · {r.block.ada || '—'}/{r.block.parsel || '—'} · {r.block.documentType === 'is_bitirme' ? 'İş bitirme' : 'İskan'}{r.block.licenseDate ? ` · ruhsat ${String(r.block.licenseDate).split('-').reverse().join('.')}` : ''}</span>;
                        })}
                      </div>
                      {(() => { const red = bl.filter(r => !(r.regulatory.isEligible && r.regulatory.isWithin15Years && r.baseAcceptedTl > 0)); return red.length > 0 && (
                        <div className="mt-3 rounded-xl border border-red-300/40 bg-red-500/15 p-3">
                          <p className="text-sm font-extrabold text-white">Kabul edilmeyen {red.length} blok ve nedeni</p>
                          <ul className="mt-1.5 space-y-1.5">{red.map(r => (
                            <li key={r.block.id} className="text-xs leading-relaxed text-white/90"><b className="text-white">{r.block.blockName}</b> <span className="num text-white/60">({r.block.ada || '—'}/{r.block.parsel || '—'})</span>: {ybRedNedeni(r)}</li>))}</ul>
                          <p className="mt-1.5 text-[11px] text-white/60">Düzeltmek için “Başvuru ve Bloklar” sekmesinde bloğu açıp deneyim türü, sahiplik durumu, tarih ve alan bilgilerini kontrol edin.</p>
                        </div>); })()}
                    </div>);
                })()}
                <button type="button" onClick={() => setTabloAcik(true)} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-extrabold text-ink-900 hover:bg-amber-300"><Ik n="grid" c="size-4" /> Müteahhitlik tablosunu aç</button>
                {sonuc.nextTier && (
                  <div className="mt-4">
                    <div className="h-3.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-amber-400" style={{ width: `${Math.min(100, Math.max(0, sonuc.progressToNextPercent))}%` }} /></div>
                    <p className="num mt-2 text-lg font-bold text-white/90">{sonuc.nextTier.group} Grubu için %{Math.round(sonuc.progressToNextPercent)} · eksik {ybTL(sonuc.shortfallToNextTl)}</p>
                  </div>
                )}
              </section>
              {maliyetGrup && (() => {
                const yeterli = grupSirasi(sonuc.earnedTier.group) >= grupSirasi(maliyetGrup);
                return <Uyari tip={yeterli ? 'amber' : 'red'} baslik={yeterli ? 'Projeniz için yeterli' : 'Projeniz için grup yetersiz'}>Dosya bilgilerinde girilen hedef iş için gereken grup <b>{maliyetGrup}</b>; bu dosyayla kazanılan grup <b>{sonuc.earnedTier.group}</b>. {yeterli ? '' : 'Ortak girişim sekmesinden ortaklıkla yükselme seçeneğini deneyebilirsiniz.'}</Uyari>;
              })()}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Metrik etiket="Evraktan deneyim" deger={ybMn(sonuc.blocksTotalAcceptedTl)} alt={sonuc.winningPortfolioMethod === 'single_2x' ? 'En büyük işin 2 katı' : 'Son 5 yıl toplamı (≤3×)'} />
                <Metrik etiket="Diploma deneyimi" deger={ybMn(sonuc.diplomaContributionTl)} alt={sonuc.diploma.isEligible ? `${sonuc.diploma.effectiveYears} yıl` : (sonuc.diploma.disqualificationReason || 'uygulanmıyor')} />
                <Metrik etiket="Gereken deneyim" deger={ybMn(sonuc.earnedTier.requiredExperienceTl)} alt={`${sonuc.earnedTier.group} grubu alt sınırı`} />
                <Metrik etiket="Azami iş tutarı" deger={sonuc.earnedTier.maxJobAmountTl == null ? 'Sınırsız' : ybMn(sonuc.earnedTier.maxJobAmountTl)} alt={sonuc.earnedTier.maxJobRatioLabel} />
              </div>
              {(() => { const fark = ybSonucSirala(sonuc.allBlocks).filter(r => ybSahipFarkli(r.block)); return fark.length > 0 && (
                <Uyari baslik={`Yapı sahibi ile yapı müteahhidi farklı (${fark.length} blok)`}>
                  <ul className="mt-1 space-y-0.5">{fark.map(r => <li key={r.block.id}><b>{r.block.blockName}</b> ({r.block.ada}/{r.block.parsel}): yapı sahibi <b>{ybKimlik(r.block.yapiSahibi, r.block.yapiSahibiTc)}</b>, yapı müteahhidi <b>{ybKimlik(r.block.yapiMuteahhidi, r.block.yapiMuteahhidiTc)}</b></li>)}</ul>
                  <p className="mt-1">İskan belgesinin 31 (yapı sahibi) ve 36 (yapı müteahhidi) numaralı kutularını kontrol edin. T.C. / vergi numaraları aynıysa adlar farklı yazılsa da aynı kişi kabul edilir.</p>
                </Uyari>); })()}
              {(() => {
                const sirali = [...sonuc.allBlocks].sort((a, b) => String(a.block.blockName || '').localeCompare(String(b.block.blockName || ''), 'tr', { numeric: true, sensitivity: 'base' })
                  || `${a.block.ada || ''}/${a.block.parsel || ''}`.localeCompare(`${b.block.ada || ''}/${b.block.parsel || ''}`, 'tr', { numeric: true }));
                const r = sirali.find(x => x.block.id === detay) || sirali[0];
                if (!r) return null;
                const m1 = r.method1, m2 = r.method2, ca = m2.capAnalysis;
                const sayi = (v, d = 2) => YB.formatNumberTR(v, d);
                const tl = v => YB.formatCurrencyTR(v, true);
                const ozel = Math.abs(m1.sectorCoefficient - 1) > 1e-9;
                const skAd = r.block.workType === 'resmi' ? 'Resmî iş' : 'Özel iş';
                const hisse = Math.abs(m1.shareRatio - 1) > 1e-9;
                const kars = YB.compareBfAndYiUfeRatios({ unitPriceCurrent: m1.unitPrice2026, unitPriceAtLicense: m2.licenseDateUnitPrice, yiUfeRatio: m2.escalationRatio != null ? m2.escalationRatio : m2.appliedEscalationRatio });
                const kazan1 = r.acceptedMethod === 'method1';
                const tek = !!r.tekYontem, yeni = !!r.yeniKural, belgeTutar = !!m2.belgeTutariEsas, sinirYok = r.block.documentType === 'is_bitirme';
                const sinirli = !!(m2.isFifthParagraphCapApplied && ca && ca.clampStatus && ca.clampStatus !== 'within_bounds' && m2.escalationRatio != null);
                const disinda = !!(r.block.documentType !== 'is_bitirme' && !sinirli && ca && ca.clampStatus === 'clamped_min_090' && ca.appliedCoefficient != null && m2.escalationRatio != null);
                const sinirliTutar = disinda ? m2.licenseDateCostTl * ca.appliedCoefficient * (m2.sectorCoefficient ?? 1) * m2.shareRatio : null;
                const Satir = ({ e, d, alt }) => (
                  <div className="flex items-start justify-between gap-4 border-b border-line py-2.5 text-sm last:border-0"><span className="min-w-0 text-ink-700">{e}{alt && <span className="block text-[11px] text-ink-500">{alt}</span>}</span><span className="num shrink-0 text-right font-semibold">{d}</span></div>
                );
                return (
                  <Kart no="" baslik="Blok hesap detayı" sag={
                    <div className="flex flex-wrap gap-2">
                      {[['Birim fiyatlar (2026 Resmî Gazete)', YB.OFFICIAL_SOURCES.resmiGazeteUrl], ['Dönemsel birim fiyatlar (ÇŞB YFK tebliğleri)', YB.OFFICIAL_SOURCES.historicalUnitPricesUrl], ['Yİ-ÜFE tablosu', YB.OFFICIAL_SOURCES.yiUfeUrl], ['Müteahhit Yönetmeliği', YB.OFFICIAL_SOURCES.yonetmelikUrl]].map(([ad, url]) => (
                        <a key={ad} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-brand bg-brand-soft px-3 py-1.5 text-xs font-bold text-brand-dark hover:bg-brand hover:text-white">{ad} <span aria-hidden="true">↗</span></a>
                      ))}
                    </div>}>
                    <div className="mb-4 rounded-2xl border-2 border-brand bg-brand-soft/60 p-3 sm:p-4">
                      <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-brand-dark">Blok seçin · {sonuc.allBlocks.length} blok</div>
                      <div role="tablist" aria-label="Blok seç" className="flex gap-2 overflow-x-auto pb-1">
                        {sirali.map(x => {
                          const sec = x.block.id === r.block.id;
                          return (
                            <button key={x.block.id} role="tab" aria-selected={sec} onClick={() => setDetay(x.block.id)}
                              className={`shrink-0 rounded-xl border-2 px-4 py-2 text-left transition ${sec ? 'border-brand bg-brand text-white shadow-md' : 'border-line bg-white text-ink-700 hover:border-brand'}`}>
                              <span className="block text-sm font-extrabold">{sec ? '● ' : ''}{x.block.blockName}</span>
                              <span className={`num block text-[11px] ${sec ? 'text-white/80' : 'text-ink-500'}`}>{x.block.ada || '—'}/{x.block.parsel || '—'} · {x.block.buildingClass}</span>
                            </button>
                          );
                        })}
                      </div>
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-brand/30 pt-3">
                        <span className="text-xs font-semibold text-ink-500">Şu an incelenen:</span>
                        <span className="text-lg font-extrabold text-brand-dark">{r.block.blockName}</span>
                        <span className="num text-sm font-semibold text-ink-700">Ada/Parsel {r.block.ada || '—'}/{r.block.parsel || '—'} · Sınıf {r.block.buildingClass} · {YB.formatNumberTR(r.block.areaM2 || 0, 2)} m²</span>
                      </div>
                      {r.block._ruhsatEsas && <p className="mt-2 rounded-lg bg-uyari-50 px-3 py-2 text-xs font-semibold text-uyari-800">Yapı sahibi ile yapı müteahhidi aynı kişi: müteahhit sözleşme tarihi ({ybTarih(r.block._sozlesmeTarihi)}) yerine ilk yapı ruhsat tarihi ({ybTarih(r.block.licenseDate)}) esas alındı (16/5).</p>}
                      {r.block.yesilSertifika && <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">Yeşil sertifikalı bina: kabul edilen iş deneyimi %5 fazlasıyla hesaba katıldı (16/10).</p>}
                    </div>
                    <div className={`grid gap-4 ${tek ? '' : 'lg:grid-cols-2'}`}>
                      {!tek && <div className={`min-w-0 rounded-2xl border p-5 ${kazan1 ? 'border-emerald-500 bg-emerald-50/40' : 'border-line bg-white'}`}>
                        <div className="flex items-start justify-between gap-2"><p className="text-xs text-ink-500">Birim Fiyat yöntemi · Resmî Gazete 2026 birim fiyatı</p>{kazan1 && <span className="shrink-0 text-xs font-semibold text-emerald-700">✓ En yüksek (kabul edildi)</span>}</div>
                        <h4 className="mt-1 text-base font-bold">Metrekare ve Yapı Sınıfı Hesabı</h4>
                        <p className="num mt-2 break-words text-[11px] text-ink-500">Formül: {YB.formatMethod1CalculationFormula(m1)} {YB.formatMethod1CalculationLabels(m1)}</p>
                        <div className="mt-3">
                          <Satir e="Yapı inşaat alanı (ruhsattan)" d={`${sayi(m1.areaM2)} m²`} />
                          <Satir e={`2026 birim fiyat (${r.block.buildingClass})`} d={`${sayi(m1.unitPrice2026)} TL / m²`} />
                          <Satir e="Brüt yapı yaklaşık maliyeti" d={`${tl(m1.grossAmountTl)}`} />
                          <Satir e="Sabit katsayı" d={`× ${sayi(m1.reductionFactor)}`} />
                          <Satir e={`İş niteliği katsayısı (${skAd})`} d={`× ${sayi(m1.sectorCoefficient)}`} />
                          {hisse && <Satir e="Hisse oranı" d={`× ${sayi(m1.shareRatio * 100)}%`} />}
                          <Satir e={`${r.block.contractDate ? 'Sözleşme' : 'Ruhsat'} tarihinden 1 ay önceki birim fiyat${m2.licensePeriodLabel ? ` (${m2.licensePeriodLabel} · ${m2.licenseResolvedClass})` : ''}`}
                            alt={`Tarih: ${ybTarih(r.block.contractDate || r.block.licenseDate)} → 1 ay önce, o gün yürürlükte olan (Resmî Gazete'de yayımlanmış) tebliğ${ybSinifNotu(r.block, m2)} · bilgi amaçlı`}
                            d={m2.licenseDateUnitPrice == null ? '—' : `${sayi(m2.licenseDateUnitPrice)} TL / m²`} />
                          <Satir e="B.F. (bilgi amaçlı)" alt={`(Güncel birim fiyat ÷ ${r.block.contractDate ? 'sözleşme' : 'ruhsat'} tarihinden 1 ay önceki birim fiyat) × 0,90 · hesabı etkilemez`} d={kars.bfRatio == null ? '—' : `${sayi(kars.bfRatio, 6)}`} />
                        </div>
                        <p className="num mt-2 border-t border-line pt-2 text-[11px] text-ink-500">Oran kıyaslaması: {kars.comparisonSummary}</p>
                        <div className="mt-3 flex items-end justify-between gap-3"><span className="text-[11px] text-ink-500">Birim Fiyat yöntemi güncel bedeli</span><span className="num text-xl font-bold">{tl(m1.calculatedAmountTl)}</span></div>
                        {(() => {
                          const brut = m1.areaM2 * m1.unitPrice2026, a2 = brut * m1.reductionFactor, a3 = a2 * m1.sectorCoefficient;
                          return <YbAdimPencere key={`adim1-${r.block.id}`} blok={r.block.blockName} baslik="Birim Fiyat yöntemi nasıl hesaplandı" adimlar={[
                            { e: 'Brüt yapı yaklaşık maliyeti', h: `${sayi(m1.areaM2)} m² × ${sayi(m1.unitPrice2026)} TL/m² = ${tl(brut)}`, not: `İnşaat alanı × 2026 yılı ${r.block.buildingClass} sınıfı birim fiyatı` },
                            { e: 'Sabit katsayı uygulanır', h: `${tl(brut)} × ${sayi(m1.reductionFactor)} = ${tl(a2)}` },
                            { e: `İş niteliği katsayısı (${skAd.toLocaleLowerCase('tr')})`, h: `${tl(a2)} × ${sayi(m1.sectorCoefficient)} = ${tl(a3)}` },
                            hisse && { e: 'Hisse oranı', h: `${tl(a3)} × %${sayi(m1.shareRatio * 100)} = ${tl(a3 * m1.shareRatio)}` },
                            { e: 'Birim Fiyat yöntemi güncel bedeli', h: `= ${tl(m1.calculatedAmountTl)}` },
                          ]} />;
                        })()}
                      </div>}
                      <div className={`min-w-0 rounded-2xl border p-5 ${!kazan1 ? 'border-emerald-500 bg-emerald-50/40' : 'border-line bg-white'}`}>
                        <div className="flex items-start justify-between gap-2"><p className="text-xs text-ink-500">Yİ-ÜFE yöntemi · {r.block.contractDate ? 'Sözleşme' : 'Ruhsat'} dönemi birim fiyatı ve Yİ-ÜFE</p>{!kazan1 && <span className="shrink-0 text-xs font-semibold text-emerald-700">{tek ? '✓ Esas alındı' : '✓ En yüksek (kabul edildi)'}</span>}</div>
                        <h4 className="mt-1 text-base font-bold">{belgeTutar ? 'Belgede Yazan Tutar' : `${r.block.contractDate ? 'Sözleşme' : 'Ruhsat'} Tarihli Yapı Maliyeti`} × Yİ-ÜFE Güncellemesi</h4>
                        <p className="num mt-2 break-words text-[11px] text-ink-500">Formül: {YB.formatMethod2CalculationFormula(m2)} {(YB.formatMethod2CalculationLabels(m2) || '').replace('Ruhsat Birim Fiyatı', r.block.contractDate ? 'Sözleşme Birim Fiyatı' : 'Ruhsat Birim Fiyatı')}</p>
                        <div className="mt-3">
                          {belgeTutar ? <Satir e="İş deneyim belgesinde yazan tutar" alt="Bedel içeren sözleşme · Yönetmelik 16/6" d={tl(m2.belgeTutari)} /> : <>
                          <Satir e="Yapı inşaat alanı (ruhsattan)" d={`${sayi(m2.areaM2)} m²`} />
                          <Satir e={`${r.block.contractDate ? 'Sözleşme' : 'Ruhsat'} tarihinden 1 ay önceki birim fiyat${m2.licensePeriodLabel ? ` (${m2.licensePeriodLabel} · ${m2.licenseResolvedClass})` : ''}`} alt={ybSinifNotu(r.block, m2).replace(/^ · /, '') || undefined} d={m2.licenseDateUnitPrice == null ? '—' : `× ${sayi(m2.licenseDateUnitPrice)} TL / m²`} />
                          <Satir e={`Yapının ${r.block.contractDate ? 'sözleşme' : 'ruhsat'} tarihli maliyeti`} d={tl(m2.licenseDateCostTl)} /></>}
                          <Satir e={`Yİ-ÜFE endeks oranı${m2.currentMonth ? ` (${m2.currentMonth.label}${m2.licenseBaseYiUfeMonth ? ' / ' + m2.licenseBaseYiUfeMonth.label : ''})` : ''}`}
                            alt={m2.licenseBaseYiUfeMonth ? `${r.block.contractDate ? 'Sözleşme' : 'Ruhsat'} ayından 1 ay önceki (${m2.licenseBaseYiUfeMonth.label}) endeks baz alındı${sinirli ? ` · ${yeni ? '16/1' : '5. fıkra'} sınırı uygulandı: Yİ-ÜFE oranı ${sayi(m2.escalationRatio, 6)}, ${ca.clampStatus === 'clamped_max_130' ? `üst sınır (${yeni ? 'yapı sınır bedeli' : 'birim fiyat'} artışı × 1,30)` : `alt sınır (${yeni ? 'yapı sınır bedeli' : 'birim fiyat'} artışı × 0,90)`} ${sayi(m2.appliedEscalationRatio, 6)} kullanıldı` : ''}` : undefined}
                            d={m2.licenseMonthYiUfe == null ? '—' : sinirli ? `${sayi(m2.currentYiUfe)} ÷ ${sayi(m2.licenseMonthYiUfe)} = ${sayi(m2.escalationRatio, 6)} → ${yeni ? '16/1 sınırı' : '5. fıkra'} ${sayi(m2.appliedEscalationRatio, 6)}` : `${sayi(m2.currentYiUfe)} ÷ ${sayi(m2.licenseMonthYiUfe)} = ${sayi(m2.appliedEscalationRatio, 6)}`} />
                          <Satir e={`İş niteliği katsayısı (${skAd})`} d={`× ${sayi(m2.sectorCoefficient ?? 1)}`} />
                          {hisse && <Satir e="Hisse oranı" d={`× ${sayi(m2.shareRatio * 100)}%`} />}
                        </div>
                        {m2.warning && <p className="mt-2 text-xs text-uyari-700">{m2.warning}</p>}
                        {!tek && <p className="num mt-2 border-t border-line pt-2 text-[11px] text-ink-500">Kıyaslama: {kars.comparisonSummary}</p>}
                        <div className="mt-3 flex items-end justify-between gap-3"><span className="text-[11px] text-ink-500">Yİ-ÜFE yöntemi güncel bedeli</span><span className="num text-xl font-bold">{tl(m2.calculatedAmountTl)}</span></div>
                        {(belgeTutar || m2.licenseDateUnitPrice != null) && m2.appliedEscalationRatio != null && (() => {
                          const tarihAdi = r.block.contractDate ? 'Sözleşme' : 'Ruhsat';
                          const b1 = m2.licenseDateCostTl, b2 = b1 * m2.appliedEscalationRatio, sk = m2.sectorCoefficient ?? 1, b3 = b2 * sk;
                          const deg = ca && ca.unitPriceChangeRatio != null ? ca.unitPriceChangeRatio : null;
                          return <YbAdimPencere key={`adim2-${r.block.id}`} blok={r.block.blockName} baslik="Yİ-ÜFE yöntemi nasıl hesaplandı" adimlar={[
                            belgeTutar ? { e: 'İş deneyim belgesinde yazan tutar', h: tl(b1), not: 'Bedel içeren sözleşme: belgedeki tutar esas alınır (16/6)' } : { e: `${tarihAdi} tarihli yapı maliyeti`, h: `${sayi(m2.areaM2)} m² × ${sayi(m2.licenseDateUnitPrice)} TL/m² = ${tl(b1)}`, not: `${tarihAdi} tarihi ${ybTarih(r.block.contractDate || r.block.licenseDate)}; 1 ay öncesinde yürürlükte olan birim fiyat: ${m2.licensePeriodLabel || ''} · ${m2.licenseResolvedClass}${ybSinifNotu(r.block, m2)}` },
                            { e: 'Yİ-ÜFE güncelleme oranı', h: `${sayi(m2.currentYiUfe)} ÷ ${sayi(m2.licenseMonthYiUfe)} = ${sayi(m2.escalationRatio, 6)}`, not: `${m2.currentMonth ? m2.currentMonth.label : 'Güncel ay'} endeksi ÷ ${m2.licenseBaseYiUfeMonth ? m2.licenseBaseYiUfeMonth.label : ''} endeksi (${tarihAdi.toLocaleLowerCase('tr')} ayından 1 ay önce)` },
                            yeni && !sinirYok && deg != null && { e: 'Yapı sınır bedeli değişiklik oranı ve yönetmelik aralığı', h: `${tl(ca.guncelSinirBedeli)} ÷ ${tl(ca.eskiSinirBedeli)} = ${sayi(deg, 6)} → alt sınır × 0,90 = ${sayi(ca.minAllowedCoefficient, 6)} · üst sınır × 1,30 = ${sayi(ca.maxAllowedCoefficient, 6)}`, not: 'Yönetmelik 16/1 (RG 19.12.2026/33465): güncelleme katsayısı bu aralığın dışında olamaz. Yapı sınır bedeli = III. ve IV. sınıf birim maliyet ortalaması × 45.000.' },
                            !yeni && !belgeTutar && deg != null && { e: 'Yapı yaklaşık maliyeti değişiklik oranı ve yönetmelik aralığı', h: `${sayi(m1.unitPrice2026)} ÷ ${sayi(m2.licenseDateUnitPrice)} = ${sayi(deg, 6)} → alt sınır × 0,90 = ${sayi(ca.minAllowedCoefficient, 6)} · üst sınır × 1,30 = ${sayi(ca.maxAllowedCoefficient, 6)}`, not: 'Yönetmelik (RG 26.12.2024/32764): güncelleme katsayısı bu aralığın dışında olamaz.' },
                            { e: 'Kullanılan güncelleme katsayısı', h: tek && sinirYok ? `${sayi(m2.appliedEscalationRatio, 6)} (iş bitirme belgesi: 16/1 sınırı uygulanmaz)` : sinirli ? `${sayi(m2.escalationRatio, 6)} aralık dışında → ${sayi(m2.appliedEscalationRatio, 6)} kullanıldı (${ca.clampStatus === 'clamped_max_130' ? 'üst sınır' : 'alt sınır'})` : disinda ? `${sayi(m2.appliedEscalationRatio, 6)} — alt sınırın altında; Yİ-ÜFE oranı aynen kullanıldı (alt sınır sonucu Birim Fiyat yöntemiyle karşılanıyor)` : `${sayi(m2.appliedEscalationRatio, 6)} (aralık içinde, Yİ-ÜFE oranı aynen kullanıldı)` },
                            { e: 'Güncellenmiş maliyet', h: `${tl(b1)} × ${sayi(m2.appliedEscalationRatio, 6)} = ${tl(b2)}` },
                            { e: `İş niteliği katsayısı (${skAd.toLocaleLowerCase('tr')})`, h: `${tl(b2)} × ${sayi(sk)} = ${tl(b3)}` },
                            hisse && { e: 'Hisse oranı', h: `${tl(b3)} × %${sayi(m2.shareRatio * 100)} = ${tl(b3 * m2.shareRatio)}` },
                            { e: 'Yİ-ÜFE yöntemi güncel bedeli', h: `= ${tl(m2.calculatedAmountTl)}` },
                          ]} />;
                        })()}
                      </div>
                    </div>
                    {sinirli && yeni && ca.unitPriceChangeRatio != null && (
                      <Uyari tip="amber" baslik={`${ca.clampStatus === 'clamped_max_130' ? '1,30 üst' : '0,90 alt'} sınırı uygulandı: Yİ-ÜFE katsayısı ${sayi(m2.escalationRatio, 6)} yerine ${sayi(m2.appliedEscalationRatio, 6)}`}>
                        Yapı sınır bedeli değişiklik oranı: {tl(ca.guncelSinirBedeli)} ÷ {tl(ca.eskiSinirBedeli)} = <b>{sayi(ca.unitPriceChangeRatio, 6)}</b>. Yönetmelikteki aralık {sayi(ca.minAllowedCoefficient, 6)} – {sayi(ca.maxAllowedCoefficient, 6)}. Blok bu sınırla <b>{tl(m2.calculatedAmountTl)}</b> hesaplandı. Sınırsız Yİ-ÜFE ile {tl(m2.rawCalculatedAmountTl)} olurdu.
                        <span className="mt-1 block text-[11px]">Dayanak: Yönetmelik 16/1 (değişiklik RG 19.12.2026/33465): “…işin yapı sınır bedelindeki değişiklik oranının 0.90 katından az, 1.30 katından fazla olamaz.”</span>
                      </Uyari>)}
                    {sinirli && !yeni && ca.unitPriceChangeRatio != null && (
                      <Uyari tip="amber" baslik={`1,30 üst sınırı uygulandı: Yİ-ÜFE katsayısı ${sayi(m2.escalationRatio, 6)} yerine ${sayi(m2.appliedEscalationRatio, 6)}`}>
                        Yapı yaklaşık maliyeti değişiklik oranı: {sayi(m1.unitPrice2026)} ÷ {sayi(m2.licenseDateUnitPrice)} = <b>{sayi(ca.unitPriceChangeRatio, 6)}</b>. Yönetmelikteki aralık {sayi(ca.minAllowedCoefficient, 6)} – {sayi(ca.maxAllowedCoefficient, 6)}. Yİ-ÜFE katsayısı bu aralığın üstünde olduğu için Yİ-ÜFE yöntemi üst sınırla <b>{tl(m2.calculatedAmountTl)}</b> hesaplandı. Sınırsız Yİ-ÜFE ile {tl(m2.rawCalculatedAmountTl)} olurdu.
                        <span className="mt-1 block text-[11px]">Dayanak: Yönetmelik 16/1 (ek cümle RG 26.12.2024/32764): “…işin yapı yaklaşık maliyetindeki değişiklik oranının 0.90 katından az, 1.30 katından fazla olamaz.”</span>
                      </Uyari>)}
                    {disinda && ca.unitPriceChangeRatio != null && (
                      <Uyari tip="amber" baslik={`Uyarı: Yİ-ÜFE katsayısı ${sayi(m2.escalationRatio, 6)}, yapı yaklaşık maliyeti değişiklik oranının 0,90 katından az`}>
                        Yapı yaklaşık maliyeti değişiklik oranı: {sayi(m1.unitPrice2026)} ÷ {sayi(m2.licenseDateUnitPrice)} = <b>{sayi(ca.unitPriceChangeRatio, 6)}</b>. Yönetmelikteki aralık {sayi(ca.minAllowedCoefficient, 6)} – {sayi(ca.maxAllowedCoefficient, 6)}. Yİ-ÜFE yöntemi ham oranla {tl(m2.calculatedAmountTl)} gösterildi. Alt sınırla ({sayi(ca.appliedCoefficient, 6)}) bulunacak tutar {tl(sinirliTutar)}; bu tutar Birim Fiyat yöntemiyle (güncel birim fiyat × 0,90) aynıdır ve yüksek olan seçildiği için alt sınır sonuca zaten yansıyor.
                        <span className="mt-1 block text-[11px]">Dayanak: Yönetmelik 16/1 (ek cümle RG 26.12.2024/32764): “…işin yapı yaklaşık maliyetindeki değişiklik oranının 0.90 katından az, 1.30 katından fazla olamaz.”</span>
                      </Uyari>)}
                    <div className="flex flex-col justify-between gap-3 rounded-xl bg-ink p-5 text-white sm:flex-row sm:items-center">
                      <div className="min-w-0">
                        <p className="text-xs text-ink-300">{r.block.blockName} · {tek ? 'Kabul edilen hesap ve mevzuat kontrolü' : 'Yüksek olan hesabın kabulü ve mevzuat kontrolü'}</p>
                        <p className="mt-1 text-sm font-semibold">{belgeTutar ? 'Belgede yazan tutar Yİ-ÜFE ile güncellenerek esas alındı (16/6).' : tek ? 'Yİ-ÜFE güncellemesi 16/1 kurallarıyla esas alındı. Birim Fiyat yöntemi 1.1.2027 ve sonrası başvurularda kullanılmaz.' : kazan1 ? 'Birim Fiyat yöntemi (alan × 2026 birim fiyatı) daha yüksek olduğu için esas alındı.' : 'Yİ-ÜFE yöntemi (ruhsat tarihli yapı maliyeti × Yİ-ÜFE) daha yüksek olduğu için esas alındı.'}{!r.regulatory.isEligible ? ' (Mevzuat / süre şartı sağlanmadığı için hesaba katılmadı.)' : ''}</p>
                        {!tek && <p className="num mt-1 text-xs text-ink-300">Lehte fark: +{tl(r.differenceTl)} (%{sayi(r.advantagePercent)})</p>}
                        <p className="mt-1 text-xs text-ink-300">{r.utilityNote}</p>
                      </div>
                      <div className="shrink-0 sm:text-right"><p className="text-xs text-ink-300">Blok kabul edilen iş deneyim tutarı</p><p className="num text-2xl font-bold text-emerald-300">{tl(r.acceptedAmountTl)}</p></div>
                    </div>
                  </Kart>
                );
              })()}
              <Kart no="" baslik="Blok bazında iş deneyimi">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[900px] text-left text-xs">
                    <thead><tr className="border-b border-line text-ink-500">{['Parsel / Blok', 'Yapı sahibi / Yapı müteahhidi', 'Sınıf', 'Alan m²', 'Birim Fiyat', 'Yİ-ÜFE', 'Kabul yöntemi', 'Kabul edilen', 'Durum'].map(h => <th key={h} className="px-1.5 py-2 font-semibold">{h}</th>)}</tr></thead>
                    {(() => {
                      // Kullanıcı isteği (11.12.2026): birden fazla parsel varsa bloklar parsel parsel ayrılır, her parselin ara toplamı ve en altta genel toplam
                      const pm = new Map();
                      ybSonucSirala(sonuc.allBlocks).forEach(r => { const k = YB.buildParcelKey(r.block); if (!pm.has(k)) pm.set(k, []); pm.get(k).push(r); });
                      const pl = [...pm.values()].sort((x, y) => { const e = q => `${q.block.il || ''}|${q.block.ilce || ''}|${q.block.ada || ''}/${q.block.parsel || ''}`; return e(x[0]).localeCompare(e(y[0]), 'tr', { numeric: true }); });
                      const cok = pl.length > 1, top = (bl, f) => bl.reduce((t, r) => t + (Number(f(r)) || 0), 0);
                      return pl.map((bl, pi) => { const f0 = bl[0].block, yer = [f0.il, f0.ilce, f0.mahalle].filter(Boolean).join(' / '), sayilan = bl.filter(r => r.regulatory.isEligible && r.regulatory.isWithin15Years && r.baseAcceptedTl > 0).length; return (
                    <tbody key={pi}>{cok && <tr className="border-b border-line bg-brand-soft"><td colSpan={9} className="px-1.5 py-2 text-sm font-bold text-brand-dark">Parsel {pi + 1}: {f0.ada || '—'} Ada / {f0.parsel || '—'} Parsel{yer && <span className="ml-2 text-xs font-normal text-ink-500">{yer}</span>}<span className="ml-2 text-xs font-normal text-ink-500">· {bl.length} blok</span></td></tr>}{bl.map(r => (
                      <tr key={r.block.id} className="border-b border-line/60 align-top">
                        <td className="px-1.5 py-1.5"><b>{r.block.blockName}</b><span className="block text-ink-500">{r.block.ada}/{r.block.parsel}</span></td>
                        <td className={`max-w-[14rem] px-1.5 py-1.5 ${ybSahipFarkli(r.block) ? 'bg-uyari-50' : ''}`}><span className="block"><span className="text-ink-500">Sahibi:</span> <b>{ybKimlik(r.block.yapiSahibi, r.block.yapiSahibiTc)}</b></span><span className="block"><span className="text-ink-500">Müteahhit:</span> <b>{ybKimlik(r.block.yapiMuteahhidi, r.block.yapiMuteahhidiTc)}</b></span>{ybSahipFarkli(r.block) && <span className="mt-0.5 block font-bold text-uyari-700">⚠ Farklı</span>}</td>
                        <td className="px-1.5 py-1.5">{r.block.buildingClass}</td>
                        <td className="num px-1.5 py-1.5">{fmt(r.block.areaM2)}</td>
                        <td className="num px-1.5 py-1.5">{r.tekYontem ? '—' : ybTL(r.method1.calculatedAmountTl)}</td>
                        <td className="num px-1.5 py-1.5">{ybTL(r.method2.calculatedAmountTl)}</td>
                        <td className="px-1.5 py-1.5">{r.method2.belgeTutariEsas ? 'Belge tutarı × Yİ-ÜFE' : r.acceptedMethod === 'method1' ? 'Birim Fiyat' : 'Yİ-ÜFE'}</td>
                        <td className="num px-1.5 py-1.5 font-semibold">{ybTL(r.acceptedAmountTl)}</td>
                        <td className="max-w-[18rem] px-1.5 py-1.5 text-ink-700">{r.utilityNote}{r.regulatory.disqualificationReason ? <span className="block text-red-700">{r.regulatory.disqualificationReason}</span> : null}{r.method2.warning ? <span className="block text-uyari-700">{r.method2.warning}</span> : null}{(() => { const c = r.method2.capAnalysis; return r.block.documentType !== 'is_bitirme' && c && c.clampStatus && c.clampStatus !== 'within_bounds' && c.appliedCoefficient != null && r.method2.escalationRatio != null ? <span className="block font-semibold text-uyari-700">{c.clampStatus === 'clamped_max_130' ? `⚠ Yİ-ÜFE ${YB.formatNumberTR(r.method2.escalationRatio, 4)} → 1,30 üst sınırı ${YB.formatNumberTR(c.appliedCoefficient, 4)} uygulandı` : r.yeniKural ? `⚠ Yİ-ÜFE ${YB.formatNumberTR(r.method2.escalationRatio, 4)} → 0,90 alt sınırı ${YB.formatNumberTR(c.appliedCoefficient, 4)} uygulandı` : `⚠ Yİ-ÜFE ${YB.formatNumberTR(r.method2.escalationRatio, 4)}, 0,90 alt sınırının (${YB.formatNumberTR(c.appliedCoefficient, 4)}) altında · alt sınır Birim Fiyat yöntemiyle karşılanıyor`}</span> : null; })()}</td>
                      </tr>))}{cok && <tr className="border-b-2 border-line bg-paper font-semibold">
                        <td className="px-1.5 py-2" colSpan={3}>{f0.ada || '—'}/{f0.parsel || '—'} parsel toplamı ({bl.length} blok)</td>
                        <td className="num px-1.5 py-2">{fmt(top(bl, r => r.block.areaM2))}</td>
                        <td className="num px-1.5 py-2">{bl.every(r => r.tekYontem) ? '—' : ybTL(top(bl, r => r.tekYontem ? 0 : r.method1.calculatedAmountTl))}</td>
                        <td className="num px-1.5 py-2">{ybTL(top(bl, r => r.method2.calculatedAmountTl))}</td>
                        <td className="px-1.5 py-2"></td>
                        <td className="num px-1.5 py-2">{ybTL(top(bl, r => r.acceptedAmountTl))}</td>
                        <td className="px-1.5 py-2 font-normal text-ink-700">{sayilan > 1 ? `Bu parseldeki ${sayilan} blok tek iş sayılır.` : sayilan === 1 ? 'Bu parselden 1 blok hesaba girer.' : 'Bu parselden hesaba giren blok yok.'}</td>
                      </tr>}</tbody>); }); })()}
                    {(() => { const bl = sonuc.allBlocks, top = f => bl.reduce((t, r) => t + (Number(f(r)) || 0), 0), pSay = new Set(bl.map(r => YB.buildParcelKey(r.block))).size; return (
                      <tfoot><tr className="border-t-2 border-ink bg-paper font-bold">
                        <td className="px-1.5 py-2" colSpan={3}>{pSay > 1 ? `Genel toplam (${pSay} parsel, ${bl.length} blok)` : `Toplam (${bl.length} blok)`}</td>
                        <td className="num px-1.5 py-2">{fmt(top(r => r.block.areaM2))}</td>
                        <td className="num px-1.5 py-2">{bl.every(r => r.tekYontem) ? '—' : ybTL(top(r => r.tekYontem ? 0 : r.method1.calculatedAmountTl))}</td>
                        <td className="num px-1.5 py-2">{ybTL(top(r => r.method2.calculatedAmountTl))}</td>
                        <td className="px-1.5 py-2"></td>
                        <td className="num px-1.5 py-2">{ybTL(top(r => r.acceptedAmountTl))}</td>
                        <td className="px-1.5 py-2 font-normal text-ink-700">Toplam iş deneyimi: {ybTL(sonuc.grandTotalExperienceTl)} · {ybToplamNotu(sonuc)}</td>
                      </tr></tfoot>); })()}
                  </table>
                </div>
              </Kart>
              <div className="grid gap-3 sm:grid-cols-3">
                <Metrik etiket="En büyük iş × 2" deger={ybMn(sonuc.portfolioMethod1Single2xTl)} alt={sonuc.maxSingle15YrItemLabel || '—'} vurgu={sonuc.winningPortfolioMethod === 'single_2x' ? 'text-emerald-700' : ''} />
                <Metrik etiket="Son 5 yıl toplamı (≤3×)" deger={ybMn(sonuc.portfolioMethod2FiveYear3xCapTl)} alt={`ham toplam ${ybMn(sonuc.rawLast5YrSumBaseTl)}`} vurgu={sonuc.winningPortfolioMethod === 'five_year_sum_3x' ? 'text-emerald-700' : ''} />
                <Metrik etiket="Geçerli / geçersiz blok" deger={`${sonuc.validBlocksCount} / ${sonuc.invalidOrExpiredBlocksCount}`} alt={`${sonuc.kmk634SeparatedCount} KMK 634 ayrışmış blok`} />
              </div>
              <Kart no="" baslik={`${sonuc.earnedTier.group} Grubu — ücretler ve alan sınırları`}>
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {[['YAMBİS ücreti', sonuc.earnedTier.fees2026.yambisTl], ['Grup tayin', sonuc.earnedTier.fees2026.groupAssignmentTl], ['Grup kayıt', sonuc.earnedTier.fees2026.groupRegistrationTl]].map(([a, v]) => <Metrik key={a} etiket={a} deger={ybTL(v)} alt="2026" />)}
                  {[['3-B', 'III-B'], ['3-C', 'III-C'], ['4-A', 'IV-A']].map(([k, a]) => <Metrik key={k} etiket={`En çok ${a} alanı`} deger={sonuc.earnedTier.maxAreaByClass[k] == null ? 'Sınırsız' : fmt(sonuc.earnedTier.maxAreaByClass[k]) + ' m²'} alt="azami" />)}
                </div>
              </Kart>
            </>
          )}
          </>}
        </div>
      )}

      {K.adim === 'ortak' && (
        <div className="space-y-5">
          <Kart no="" baslik={`Ortaklar (${K.ortaklar.length})`} sag={<button onClick={ortakEkle} className="inline-flex items-center gap-1 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark"><Ik n="plus" c="size-3.5" />Ortak ekle</button>}>
            <p className="text-xs text-ink-500">Tek ortak bırakırsanız tek müteahhit olarak hesaplanır. Ortak girişimde pilot ortak %60, özel ortak %10 deneyim eşiği arar.{sonuc ? ` Bu dosyadan kazanılan grup: ${sonuc.earnedTier.group}.` : ''}</p>
            {R.ayri && (() => {
              const eklenecek = R.liste.filter(x => x.key && x.s && x.s.earnedTier.group !== 'YOK' && !K.ortaklar.some(o => ybAdNorm(o.name) === ybAdNorm(x.ad)));
              return (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-uyari-400 bg-uyari-50 p-3">
                  <p className="text-xs text-ink-700"><b>Yüklenen evraklarda {R.liste.filter(x => x.key).length} müteahhit var:</b> {R.liste.filter(x => x.key).map(x => `${x.ad} (${x.s ? x.s.earnedTier.group : '—'})`).join(' · ')}</p>
                  <button type="button" disabled={!eklenecek.length} onClick={() => yaz({ ortaklar: [...K.ortaklar, ...eklenecek.map((x, i) => ({ id: 'jv-' + Date.now().toString(36) + i, name: x.ad, group: x.s.earnedTier.group, entityType: 'sirket', authCertNo: '' }))] })}
                    className="rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-white hover:bg-ink-700 disabled:opacity-40">{eklenecek.length ? 'Müteahhitleri ortak olarak ekle' : 'Hepsi ortak listesinde'}</button>
                </div>);
            })()}
            {K.ortaklar.length === 0 && <p className="text-sm text-ink-500">Henüz ortak yok.</p>}
            <div className="space-y-3">
              {K.ortaklar.map(o => (
                <div key={o.id} className="grid gap-3 rounded-xl border border-line p-3 sm:grid-cols-[2fr_1fr_1fr_1.2fr_1fr_auto] sm:items-end">
                  <YbAlan etiket="Ad / unvan"><input value={o.name} onChange={e => ortakYaz(o.id, { name: e.target.value })} className={ybGirdi} /></YbAlan>
                  <YbAlan etiket="Grup"><select value={o.group} onChange={e => ortakYaz(o.id, { group: e.target.value })} className={ybGirdi}>{YB_GRUPLAR.filter(g => g !== 'YOK').map(g => <option key={g}>{g}</option>)}</select></YbAlan>
                  <YbAlan etiket="Tür"><select value={o.entityType} onChange={e => ortakYaz(o.id, { entityType: e.target.value })} className={ybGirdi}><option value="sahis">Gerçek kişi</option><option value="sirket">Tüzel kişi</option></select></YbAlan>
                  <YbAlan etiket="Yetki belge no"><input value={o.authCertNo || ''} onChange={e => ortakYaz(o.id, { authCertNo: e.target.value })} className={ybGirdi} /></YbAlan>
                  <YbAlan etiket="Elle hisse (%)"><input type="number" min="0" max="100" disabled={K.payModu !== 'manual'} value={o.manualSharePercent || ''} onChange={e => ortakYaz(o.id, { manualSharePercent: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })} className={`${ybGirdi} disabled:opacity-50`} /></YbAlan>
                  <button onClick={() => yaz({ ortaklar: K.ortaklar.filter(x => x.id !== o.id), pilot: K.pilot === o.id ? null : K.pilot })} aria-label="Ortağı sil" className="rounded-lg border border-line p-2.5 text-ink-500 hover:bg-red-50 hover:text-red-600"><Ik n="trash" c="size-4" /></button>
                </div>
              ))}
            </div>
            {K.ortaklar.length > 1 && (
              <div className="grid gap-3 sm:grid-cols-2">
                <YbAlan etiket="Hisse dağılımı"><select value={K.payModu} onChange={e => yaz({ payModu: e.target.value })} className={ybGirdi}>{secenek(YB_PAY)}</select></YbAlan>
                <YbAlan etiket="Pilot ortak"><select value={K.pilot || ''} onChange={e => yaz({ pilot: e.target.value || null })} className={ybGirdi}><option value="">Otomatik (en uygun)</option>{K.ortaklar.map(o => <option key={o.id} value={o.id}>{o.name || o.group + ' Grubu ortak'}</option>)}</select></YbAlan>
              </div>
            )}
          </Kart>
          {ortakHata && <Uyari tip="red" baslik="Ortaklık hesaplanamadı">{ortakHata}</Uyari>}
          {ortak && (
            <>
              <section className="sheet rounded-2xl bg-ink p-6 text-white">
                <p className="text-[11px] uppercase tracking-wider text-ink-300">{ortak.isSingleContractor ? 'Tek müteahhit' : 'Ortak girişim grubu'}</p>
                <p className="num mt-1 text-4xl font-semibold text-amber-300">{ortak.earnedTier.group} Grubu</p>
                <p className="num mt-1 text-sm text-white/70">Azami iş tutarı: {ortak.maxJobAmountTl == null ? 'Sınırsız' : ybTL(ortak.maxJobAmountTl)}{ortak.stepsUpgradedOverPilot > 0 ? ` · pilota göre +${ortak.stepsUpgradedOverPilot} kademe` : ''}</p>
              </section>
              {maliyetGrup && <Uyari tip={grupSirasi(ortak.earnedTier.group) >= grupSirasi(maliyetGrup) ? 'amber' : 'red'} baslik="Hedef işle karşılaştırma">Hedef iş için gereken grup <b>{maliyetGrup}</b>; ortak girişimin grubu <b>{ortak.earnedTier.group}</b>.</Uyari>}
              <Uyari baslik="Sınırlayıcı etken">{ortak.limitingExplanation}</Uyari>
              {[ortak.pilotOptimizationWarning, ortak.manualShareWarning].filter(Boolean).map((m, i) => <Uyari key={i} baslik="Uyarı">{m}</Uyari>)}
              <Kart no="" baslik="Ortak bazında değerlendirme">
                <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-xs">
                  <thead><tr className="border-b border-line text-ink-500">{['Ortak', 'Grup', 'Rol', 'Hisse %', 'Etkin deneyim', 'Aranan eşik', 'Karşılama'].map(h => <th key={h} className="px-1.5 py-2 font-semibold">{h}</th>)}</tr></thead>
                  <tbody>{ortak.partners.map(p => (
                    <tr key={p.partner.id} className="border-b border-line/60">
                      <td className="px-1.5 py-1.5">{p.partner.name || '—'}</td><td className="px-1.5 py-1.5">{p.partner.group}</td><td className="px-1.5 py-1.5">{p.roleLabel}</td>
                      <td className="num px-1.5 py-1.5">{fmt(p.sharePercent)}</td><td className="num px-1.5 py-1.5">{ybMn(p.effectiveExperienceTl)}</td><td className="num px-1.5 py-1.5">{ybMn(p.requiredThresholdTl)}</td>
                      <td className="num px-1.5 py-1.5">{p.coverageRatio == null ? '—' : '%' + Math.round(p.coverageRatio * 100)}</td>
                    </tr>))}</tbody>
                </table></div>
              </Kart>
              {!ortak.isSingleContractor && <Kart no="" baslik="Ortak girişim cetveli · girilen müteahhitlere göre"><YbOrtakCetveli ortak={ortak} kazanilan={null} /></Kart>}
              <Kart no="" baslik="Yapı sınıfına göre azami alan">
                <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-xs">
                  <thead><tr className="border-b border-line text-ink-500">{['Sınıf', 'Tanım', 'Birim fiyat', 'Azami toplam alan', 'Pilot payı alanı'].map(h => <th key={h} className="px-1.5 py-2 font-semibold">{h}</th>)}</tr></thead>
                  <tbody>{ortak.buildingClassCapacities.map(c => (
                    <tr key={c.code} className="border-b border-line/60"><td className="px-1.5 py-1.5 font-semibold">{c.shortCode}</td><td className="max-w-[16rem] truncate px-1.5 py-1.5" title={c.description}>{c.groupTitle}</td>
                      <td className="num px-1.5 py-1.5">{ybTL(c.unitPrice2026)}</td><td className="num px-1.5 py-1.5">{c.maxTotalAreaM2 == null ? 'Sınırsız' : fmt(c.maxTotalAreaM2) + ' m²'}</td><td className="num px-1.5 py-1.5">{c.pilotShareAreaM2 == null ? '—' : fmt(c.pilotShareAreaM2) + ' m²'}</td></tr>))}</tbody>
                </table></div>
              </Kart>
              <div className="grid gap-3 sm:grid-cols-3">
                <Metrik etiket="Başvuruda peşin (iadesiz)" deger={ybTL(ortak.feesSummary2026.upfrontNonRefundableTotalTl)} alt="YAMBİS + grup tayin" />
                <Metrik etiket="Onay sonrası grup kayıt" deger={ybTL(ortak.feesSummary2026.postApprovalSmsRegistrationTl)} alt="SMS sonrası" />
                <Metrik etiket="Toplam ücret" deger={ybTL(ortak.feesSummary2026.grandTotalFeesTl)} alt="2026" />
              </div>
            </>
          )}
        </div>
      )}

      {K.adim === 'tablo' && (() => {
        const kazanilanG = sonuc ? sonuc.earnedTier.group : null;
        const th = 'sticky top-0 whitespace-nowrap bg-ink px-3 py-3 text-[11px] font-bold uppercase tracking-wider text-white';
        const td = 'px-3 py-2.5 text-sm';
        const rozet = g => <span className={`inline-flex min-w-[2.25rem] justify-center rounded-md px-2 py-1 text-sm font-extrabold ${g === kazanilanG ? 'bg-amber-500 text-white' : 'bg-brand-soft text-brand-dark'}`}>{g}</span>;
        return (
          <div className="space-y-6">
            <Kart no="" baslik="Müteahhitlik yeterlik tablosu · 2026">
              <p className="mb-3 text-xs text-ink-500">Her yetki belge grubunun gerektirdiği deneyim, üstlenebileceği azami iş tutarı ve ücretler.{kazanilanG ? ` Kazanılan grup (${kazanilanG}) vurgulanmıştır.` : ''}</p>
              <div className="max-h-[32rem] overflow-auto rounded-xl border border-line">
                <table className="w-full min-w-[820px] text-left">
                  <thead><tr>{['Grup', 'İş hacmi', 'Banka referans', 'Gereken deneyim', 'Azami iş', 'YAMBİS', 'Grup tayin', 'Grup kayıt'].map(h => <th key={h} className={th}>{h}</th>)}</tr></thead>
                  <tbody>{YB.getYeterlikTablosu(K.b.applicationDate).map((t, i) => (
                    <tr key={t.group} className={`border-b border-line/60 ${t.group === kazanilanG ? 'bg-uyari-100 outline outline-2 -outline-offset-2 outline-amber-500' : i % 2 ? 'bg-paper' : 'bg-white'}`}>
                      <td className={td}>{rozet(t.group)}</td>
                      <td className={`num ${td}`}>{t.businessVolumeTl == null ? '—' : ybMn(t.businessVolumeTl)}</td><td className={`num ${td}`}>{t.bankReferenceTl == null ? '—' : ybMn(t.bankReferenceTl)}</td>
                      <td className={`num ${td} font-semibold`}>{ybMn(t.requiredExperienceTl)}</td><td className={`num ${td} font-semibold`}>{t.maxJobAmountTl == null ? 'Sınırsız' : ybMn(t.maxJobAmountTl)}</td>
                      <td className={`num ${td}`}>{ybTL(t.fees2026.yambisTl)}</td><td className={`num ${td}`}>{ybTL(t.fees2026.groupAssignmentTl)}</td><td className={`num ${td}`}>{ybTL(t.fees2026.groupRegistrationTl)}</td>
                    </tr>))}</tbody>
                </table>
              </div>
            </Kart>

            <Kart no="" baslik="Ortak girişim cetveli · ortaklıkta bir üst gruba geçme"><YbOrtakCetveli ortak={ortak} kazanilan={kazanilanG} /></Kart>

            <Kart no="" baslik="2026 yapı yaklaşık birim maliyetleri">
              <div className="max-h-[32rem] overflow-auto rounded-xl border border-line">
                <table className="w-full min-w-[680px] text-left">
                  <thead><tr>{['Sınıf', 'Grup', 'Tanım', 'Birim maliyet (₺/m²)'].map((h, i) => <th key={h} className={`${th} ${i === 3 ? 'text-right' : ''}`}>{h}</th>)}</tr></thead>
                  <tbody>{YB.BUILDING_UNIT_PRICES_2026.map((x, i) => (
                    <tr key={x.code} className={`border-b border-line/60 align-top ${i % 2 ? 'bg-paper' : 'bg-white'}`}>
                      <td className={td}><span className="inline-flex rounded-md bg-brand-soft px-2 py-1 text-sm font-extrabold text-brand-dark">{x.shortCode}</span></td>
                      <td className={`${td} font-semibold`}>{x.groupTitle}</td><td className={`${td} text-ink-700`}>{x.description}</td>
                      <td className={`num ${td} text-right font-bold`}>{ybTL(x.unitPrice2026)}</td>
                    </tr>))}</tbody>
                </table>
              </div>
            </Kart>
            <p className="text-xs text-ink-500">Tutarlar kaynak uygulamadaki 2026 resmî tablolardan alınmıştır; başvurudan önce güncel mevzuatla doğrulayın.</p>
          </div>
        );
      })()}
      {diplomaGoster !== null && diplomaEvrak.length > 0 && ReactDOM.createPortal(<BelgeGoruntule liste={diplomaEvrak} bas={Math.min(diplomaGoster, diplomaEvrak.length - 1)} kapat={() => setDiplomaGoster(null)} />, document.body)}
      {evrakGoster !== null && evraklar.length > 0 && <BelgeGoruntule liste={evraklar} bas={Math.min(evrakGoster, evraklar.length - 1)} kapat={() => setEvrakGoster(null)} />}
      {tabloAcik && ReactDOM.createPortal(<YbYeterlilikSayfasi sonuc={sonuc} basvuru={K.b.applicationDate} kapat={() => setTabloAcik(false)} />, document.body)}
    </div>
  );
}


// Kullanıcı isteği (08.12.2026): "Müteahhitlik tablosunu aç" ayrı (tam) sayfada, ÇŞB il müdürlüklerinin yayımladığı 2026 yeterlilik tablosu düzeninde
const YB_ORTAKLIK_2026 = { A: ['B1', 'E1'], B: ['C', 'E1'], B1: ['C1', 'E1'], C: ['D', 'F'], C1: ['D1', 'F1'], D: ['D1', 'G'], D1: ['E', 'G1'], E: ['E1', 'G1'], E1: ['E1', 'H'], F: ['G', 'H'], F1: ['G', 'H'], G: ['G1', 'H'], G1: ['G1', 'H'], H: ['H', 'H'] };
const YB_ISGUCU_2026 = { A: [50, 8], B: [24, 6], B1: [18, 4], C: [12, 3], C1: [10, 3], D: [9, 2], D1: [8, 2], E: [6, 2], E1: [5, 2], F: [3, 1], F1: [3, 1], G: [1, 1], G1: [1, 1] };
const ybGrupTespit = tutar => {
  const T = YB.QUALIFICATION_TABLE_2026;
  let i = T.length - 1;
  for (let k = 0; k < T.length; k++) { if (tutar >= T[k].requiredExperienceTl) { i = k; break; } }
  const sonraki = i > 0 ? T[i - 1] : null;
  return { grup: T[i], sonraki, eksik: sonraki ? Math.max(0, sonraki.requiredExperienceTl - tutar) : 0 };
};
const ybTamYil = (bas, son) => {
  if (!bas || !son) return 0;
  const a = new Date(bas), b = new Date(son);
  if (isNaN(a) || isNaN(b) || b < a) return 0;
  let y = b.getFullYear() - a.getFullYear();
  if (b.getMonth() < a.getMonth() || (b.getMonth() === a.getMonth() && b.getDate() < a.getDate())) y -= 1;
  return Math.max(0, y);
};
function YbSonucUst({ etiket, ad, grupBilgi, tutar, alt }) {
  const { grup, sonraki, eksik } = grupBilgi;
  const oran = sonraki ? Math.min(100, Math.max(0, ((tutar - grup.requiredExperienceTl) / Math.max(1, sonraki.requiredExperienceTl - grup.requiredExperienceTl)) * 100)) : 100;
  return (
    <section className="sheet rounded-2xl bg-ink p-6 text-white">
      <p className="text-[11px] uppercase tracking-wider text-ink-300">{etiket}</p>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="num text-4xl font-semibold text-amber-300">{tutar > 0 ? `${grup.group} Grubu` : '—'}</p>
        {ad && <p className="text-2xl font-extrabold text-white">{ad}</p>}
      </div>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-base font-semibold text-white/80">Toplam iş deneyimi</span>
        <span className="num text-3xl font-extrabold text-white">{ybTL(tutar)}</span>
        {alt && <span className="text-base font-semibold text-white/70">· {alt}</span>}
      </div>
      {tutar > 0 && sonraki && (
        <div className="mt-4">
          <div className="h-3.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-amber-400" style={{ width: `${oran}%` }} /></div>
          <p className="num mt-2 text-lg font-bold text-white/90">{sonraki.group} Grubu için %{Math.round(oran)} · eksik {ybTL(eksik)}</p>
        </div>
      )}
    </section>
  );
}
function YbSartListesi({ baslik, maddeler }) {
  return (
    <Kart no="" baslik={baslik}>
      <ul className="space-y-2 text-sm text-ink-800">
        {maddeler.map(([m, k], i) => (
          <li key={i} className="flex gap-2"><span className="mt-1 size-1.5 shrink-0 rounded-full bg-ink-400" /><span>{m}{k && <span className="ml-1 text-xs font-semibold text-ink-500">({k})</span>}</span></li>
        ))}
      </ul>
    </Kart>
  );
}
const ybSefAnahtar = b => ybNo(b.santiyeSefiTc) || ybAdNorm(b.santiyeSefi);
const ybTcGecerli = t => {
  const n = ybNo(t); if (n.length !== 11 || n[0] === '0') return false;
  const d = [...n].map(Number);
  return ((d[0] + d[2] + d[4] + d[6] + d[8]) * 7 - (d[1] + d[3] + d[5] + d[7])) % 10 === d[9] && d.slice(0, 10).reduce((x, y) => x + y, 0) % 10 === d[10];
};
// Aynı kişi: T.C., oda sicil no ya da adı aynı olan iskanlar tek şefte birleşir (bir iskanda T.C. bir rakam yanlış okunsa da ayrılmaz)
const ybSefGruplari = bloklar => {
  const bl = ybBlokSirala(bloklar), ana = bl.map((_, i) => i);
  const bul = i => (ana[i] === i ? i : (ana[i] = bul(ana[i])));
  const birlestir = (i, j) => { ana[bul(i)] = bul(j); };
  const ilk = new Map();
  bl.forEach((b, i) => {
    [['t', ybNo(b.santiyeSefiTc)], ['s', ybNo(b.santiyeSefiSicil)], ['a', ybAdNorm(b.santiyeSefi)]].forEach(([tur, v]) => {
      if (!v) return; const k = tur + v;
      if (ilk.has(k)) birlestir(i, ilk.get(k)); else ilk.set(k, i);
    });
  });
  const m = new Map();
  bl.forEach((b, i) => {
    const kim = ybSefAnahtar(b) || ybNo(b.santiyeSefiSicil);
    const r = kim ? 'g' + bul(i) : '';
    if (!m.has(r)) m.set(r, { key: '', ad: r ? '' : 'Şantiye şefi okunmadı', tc: '', tcler: [], unvan: '', sicil: '', bloklar: [] });
    const g = m.get(r); g.bloklar.push(b);
    if (!r) return;
    if (!g.ad && b.santiyeSefi) g.ad = b.santiyeSefi;
    const t = ybNo(b.santiyeSefiTc); if (t && !g.tcler.includes(t)) g.tcler.push(t);
    if (!g.unvan && b.santiyeSefiUnvan) g.unvan = b.santiyeSefiUnvan;
    if (!g.sicil && b.santiyeSefiSicil) g.sicil = b.santiyeSefiSicil;
  });
  return [...m.values()].map(g => {
    if (g.bloklar.length && (g.ad || g.tcler.length || g.sicil)) {
      g.tc = g.tcler.find(ybTcGecerli) || g.tcler[0] || '';
      g.key = g.tc || ybAdNorm(g.ad) || ('s' + ybNo(g.sicil));
      if (!g.ad) g.ad = '—';
    }
    return g;
  }).sort((x, y) => (!x.key) - (!y.key) || y.bloklar.length - x.bloklar.length || x.ad.localeCompare(y.ad, 'tr'));
};
const ybSefMeslekUygun = u => { const n = String(u || '').toLocaleUpperCase('tr-TR'); return !n || /MİMAR|INŞAAT|İNŞAAT|INSAAT/.test(n); };
function YbSantiyeSefi({ K, yaz, donem, oku, okunuyor, okuHata }) {
  const haric = K.santiyeHaric || [];
  const gruplar = ybSefGruplari(K.blocks);
  const secG = gruplar.find(g => g.key === K.santiyeSef) || gruplar.find(g => K.santiyeSef && g.key && (g.tcler.includes(K.santiyeSef) || ybAdNorm(g.ad) === K.santiyeSef)) || gruplar.find(g => g.key) || gruplar[0] || null;
  const tumu = secG ? secG.bloklar : [];
  const secili = tumu.filter(b => !haric.includes(b.id));
  let r = null, hata = '';
  try { if (secili.length) r = YB.evaluatePortfolioAndDetermineClass(ybHesapBloklari(secili), { ...K.b, currentPeriodKey: donem, profession: 'yok', diplomaYears: 0 }); }
  catch (e) { hata = (e && e.message) || 'Hesaplanamadı.'; }
  const belgeTl = r ? r.blocksTotalAcceptedTl : 0;
  const santiyeTl = Math.round(belgeTl / 5 * 100) / 100;
  const gb = ybGrupTespit(santiyeTl);
  const degistir = (id, dahil) => yaz({ santiyeHaric: dahil ? haric.filter(x => x !== id) : [...haric, id] });
  const okunmayan = K.blocks.filter(b => !ybSefAnahtar(b));
  const adSatiri = secG && secG.key ? `${secG.ad}${secG.unvan ? ` · ${secG.unvan}` : ''}` : '';
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-ink-900">İskanlardan okunan şantiye şefleri</p>
          <button type="button" disabled={okunuyor} onClick={() => oku(true)} className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink-700 hover:bg-paper disabled:opacity-60">{okunuyor ? 'İskanlar okunuyor…' : 'İskanlardan yeniden oku'}</button>
        </div>
        {okuHata && <p className="mt-2 text-xs font-semibold text-red-700">{okuHata}</p>}
        {gruplar.length === 0 ? <p className="mt-2 text-sm text-ink-500">“Başvuru ve Bloklar” sekmesinden iskan yükleyin.</p> : (
          <div role="tablist" aria-label="Şantiye şefi seç" className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {gruplar.map(g => {
              const sec = secG && g.key === secG.key;
              return (
                <button key={g.key || 'yok'} type="button" role="tab" aria-selected={sec} onClick={() => yaz({ santiyeSef: g.key })}
                  className={`rounded-xl border-2 p-3 text-left transition ${sec ? 'border-ink bg-ink text-white shadow-md' : 'border-line bg-white text-ink-900 hover:border-ink'} ${g.key ? '' : 'border-dashed'}`}>
                  <span className={`block text-sm font-extrabold ${sec ? 'text-amber-300' : ''} ${g.key ? '' : 'italic'}`}>{sec ? '● ' : ''}{g.ad}</span>
                  <span className={`num block text-[11px] ${sec ? 'text-white/70' : 'text-ink-500'}`}>{[g.unvan, g.tc && `T.C. ${g.tc}`, g.sicil && `sicil ${g.sicil}`].filter(Boolean).join(' · ') || (g.key ? 'unvan okunmadı' : 'blok formundan elle girin')}</span>
                  <span className={`mt-1 block text-xs font-semibold ${sec ? 'text-white/90' : 'text-ink-700'}`}>{g.bloklar.length} blok: {g.bloklar.map(b => `${b.blockName} (${b.ada || '—'}/${b.parsel || '—'})`).join(', ')}</span>
                </button>);
            })}
          </div>
        )}
        {gruplar.filter(g => g.tcler.length > 1).map(g => <p key={'tc' + g.key} className="mt-2 text-xs font-semibold text-uyari-800">⚠ {g.ad} için iskanlarda farklı T.C. okundu: {g.tcler.map(t => `${t}${ybTcGecerli(t) ? ' (geçerli)' : ' (geçersiz, okuma hatası)'}`).join(', ')}. Ad ve oda sicil no aynı olduğu için tek kişi sayıldı; geçerli T.C. {g.tc} kullanıldı.</p>)}
        {okunmayan.length > 0 && !okunuyor && <p className="mt-2 text-xs text-uyari-800">{okunmayan.length} blokta şantiye şefi okunamadı. “Başvuru ve Bloklar”da bloğu açıp “Şantiye şefi (iskan)” alanını doldurabilirsiniz.</p>}
      </section>
      <YbSonucUst etiket="Şantiye şefliği ile ulaşılan yetki belge grubu" ad={adSatiri} grupBilgi={gb} tutar={santiyeTl} alt="iskanlardaki yapıların iş deneyiminin 1/5'i (%20)" />
      {secG && secG.key && !ybSefMeslekUygun(secG.unvan) && <Uyari tip="red" baslik="Meslek uygun değil">İskanda şantiye şefinin unvanı “{secG.unvan}” yazıyor. Şantiye şefliği belgesiyle iş deneyimi için mimar ya da inşaat mühendisi olmak gerekir.</Uyari>}
      {secG && !secG.key && <Uyari tip="amber" baslik="Şantiye şefi belli değil">Bu bloklarda iskanda şantiye şefi okunamadı. Hesap yalnızca bilgi içindir; şefin adını blok formuna girin.</Uyari>}
      {hata && <Uyari tip="red" baslik="Hesaplanamadı">{hata}</Uyari>}
      <Kart no="" baslik="Hesap nasıl yapılıyor?">
        <div className="grid gap-3 sm:grid-cols-3">
          <Metrik etiket="Şefin iskanlarındaki yapıların iş deneyimi" deger={ybTL(belgeTl)} alt={r ? (r.winningPortfolioMethod === 'single_2x' ? 'en büyük iş × 2' : 'son 5 yıl toplamı (en büyük işin 3 katına kadar)') : 'blok yok'} />
          <Metrik etiket="Değerlendirme oranı" deger="1/5 · %20" alt="YİİUY 48/6-b" />
          <Metrik etiket="Şantiye şefliği iş deneyimi" deger={ybTL(santiyeTl)} alt={`${ybTL(belgeTl)} × 0,20`} vurgu="text-emerald-700" />
        </div>
        <p className="text-xs leading-relaxed text-ink-600">Yalnızca iskanında bu kişinin şantiye şefi olarak yazdığı bloklar hesaba girer. Yapı Müteahhitleri Yönetmeliği 13/2-a iş yönetme belgelerini iş deneyimi sayar. Tutarın nasıl değerlendirileceği yönetmelikte yazmadığı için 28. madde 4734 sayılı Kanun mevzuatına gönderir. Yapım İşleri İhaleleri Uygulama Yönetmeliği 48/6-b'ye göre şantiye şefliği gibi iş yönetme ve iş denetleme faaliyetleriyle alınan belge tutarları <b>beşte bir oranında</b> dikkate alınır. Yapıların iş deneyimi müteahhit hesabıyla aynı yolla (Birim Fiyat ve Yİ-ÜFE yöntemleri, 16/2'deki en büyük iş × 2 ya da son 5 yıl toplamı) bulunur, sonra 1/5'i alınır.</p>
      </Kart>
      <Kart no="" baslik={`${secG && secG.key ? secG.ad + ' adına' : 'Şefi belli olmayan'} bloklar (${secili.length} / ${tumu.length})`}>
        {tumu.length === 0 ? <p className="text-sm text-ink-500">Blok yok.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead><tr className="border-b border-line text-ink-500">{['Hesaba kat', 'Parsel / Blok', 'İskandaki şantiye şefi', 'Yapı müteahhidi', 'Sınıf', 'Kabul edilen iş deneyimi', '1/5 (%20)', 'Durum'].map(h => <th key={h} className="px-1.5 py-2 font-semibold">{h}</th>)}</tr></thead>
              <tbody>{tumu.map(b => {
                const dahil = !haric.includes(b.id);
                const e = r && dahil ? r.allBlocks.find(x => x.block.id === b.id) : null;
                return (
                  <tr key={b.id} className={`border-b border-line/60 align-top ${dahil ? '' : 'opacity-50'}`}>
                    <td className="px-1.5 py-1.5"><input type="checkbox" checked={dahil} onChange={ev => degistir(b.id, ev.target.checked)} aria-label={`${b.blockName} hesaba kat`} /></td>
                    <td className="px-1.5 py-1.5"><b>{b.blockName}</b><span className="block text-ink-500">{b.ada}/{b.parsel}</span></td>
                    <td className="px-1.5 py-1.5"><b>{b.santiyeSefi || '—'}</b>{(b.santiyeSefiUnvan || b.santiyeSefiTc) && <span className="block text-ink-500">{[b.santiyeSefiUnvan, b.santiyeSefiTc && `T.C. ${b.santiyeSefiTc}`].filter(Boolean).join(' · ')}</span>}{b.santiyeSefiTc && !ybTcGecerli(b.santiyeSefiTc) && <span className="block font-semibold text-uyari-700">⚠ T.C. geçersiz, iskanda kontrol edin</span>}</td>
                    <td className="px-1.5 py-1.5">{ybKimlik(b.yapiMuteahhidi, b.yapiMuteahhidiTc)}</td>
                    <td className="px-1.5 py-1.5">{b.buildingClass}</td>
                    <td className="num px-1.5 py-1.5">{e ? ybTL(e.acceptedAmountTl) : '—'}</td>
                    <td className="num px-1.5 py-1.5 font-semibold">{e ? ybTL(e.acceptedAmountTl / 5) : '—'}</td>
                    <td className="max-w-[16rem] px-1.5 py-1.5 text-ink-700">{!dahil ? 'Hesaba katılmadı' : e ? (e.regulatory.disqualificationReason || (e.regulatory.isWithin15Years ? 'Hesaba katıldı' : '15 yılı geçtiği için katılmadı')) : ''}</td>
                  </tr>);
              })}</tbody>
            </table>
          </div>
        )}
        <p className="text-xs text-ink-500">Blok başına 1/5 yalnızca bilgi içindir; toplam, seçili blokların 16/2'ye göre bulunan iş deneyiminin 1/5'idir.</p>
      </Kart>
      <YbSartListesi baslik="Şantiye şefliği belgesi için aranan şartlar" maddeler={[
        ['Mimar veya inşaat mühendisi olmak ve iskanda şantiye şefi olarak yazılı olmak', 'Yönetmelik 6/4'],
        ['Şantiye şefliğinin ŞANTİYE-M kayıtlarında ve yapı ruhsatında görünmesi, şantiye şefliği taahhütnamesinin olması', 'Yönetmelik 4/1-g'],
        ['İş yönetme belgesinde işin ilk sözleşme bedelinin en az %80\'i oranında fiilen görev yapılmış olması', 'YİİUY 47/4-b'],
        ['İşin yapı kullanma izin belgesi (iskan) almış ya da iş bitirme belgesiyle bitmiş olması', 'Yönetmelik 16/5'],
        ['Belgenin son 15 yıl içinde alınmış olması; son 5 yıl toplamında en büyük işin 3 katından fazlası sayılmaz', 'Yönetmelik 16/2'],
        ['Belge tutarı beşte bir (1/5) oranında değerlendirilir', 'YİİUY 48/6-b, Yönetmelik 28'],
      ]} />
    </div>
  );
}
function YbDiploma({ K, bYaz, belgeVar, belgeTl, evrak = [], yukle, sil, okunuyor, okuHata, goster }) {
  const m = K.b.mezuniyetTarihi || '';
  const yilOto = m ? ybTamYil(m, K.b.applicationDate) : null;
  const yeni = YB.yeniKuralMi(K.b.applicationDate);
  const d = YB.evaluateDiplomaExperience({ profession: K.b.profession, applicantEntityType: K.b.applicantEntityType, company51FiveYears: K.b.company51FiveYears, diplomaYears: K.b.diplomaYears, diplomaRateBasis: K.b.diplomaRateBasis, applicationDate: K.b.applicationDate, hasValidConstructionExperienceDoc: belgeVar });
  const gb = ybGrupTespit(d.calculatedAmountTl);
  const meslekAd = (YB_MESLEK.find(x => x[0] === K.b.profession) || [])[1];
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border-2 border-dashed border-ink-300 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-ink-900">Diploma yükle</p>
            <p className="text-xs text-ink-500">Diploma, geçici mezuniyet belgesi ya da e-Devlet YÖK mezun belgesi (PDF ya da fotoğraf). Yüklenince ad soyad, T.C., bölüm ve mezuniyet tarihi belgeden okunur.</p>
          </div>
          <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-extrabold text-white hover:bg-ink-800 ${okunuyor ? 'pointer-events-none opacity-60' : ''}`}>
            <Ik n="upload" c="size-4" />{okunuyor ? 'Diploma okunuyor…' : 'Diploma yükle'}
            <input type="file" accept=".pdf,image/*" className="sr-only" onChange={e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) yukle(f); }} />
          </label>
        </div>
        {okuHata && <p className="mt-2 text-xs font-semibold text-uyari-800">{okuHata}</p>}
        {evrak.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {evrak.map((d, i) => (
              <li key={d.id} className={`flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2 text-xs ${K.b.diplomaEvrakId === d.id ? 'border-ink bg-paper' : 'border-line'}`}>
                <Ik n="file" c="size-4" /><span className="min-w-0 flex-1 truncate font-semibold text-ink-900">{d.ad}</span>
                {K.b.diplomaEvrakId === d.id && <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">bilgiler buradan</span>}
                <button type="button" onClick={() => goster(i)} className="rounded-md border border-line px-2 py-1 font-semibold hover:bg-white">Aç</button>
                <button type="button" disabled={okunuyor} onClick={() => yukle(d.blob instanceof File ? d.blob : new File([d.blob], d.ad, { type: d.tip || '' }), d)} className="rounded-md border border-line px-2 py-1 font-semibold hover:bg-white disabled:opacity-60">Yeniden oku</button>
                <button type="button" onClick={() => sil(d.id)} className="rounded-md border border-red-200 px-2 py-1 font-semibold text-red-700 hover:bg-red-50">Sil</button>
              </li>))}
          </ul>
        )}
      </section>
      <YbSonucUst etiket="Diploma ile ulaşılan yetki belge grubu" ad={[K.b.diplomaSahibi, (YB_MESLEK.find(x => x[0] === K.b.profession && x[0] !== 'yok') || [])[1]].filter(Boolean).join(' · ')} grupBilgi={gb} tutar={d.calculatedAmountTl} alt={d.isEligible ? `${d.effectiveYears} yıl × ${ybTL(d.annualRateTl)}` : (d.disqualificationReason || 'meslek ve diploma yılı girin')} />
      {d.disqualificationReason && <Uyari tip="red" baslik="Diploma kullanılamıyor">{d.disqualificationReason}</Uyari>}
      <Kart no="" baslik="Diploma bilgileri">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <YbAlan etiket="Diploma sahibi (ad soyad)" cls="sm:col-span-2"><input value={K.b.diplomaSahibi || ''} onChange={e => bYaz({ diplomaSahibi: e.target.value })} className={ybGirdi} placeholder="Diplomadaki ad soyad" /></YbAlan>
          <YbAlan etiket="T.C. kimlik no"><input inputMode="numeric" value={K.b.diplomaTc || ''} onChange={e => bYaz({ diplomaTc: ybNo(e.target.value).slice(0, 11) })} className={`${ybGirdi}${K.b.diplomaTc && !ybTcGecerli(K.b.diplomaTc) ? ' !border-uyari-500 !bg-uyari-50' : ''}`} /></YbAlan>
          <YbAlan etiket="Diploma no"><input value={K.b.diplomaNo || ''} onChange={e => bYaz({ diplomaNo: e.target.value })} className={ybGirdi} /></YbAlan>
          <YbAlan etiket="Üniversite" cls="sm:col-span-2"><input value={K.b.diplomaUniversite || ''} onChange={e => bYaz({ diplomaUniversite: e.target.value })} className={ybGirdi} /></YbAlan>
          <YbAlan etiket="Bölüm"><input value={K.b.diplomaBolum || ''} onChange={e => bYaz({ diplomaBolum: e.target.value })} className={ybGirdi} placeholder="Mimarlık / İnşaat Mühendisliği" /></YbAlan>
          <YbAlan etiket="Meslek"><select value={K.b.profession} onChange={e => bYaz({ profession: e.target.value })} className={ybGirdi}>{YB_MESLEK.map(([v, a]) => <option key={v} value={v}>{a}</option>)}</select></YbAlan>
          <YbAlan etiket="Mezuniyet tarihi"><input type="date" value={m} onChange={e => { const v = e.target.value; bYaz(v ? { mezuniyetTarihi: v, diplomaYears: ybTamYil(v, K.b.applicationDate) } : { mezuniyetTarihi: '' }); }} className={ybGirdi} /></YbAlan>
          <YbAlan etiket="Mezuniyetten sonra geçen tam yıl"><input type="number" min="0" max="50" value={K.b.diplomaYears || ''} disabled={!!m} onChange={e => bYaz({ diplomaYears: Math.max(0, Math.min(50, Math.floor(Number(e.target.value) || 0))) })} className={`${ybGirdi} disabled:bg-paper`} /></YbAlan>
          <YbAlan etiket="Başvuran"><select value={K.b.applicantEntityType} onChange={e => bYaz({ applicantEntityType: e.target.value })} className={ybGirdi}><option value="sahis">Gerçek kişi</option><option value="sirket">Tüzel kişi (şirket)</option></select></YbAlan>
          {K.b.applicantEntityType === 'sirket' && <label className="flex items-end gap-2 pb-2 text-xs font-semibold text-ink-700 sm:col-span-2"><input type="checkbox" checked={K.b.company51FiveYears} onChange={e => bYaz({ company51FiveYears: e.target.checked })} />Diploma sahibi en az 5 yıldır şirketin %51 veya daha fazla hissesine sahip</label>}
        </div>
        {m && <p className="text-xs text-ink-500">Mezuniyet {m.split('-').reverse().join('.')} ile başvuru tarihi {String(K.b.applicationDate || '').split('-').reverse().join('.')} arasında {yilOto} tam yıl var. Yıl sayısı mezuniyet tarihinden kendiliğinden bulunuyor.</p>}
      </Kart>
      <Kart no="" baslik="Hesap nasıl yapılıyor?">
        <div className="grid gap-3 sm:grid-cols-4">
          <Metrik etiket="Yıllık diploma bedeli (2026)" deger={ybTL(yeni ? YB.DIPLOMA_YILLIK_DENEYIM_YENI : YB.DIPLOMA_YILLIK_DENEYIM_2026)} alt={yeni ? 'yapı sınır bedelinin %1\'i' : 'III-IV. sınıf ortalama birim maliyet × 250'} />
          <Metrik etiket="Hesaba giren yıl" deger={`${d.effectiveYears} yıl`} alt={d.cappedAt15DueToNoConstructionDoc ? `${d.rawYears} yıl var, 15 yılla sınırlandı` : d.unlockedOver15ByConstructionDoc ? '15 yıl üstü, yapım belgesiyle açıldı' : 'mezuniyetten sonra'} />
          <Metrik etiket="Diploma iş deneyimi" deger={ybTL(d.calculatedAmountTl)} alt={`${d.effectiveYears} × ${ybTL(d.annualRateTl)}`} vurgu="text-emerald-700" />
          <Metrik etiket="İş deneyim belgeleriniz" deger={ybTL(belgeTl)} alt={d.calculatedAmountTl > belgeTl ? 'diploma daha yüksek, müteahhit sonucunda diploma esas' : 'belgeler daha yüksek, müteahhit sonucunda belgeler esas'} />
        </div>
        <p className="text-xs leading-relaxed text-ink-600">{yeni ? <>Yönetmelik 13/2-g'ye göre (RG 19.12.2026/33465) her yıl için yapı sınır bedelinin <b>%1'i</b> hesaplanır (2026 bedeliyle 12.382.500 TL).</> : <>Yönetmelik 4/1-k'ye göre yapı sınır bedeli diploma için III. ve IV. sınıf yapıların yaklaşık birim maliyet ortalamasının <b>250 katı</b>dır (2026: 6.879.166,67 TL).</>} Bu tutar mezuniyetten sonra geçen her yıl için yazılır. 16/2'ye göre bu tutara Yİ-ÜFE ya da başka bir artırım uygulanmaz. Diploma tutarı iş deneyim belgeleriyle toplanmaz, ikisinden büyük olan kullanılır. 15 yıldan uzun süre ancak son 15 yıl içinde alınmış bir yapım işi deneyim belgesi varsa hesaba girer.</p>
      </Kart>
      <YbSartListesi baslik="Diploma ile başvuruda istenenler" maddeler={[
        ['Yalnızca mimar ve inşaat mühendisi diplomaları kullanılabilir (iki bölüm benzer iş grubunda denk sayılır)', 'Yönetmelik 13/2-a'],
        ['Diploma ya da geçici mezuniyet belgesi; mezuniyet tarihi bu belgeden alınır (e-Devlet YÖK mezun belgesi de olur)', ''],
        ['Meslek odası kayıt belgesi (İnşaat Mühendisleri Odası / Mimarlar Odası)', ''],
        ['Şirket adına kullanılacaksa diploma sahibinin şirketin en az 5 yıldır %51 veya daha fazla hissesine sahip olması, bunu gösteren ortaklık durum belgesi', 'YİİUY 47/7, Yönetmelik 13/2-ç ve 28'],
        ['Şirket adına kullanılan diploma, belge grubu geçerlik süresi sonuna kadar başka bir kişiye kullandırılamaz; hisse oranı bu süre boyunca korunur', 'Yönetmelik 13/2-d, 13/2-e'],
        ['Mezuniyetten sonra 15 yıldan fazla süre geçtiyse fazlası için son 15 yılda alınmış en az bir yapım işi iş deneyim belgesi', 'YİİUY, Yönetmelik 28'],
        ['Diploma tutarına Yİ-ÜFE güncellemesi ya da artırım uygulanmaz', 'Yönetmelik 16/2'],
      ]} />
      <p className="text-xs text-ink-500">Diploma sahibi: <b>{meslekAd || '—'}</b>. Diploma oran esası: {yeni ? 'yapı sınır bedeli × %1 (12.382.500 TL)' : K.b.diplomaRateBasis === '2024' ? '2024 (5.668.750 TL)' : '2026 (6.879.166,67 TL)'}.</p>
    </div>
  );
}
function YbYeterlilikSayfasi({ sonuc, basvuru, kapat }) {
  const yeni = YB.yeniKuralMi(basvuru);
  const tl = v => (v == null ? '—' : '₺' + Number(v).toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }));
  const kaz = sonuc ? sonuc.earnedTier.group : null, son = sonuc && sonuc.nextTier ? sonuc.nextTier.group : null;
  const th = 'border border-ozalit-300/40 px-2 py-2 text-[11px] font-bold leading-tight';
  const td = 'num border border-line px-2 py-2.5 text-right text-[13px]';
  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-paper" role="dialog" aria-modal="true" aria-label="Müteahhitlik yeterlilik tablosu 2026">
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 bg-ozalit px-4 py-3 text-white shadow-md sm:px-8">
        <button type="button" onClick={kapat} autoFocus className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-sm font-semibold hover:bg-white/20" aria-label="Geri">← Geri</button>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-ozalit-100/80">Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü · 03.02.2026</p>
          <h2 className="text-xl font-extrabold tracking-wide">Müteahhit Yeterlilik Sistemi 2026 · Yetki Belge Grupları Tablosu</h2>
        </div>
        {kaz && <span className="rounded-lg bg-baret px-3 py-1.5 text-sm font-extrabold text-ozalit-900">Kazanılan grup: {kaz}</span>}
      </div>
      <div className="mx-auto max-w-[1600px] space-y-4 p-4 sm:p-8">
        <YbKuralNotu t={basvuru} />
        <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
          <table className="w-full min-w-[1400px] border-collapse text-left">
            <thead className="bg-ozalit text-white">
              <tr>
                <th rowSpan={3} className={th + ' text-center text-sm'}>Yetki Belge Grubu</th>
                <th colSpan={2} className={th + ' text-center'}>İş Ortaklığı</th>
                <th colSpan={5} className={th + ' text-center'}>Ekonomik ve Mali Yeterlilikler</th>
                <th colSpan={yeni ? 1 : 3} className={th + ' text-center'}>Mesleki ve Teknik Yeterlilikler</th>
                <th rowSpan={3} className={th + ' text-center'}>Üstlenebilecek Azami İş Tutarı (Yaklaşık Maliyet)</th>
                <th colSpan={4} className={th + ' text-center'}>Tek Parselde Azami Alan (m²)</th>
                <th colSpan={3} className={th + ' text-center'}>Döner Sermaye Ücretleri</th>
              </tr>
              <tr>
                <th rowSpan={2} className={th + ' text-center'}>Pilot Ortak (%60)</th>
                <th rowSpan={2} className={th + ' text-center'}>Diğer Ortak (en az %10)</th>
                <th colSpan={3} className={th + ' text-center'}>Bilanço Rasyoları</th>
                <th colSpan={2} className={th + ' text-center'}>Asgari İş Hacmi (Ciro)</th>
                <th rowSpan={2} className={th + ' text-center'}>Asgari İş Deneyim Tutarı</th>
                {!yeni && <th rowSpan={2} className={th + ' text-center'}>MYK İş Gücü (kişi)</th>}
                {!yeni && <th rowSpan={2} className={th + ' text-center'}>Teknik İş Gücü (kişi)</th>}
                {['III-B', 'III-C', 'IV-A', 'IV-C'].map(k => <th key={k} rowSpan={2} className={th + ' text-center'}>{k}</th>)}
                <th rowSpan={2} className={th + ' text-center'}>Grup Tayini</th>
                <th rowSpan={2} className={th + ' text-center'}>Grup Kayıt</th>
                <th rowSpan={2} className={th + ' text-center'}>YAMBİS Numara</th>
              </tr>
              <tr>
                <th className={th + ' text-center'}>Cari Oran</th>
                <th className={th + ' text-center'}>Özkaynak Oranı</th>
                <th className={th + ' text-center'}>Borç Oranı</th>
                <th className={th + ' text-center'}>Toplam</th>
                <th className={th + ' text-center'}>Yapım İşleri</th>
              </tr>
            </thead>
            <tbody>{YB.getYeterlikTablosu(basvuru).map(t => {
              const k = t.group === kaz, n = t.group === son, o = YB_ORTAKLIK_2026[t.group] || ['—', '—'], ig = YB_ISGUCU_2026[t.group];
              const mali = t.businessVolumeTl != null;
              return (
                <tr key={t.group} className={k ? 'bg-baret/25 font-bold' : n ? 'bg-brand-soft' : 'even:bg-paper/60'}>
                  <td className={'border border-line px-2 py-2.5 text-center text-base font-extrabold ' + (k ? 'bg-baret text-ozalit-900' : 'text-ozalit')}>{t.group}{k && <span className="block text-[10px] font-bold">kazanılan</span>}{n && <span className="block text-[10px] font-semibold text-brand">sonraki</span>}</td>
                  <td className="border border-line px-2 py-2.5 text-center font-semibold">{o[0]}</td>
                  <td className="border border-line px-2 py-2.5 text-center font-semibold">{o[1]}</td>
                  <td className="num border border-line px-2 py-2.5 text-center">{mali ? '> 0,75' : '—'}</td>
                  <td className="num border border-line px-2 py-2.5 text-center">{mali ? '> 0,15' : '—'}</td>
                  <td className="num border border-line px-2 py-2.5 text-center">{mali ? '< 0,75' : '—'}</td>
                  <td className={td}>{mali ? tl(t.businessVolumeTl) : '—'}</td>
                  <td className={td}>{mali ? tl(Math.round(t.businessVolumeTl * 0.8)) : '—'}</td>
                  <td className={td}>{t.requiredExperienceTl ? <>{tl(t.requiredExperienceTl)}<span className="block text-[10px] text-ink-500">yapı sınır bedelinin {t.boundaryRatioLabel.toLocaleLowerCase('tr')}</span></> : '—'}</td>
                  {!yeni && <td className="num border border-line px-2 py-2.5 text-center">{ig ? ig[0] : '—'}</td>}
                  {!yeni && <td className="num border border-line px-2 py-2.5 text-center">{ig ? ig[1] : '—'}</td>}
                  <td className={td + ' font-semibold'}>{t.maxJobAmountTl == null ? 'SINIRSIZ' : <>{tl(t.maxJobAmountTl)}<span className="block text-[10px] font-normal text-ink-500">{t.maxJobRatioLabel.toLocaleLowerCase('tr')}</span></>}</td>
                  {['3-B', '3-C', '4-A', '4-C'].map(c => <td key={c} className={td}>{t.maxAreaByClass[c] == null ? 'Sınırsız' : Number(t.maxAreaByClass[c]).toLocaleString('tr-TR')}</td>)}
                  <td className={td}>{tl(t.fees2026.groupAssignmentTl)}</td>
                  <td className={td}>{tl(t.fees2026.groupRegistrationTl)}</td>
                  <td className={td}>{tl(t.fees2026.yambisTl)}</td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-white p-4"><p className="text-xs text-ink-500">2026 yapı sınır bedeli</p><p className="num mt-1 text-xl font-bold">{tl(YB.YAPI_SINIR_DEGERI_2026)}</p></div>
          <div className="rounded-xl border border-line bg-white p-4"><p className="text-xs text-ink-500">İnşaat mühendisi / mimar diploması yıllık tutar</p><p className="num mt-1 text-xl font-bold">{tl(yeni ? YB.DIPLOMA_YILLIK_DENEYIM_YENI : YB.YAPI_SINIR_DEGERI_2026 / 180)}</p></div>
          <div className="rounded-xl border border-line bg-white p-4"><p className="text-xs text-ink-500">Sizin toplam iş deneyiminiz</p><p className="num mt-1 text-xl font-bold">{sonuc ? tl(Math.round(sonuc.grandTotalExperienceTl)) : '—'}</p></div>
        </div>
        <div className="rounded-xl border border-line bg-white p-4 text-xs leading-relaxed text-ink-700">
          <p>Yetki belgesi grupları, mesleki ve teknik yeterlikler ile ekonomik ve mali yeterlikler esas alınarak A, B, B1, C, C1, D, D1, E, E1, F, F1, G, G1 ve H olarak belirlenir. Tablodaki kriterlerin birlikte sağlanması gerekir.</p>
          {yeni
            ? <><p className="mt-1">Asgari ciro, grubun asgari iş deneyim tutarının A, B, B1 için %12'si; C, C1, D için %10'u; D1, E, E1 için %6'sıdır (12/4). Yapım işleri cirosu sunanların son altı yıldan herhangi birinde bu tutarın %80'ini sağlaması yeterlidir.</p>
              <p className="mt-1">Ciro yeterliği, asgari cironun en az iki katı tutarında, başvuru sahibinin kendi adına olan maddi duran varlıkla da sağlanabilir (12/5). İş gücü şartı ve Ek-4 formu 1.1.2027'de kaldırıldı.</p></>
            : <p className="mt-1">MYK iş gücü ve teknik iş gücü yeterliliği 31.12.2026 tarihine kadar aranmaz; Ek-4 form ile beyanı zorunludur.</p>}
          <p className="mt-1">Cari oran = Dönen varlıklar / Kısa vadeli borçlar · Özkaynak oranı = Özkaynaklar / Toplam aktif · Borç oranı = Kısa vadeli banka borçları / Özkaynaklar.</p>
          <p className="mt-1">İş ortaklığında pilot ortak grubun asgari iş deneyiminin en az %60'ını, diğer ortakların her biri en az %10'unu sağlar (14/2). H grubu hesabında azami iş tutarının 3/5'i esas alınır.</p>
          <p className="mt-1">Tek parselde azami alan: üstlenilebilecek azami iş tutarı ÷ 2026 birim maliyeti (III-B 21.050, III-C 23.400, IV-A 26.450, IV-C 40.500 TL/m²). Döner sermaye ücret kodları için: basvuru.csb.gov.tr</p>
        </div>
      </div>
    </div>
  );
}

/* ============ kayıt / giriş ekranı ============ */
const epostaGecerli = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);


/* ============ YAMBİS bağımsız program kabuğu: başvuru dosyaları ============ */
const DOSYA_GRUPLAR = ['', 'H', 'G1', 'G', 'F1', 'F', 'E1', 'E', 'D1', 'D', 'C1', 'C', 'B1', 'B', 'A'];
// Kullanıcı isteği (08.12.2026): dosyaya elle ad verilmemişse evraklardan okunan yapı müteahhidinin adı dosya adı olur
const dosyaMuteahhitAdi = p => {
  let m = [];
  try { m = ybMuteahhitler((((p.hesaplar || {}).yambis || {}).girdi || {}).blocks || []).map(x => x.ad).filter(a => a && a !== '—'); } catch { m = []; }
  if (!m.length) return '';
  return m.length === 1 ? m[0] : `${m[0]} + ${m.length - 1} müteahhit`;
};
const dosyaAdi = p => p.ad || dosyaMuteahhitAdi(p) || [p.veri.ada && `${p.veri.ada} Ada`, p.veri.parsel && `${p.veri.parsel} Parsel`].filter(Boolean).join(' ') || 'İsimsiz başvuru';
const kGirdi = 'mt-1 w-full min-w-0 rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20';

function DosyaBilgileri() {
  const { aktif, guncelle, adDegistir, sil } = useProje();
  const [acik, setAcik] = useState(false);
  const [silOnay, setSilOnay] = useState(false);
  const v = aktif.veri;
  const ozet = (aktif.hesaplar.yambis || {}).ozet || {};
  const alan = (k, et) => <YbAlan key={k} etiket={et}><input value={v[k] || ''} onChange={e => guncelle({ [k]: e.target.value })} className={kGirdi} /></YbAlan>;
  return (
    <section className="rounded-2xl border border-line bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ozalit text-baret"><Ik n="folder" c="size-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink-500">Başvuru dosyası</p>
          <input aria-label="Dosya adı" value={aktif.ad || ''} placeholder={dosyaAdi(aktif)} onChange={e => adDegistir(aktif.id, e.target.value)}
            className="w-full min-w-0 rounded-md border border-transparent bg-transparent px-1 py-0.5 text-lg font-extrabold text-ink outline-none hover:border-line focus:border-brand" />
          <p className="px-1 text-xs text-ink-500">{[v.il, v.ilce, v.mahalle].filter(Boolean).join(' / ') || 'Konum girilmedi'}{(v.ada || v.parsel) ? ` · Ada ${v.ada || '—'} / Parsel ${v.parsel || '—'}` : ''}{ozet.kazanilanGrup ? ` · Kazanılan grup ${ozet.kazanilanGrup}` : ''}</p>
        </div>
        <button type="button" onClick={() => setAcik(a => !a)} aria-expanded={acik} className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink-700 hover:bg-paper"><Ik n="pencil" c="size-3.5" />Dosya bilgileri</button>
        {silOnay
          ? <span className="flex items-center gap-1"><button type="button" onClick={() => sil(aktif.id)} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700">Dosyayı ve belgelerini sil</button><button type="button" onClick={() => setSilOnay(false)} className="rounded-lg px-2 py-1.5 text-xs font-semibold text-ink-500 hover:bg-paper">Vazgeç</button></span>
          : <button type="button" onClick={() => setSilOnay(true)} className="rounded-lg p-2 text-ink-300 hover:bg-red-50 hover:text-red-600" aria-label="Başvuru dosyasını sil"><Ik n="trash" c="size-4" /></button>}
      </div>
      {acik && (
        <div className="border-t border-line p-4">
          <p className="mb-3 text-xs text-ink-500">Bu bilgiler yeni eklenen bloklara varsayılan konum olarak yazılır. Belgeden okunan bloklarda belgedeki değerler kullanılır.</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {alan('il', 'İl')}{alan('ilce', 'İlçe')}{alan('mahalle', 'Mahalle')}{alan('ada', 'Ada')}{alan('parsel', 'Parsel')}
            <YbAlan etiket="Hedef iş için gereken grup"><select value={v.gerekenGrup || ''} onChange={e => guncelle({ gerekenGrup: e.target.value })} className={kGirdi}>{DOSYA_GRUPLAR.map(g => <option key={g} value={g}>{g ? g + ' Grubu' : 'Belirtilmedi'}</option>)}</select></YbAlan>
          </div>
        </div>
      )}
    </section>
  );
}

function DosyaListesi({ kapat }) {
  const { projeler, aktif, aktifYap, olustur } = useProje();
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 pb-2 pt-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-white/60">Başvuru dosyaları</p>
        <span className="num text-xs text-white/50">{projeler.length}</span>
      </div>
      <div className="px-3">
        <button type="button" onClick={() => { olustur({}); kapat && kapat(); }} className="flex w-full items-center justify-center gap-2 rounded-xl bg-baret px-3 py-2.5 text-sm font-extrabold text-ink-900 hover:brightness-105"><Ik n="plus" />Yeni başvuru dosyası</button>
      </div>
      <nav className="mt-3 min-h-0 flex-1 space-y-1 overflow-y-auto px-2 pb-4">
        {!projeler.length && <p className="px-3 py-4 text-xs leading-relaxed text-white/60">Henüz dosya yok. Her müteahhit ya da başvuru için ayrı bir dosya açın; belgeleri ve hesabı o dosyada saklanır.</p>}
        {projeler.map(p => {
          const oz = (p.hesaplar.yambis || {}).ozet || {};
          const sec = aktif && aktif.id === p.id;
          return (
            <button key={p.id} type="button" aria-current={sec ? 'page' : undefined} onClick={() => { aktifYap(p.id); kapat && kapat(); }}
              className={`antet-oge flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition ${sec ? 'bg-white/12 text-white' : 'text-white/80 hover:bg-white/5'}`} style={sec ? { backgroundColor: 'rgba(255,255,255,.12)' } : undefined}>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{dosyaAdi(p)}</p>
                <p className="num truncate text-[11px] text-white/50">{(() => { const n = oz.blokSayisi ?? (((p.hesaplar.yambis || {}).girdi || {}).blocks || []).length; return n ? `${n} blok` : 'Blok yok'; })()}{oz.muteahhit ? ` · ${oz.muteahhit}` : ''}</p>
              </div>
              {oz.kazanilanGrup && <span className="num shrink-0 rounded-md bg-baret px-1.5 py-0.5 text-xs font-extrabold text-ink-900">{oz.kazanilanGrup === 'YOK' ? '—' : oz.kazanilanGrup}</span>}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function Karsilama() {
  const { olustur } = useProje();
  return (
    <div className="mx-auto max-w-3xl py-8">
      <section className="sheet overflow-hidden rounded-3xl bg-ozalit p-7 text-white shadow-lg sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-baret">YAMBİS · Yapı Müteahhitliği</p>
        <h1 className="genis mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Müteahhitlik Sınıf Belirleme</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">İskan (yapı kullanma izni), yapı ruhsatı ve iş bitirme belgelerini yükleyin; bloklar okunur, iş deneyimi güncellenir ve kazanılan yetki belge grubu hesaplanır. Şantiye şefi, diploma ve ortak girişim hesapları da buradadır.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={() => olustur({})} className="inline-flex items-center gap-2 rounded-xl bg-baret px-5 py-3 text-sm font-extrabold text-ink-900 hover:brightness-105"><Ik n="plus" c="size-5" />Yeni başvuru dosyası</button>
        </div>
      </section>
      <ol className="mt-6 grid gap-3 sm:grid-cols-3">
        {[['1', 'Dosya açın', 'Her başvuru ya da müteahhit için ayrı bir dosya.'], ['2', 'Belgeleri yükleyin', 'İskan, ruhsat ve iş bitirme belgeleri okunur, bloklar oluşur.'], ['3', 'Sonucu görün', 'Kazanılan grup, şantiye şefi ve diploma deneyimi.']].map(([n, b, a]) => (
          <li key={n} className="rounded-2xl border border-line bg-white p-4 shadow-sm"><span className="num text-xs font-bold text-brand">{n}</span><p className="mt-1 text-sm font-bold">{b}</p><p className="mt-1 text-xs text-ink-500">{a}</p></li>
        ))}
      </ol>
    </div>
  );
}

// Kullanıcı isteği (08.12.2026): kalıcı kayıt için tüm başvuru dosyaları ve belgeler tek bir yedek dosyasına (.json) indirilir, geri yüklenir
// Kullanıcı isteği (08.12.2026): bugün kalan belge okuma hakkı, belge yükleme kutusunun üstünde görünür (yalnız bağımsız sitede)
function KalanHak() {
  const [h, setH] = useState(null);
  useEffect(() => {
    if (typeof window.yambisKalanHak !== 'function') return undefined;
    let iptal = false;
    const yenile = () => window.yambisKalanHak().then(x => { if (!iptal) setH(x); }).catch(() => {});
    yenile();
    window.addEventListener('yambis-hak', yenile);
    return () => { iptal = true; window.removeEventListener('yambis-hak', yenile); };
  }, []);
  if (!h) return null;
  const az = h.kalan <= 5;
  return (
    <div role="status" className={`flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border px-4 py-2.5 text-sm ${h.kalan <= 0 ? 'border-red-300 bg-red-50 text-red-800' : az ? 'border-uyari-300 bg-uyari-50 text-uyari-900' : 'border-line bg-white text-ink-700'}`}>
      <span className="font-bold">Bugün kalan belge okuma hakkı: <span className="num text-base">{Math.max(0, h.kalan)}</span> / <span className="num">{h.sinir}</span></span>
      <span className="text-xs text-ink-500">{h.kalan <= 0 ? 'Hakkınız yarın sıfırlanır.' : 'Her yükleme ya da "yeniden oku" bir hak kullanır. Gece yarısı sıfırlanır.'}</span>
    </div>
  );
}

function YedekDugmeleri() {
  const { yedekAl, yedekYukle } = useProje();
  const [calisiyor, setCalisiyor] = useState(false);
  const d = 'flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-2 py-2 text-xs font-bold text-white hover:bg-white/10';
  return (
    <div className="mt-2 grid grid-cols-2 gap-1.5">
      <button type="button" disabled={calisiyor} onClick={async () => { setCalisiyor(true); try { await yedekAl(); } finally { setCalisiyor(false); } }} className={d + ' disabled:opacity-50'}><Ik n="download" c="size-3.5" />{calisiyor ? 'Hazırlanıyor…' : 'Yedek indir'}</button>
      <label className={d + ` cursor-pointer ${calisiyor ? 'pointer-events-none opacity-50' : ''}`}><Ik n="upload" c="size-3.5" />Yedeği yükle
        <input type="file" accept=".json,application/json" hidden onChange={async e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return; setCalisiyor(true); try { await yedekYukle(f); } finally { setCalisiyor(false); } }} /></label>
    </div>
  );
}

function App() {
  const { aktif, kullanici, bulutDurum, hesabaBagla, bagHata } = useProje();
  const baglaDugme = hesabaBagla && <>{bagHata && <p role="alert" className="mt-2 rounded-lg bg-red-500/20 px-2 py-1.5 text-[11px] leading-relaxed text-white">{bagHata}</p>}<button type="button" onClick={hesabaBagla} className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-baret px-2 py-2 text-xs font-extrabold text-ink-900 hover:brightness-105"><Ik n="user" c="size-3.5" />Kayıtları Claude hesabıma bağla</button></>;
  const [menu, setMenu] = useState(false);
  return (
    <div className="flex" style={{ minHeight: '100vh' }}>
      <aside className="sheet sticky top-0 hidden h-screen w-72 shrink-0 flex-col bg-ozalit text-white lg:flex">
        <div className="border-b border-white/10 px-4 py-4">
          <p className="genis text-lg font-extrabold leading-tight">YAMBİS</p>
          <p className="text-xs text-white/60">Müteahhitlik Sınıf Belirleme</p>
        </div>
        <div className="min-h-0 flex-1"><DosyaListesi /></div>
        <div className="border-t border-white/10 px-4 py-3 text-[11px] text-white/60">
          <p className="truncate font-semibold text-white/80">{kullanici.ad}</p>
          <p className="flex items-center gap-1.5"><span className={`size-1.5 rounded-full ${bulutDurum === 'bagli' ? 'bg-emerald-400' : bulutDurum === 'kaydediyor' || bulutDurum === 'baglaniyor' ? 'bg-baret' : 'bg-white/40'}`} />{BULUT_METIN[bulutDurum] || ''}</p>
          {kullanici.bulut
            ? <p className="mt-1 leading-relaxed text-white/50">Dosyalarınız hesabınıza kaydedilir; başka cihazda aynı hesapla açınca da görünür. Başkası göremez.</p>
            /* bağımsız site: eski claude.ai kayıtları yedek dosyasıyla buraya taşınabilir */
            : null}
          {kullanici.bulut ? <YedekDugmeleri />
            : <><p className="mt-1 leading-relaxed text-white/50">Dosyalar şu an yalnız bu tarayıcıda. Kalıcı ve her cihazda görünmesi için hesabınıza bağlayın.</p>{baglaDugme}<YedekDugmeleri /></>}
        </div>
      </aside>
      {menu && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Başvuru dosyaları">
          <div className="absolute inset-0 bg-ink-900/50" onClick={() => setMenu(false)} />
          <div className="sheet absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col bg-ozalit text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><p className="genis font-extrabold">YAMBİS</p><button type="button" onClick={() => setMenu(false)} className="rounded-lg p-1.5 hover:bg-white/10" aria-label="Kapat"><Ik n="x" c="size-5" /></button></div>
            <div className="min-h-0 flex-1"><DosyaListesi kapat={() => setMenu(false)} /></div>
            <div className="border-t border-white/10 px-4 py-3 text-[11px] leading-relaxed text-white/50">{kullanici.bulut ? 'Dosyalarınız hesabınıza kaydedilir; başkası göremez.' : <>Dosyalar şu an yalnız bu tarayıcıda.{baglaDugme}<YedekDugmeleri /></>}</div>
          </div>
        </div>
      )}
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-paper/95 px-4 py-2.5 backdrop-blur lg:hidden">
          <button type="button" onClick={() => setMenu(true)} className="rounded-lg p-1.5 text-ink-700 hover:bg-white" aria-label="Başvuru dosyalarını aç"><Ik n="menu" c="size-5" /></button>
          <p className="min-w-0 flex-1 truncate text-sm font-extrabold">{aktif ? dosyaAdi(aktif) : 'YAMBİS · Müteahhitlik Sınıf Belirleme'}</p>
        </header>
        <div className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6">
          {aktif ? (<>
            <DosyaBilgileri />
            <Yambis key={aktif.id} />
          </>) : <Karsilama />}
        </div>
      </main>
    </div>
  );
}

function ProjectProvider({ kullanici, cikis, hesabaBagla, bagHata, children }) {
  const [projeler, setProjeler] = useState(() => oku(kullanici.id));
  // sayfa yenilense (ör. büyük belge okunurken tarayıcı sekmeyi yeniden yüklese) de açık dosya korunur
  const [aktifId, setAktifId] = useState(() => { const l = oku(kullanici.id); let s = null; try { s = sessionStorage.getItem('aktif-' + kullanici.id); } catch { /* yok */ } return (s && l.some(p => p.id === s)) ? s : ((l[0] || {}).id ?? null); });
  useEffect(() => { try { if (aktifId) sessionStorage.setItem('aktif-' + kullanici.id, aktifId); } catch { /* yok */ } }, [aktifId]);
  const [toast, setToast] = useState('');
  const zaman = useRef(0);
  useEffect(() => { lsYaz(projeAnahtar(kullanici.id), projeler); }, [projeler]);
  useEffect(() => { if (aktifId && !projeler.some(p => p.id === aktifId)) setAktifId((projeler[0] || {}).id ?? null); else if (!aktifId && projeler.length) setAktifId(projeler[0].id); }, [projeler]);
  const bildir = m => { setToast(m); clearTimeout(zaman.current); zaman.current = setTimeout(() => setToast(''), 2600); };
  const bulutDurum = useBulutEsitleme(kullanici, projeler, setProjeler, bildir);
  const degistir = fn => setProjeler(l => l.map(p => (p.id === aktifId ? { ...fn(p), son: Date.now() } : p)));
  const yedekAl = async () => {
    try {
      const dl = typeof claude !== 'undefined' ? await claude.use('downloads') : null;
      if (!dl) { bildir('Bu görünümde dosya indirme kullanılamıyor'); return; }
      const b64 = async blob => { const u = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
      const belgeler = [];
      for (const b of (await belgeYerelListe()).filter(x => x.kullaniciId === kullanici.id)) { const { blob, ...m } = b; belgeler.push({ ...m, veri: blob ? await b64(blob) : '' }); }
      const json = JSON.stringify({ tur: 'yambis-yedek', surum: 1, tarih: new Date().toISOString(), projeler, belgeler });
      await dl.save({ filename: `YAMBIS-yedek-${new Date().toISOString().slice(0, 10)}.json`, data: new Blob([json]) });
      bildir(`Yedek indirildi: ${projeler.length} başvuru dosyası, ${belgeler.length} belge`);
    } catch (e) { bildir(e && e.code === 'declined' ? 'İndirme iptal edildi' : 'Yedek alınamadı' + (e && e.message ? ': ' + e.message : '')); }
  };
  const yedekYukle = async f => {
    let x;
    try { x = JSON.parse(await f.text()); } catch { x = null; }
    if (!x || x.tur !== 'yambis-yedek' || !Array.isArray(x.projeler)) { bildir('Bu dosya geçerli bir YAMBİS yedeği değil'); return; }
    try {
      const kayit = (Array.isArray(x.belgeler) ? x.belgeler : []).filter(b => b && b.id).map(b => {
        const { veri, ...m } = b; const bin = atob(veri || ''); const u = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        return { ...m, kullaniciId: kullanici.id, blob: new File([u], m.ad || 'belge', { type: m.tip || '' }) };
      });
      if (kayit.length) await belgeYerelEkle(kayit);
      setProjeler(l => {
        const mp = new Map(l.map(p => [p.id, p]));
        x.projeler.forEach(p => { if (!p || !p.id) return; const v = mp.get(p.id); if (!v || (p.son || 0) > (v.son || 0)) mp.set(p.id, p); });
        return [...mp.values()].sort((a, b) => (b.olusturma || 0) - (a.olusturma || 0));
      });
      if (x.projeler[0] && x.projeler[0].id) setAktifId(x.projeler[0].id);
      bildir(`Yedek yüklendi: ${x.projeler.length} başvuru dosyası, ${kayit.length} belge`);
    } catch (e) { bildir('Yedek yüklenemedi' + (e && e.message ? ': ' + e.message : '')); }
  };
  const value = {
    projeler, bildir, kullanici, bulutDurum, cikis, yedekAl, yedekYukle, hesabaBagla, bagHata,
    aktif: projeler.find(p => p.id === aktifId) ?? null,
    aktifYap: id => setAktifId(id),
    olustur: (veri, hesaplar = {}, ad) => {
      const p = { id: 'p' + Date.now(), veri: { ...veri }, hesaplar, olusturma: Date.now(), ...(ad ? { ad } : {}) };
      setProjeler(l => [p, ...l]); setAktifId(p.id);
      return p.id;
    },
    adDegistir: (id, ad) => setProjeler(l => l.map(p => (p.id === id ? { ...p, ad: ad || undefined } : p))),
    guncelle: patch => degistir(p => ({ ...p, veri: { ...p.veri, ...patch } })),
    hesapKaydet: (m, d) => degistir(p => ({ ...p, hesaplar: { ...p.hesaplar, [m]: d } })),
    sil: id => {
      setProjeler(l => l.filter(p => p.id !== id));
      setAktifId(a => (a === id ? null : a));
      belgeSilProje(id).catch(() => {});
      bildir('Başvuru dosyası silindi');
    },
  };
  return (
    <Ctx.Provider value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4">
        {toast && <div className="rise rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white shadow-lg">{toast}</div>}
      </div>
    </Ctx.Provider>
  );
}

/* kullanılmıyor: giriş kaldırıldı (08.12.2026) */
function GirisEkrani({ hesapla, yerel }) {
  return (
    <div className="grid place-items-center p-4" style={{ minHeight: '100vh' }}>
      <section className="sheet w-full max-w-md overflow-hidden rounded-3xl bg-ozalit p-7 text-white shadow-lg sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-baret">YAMBİS · Yapı Müteahhitliği</p>
        <h1 className="genis mt-2 text-2xl font-extrabold leading-tight">Müteahhitlik Sınıf Belirleme</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/80">Oturumunuz kapatıldı. Başvuru dosyalarınız silinmedi; yeniden giriş yaptığınızda kaldığınız yerden devam edersiniz.</p>
        <div className="mt-6 space-y-2.5">
          <button type="button" autoFocus onClick={hesapla} className="flex w-full items-center justify-center gap-2 rounded-xl bg-baret px-5 py-3 text-sm font-extrabold text-ink-900 hover:brightness-105"><Ik n="user" c="size-5" />Claude hesabımla giriş yap</button>
          <p className="px-1 text-center text-[11px] leading-relaxed text-white/60">Claude'a Google ile giriş yaptıysanız bu düğme aynı Google hesabınızla açılan Claude oturumunu kullanır; ayrıca şifre gerekmez.</p>
          <button type="button" onClick={yerel} className="w-full rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Hesapsız devam et (yalnız bu cihazda)</button>
        </div>
      </section>
    </div>
  );
}

function Kok() {
  // Kullanıcı isteği (08.12.2026): giriş ekranı yok; kayıtlar kullanıcıya göre tutulur. claude.ai'de oturumu açık kişinin dosyaları
  // ve belgeleri kendi Claude hesabına (db data/users/<id>, kişiye özel) kaydedilir; hesap bulunamazsa yalnız bu tarayıcıda tutulur.
  // Bu tarayıcıdaki diğer kayıtlar (yerel ya da eski hesap) bir kez bu kullanıcıya taşınır.
  // Kullanıcı isteği (08.12.2026, 21:54): açılışta Claude hesabı sorulmaz. Hesap yalnız "Kayıtları hesabıma bağla" ile bir kez bağlanır, sonra hatırlanır.
  const [bagli, setBagli] = useState(() => !!lsOku('ybs-hesap-bagli', false));
  const [k, setK] = useState(undefined);
  const [deneme, setDeneme] = useState(0);
  const [bagHata, setBagHata] = useState('');
  useEffect(() => {
    let iptal = false;
    const sure = setTimeout(() => { if (!iptal) setK(x => (x === undefined ? null : x)); }, 12000);
    (async () => {
      let kk = null, neden = '';
      if (bagli) try {
        const u = await claudeUse('user').catch(e => { neden = (e && e.message) || ''; return null; });
        if (!u && !neden) neden = 'Bu Claude hesabı uygulamanın sahibinin hesabı değil. Hesaba kayıt yalnız uygulamayı oluşturan hesapla (ya da onun kuruluşundaki hesaplarla) açıldığında çalışır.';
        const id = u ? await u.id() : null;
        if (id) { let ad = ''; try { const me = await u.me(); ad = me && me.name; } catch { /* ad yoksa da olur */ } kk = { id: 'c-' + id, uid: id, ad: ad || 'Claude hesabı', bulut: true }; }
      } catch (e) { kk = null; neden = e && e.code === 'declined' ? 'Hesap izni verilmedi.' : ((e && e.message) || ''); }
      if (bagli && !kk) { lsYaz('ybs-hesap-bagli', false); if (!iptal) setBagHata('Hesaba bağlanılamadı. ' + (neden || 'Sayfayı claude.ai bağlantısından, Claude oturumunuz açıkken açın ve çıkan izni onaylayın.') + ' Dosyalar şimdilik bu tarayıcıda tutuluyor.'); }
      // yalnız hesapsız ('yerel') kayıtlar hesaba taşınır; başka bir hesabın bu tarayıcıda kalan kayıtları ASLA taşınmaz
      const hedefId = kk ? kk.id : 'yerel', bayrak = 'ybs-tasima-4-' + hedefId;
      if (hedefId !== 'yerel' && !lsOku(bayrak, false)) {
        try {
          const hedef = oku(hedefId), ids = new Set(hedef.map(p => p.id));
          for (let i = 0; i < localStorage.length; i++) {
            const a = localStorage.key(i);
            if (a !== projeAnahtar('yerel')) continue;
            const l = lsOku(a, []);
            (Array.isArray(l) ? l : []).forEach(p => { if (p && p.id && !ids.has(p.id)) { hedef.push(p); ids.add(p.id); } });
          }
          hedef.sort((x, y) => (y.olusturma || 0) - (x.olusturma || 0));
          lsYaz(projeAnahtar(hedefId), hedef);
          lsYaz(projeAnahtar('yerel'), []); // taşınan hesapsız kayıtlar bir sonraki hesaba tekrar gitmesin
          const belgeler = (await belgeYerelListe()).filter(b => b.kullaniciId === 'yerel');
          if (belgeler.length) await belgeYerelEkle(belgeler.map(b => ({ ...b, kullaniciId: hedefId })));
          lsYaz(bayrak, true);
        } catch { /* taşınamazsa sonraki açılışta yeniden denenir */ }
      }
      if (!iptal) { clearTimeout(sure); setK(kk); }
    })();
    return () => { iptal = true; clearTimeout(sure); };
  }, [bagli, deneme]);
  if (k === undefined) return <div role="status" className="grid place-items-center bg-paper text-sm text-ink-500" style={{ minHeight: '100vh' }}>Yükleniyor…</div>;
  const aktifK = k || { id: 'yerel', ad: 'Bu tarayıcı', bulut: false };
  // önceki deneme başarısız olsa da düğme her basışta yeniden dener (eskiden 'Yükleniyor…' ekranında takılıyordu)
  const hesabaBagla = () => { setBagHata(''); lsYaz('ybs-hesap-bagli', true); setK(undefined); setBagli(true); setDeneme(n => n + 1); };
  return <ProjectProvider key={aktifK.id} kullanici={aktifK} hesabaBagla={hesabaBagla} bagHata={bagHata}><App /></ProjectProvider>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<Kok />);

