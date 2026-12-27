// Yazı girilen, birkaç ekran süren akışlar baştan sona yapılır ve sonuç veritabanından okunur (ekranda "oldu" görünmesi yetmez).
// Kullanım: node tests/gezi/akislar.cjs [akış adı]
const { git, tarayici, temizHal, ac, cagrilar, db, metin } = require('./ortak.cjs');
const fs = require('fs'); const AKISLAR = {}; const akis = (ad, f, secenek = {}) => { AKISLAR[ad] = { f, secenek }; };
const bekle = (p, ms = 500) => p.waitForTimeout(ms);

// Görünen, en üstteki düğmeler
const dugmeler = (p) => p.evaluate(() => { const l = [...document.querySelectorAll('button,[role=button],[role=radio],[role=checkbox],[role=switch],[role=tab],[role=link],[tabindex="0"]')].filter((e) => { if (!e.checkVisibility() || (['INPUT', 'TEXTAREA'].includes(e.tagName) && e.type !== 'checkbox')) return false; const r = e.getBoundingClientRect(); if (r.width < 4) return false; const x = r.x + r.width / 2, y = r.y + r.height / 2; const t = document.elementFromPoint(x, y); return y > innerHeight || y < 0 || (t && (e.contains(t) || t.contains(e))); }); document.querySelectorAll('[data-a]').forEach((e) => e.removeAttribute('data-a')); return l.map((e, i) => { e.setAttribute('data-a', i); return { ad: (e.getAttribute('aria-label') || e.innerText).replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim(), yazi: e.innerText.replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim(), kapali: e.getAttribute('aria-disabled') === 'true' || e.disabled === true }; }); });
// Düğmeye adıyla (tam ya da RegExp) basar; yoksa ekrandaki düğmeleri söyleyerek durur. sira: aynı addan kaçıncı (-1 son)
async function bas(p, ad, { sira = -1, ms = 500 } = {}) {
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
  await p.locator(`[data-a="${s[1]}"]`).click({ timeout: 4000 }); await bekle(p, ms);
}
const yaz = async (p, yer, deger) => { const k = p.getByPlaceholder(yer).or(p.getByLabel(yer)).locator('visible=true').and(p.locator('input,textarea')).last(); await k.fill(deger, { timeout: 4000 }); await bekle(p, 150); };
const esit = (a, b, ne) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${ne}: beklenen ${JSON.stringify(b)}, bulunan ${JSON.stringify(a)}`); };
const dogru = (k, ne) => { if (!k) throw new Error(ne); };
const gorunur = async (p, re, ne) => dogru(re.test(await metin(p)), `${ne || re} ekranda yok: ${(await metin(p)).replace(/\s+/g, ' ').slice(-400)}`);
const yerel = (d = 0) => { const x = new Date(); x.setDate(x.getDate() + d); return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Istanbul' }).format(x); };

require('./akislar/rutin.cjs')({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, yerel, metin, dugmeler });
for (const f of ['odul', 'uzman', 'aile', 'hesap', 'bildirim']) { try { require.resolve(`./akislar/${f}.cjs`); } catch { continue; } require(`./akislar/${f}.cjs`)({ akis, git, bas, yaz, bekle, esit, dogru, gorunur, db, yerel, metin, dugmeler }); }

(async () => {
  const yalniz = process.argv[2]; const b = await tarayici(); let kotu = 0; const rpc = new Set(); const depolar = {};
  for (const [ad, { f, secenek }] of Object.entries(AKISLAR)) {
    if (yalniz && !ad.startsWith(yalniz)) continue;
    const an = JSON.stringify(secenek.veri || ''); depolar[an] ||= await temizHal(b, { clinic: true, veri: secenek.veri });
    const p = await ac(b, { ...depolar[an], ...(secenek.yerel || {}) }); let sonuc = '✓';
    try { await f(p); if (p.hatalar.length) throw new Error('sayfa hatası: ' + p.hatalar.join(' | ').slice(0, 300)); } catch (e) { sonuc = '✖ ' + e.message.slice(0, 900); kotu++; if (!/Ekranda:/.test(e.message)) sonuc += ' · Ekranda: ' + (await dugmeler(p).catch(() => [])).map((x) => x.ad.slice(0, 28)).join(' · ').slice(0, 700); if (process.env.RESIM) await p.screenshot({ path: `${process.env.RESIM}/akis-${ad.replace(/\W+/g, '-')}.png` }); }
    (await cagrilar(p).catch(() => [])).forEach((c) => c.tur === 'rpc' && !c.hata && rpc.add(c.ad)); console.log(sonuc, ad); await p.context().close();
  }
  await b.close(); if (process.env.GEZI_CIKTI) fs.writeFileSync(process.env.GEZI_CIKTI, JSON.stringify([...rpc].sort())); process.exit(kotu ? 1 : 0);
})();
