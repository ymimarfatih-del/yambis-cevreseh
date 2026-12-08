// YAMBİS belge okuma: tarayıcıdan gelen metin ve sayfa görsellerini Claude API'ye iletir.
// API anahtarı yalnız burada (Supabase gizli ayarı ANTHROPIC_API_KEY) durur; tarayıcıya hiç gitmez.
// Her istekte: oturum kontrolü -> onaylı kişi kontrolü -> günlük belge sınırı -> Claude çağrısı -> kullanım kaydı.
import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";

const MODEL = Deno.env.get("CLAUDE_MODEL") || "claude-opus-5-5";
const OTURUM_BASI_EN_COK_CAGRI = 40; // bir belge okuma işlemi içinde en çok bu kadar Claude çağrısı
const GORSEL_EN_COK = 8;
const IZINLI_KOKENLER = (Deno.env.get("IZINLI_KOKENLER") || "*").split(",").map((s) => s.trim()).filter(Boolean);

// API anahtarı gizli ayardan okunur; yapıştırırken eklenen boşluk ve satır sonları temizlenir
const API_ANAHTARI = (Deno.env.get("ANTHROPIC_API_KEY") || "").replace(/\s+/g, "");
const ANAHTAR_BICIMI = API_ANAHTARI.startsWith("sk-ant-api") ? "api anahtarı" : (API_ANAHTARI ? "beklenmeyen biçim" : "boş");
console.log("ANTHROPIC_API_KEY:", ANAHTAR_BICIMI, "uzunluk", API_ANAHTARI.length);
const anthropic = new Anthropic({ apiKey: API_ANAHTARI, authToken: null });
// Veritabanına kullanıcının kendi oturumuyla erişilir (satır kuralları geçerli kalır); ayrı bir sunucu anahtarı gerekmez.
function acikAnahtar(): string {
  const eski = Deno.env.get("SUPABASE_ANON_KEY");
  if (eski) return eski;
  try {
    const s = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}") as Record<string, string>;
    return s.default || Object.values(s)[0] || "";
  } catch { return ""; }
}
const kullaniciIstemcisi = (jeton: string) =>
  createClient(Deno.env.get("SUPABASE_URL")!, acikAnahtar(), {
    global: { headers: { Authorization: `Bearer ${jeton}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

// Şifresiz giriş için sunucu anahtarı (Supabase bunu fonksiyona kendisi verir)
function sunucuAnahtari(): string {
  try {
    const s = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}") as Record<string, string>;
    const k = s.default || Object.values(s)[0];
    if (k) return k;
  } catch { /* yok */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
}
const yoneticiIstemcisi = () =>
  createClient(Deno.env.get("SUPABASE_URL")!, sunucuAnahtari(), { auth: { persistSession: false, autoRefreshToken: false } });

// Onaylı e-posta için e-posta göndermeden tek kullanımlık giriş jetonu üretir (yönetici kararı: şifresiz giriş)
async function sifresizGiris(eposta: string): Promise<{ durum: number; govde: unknown }> {
  eposta = eposta.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta) || eposta.length > 200) return { durum: 400, govde: { kod: "hata", mesaj: "Geçerli bir e-posta adresi yazın." } };
  const ad = yoneticiIstemcisi();
  const { data: onay, error: oe } = await ad.from("onayli_kisiler").select("eposta").ilike("eposta", eposta.replace(/[\\%_]/g, "\\$&")).maybeSingle();
  if (oe) { console.error("giris onay", oe.message); return { durum: 500, govde: { kod: "hata", mesaj: "Onay bilgisi okunamadı." } }; }
  if (!onay) return { durum: 403, govde: { kod: "onaysiz", mesaj: "Bu e-posta adresi onaylı kişiler listesinde değil. Yöneticiye başvurun." } };
  let { data, error } = await ad.auth.admin.generateLink({ type: "magiclink", email: eposta });
  if (error) {
    // kişi ilk kez giriyorsa hesabı açılır
    const { error: ce } = await ad.auth.admin.createUser({ email: eposta, email_confirm: true });
    if (ce) console.error("giris createUser", ce.message);
    ({ data, error } = await ad.auth.admin.generateLink({ type: "magiclink", email: eposta }));
  }
  if (error || !data?.properties?.hashed_token) { console.error("giris generateLink", error?.message); return { durum: 500, govde: { kod: "hata", mesaj: "Giriş yapılamadı. Biraz sonra yeniden deneyin." } }; }
  return { durum: 200, govde: { token_hash: data.properties.hashed_token } };
}

function cors(koken: string | null): Record<string, string> {
  const izin = IZINLI_KOKENLER.includes("*") ? "*" : (koken && IZINLI_KOKENLER.includes(koken) ? koken : IZINLI_KOKENLER[0] || "");
  return {
    "Access-Control-Allow-Origin": izin,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

// Türkiye saatine göre bugünün başlangıcı (UTC olarak)
function bugunBaslangic(): string {
  const simdi = new Date(Date.now() + 3 * 3600 * 1000);
  const gun = Date.UTC(simdi.getUTCFullYear(), simdi.getUTCMonth(), simdi.getUTCDate());
  return new Date(gun - 3 * 3600 * 1000).toISOString();
}

Deno.serve(async (istek) => {
  const baslik = cors(istek.headers.get("origin"));
  const yanit = (durum: number, govde: unknown) =>
    new Response(JSON.stringify(govde), { status: durum, headers: { ...baslik, "Content-Type": "application/json" } });
  if (istek.method === "OPTIONS") return new Response("ok", { headers: baslik });
  if (istek.method !== "POST") return yanit(405, { kod: "hata", mesaj: "Yalnız POST kabul edilir." });

  if (new URL(istek.url).searchParams.get("islem") === "giris") {
    let g: { eposta?: string };
    try { g = await istek.json(); } catch { return yanit(400, { kod: "hata", mesaj: "İstek okunamadı." }); }
    const s = await sifresizGiris(String(g.eposta || ""));
    return yanit(s.durum, s.govde);
  }

  // 1) oturum
  const jeton = (istek.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!jeton) return yanit(401, { kod: "onaysiz", mesaj: "Oturumunuz kapanmış. Sayfayı yenileyip yeniden giriş yapın." });
  const db = kullaniciIstemcisi(jeton);
  const { data: kd, error: ke } = await db.auth.getUser(jeton);
  if (ke || !kd?.user) return yanit(401, { kod: "onaysiz", mesaj: "Oturumunuz kapanmış. Sayfayı yenileyip yeniden giriş yapın." });
  const kisi = kd.user;

  // 2) onaylı kişi ve günlük sınır (veritabanındaki benim_sinirim() fonksiyonu; onaylı değilse null döner)
  const { data: sinir, error: se } = await db.rpc("benim_sinirim");
  if (se) { console.error("benim_sinirim", se.message); return yanit(500, { kod: "hata", mesaj: "Onay bilgisi okunamadı." }); }
  if (sinir == null) return yanit(403, { kod: "onaysiz", mesaj: "Hesabınız onaylı kişiler listesinde değil. Yöneticiye başvurun." });
  const onay = { gunluk_sinir: Number(sinir) };

  let govde: { oturum?: string; input?: unknown; gorseller?: { tip: string; veri: string }[] };
  try { govde = await istek.json(); } catch { return yanit(400, { kod: "hata", mesaj: "İstek okunamadı." }); }
  const oturum = String(govde.oturum || "").slice(0, 40);
  if (!oturum) return yanit(400, { kod: "hata", mesaj: "İstek eksik." });

  // 3) günlük sınır: bugün başlatılan farklı belge okuma işlemi sayısı
  const { data: bugun, error: be } = await db.from("kullanim").select("oturum").eq("user_id", kisi.id).gte("zaman", bugunBaslangic()).limit(5000);
  if (be) return yanit(500, { kod: "hata", mesaj: "Kullanım bilgisi okunamadı." });
  const oturumlar = new Set((bugun || []).map((r) => r.oturum));
  const buOturumCagri = (bugun || []).filter((r) => r.oturum === oturum).length;
  if (!oturumlar.has(oturum) && oturumlar.size >= onay.gunluk_sinir) {
    return yanit(429, { kod: "gunluk_sinir", mesaj: `Bugünkü belge okuma sınırınız (${onay.gunluk_sinir} belge) doldu. Yarın yeniden deneyebilirsiniz.` });
  }
  if (buOturumCagri >= OTURUM_BASI_EN_COK_CAGRI) {
    return yanit(429, { kod: "gunluk_sinir", mesaj: "Bu belge için çok fazla okuma denendi. Belgeyi yeniden yükleyip deneyin." });
  }

  // 4) Claude çağrısı
  type Mesaj = { role: "user" | "assistant"; content: string };
  const mesajlar: Mesaj[] = Array.isArray(govde.input)
    ? (govde.input as Mesaj[]).filter((m) => m && (m.role === "user" || m.role === "assistant")).map((m) => ({ role: m.role, content: String(m.content) }))
    : [{ role: "user", content: String(govde.input ?? "") }];
  if (!mesajlar.length || mesajlar[mesajlar.length - 1].role !== "user") return yanit(400, { kod: "hata", mesaj: "İstek eksik." });
  const gorseller = (Array.isArray(govde.gorseller) ? govde.gorseller : []).slice(0, GORSEL_EN_COK);
  const tipler = ["image/jpeg", "image/png", "image/webp", "image/gif"] as const;
  const son = mesajlar.pop()!;
  const icerik = [
    ...gorseller.map((g) => ({
      type: "image" as const,
      source: { type: "base64" as const, media_type: (tipler.includes(g.tip as typeof tipler[number]) ? g.tip : "image/jpeg") as typeof tipler[number], data: String(g.veri) },
    })),
    { type: "text" as const, text: son.content },
  ];

  try {
    const cevap = await anthropic.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      messages: [...mesajlar, { role: "user", content: icerik }],
    });
    await db.from("kullanim").insert({
      user_id: kisi.id, oturum, model: cevap.model,
      girdi_token: cevap.usage?.input_tokens ?? null, cikti_token: cevap.usage?.output_tokens ?? null,
    });
    if (cevap.stop_reason === "refusal") {
      return yanit(422, { kod: "hata", mesaj: "Claude bu belgeyi okumayı reddetti. Belgeyi kontrol edip yeniden deneyin." });
    }
    const text = cevap.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("");
    return yanit(200, { text, truncated: cevap.stop_reason === "max_tokens" });
  } catch (e) {
    const durum = e instanceof Anthropic.APIError ? e.status : 500;
    console.error("Claude hatası", durum, e instanceof Error ? e.message : e);
    if (durum === 429 || durum === 529) return yanit(503, { kod: "gecici", mesaj: "Claude şu an yoğun. Birkaç dakika sonra yeniden deneyin." });
    if (durum === 401 || durum === 403) return yanit(500, { kod: "hata", mesaj: "Sunucunun Claude API anahtarı geçersiz. Yöneticiye haber verin." });
    if (durum === 400) return yanit(400, { kod: "hata", mesaj: "Claude isteği kabul etmedi (belge çok büyük olabilir)." });
    return yanit(500, { kod: "hata", mesaj: "Belge okunamadı (sunucu hatası)." });
  }
});
