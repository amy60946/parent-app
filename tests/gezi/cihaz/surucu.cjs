// kopru.ts ile konuşan taraf: akislar.cjs'in web'de Playwright ile yaptığını iPhone, iPad ve Android'in içinde yapar.
// CIHAZ=iphone|ipad|android, KIMLIK=<simülatör kimliği ya da adb adı>, ADB=<adb yolu>. `ws` paketi NODE_PATH'te olmalı.
const { execFileSync } = require('child_process'); const ws = require('ws'); const WebSocketServer = ws.WebSocketServer || ws.Server;
const CIHAZ = process.env.CIHAZ, KIMLIK = process.env.KIMLIK, ADB = process.env.ADB || 'adb', PAKET = process.env.PAKET || 'com.parentapp.ios';
const PORT = { iphone: 8799, ipad: 8798, android: 8797 }[CIHAZ]; const YAVAS = Number(process.env.YAVAS || 1); // yavaş cihazda beklemeler bu kadar katlanır
const uyu = (ms) => new Promise((r) => setTimeout(r, ms * YAVAS));
const calis = (c, ...a) => { try { return execFileSync(c, a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 60000 }); } catch { return ''; } };
let wss, bag, bekleyen = new Map(), no = 0, geldi;
function dinle() { if (wss) return; wss = new WebSocketServer({ port: PORT, host: '127.0.0.1' }); wss.on('connection', (s) => { s.on('message', (d) => { const r = JSON.parse(d); if (r.merhaba) { bag = s; geldi?.(); return; } const b = bekleyen.get(r.n); bekleyen.delete(r.n); if (b) r.h ? b[1](new Error(r.h)) : b[0](r.v); }); s.on('close', () => { if (bag === s) bag = null; }); s.on('error', () => {}); }); if (CIHAZ === 'android') calis(ADB, '-s', KIMLIK, 'reverse', `tcp:${PORT}`, `tcp:${PORT}`); }
const de = (is, a, sure = 15000) => new Promise((ok, ret) => { if (!bag) return ret(new Error('uygulama kapandı')); const n = ++no; const t = setTimeout(() => { bekleyen.delete(n); ret(new Error(`cihaz yanıt vermedi: ${is}`)); }, sure); bekleyen.set(n, [(v) => { clearTimeout(t); ok(v); }, (e) => { clearTimeout(t); ret(e); }]); bag.send(JSON.stringify({ n, is, a })); });
// Her akış yeniden açılan uygulamada, aynı temiz veriyle başlar
// Uygulamayı kapatıp verilen kayıtla açar (ac: temiz veri; reload: o anki veri)
async function baslat(depo) {
  dinle(); bag = null; const g = new Promise((r) => { geldi = r; });
  if (CIHAZ === 'android') { calis(ADB, '-s', KIMLIK, 'shell', 'am', 'force-stop', PAKET); calis(ADB, '-s', KIMLIK, 'shell', 'monkey', '-p', PAKET, '-c', 'android.intent.category.LAUNCHER', '1'); } else { calis('xcrun', 'simctl', 'terminate', KIMLIK, PAKET); calis('xcrun', 'simctl', 'launch', KIMLIK, PAKET); }
  await Promise.race([g, uyu(45000).then(() => { throw new Error('uygulama bağlanmadı'); })]); await de('ac', { ...depo, 'push-ask': `9:${Date.now()}` }, 30000); // bildirim izni ön sorusu akışın ortasında çıkmasın (elle denenir)
}
async function ac(depo) {
  await baslat(depo);
  for (let k = 0; k < 40; k++) { await uyu(250); if (/Bugün/.test(await de('metin'))) break; } await uyu(700);
  const p = new Sayfa(); for (const t of ['Şimdi değil', 'Atla']) if ((await dugmeler(p)).some((x) => x.ad === t)) await bas(p, t, { ms: 500 });
  return p;
}
const dugmeler = () => de('dugmeler');
const icerir = (x, t) => (t instanceof RegExp ? t.test(x) : x.includes(t));
const uyan = (ad) => (x) => (ad instanceof RegExp ? ad.test(x.ad) || ad.test(x.yazi) : x.ad === ad || x.yazi === ad);
async function bas(p, ad, { sira = -1, ms = 500, uzun = false } = {}) {
  // Yüklü bilgisayarda pencere geç açılabilir: önce kısa süre beklenir, sonra kaydırılarak aranır
  let l = await dugmeler(); for (let t = 0; !l.some(uyan(ad)) && t < 2400; t += 300) { await uyu(300); l = await dugmeler(); }
  for (let y = 0; !l.some(uyan(ad)) && y <= 6000; y += 700) { if (!(await de('kaydir', y))) break; await uyu(300); l = await dugmeler(); }
  const s = l.map((x, i) => [x, i]).filter(([x]) => uyan(ad)(x)).at(sira);
  if (!s) throw new Error(`"${ad}" düğmesi yok. Ekranda: ${l.map((x) => x.ad.slice(0, 28)).join(' · ').slice(0, 700)}`);
  if (s[0].kapali) throw new Error(`"${ad}" düğmesi kapalı`);
  await de(uzun ? 'uzun' : 'bas', s[1]); await uyu(ms);
}
async function doldur(sec, v, is = 'yaz') { let l = await de('alan'); for (let t = 0; !l.some(sec) && t < 2400; t += 300) { await uyu(300); l = await de('alan'); } const i = l.map((x, i) => [x, i]).filter(([x]) => sec(x)).at(-1)?.[1]; if (i == null) throw new Error(`yazı alanı yok; ekranda: ${l.map((x) => x.yer || x.ad).join(' · ')}`); await de(is, [i, v]); }
const yazGonder = async (p, yer, deger) => { await doldur((x) => icerir(x.yer, yer) || icerir(x.ad, yer), deger, 'yazGonder'); await uyu(200); };
const yaz = async (p, yer, deger) => { await doldur((x) => icerir(x.yer, yer) || icerir(x.ad, yer), deger); await uyu(200); };
const metin = () => de('metin'); const git = async (p, e, a) => de('git', [e, a]); const db = async () => JSON.parse((await de('depo'))['pofi-onizleme-v14']);
const cagrilar = () => de('cagrilar'); const ustMetin = async () => (await metin()).replace(/\s+/g, ' ');
// Akışlarda kullanılan Playwright parçaları
class Yer {
  constructor(tur, v) { this.tur = tur; this.v = v; this.k = -1; }
  locator() { return this; } last() { return this.nth(-1); } first() { return this.nth(0); } nth(k) { const y = new Yer(this.tur, this.v); y.k = k; y.once = this.once; return y; } or(o) { const y = new Yer(this.tur, this.v); y.oteki = o; return y; } and() { return this; }
  async liste() { if (this.tur === 'alan') return (await de('alan')).map((x, i) => ({ ...x, i })).filter(this.v); return (await dugmeler()).map((x, i) => ({ ...x, i })).filter(this.v); }
  async bul() { const x = (await this.liste()).at(this.k); if (!x) { if (this.oteki) return this.oteki.bul(); throw new Error('aranan öğe yok'); } return x; }
  async count() { return (await this.liste()).length; } async click() { await de('bas', (await this.bul()).i); await uyu(150); }
  async inputValue() { return (await this.bul()).deger; }
  async fill(v) { const x = await this.bul(); await de('yaz', [x.i, v]); await uyu(100); } async getAttribute(n) { return n === 'aria-checked' ? String(!!(await this.bul()).secili) : null; } async isChecked() { return !!(await this.bul()).secili; }
}
class Sayfa {
  hatalar = []; waitForTimeout(ms) { return uyu(ms); }
  getByRole(r) { return new Yer('dugme', (x) => x.rol === r); } getByText(t) { return new Yer('dugme', (x) => (t instanceof RegExp ? t.test(x.yazi) : x.yazi.includes(t))); }
  getByLabel(t) { return new Yer('alan', (x) => icerir(x.ad, t)); } getByPlaceholder(t) { return new Yer('alan', (x) => icerir(x.yer, t)); }
  locator(s) { return new Yer('alan', /password/.test(s) ? (x) => x.gizli : s === 'textarea' ? (x) => x.cok : () => true); }
  // Sayfada çalıştırılan küçük işlevler: depo, ekrandaki yazı ve seçili düğmeler
  async evaluate(f, a) { const d = await de('tumDepo'), t = await metin(), l = await dugmeler(); const yeni = [], w = {};
    const localStorage = { getItem: (k) => d[k] ?? null, setItem: (k, v) => yeni.push([k, String(v)]) }; const document = { body: { innerText: t }, querySelectorAll: (s) => { if (s !== '[role=radio][aria-checked=true]') throw new Error('cihazda yok: ' + s); return l.filter((x) => x.rol === 'radio' && x.secili).map((x) => ({ offsetParent: {}, getAttribute: () => x.ad })); } };
    const r = new Function('localStorage', 'document', 'window', 'a', `return (${f})(a)`)(localStorage, document, w, a); for (const y of yeni) await de('koy', y); if ('__kes' in w) await de('kes', w.__kes); return r; }
  async reload() { await baslat(await de('tumDepo')); }
  context() { return { close: async () => { this.hatalar.push(...(await de('hatalar').catch(() => []))); } }; } async screenshot() {}
}
const kapat = () => { wss?.close(); bag?.terminate(); };
module.exports = { ac, dugmeler, bas, yaz, yazGonder, metin, git, db, cagrilar, kapat, hatalar: () => de('hatalar'), ustMetin };
