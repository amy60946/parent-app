// İki önizleme derlemesini (ONCE, SONRA: app.html yolları) yan yana gezer: her ekranın yazıları, düğmeleri ve görüntüsü aynı mı,
// TIKLA=1 iken her düğme iki sürümde de aynı sonucu veriyor mu (yazı + sunucu çağrıları). Kod çıkarma ve yeniden düzenleme sonrası için.
// Aynı deneme verisi, aynı saat, aynı rastgele sayılar. Görüntüler CIKTI klasörüne yazılır; aynı olmayan çiftler listelenir.
const fs = require('fs'); const path = require('path');
const { git, tarayici, temizHal, cagrilar } = require('./ortak.cjs'); const EKRANLAR = require('./ekranlar.cjs');
const { ONCE, SONRA, CIKTI = 'karsilastir', TIKLA, KOL = '4', EKRAN } = process.env;
const BOYLAR = { telefon: [390, 844], uzun: [390, 2600], android: [412, 915], ipad: [1024, 1366], ipadyatay: [1366, 1024] };
const boylar = (process.env.BOYLAR || (TIKLA ? 'uzun' : 'telefon,uzun,android,ipad,ipadyatay')).split(',');
const SAAT = new Date('2026-12-23T15:20:00+03:00'); // Çarşamba öğleden sonra
const DUGME = 'button,[role=button],[role=switch],[role=checkbox],[role=radio],[role=tab],[role=link],[tabindex="0"]';

