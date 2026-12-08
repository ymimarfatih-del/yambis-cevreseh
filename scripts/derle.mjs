// Derleme: src/app.jsx -> dist/app.js (JSX tarayıcıda değil burada çevrilir), sayfa şablonu ve giriş dosyası dist/ klasörüne kopyalanır.
// config.js, GitHub değişkenlerinden (SUPABASE_URL, SUPABASE_ANON_KEY) üretilir.
import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';

const surum = (process.env.GITHUB_SHA || Date.now().toString(36)).slice(0, 10);
mkdirSync('dist', { recursive: true });

await build({
  entryPoints: ['src/app.jsx'],
  outfile: 'dist/app.js',
  bundle: false,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  loader: { '.jsx': 'jsx' },
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  charset: 'utf8',
});

writeFileSync('dist/index.html', readFileSync('src/sablon.html', 'utf8').replaceAll('__SURUM__', surum));
copyFileSync('web/giris.js', 'dist/giris.js');
const ayar = {
  // herkese açık değerler (yayınlanabilir anahtar tarayıcıda kullanılmak içindir; veriler RLS ile korunur)
  supabaseUrl: process.env.SUPABASE_URL || 'https://ntsqscgolclmllaxbeao.supabase.co',
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || 'sb_publishable_scJ9FqSlmhWSmu1pmyo-ag_S-aEYt3e',
  surum,
};
writeFileSync('dist/config.js', 'window.YAMBIS_AYAR = ' + JSON.stringify(ayar) + ';\n');
console.log('Derlendi, sürüm', surum, ayar.supabaseUrl ? '' : '(UYARI: SUPABASE_URL boş)');
