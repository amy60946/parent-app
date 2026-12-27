// Tanıtım sitesi denetimi (yerelde, `APPLE_TEAM_ID=… bash site/build-cf.sh site` çıktısı): her sayfa telefonda ve bilgisayarda açılır.
// Bakılanlar: _headers uygulanmış hâlde sayfa / betik / CSP hatası, kırık bağlantı ve görsel, yatay taşma, başlık ve açıklama,
// tek h1, erişilebilirlik (axe-core). Kullanım: node tests/site/denetim.cjs [dist-site klasörü] [sayfa süzgeci]
const fs = require('fs'); const path = require('path'); const http = require('http');
const { chromium } = (() => { try { return require('playwright-core'); } catch { return require('playwright'); } })();
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '../../dist-site')); const SUZ = process.argv[3] || '';
const TUR = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', json: 'application/json', txt: 'text/plain; charset=utf-8', xml: 'application/xml', woff2: 'font/woff2', mp4: 'video/mp4', pdf: 'application/pdf' };
// _headers: "yol" satırı + girintili başlıklar (Cloudflare biçimi; * joker)
const kurallar = []; let son;
for (const l of fs.readFileSync(path.join(ROOT, '_headers'), 'utf8').split('\n')) {
  if (/^\s+\S/.test(l) && son) { const i = l.indexOf(':'); son.h.push([l.slice(0, i).trim(), l.slice(i + 1).trim()]); } else if (/^\S/.test(l) && !l.startsWith('#')) kurallar.push(son = { re: new RegExp('^' + l.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'), h: [] });
}
const yonlendir = fs.existsSync(path.join(ROOT, '_redirects')) ? fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8').split('\n').map((l) => l.trim().split(/\s+/)).filter((x) => x.length > 1 && !x[0].startsWith('#')) : [];
const bul = (u) => { for (const f of [u, u + '/index.html', u + '.html']) { const p = path.join(ROOT, f); if (p.startsWith(ROOT) && fs.existsSync(p) && fs.statSync(p).isFile()) return p; } };
const sunucu = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]); const y = yonlendir.find((x) => x[0] === u || (x[0].endsWith('/*') && u.startsWith(x[0].slice(0, -1))));
  if (y && /^3/.test(y[2] || '302')) { r.writeHead(302, { location: y[1] }); return r.end(); }
  const f = bul(u); for (const k of kurallar) if (k.re.test(u)) for (const [a, b] of k.h) if (!/strict-transport/i.test(a)) r.setHeader(a, b);
  if (!f) { r.writeHead(404); return r.end('yok'); }
  r.setHeader('content-type', TUR[path.extname(f).slice(1)] || 'application/octet-stream'); r.end(fs.readFileSync(f));
});
(async () => {
  await new Promise((ok) => sunucu.listen(0, '127.0.0.1', ok)); const kok = `http://127.0.0.1:${sunucu.address().port}`;
  const sayfalar = []; (function gez(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) gez(p); else if (f.name.endsWith('.html')) sayfalar.push('/' + path.relative(ROOT, p).replace(/(^|\/)index\.html$/, '$1')); } })(ROOT);
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }); const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
  const sorun = []; const yaz = (s, t, x) => sorun.push({ sayfa: s, tur: t, ayrinti: String(x).slice(0, 220) }); const baglar = new Map(); const basliklar = new Map(); const sure = [];
  const is = sayfalar.filter((s) => s.includes(SUZ));
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let s; (s = is.shift());) for (const [ad, viewport] of [['telefon', { width: 360, height: 760 }], ['bilgisayar', { width: 1280, height: 860 }]]) {
      const c = await b.newContext({ viewport, bypassCSP: false, locale: 'tr-TR', reducedMotion: 'reduce' }); const p = await c.newPage(); let bayt = 0;
      p.on('pageerror', (e) => yaz(s, 'betik hatası', e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED|ERR_BLOCKED/.test(m.text())) yaz(s, 'konsol', m.text()); });
      p.on('response', async (r) => { if (r.url().startsWith(kok)) { if (r.status() >= 400) yaz(s, 'kırık dosya', r.url().slice(kok.length)); bayt += (await r.body().catch(() => '')).length; } });
      await p.route((u) => !u.href.startsWith(kok) && !u.href.startsWith('data:'), (r) => { yaz(s, 'dış istek', r.request().url().split('?')[0]); r.abort(); });
      await p.goto(kok + s, { waitUntil: 'load' }); await p.waitForTimeout(250);
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); } scrollTo(0, 0); }); await p.waitForTimeout(150);
      const d = await p.evaluate(() => ({
        title: document.title, aciklama: document.querySelector('meta[name=description]')?.content ?? '', kanon: document.querySelector('link[rel=canonical]')?.href ?? '', lang: document.documentElement.lang,
        gizli: /noindex/.test(document.querySelector('meta[name=robots]')?.content ?? ''), h1: [...document.querySelectorAll('h1')].filter((e) => e.checkVisibility()).length, tasma: document.documentElement.scrollWidth - innerWidth,
        tasan: [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed').slice(0, 2).map((e) => e.tagName + '.' + e.className).join(' '),
        gorsel: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.currentSrc).map((i) => i.src), bag: [...document.querySelectorAll('a[href]')].map((a) => [a.getAttribute('href'), a.href]), kimlik: [...document.querySelectorAll('[id]')].map((e) => e.id),
      }));
      if (d.tasma > 0) yaz(s, `yatay taşma (${ad})`, `${d.tasma}px ${d.tasan}`);
      d.gorsel.forEach((g) => yaz(s, 'yüklenmeyen görsel', g));
      if (ad === 'telefon') {
        if (!d.gizli) { if (!d.aciklama) yaz(s, 'açıklama yok', ''); if (!d.title) yaz(s, 'başlık yok', ''); if (basliklar.has(d.title)) yaz(s, 'aynı başlık', `${d.title} = ${basliklar.get(d.title)}`); basliklar.set(d.title, s); }
        if (d.h1 !== 1) yaz(s, 'h1 sayısı', d.h1); if (d.lang !== 'tr') yaz(s, 'dil', d.lang); const cift = d.kimlik.filter((x, i) => d.kimlik.indexOf(x) !== i); if (cift.length) yaz(s, 'aynı id', cift.slice(0, 4));
        d.bag.forEach(([h, tam]) => { if (tam.startsWith(kok)) { const u = tam.slice(kok.length); if (!baglar.has(u)) baglar.set(u, s); } else if (/^http:/.test(tam)) yaz(s, 'güvensiz bağlantı', h); });
        sure.push([s, Math.round(bayt / 1024)]);
      }
      await p.waitForTimeout(500); // beliren yazıların geçişi bitsin
      await p.evaluate(axe + ';0').catch(() => {}); // CSP satır içi betiği engellemesin diye değerlendirme olarak
      const a = await p.evaluate(() => axe.run({ include: [document], exclude: [['.dongu-b.js .d-kart']] /* kaydırmalı kartların bilerek soluk duran komşuları */ }, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).catch((e) => ({ violations: [], hata: e.message }));
      if (a.hata) yaz(s, 'axe çalışmadı', a.hata);
      a.violations.forEach((v) => yaz(s, `erişilebilirlik ${v.id} (${ad})`, `${v.nodes.length} yer: ${v.nodes[0].html.slice(0, 110)} ${v.nodes[0].any[0]?.message?.slice(0, 80) ?? ''}`));
      await c.close();
    }
  }));
  for (const [u, s] of baglar) { // iç bağlantılar ve sayfa içi hedefler
    if (/^\/(destek|yasal\/)/.test(u)) continue; // bu yollar yönetim panelinin Worker'ında
    const [yol, id] = u.split('#'); const q = await fetch(kok + yol, { redirect: 'manual' }); if (q.status >= 400) yaz(s, 'kırık bağlantı', u);
    else if (id && q.status === 200 && !new RegExp(`(id|data-kat)=["']?${id}["' >]`).test(await q.text()) && !yol.startsWith('/rutin-kartlari/')) yaz(s, 'olmayan hedef', u);
  }
  // Rutin çizelgesi: resim dosyası inmezse ya da tuval açılmazsa boş çıktı değil açık söz görünür
  if (!SUZ || '/rutin-kartlari/'.includes(SUZ)) {
    const dene = async (hazirla, ad, re) => {
      const p = await b.newPage(); let yazdir = 0; await p.exposeFunction('__yazdir', () => { yazdir++; }); await p.addInitScript(() => { window.print = () => window.__yazdir(); });
      await hazirla(p); await p.goto(kok + '/rutin-kartlari/'); await p.waitForTimeout(900); await p.locator('#r-yazdir').click().catch(() => {}); await p.waitForTimeout(300);
      const t = await p.locator('#r-cikis-durum').innerText(); if (!re.test(t) || yazdir) yaz('/rutin-kartlari/', 'çizelge hatası', `${ad}: "${t}" yazdır ${yazdir}`); await p.close();
    };
    await dene((p) => p.route('**/resimler.js', (r) => r.abort()), 'resim dosyası yok', /Düzenleyici açılamadı/);
    await dene((p) => p.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; }), 'tuval yok', /hazırlanamadı/);
  }
  await b.close(); sunucu.close();
  if (process.env.SITE_CIKTI) fs.writeFileSync(process.env.SITE_CIKTI, JSON.stringify(sorun, null, 1));
  const say = {}; sorun.forEach((x) => { (say[x.tur] ||= new Set()).add(x.sayfa); });
  console.log(`${sayfalar.length} sayfa, ${baglar.size} iç bağlantı, ${sorun.length} kayıt`); Object.entries(say).sort((x, y) => y[1].size - x[1].size).forEach(([t, k]) => console.log(`  ${t}: ${k.size} sayfa (${[...k].slice(0, 3).join(', ')})`));
  console.log('en ağır:', sure.sort((x, y) => y[1] - x[1]).slice(0, 4).map((x) => x.join(' ') + ' KB').join(' · ')); process.exit(sorun.length ? 1 : 0);
})();
