// Yazı girilen, birkaç ekran süren akışlar baştan sona yapılır ve sonuç veritabanından okunur (ekranda "oldu" görünmesi yetmez).
// Kullanım: node tests/gezi/akislar.cjs [akış adı]   (CIHAZ=iphone|ipad|android: aynı akışlar cihazın içinde, cihaz/surucu.cjs)
const { git: webGit, tarayici, temizHal, ac: webAc, cagrilar: webCagrilar, db: webDb, metin: webMetin } = require('./ortak.cjs');
const c = process.env.CIHAZ ? require('./cihaz/surucu.cjs') : null;
const [git, cagrilar, db, metin] = c ? [c.git, c.cagrilar, c.db, c.metin] : [webGit, webCagrilar, webDb, webMetin]; const ac = c ? (b, depo) => c.ac(depo) : webAc;
const fs = require('fs'); const AKISLAR = {}; const akis = (ad, f, secenek = {}) => { AKISLAR[ad] = { f, secenek }; };
const bekle = (p, ms = 500) => p.waitForTimeout(ms);

// Görünen, en üstteki düğmeler
const dugmeler = c ? c.dugmeler : (p) => p.evaluate(() => { const l = [...document.querySelectorAll('button,[role=button],[role=radio],[role=checkbox],[role=switch],[role=tab],[role=link],[tabindex="0"]')].filter((e) => { if (!e.checkVisibility() || (['INPUT', 'TEXTAREA'].includes(e.tagName) && e.type !== 'checkbox')) return false; const r = e.getBoundingClientRect(); if (r.width < 4) return false; const x = r.x + r.width / 2, y = r.y + r.height / 2; const t = document.elementFromPoint(x, y); return y > innerHeight || y < 0 || (t && (e.contains(t) || t.contains(e))); }); document.querySelectorAll('[data-a]').forEach((e) => e.removeAttribute('data-a')); return l.map((e, i) => { e.setAttribute('data-a', i); return { ad: (e.getAttribute('aria-label') || e.innerText).replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim(), yazi: e.innerText.replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim(), kapali: e.getAttribute('aria-disabled') === 'true' || e.disabled === true, rol: e.getAttribute('role') || 'button' }; }); });
// Düğmeye adıyla (tam ya da RegExp) basar; yoksa ekrandaki düğmeleri söyleyerek durur. sira: aynı addan kaçıncı (-1 son)
async function bas(p, ad, { sira = -1, ms = 500, uzun = false } = {}) { // uzun: basılı tutma
  if (c) return c.bas(p, ad, { sira, ms, uzun });
  let l = await dugmeler(p); const uy = (x) => (ad instanceof RegExp ? ad.test(x.ad) || ad.test(x.yazi) : x.ad === ad || x.yazi === ad);
  if (!l.some(uy)) { // alt menünün ya da yüzen düğmenin altında kalmış olabilir: ortaya kaydırıp yeniden bak
    const r = ad instanceof RegExp ? [ad.source, ad.flags] : null;
    await p.evaluate(([ad, r]) => { const re = r && new RegExp(r[0], r[1]); const t = (x) => (x || '').replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim(); const uy = (x) => (re ? re.test(x) : x === ad);
      [...document.querySelectorAll('button,[role=button],[role=radio],[role=checkbox],[role=switch],[role=tab],[role=link],[tabindex="0"]')].filter((e) => e.checkVisibility() && (uy(t(e.getAttribute('aria-label'))) || uy(t(e.innerText)))).at(-1)?.scrollIntoView({ block: 'center' }); }, [r ? null : ad, r]);
    await bekle(p, 250); l = await dugmeler(p);
  }
  const k = l.map((x, i) => [x, i]).filter(([x]) => uy(x)); const s = k.at(sira);
  if (!s) throw new Error(`"${ad}" düğmesi yok. Ekranda: ${l.map((x) => x.ad.slice(0, 28)).join(' · ').slice(0, 700)}`);
  if (s[0].kapali) throw new Error(`"${ad}" düğmesi kapalı`);
  await p.locator(`[data-a="${s[1]}"]`).click({ timeout: 4000, delay: uzun ? 900 : 0 }); await bekle(p, ms);
}
const yaz = c ? c.yaz : async (p, yer, deger) => { const k = p.getByPlaceholder(yer).or(p.getByLabel(yer)).locator('visible=true').and(p.locator('input,textarea')).last(); await k.fill(deger, { timeout: 4000 }); await bekle(p, 150); };
// Yazıp klavyede hemen "return"e basmak (telefonda ekran arada yeniden çizilmez)
const yazGonder = c ? c.yazGonder : async (p, yer, deger) => { await yaz(p, yer, deger); await p.getByPlaceholder(yer).or(p.getByLabel(yer)).locator('visible=true').and(p.locator('input,textarea')).last().press('Enter'); };
const esit = (a, b, ne) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${ne}: beklenen ${JSON.stringify(b)}, bulunan ${JSON.stringify(a)}`); };
const dogru = (k, ne) => { if (!k) throw new Error(ne); };
const gorunur = async (p, re, ne) => { for (let t = 0; t < 2400 && !re.test(await metin(p)); t += 300) await bekle(p, 300); dogru(re.test(await metin(p)), `${ne || re} ekranda yok: ${(await metin(p)).replace(/\s+/g, ' ').slice(-400)}`); };
const yerel = (d = 0) => { const x = new Date(); x.setDate(x.getDate() + d); return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Istanbul' }).format(x); };

require('./akislar/rutin.cjs')({ akis, git, bas, yaz, yazGonder, bekle, esit, dogru, gorunur, db, yerel, metin, dugmeler });
for (const f of ['odul', 'uzman', 'aile', 'hesap', 'diger', 'bildirim', 'saglam', 'kapsam', 'davet', 'gecis', 'sahip']) { try { require.resolve(`./akislar/${f}.cjs`); } catch { continue; } require(`./akislar/${f}.cjs`)({ akis, git, bas, yaz, yazGonder, bekle, esit, dogru, gorunur, db, yerel, metin, dugmeler, cagrilar }); }

// Toplu kayıt işlevi olmayan (eski) sunucu yolu da aynı denemelerden geçer
for (const ad of ['rutin: hazır rutin ekle', 'rutin: yeni adım, düzenle, sil', 'rutin: farklı zorlukta şablonlar kendi incisiyle eklenir', 'odul: çocuğa oyunda hediye', 'saglam: hediyenin fiyatı değişince gönderilmez, yeni fiyat söylenir'])
  AKISLAR[`eski sunucu ${ad}`] = { f: AKISLAR[ad].f, secenek: { ...AKISLAR[ad].secenek, yerel: { ...AKISLAR[ad].secenek.yerel, 'demo-eski-sunucu': '1' } } };

(async () => {
  const yalniz = process.argv[2]; const b = await tarayici(); let kotu = 0; const kapsam = {}; const depolar = {};
  const [parca, kac] = (process.env.PARCA || '0/1').split('/').map(Number); let sira = -1; // PARCA=2/8: akışların sekizde biri; parçalar aynı anda koşabilir
  for (const [ad, { f, secenek }] of Object.entries(AKISLAR)) {
    if (yalniz && !ad.startsWith(yalniz)) continue;
    if (++sira % kac !== parca) continue;
    const an = JSON.stringify(secenek.veri || ''); depolar[an] ||= await temizHal(b, { clinic: true, veri: secenek.veri });
    let p; try { p = await ac(b, { ...depolar[an], ...(secenek.yerel || {}) }); } catch (e) { console.log('✖ ' + e.message.slice(0, 200), ad); kotu++; continue; } let sonuc = '✓';
    try { await f(p); if (c) p.hatalar = await c.hatalar(); if (p.hatalar.length) throw new Error('sayfa hatası: ' + p.hatalar.join(' | ').slice(0, 300)); } catch (e) { sonuc = '✖ ' + e.message.slice(0, 900); kotu++; if (!/Ekranda:/.test(e.message)) sonuc += ' · Ekranda: ' + (await dugmeler(p).catch(() => [])).map((x) => x.ad.slice(0, 28)).join(' · ').slice(0, 700); if (process.env.RESIM) await p.screenshot({ path: `${process.env.RESIM}/akis-${ad.replace(/\W+/g, '-')}.png` }); }
    (await cagrilar(p).catch(() => [])).forEach((x) => { if (!x.hata && !/:select$/.test(x.ad)) ((kapsam[ad] ||= { sonuc: sonuc[0], islem: [] }).islem.includes(x.ad) || kapsam[ad].islem.push(x.ad)); }); (kapsam[ad] ||= { islem: [] }).sonuc = sonuc[0]; console.log(sonuc, ad); await p.context().close();
  }
  await b.close(); c?.kapat(); if (process.env.GEZI_CIKTI) fs.writeFileSync(process.env.GEZI_CIKTI, JSON.stringify(kapsam, null, 1)); process.exit(kotu ? 1 : 0);
})();
