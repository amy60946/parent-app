// Her ekrandaki her düğmeye, temiz hâlden başlayarak bir kez basar; hatayı, yanıtsız kalan düğmeyi ve tetiklenen sunucu
// işlemlerini yazar. Kullanım: node tests/gezi/gezgin.cjs [ekran adı | cikis] [--kes] (--kes: basmadan önce bağlantı koparılır)
const fs = require('fs'); const path = require('path');
const { git, tarayici, temizHal, ac, cagrilar } = require('./ortak.cjs');
const EKRANLAR = require('./ekranlar.cjs');
const kes = process.argv.includes('--kes'); const yalniz = process.argv.slice(2).find((a) => !a.startsWith('--'));
const DERIN = Number(process.env.DERIN || 1); const KOL = Number(process.env.KOL || 8);

const liste = (p) => p.evaluate(() => {
  document.querySelectorAll('[data-gezi]').forEach((e) => e.removeAttribute('data-gezi'));
  const gorunur = (e) => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && e.checkVisibility({ opacityProperty: false }); };
  // En üstteki pencere / ekran: arkada kalan sekmenin düğmeleri sayılmaz
  const hepsi = [...document.querySelectorAll('button,[role=button],[role=radio],[role=checkbox],[role=switch],[role=tab],[role=link],[tabindex="0"],a[href]')].filter(gorunur);
  const ust = hepsi.filter((e) => { e.scrollIntoView({ block: 'center', inline: 'center' }); const r = e.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return t && (e.contains(t) || t.contains(e)); });
  ust.forEach((e, i) => e.setAttribute('data-gezi', String(i)));
  return ust.map((e) => ({ ad: (e.getAttribute('aria-label') || e.innerText || e.getAttribute('role') || '?').replace(/\s+/g, ' ').trim().slice(0, 60), kapali: e.getAttribute('aria-disabled') === 'true', x: e.tagName, tur: (e.getAttribute('role') || '') + e.className }));
});
// Aynı görünen satırlar (şablon listesi, avatarlar) aynı işi yapar: her türden ilk `en` tanesi denenir
const ornekle = (l, en) => { const say = {}; return l.map((x, i) => [x, i]).filter(([x]) => !x.kapali && (say[x.tur] = (say[x.tur] || 0) + 1) <= en); };
const iz = (p) => p.evaluate(() => { const h = document.body.innerHTML.replace(/ data-gezi="\d+"/g, ''); return h.length + ':' + [...h].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7); });

const satirlar = (p) => p.evaluate(() => document.body.innerText.split('\n').map((x) => x.trim()).filter(Boolean));
const YAZMA = /insert|update|upsert|delete|_save|respond|review_|_set\b|create_|cancel|request|decide|approve|remove|buy|gift/;
const UYARI = /tekrar dene|kaydedilemedi|gönderilemedi|yüklenemedi|bağlantı|yapılamadı|açılamadı/i;