async function sayfa(b, html, depo, [width, height]) {
  const c = await b.newContext({ viewport: { width, height }, timezoneId: 'Europe/Istanbul', locale: 'tr-TR', reducedMotion: 'reduce' });
  const p = await c.newPage(); p.setDefaultTimeout(4000); p.hatalar = [];
  p.on('pageerror', (e) => p.hatalar.push(e.message.slice(0, 160)));
  p.on('dialog', (d) => d.accept().catch(() => {}));
  await p.clock.install({ time: SAAT });
  await c.addInitScript(([depo, cevap]) => {
    for (const [k, v] of Object.entries(depo)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v);
    let s = 7; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    window.__cagrilar = []; window.__cevap = cevap; window.open = (u) => { window.__cagrilar.push({ tur: 'baglanti', ad: String(u).slice(0, 120), hata: null }); return null; };
    window.print = () => window.__cagrilar.push({ tur: 'yazdir', ad: 'print', hata: null });
  }, [depo, JSON.parse(process.env.CEVAP || '{}')]);
  await p.goto('file://' + html); await p.getByText('Bugün', { exact: true }).first().waitFor({ timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(700); return p;
}
const yazi = (p) => p.evaluate(() => document.body.innerText.replace(/[ \t]+/g, ' ').replace(/\n+/g, '\n'));
const dugmeler = (p) => p.evaluate((sec) => [...document.querySelectorAll(sec)].filter((x) => x.checkVisibility() && x.getBoundingClientRect().width > 0 && !x.closest('[aria-hidden=true]'))
  .map((x, i) => { x.dataset.k = i; return (x.getAttribute('aria-label') || x.innerText || x.getAttribute('role') || '').replace(/\s+/g, ' ').trim().slice(0, 80); }), DUGME);
const fark = (a, b) => { const A = new Set(a), B = new Set(b); return { eksik: [...A].filter((x) => !B.has(x)).slice(0, 8), fazla: [...B].filter((x) => !A.has(x)).slice(0, 8) }; };
const ozetCagri = (l) => l.map((x) => `${x.tur}:${x.ad}${x.hata ? '✖' : ''}`).sort();

// Görüntüler bayt bayt aynı değilse tarayıcıda piksel piksel sayılır: farklı piksel sayısı ve kapladığı alan
async function piksel(b, A, B) {
  if (A.equals(B)) return null;
  const p = await b.newPage();
  const r = await p.evaluate(async (u) => {
    const [x, y] = await Promise.all(u.map(async (s) => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height); }));
    if (x.width !== y.width || x.height !== y.height) return { boy: [x.width, x.height, y.width, y.height] };
    let n = 0, a = [1e9, 1e9, 0, 0];
    for (let i = 0; i < x.data.length; i += 4) if (Math.abs(x.data[i] - y.data[i]) + Math.abs(x.data[i + 1] - y.data[i + 1]) + Math.abs(x.data[i + 2] - y.data[i + 2]) > 12) { n++; const X = (i / 4) % x.width, Y = Math.floor(i / 4 / x.width); a = [Math.min(a[0], X), Math.min(a[1], Y), Math.max(a[2], X), Math.max(a[3], Y)]; }
    return n ? { piksel: n, alan: a } : null;
  }, [A.toString('base64'), B.toString('base64')]);
  await p.close(); return r;
}
async function ekranaGit(p, e) {
  await git(p, e.ekran, e.params); await p.waitForTimeout((e.bekle || 800) + 500);
  if (e.kapat) { await p.getByText(e.kapat, { exact: true }).last().click({ timeout: 1200 }).catch(() => {}); await p.waitForTimeout(500); }
}
(async () => {
  fs.mkdirSync(CIKTI, { recursive: true }); const b = await tarayici(); const depo = await temizHal(b); const farklar = []; let n = 0, pay = 0;
  const isler = [];
  for (const e of EKRANLAR.filter((x) => !EKRAN || (x.ad || x.ekran) === EKRAN)) for (const boy of boylar) isler.push({ e, boy });
  const kol = async () => {
    for (let is; (is = isler.shift());) {
      const { e, boy } = is; const ad = e.ad || e.ekran; const cift = [];
      for (const html of [ONCE, SONRA]) { const p = await sayfa(b, html, depo, BOYLAR[boy]); await ekranaGit(p, e); cift.push(p); }
      const y = await Promise.all(cift.map(yazi)); const d = await Promise.all(cift.map(dugmeler));
      if (!TIKLA) {
        const ad2 = `${ad}-${boy}`.replace(/[^\wğüşıöçĞÜŞİÖÇ-]+/g, '_');
        const foto = []; for (const [i, p] of cift.entries()) foto.push(await p.screenshot({ path: path.join(CIKTI, `${ad2}.${i ? 'sonra' : 'once'}.png`), animations: 'disabled' }));
        const px = await piksel(b, foto[0], foto[1]); n++; const f = fark(y[0].split('\n'), y[1].split('\n')); const g = fark(d[0], d[1]);
        if (y[0] !== y[1] || d[0].join() !== d[1].join() || px || cift[1].hatalar.length) {
          // Aynı fark eski sürümü kendisiyle karşılaştırınca da çıkıyorsa (uzun listenin çizim sırası gibi) sürümden değildir
          const q = await sayfa(b, ONCE, depo, BOYLAR[boy]); await ekranaGit(q, e); const yq = await yazi(q), dq = await dugmeler(q), fq = await q.screenshot({ animations: 'disabled' }); await q.context().close();
          if (cift[1].hatalar.length || yq !== y[1] || dq.join() !== d[1].join() || await piksel(b, fq, foto[1])) farklar.push({ ad, boy, px, yazi: f, dugme: g, hata: cift[1].hatalar }); else pay++;
        }
        for (const p of cift) await p.context().close(); continue;
      }
      for (const p of cift) await p.context().close();
      const gorulen = new Set(); let m = 0;
      for (let i = 0; i < d[0].length; i++) {
        const kalip = d[0][i].replace(/\d+/g, '#'); if (gorulen.has(kalip) || m >= 45) continue; gorulen.add(kalip); m++;
        const j = d[1].indexOf(d[0][i]); if (j < 0) { farklar.push({ ad, boy, dugme: d[0][i], sorun: 'sonra yok' }); continue; }
        // Fark çıkarsa bir kez daha, yazının durulması beklenerek denenir (uzun listeler parça parça çizilir)
        let son;
        for (const sabirli of [false, true]) {
          son = [];
          for (const [k, html] of [ONCE, SONRA].entries()) {
            const p = await sayfa(b, html, depo, BOYLAR[boy]); await ekranaGit(p, e); await dugmeler(p); const once = (await cagrilar(p)).length;
            const h = await p.locator(`[data-k="${k ? j : i}"]`).click({ timeout: 2500 }).then(() => null, (x) => x.message.split('\n')[0].slice(0, 90)); await p.waitForTimeout(900);
            let y = await yazi(p); if (sabirli) for (let t = 0; t < 12; t++) { await p.waitForTimeout(700); const y2 = await yazi(p); if (y2 === y && t > 3) break; y = y2; }
            son.push({ y, c: ozetCagri((await cagrilar(p)).slice(once)), h, x: p.hatalar }); await p.context().close();
          }
          if (son[0].y === son[1].y && son[0].c.join() === son[1].c.join() && son[0].h === son[1].h && !son[1].x.length) break;
        }
        n++; const [A, B] = son;
        if (A.y !== B.y || A.c.join() !== B.c.join() || A.h !== B.h || B.x.length) farklar.push({ ad, boy, dugme: d[0][i], yazi: fark(A.y.split('\n'), B.y.split('\n')), cagri: fark(A.c, B.c), basma: [A.h, B.h], hata: B.x });
        fs.writeFileSync(path.join(CIKTI, 'farklar.json'), JSON.stringify({ n, kalan: isler.length, farklar }, null, 1));
      }
    }
  };
  await Promise.all(Array.from({ length: +KOL }, kol)); await b.close();
  fs.writeFileSync(path.join(CIKTI, 'farklar.json'), JSON.stringify({ n, kalan: 0, farklar }, null, 1));
  console.log(`${n} karşılaştırma, ${farklar.length} fark${pay ? `, ${pay} ölçüm payı (eski sürüm kendisiyle de böyle)` : ''}`); for (const f of farklar.slice(0, 40)) console.log(JSON.stringify(f).slice(0, 420));
  process.exit(farklar.length ? 1 : 0);
})();
