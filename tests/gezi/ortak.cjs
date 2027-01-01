// Önizlemede (preview/out/app.html) uygulamayı gerçek bir tarayıcıyla gezen denemelerin ortak parçaları.
// Gerekenler: `bash preview/build.sh` ve playwright-core (ya da playwright) + bilgisayardaki Chrome. Canlı sunucuya bağlanmaz.
const path = require('path');
const { chromium } = (() => { try { return require('playwright-core'); } catch { return require('playwright'); } })();
const { prep } = require('../../store/capture/prep.js');
const HTML = process.env.PREVIEW_APP_HTML || path.resolve(__dirname, '../../preview/out/app.html');
const DEPO = 'pofi-onizleme-v14';

// Uygulamanın gezinmesini çağırır (React ağacındaki ilk `navigation`)
const git = (p, name, params) => p.evaluate(([name, params]) => {
  const has = (e) => Object.keys(e).find((k) => k.startsWith('__reactContainer$'));
  const el = [...document.querySelectorAll('*')].find(has);
  const st = [el[has(el)]];
  while (st.length) {
    const x = st.pop();
    if (!x) continue;
    const n = x.memoizedProps && x.memoizedProps.navigation;
    if (n && n.navigate) { n.navigate(name, params); return true; }
    st.push(x.sibling, x.child);
  }
  return false;
}, [name, params]);

const db = (p) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), DEPO);
const metin = (p) => p.evaluate(() => document.body.innerText);

async function tarayici() { return chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }); }

// Hazır deneme verisiyle tek kez açılır, deposu kopyalanır: her deneme aynı temiz hâlden başlar
async function temizHal(b, { clinic = true, veri } = {}) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, timezoneId: 'Europe/Istanbul', locale: 'tr-TR' });
  const p = await c.newPage();
  await prep(p, { clinic, oneri: true });
  if (veri) await p.evaluate(([k, src]) => { const d = JSON.parse(localStorage.getItem(k)); new Function('d', src)(d); localStorage.setItem(k, JSON.stringify(d)); }, [DEPO, veri]);
  // İlk açılış tanıtımları kapatılır ki denemeler ekranların kendisine bassın
  await p.reload(); await p.waitForTimeout(1800);
  for (const t of ['Şimdi değil', 'Atla']) { await p.getByText(t, { exact: true }).first().click({ timeout: 900 }).catch(() => {}); await p.waitForTimeout(400); }
  await p.waitForTimeout(400);
  const depo = await p.evaluate(() => Object.fromEntries(Object.entries(localStorage)));
  await c.close();
  return depo;
}

async function ac(b, depo, { viewport = { width: 390, height: 844 }, kes } = {}) {
  const c = await b.newContext({ viewport, timezoneId: 'Europe/Istanbul', locale: 'tr-TR' });
  await c.addInitScript(([depo, kes]) => {
    // İşaret localStorage'da: yük altında yenilenen sayfada sessionStorage bazen boş geliyor ve örnek veri yeniden yazılıyordu
    if (!localStorage.getItem('gezi')) { for (const [k, v] of Object.entries(depo)) localStorage.setItem(k, v); localStorage.setItem('gezi', '1'); }
    window.__cagrilar = []; if (kes) window.__kes = kes;
    window.open = (u) => { window.__cagrilar.push({ tur: 'baglanti', ad: String(u).slice(0, 120), hata: null }); return null; };
    window.print = () => window.__cagrilar.push({ tur: 'yazdir', ad: 'print', hata: null });
  }, [depo, kes]);
  const p = await c.newPage();
  p.setDefaultTimeout(4000);
  p.hatalar = [];
  p.on('pageerror', (e) => p.hatalar.push(e.message.slice(0, 200)));
  p.on('dialog', (d) => { p.sonPencere = d.message(); d.accept().catch(() => {}); });
  await p.goto('file://' + HTML);
  await p.getByText('Bugün', { exact: true }).first().waitFor({ timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(500);
  await p.getByText('Şimdi değil').first().click({ timeout: 400 }).catch(() => {});
  return p;
}
const cagrilar = (p) => p.evaluate(() => window.__cagrilar);
module.exports = { git, db, metin, tarayici, temizHal, ac, cagrilar, DEPO };