(async () => {
  let b = await tarayici(); const depo = await temizHal(b); const disari = await temizHal(b, { veri: 'd.sessions.parent = null' }); // oturum kapalı hâl
  const is = []; const sonuc = []; const rpc = new Map();
  const say = (l) => l.forEach((c) => rpc.set(`${c.tur} ${c.ad}`, (rpc.get(`${c.tur} ${c.ad}`) || 0) + 1));
  const git2 = async (p, e) => {
    await git(p, e.ekran, e.params); await p.waitForTimeout(e.bekle || 700);
    if (e.kapat) { await p.getByText(e.kapat, { exact: true }).last().click({ timeout: 1500 }).catch(() => {}); await p.waitForTimeout(500); }
  };
  const dene = async (e, yol) => {
    const p = await ac(b, e.cikis ? disari : depo);
    try {
      await git2(p, e);
      let l = await liste(p); let ad = '';
      for (const [n, i] of yol.entries()) {
        const son = n === yol.length - 1;
        if (!l[i]) return;
        ad += (ad ? ' › ' : '') + l[i].ad;
        const once = await iz(p); const cOnce = (await cagrilar(p)).length; const onceki = new Set(l.map((x) => x.ad)); const oncekiYazi = kes ? new Set(await satirlar(p)) : null;
        if (son && kes) await p.evaluate(() => { window.__kes = true; });
        await p.locator(`[data-gezi="${i}"]`).click({ timeout: 2500, force: true }).catch((x) => p.hatalar.push('TIKLANAMADI ' + x.message.slice(0, 60)));
        await p.waitForTimeout(son ? 900 : 700);
        const yeni = (await cagrilar(p)).slice(cOnce);
        if (son) {
          const degisti = (await iz(p)) !== once || !!p.sonPencere;
          // Bağlantı kopukken yazma işlemi: ekranda yeni bir uyarı çıkmalı; hata uyarıdan geç gelebilir
          let yazi; if (kes && yeni.some((c) => c.hata && YAZMA.test(c.ad))) { await p.waitForTimeout(1500); yazi = (await satirlar(p)).filter((x) => !oncekiYazi.has(x)).join(' / ').slice(0, 200); }
          sonuc.push({ ekran: e.ad || e.ekran, dugme: ad, kapali: l[i].kapali, degisti, cagri: yeni.map((c) => c.ad + (c.hata ? ' ✖' + c.hata.slice(0, 80) : '')), hata: p.hatalar, uyari: p.sonPencere, ...(yazi !== undefined && { yazi }) });
          say(await cagrilar(p));
          if (yol.length < DERIN) { const l2 = await liste(p); ornekle(l2.map((x) => (onceki.has(x.ad) ? { ...x, kapali: true } : x)), 3).forEach(([, j]) => is.push([e, [...yol, j]])); }
        }
        l = await liste(p);
      }
    } finally { await p.context().close(); }
  };
  for (const e of [...EKRANLAR, ...EKRANLAR.cikis.map((x) => ({ ...x, cikis: true }))].filter((x) => !yalniz || (x.ad || x.ekran) === yalniz || (yalniz === 'cikis' && x.cikis))) {
    const p = await ac(b, e.cikis ? disari : depo); await git2(p, e); const l = await liste(p); say(await cagrilar(p));
    if (p.hatalar.length) sonuc.push({ ekran: e.ad || e.ekran, dugme: '(açılış)', hata: p.hatalar, cagri: [], degisti: true });
    ornekle(l, 6).forEach(([, i]) => is.push([e, [i]]));
    l.forEach((x) => { if (x.kapali) sonuc.push({ ekran: e.ad || e.ekran, dugme: x.ad, kapali: true, degisti: true, cagri: [], hata: [] }); });
    await p.context().close();
  }
  let acan = null; const tazele = () => (acan ||= (async () => { if (!b.isConnected()) b = await tarayici(); acan = null; })());
  let n = 0; const out = process.env.GEZI_CIKTI || path.join(require('os').tmpdir(), 'moyo-gezi.json');
  const yaz = () => fs.writeFileSync(out, JSON.stringify({ n, kalan: is.length, sonuc, rpc: Object.fromEntries(rpc) }, null, 1));
  const kol = async () => { while (is.length) { const [e, y] = is.shift(); if (++n % 100 === 0) yaz(); await dene(e, y).catch(async (x) => {
    // Tarayıcı kapandıysa (bellek) yenisi açılır, deneme bir kez daha yapılır
    if (/has been closed|crash/i.test(x.message)) { await tazele(); return dene(e, y); }
    throw x;
  }).catch((x) => sonuc.push({ ekran: e.ad || e.ekran, dugme: y.join('>'), hata: ['DENEME ' + x.message.slice(0, 120)], cagri: [], degisti: true })); } };
  // Derinleşen denemeler sıraya sonradan girer: kollar sıra boşalana dek döner
  await Promise.all(Array.from({ length: KOL }, async (_, i) => { await new Promise((r) => setTimeout(r, i * 150)); await kol(); await new Promise((r) => setTimeout(r, 6000)); await kol(); }));
  await b.close();
  yaz();
  const h = sonuc.filter((s) => s.hata?.length); const y = sonuc.filter((s) => !s.degisti && !s.cagri.length && !s.hata?.length);
  if (kes) { const u = sonuc.filter((x) => x.yazi !== undefined); const sessiz = u.filter((x) => !UYARI.test(x.yazi)); console.log(`bağlantı kopukken yazma: ${u.length} · uyarısız: ${sessiz.length}`); sessiz.forEach((x) => console.log(`  ${x.ekran} › ${x.dugme}: ${x.yazi || '(yeni yazı yok)'}`)); if (sessiz.length) process.exitCode = 1; }
  // Uygulama hatası (yavaş makinede basılamayan düğme sayılmaz)
  const gercek = h.filter((x) => x.hata.some((t) => !/^(TIKLANAMADI|DENEME)/.test(t))); gercek.slice(0, 20).forEach((x) => console.log(`HATA ${x.ekran} › ${x.dugme}: ${x.hata.join(' · ').slice(0, 200)}`)); if (gercek.length) process.exitCode = 1;
  console.log(`${n} dokunuş · hata ${h.length} · yanıtsız ${y.length} · ${[...rpc.keys()].filter((k) => k.startsWith('rpc')).length} sunucu işlevi · ${out}`);
})();
