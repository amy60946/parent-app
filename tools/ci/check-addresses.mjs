// Yeni adres kapısı: uygulama yalnız açık olan adreslerle derlenir (Moyo → Leikki, 28 Aralık 2026).
// src/lib/addresses.ts'deki adresler yanıt vermiyorsa ya da bağlantı dosyaları yerinde değilse derleme başlamadan durur;
// yoksa telefondaki uygulama var olmayan bir adrese gider, e-posta ve davet bağlantıları açılmaz.
//   node tools/ci/check-addresses.mjs          telefon derlemesi: adresler ve bağlantı dosyaları
//   node tools/ci/check-addresses.mjs --alan   site yayını: yalnız alan adları yanıt veriyor mu (bozuk bir sayfa, düzeltmesinin
//                                              yayınlanmasını engellemesin)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('../../', import.meta.url);

export function addresses(source = fs.readFileSync(new URL('src/lib/addresses.ts', ROOT), 'utf8')) {
  const host = source.match(/SITE_HOST = '([a-z0-9.-]+)'/)?.[1];
  if (!host) throw new Error('src/lib/addresses.ts içinde SITE_HOST bulunamadı');
  return { site: `https://${host}`, web: `https://ebeveyn.${host}` };
}

// Apple ve Google bağlantı dosyasında yönlendirme izlemez: dosya doğrudan 200 dönmeli.
export async function check({ site, web }, get = fetch) {
  const problems = [];
  const ask = async (url, ok) => {
    try {
      const r = await get(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
      const why = await ok(r);
      if (why) problems.push(`${url}: ${why}`);
    } catch { problems.push(`${url}: açılmıyor`); }
  };
  const file = (id) => async (r) => (r.status !== 200 ? `yanıt ${r.status}, 200 olmalı`
    : (await r.text()).includes(id) ? '' : `içinde ${id} yok`);
  const page = (r) => (r.status >= 200 && r.status < 400 ? '' : `yanıt ${r.status}`);
  for (const base of [site, web]) {
    await ask(`${base}/.well-known/apple-app-site-association`, file('com.parentapp.ios'));
    await ask(`${base}/.well-known/assetlinks.json`, file('com.parentapp.ebeveyn'));
  }
  for (const url of [`${site}/oyun/indir`, `${site}/destek`, `${web}/auth`]) await ask(url, page);
  return problems;
}

// Yanıtın ne olduğuna bakmaz: ad çözülüyor ve sunucu konuşuyor mu
export async function reachable({ site, web }, get = fetch) {
  const problems = [];
  for (const url of [site, web]) {
    try { await get(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) }); } catch { problems.push(`${url}: açılmıyor`); }
  }
  return problems;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const a = addresses();
  const problems = await (process.argv.includes('--alan') ? reachable : check)(a);
  for (const p of problems) console.log(`::error::${p}`);
  if (problems.length) { console.log('Yeni adresler açık değil: derleme durduruldu.'); process.exit(1); }
  console.log(`Adresler açık: ${a.site}, ${a.web}`);
}
