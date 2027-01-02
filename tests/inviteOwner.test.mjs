// Bekleyen davet kodunun sahibi (src/lib/inviteOwner.ts). İki createInvites aynı depoyla = tarayıcıda iki sekme.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createInvites, parseRecord } from '../src/lib/inviteOwner.ts';

const BAG = 'a'.repeat(32), ben = { id: 'u1' }, baska = { id: 'u2' };
const bekle = (ms = 2) => new Promise((r) => setTimeout(r, ms));
const kutu = () => { let v = null; return { get: () => v, set: (x) => { v = x; }, del: () => { v = null; } }; };
const depo = () => { const k = kutu(); return { ...k, oku: k.get, get: async () => { const v = k.get(); await bekle(); return v; }, set: async (x) => { await bekle(); k.set(x); }, del: async () => { await bekle(); k.del(); } }; };
const gir = (s, u) => s.enter(async () => { await bekle(); return u; }, (r) => r?.id);
const soran = (yanit) => { const f = async (k) => { f.kodlar.push(k); return yanit; }; f.kodlar = []; return f; };

test('eski biçim, bozuk kayıt', () => {
  assert.equal(parseRecord('EVLAT2').key, 'EVLAT2'); assert.equal(parseRecord('{bozuk'), null); assert.equal(parseRecord(null), null); assert.equal(parseRecord('{"key":1}'), null);
});
test('yazan kişinin süren girişi: sorulmaz, oturum olayı girişten önce gelse de', async () => {
  const s = createInvites(depo(), kutu()), ask = soran(false); await s.typed('EVLAT2');
  const g = gir(s, ben); assert.equal(await s.take(ben, ask), 'EVLAT2'); await g; assert.equal(ask.kodlar.length, 0);
});
test('kayıt başarılı, uygulama kapandı: yalnız o hesapta kendiliğinden', async () => {
  const d = depo(), s = createInvites(d, kutu()); await s.typed('EVLAT2'); await gir(s, ben);
  const ask = soran(true); assert.equal(await createInvites(d, kutu()).take(ben, ask), 'EVLAT2'); assert.equal(ask.kodlar.length, 0);
});
test('kayıt başarısız ya da hata: kimseye bağlanmaz', async () => {
  const d = depo(), s = createInvites(d, kutu()); await s.typed('EVLAT2'); await gir(s, null);
  await assert.rejects(s.enter(async () => { throw new Error('ağ'); }, () => 'u1'));
  const ask = soran(false); assert.equal(await createInvites(d, kutu()).take(ben, ask), null); assert.deepEqual(ask.kodlar, ['EVLAT2']); assert.equal(d.oku(), null);
});
test('kayıttan sonra aynı ekranda başka hesapla giriş: sorulur', async () => {
  const s = createInvites(depo(), kutu()); await s.typed('EVLAT2'); await gir(s, ben); await gir(s, baska);
  const ask = soran(false); await s.take(baska, ask); assert.deepEqual(ask.kodlar, ['EVLAT2']);
});
test('giriş bırakıldı: sonraki girişte sorulur', async () => {
  const s = createInvites(depo(), kutu()); await s.typed('EVLAT2'); s.leave(); await gir(s, baska);
  const ask = soran(true); assert.equal(await s.take(baska, ask), 'EVLAT2'); assert.equal(ask.kodlar.length, 1); assert.equal(await s.take(baska, ask), 'EVLAT2'); assert.equal(ask.kodlar.length, 1);
});
test('iki sekme, iki kod: hiçbir sekme öteki sekmenin girişinde sorulmadan kullanmaz', async () => {
  const d = depo(), bir = createInvites(d, kutu()), iki = createInvites(d, kutu());
  await bir.typed('AAAAA2'); await iki.typed('BBBBB2'); await gir(bir, ben); // oturum olayı ikinci sekmeye de yayılır
  const a = soran(false), b = soran(false); await iki.take(ben, b); assert.deepEqual(b.kodlar, ['BBBBB2']);
  await iki.typed('BBBBB2'); await bir.take(ben, a); assert.deepEqual(a.kodlar, ['BBBBB2']); assert.equal(await bir.flowKey(), null);
});
test('Google (web): aynı sekmenin dönüşünde bağlanır; iptal, başka sekme ve yeni deneme bağlamaz', async () => {
  const d = depo(), sekme = kutu(); let s = createInvites(d, sekme); await s.typed('EVLAT2'); s.socialStart();
  s = createInvites(d, sekme); s.socialBack(); await gir(s, ben); let ask = soran(false); assert.equal(await s.take(ben, ask), 'EVLAT2'); assert.equal(ask.kodlar.length, 0);
  for (const olay of ['iptal', 'sekme', 'yeni']) {
    const d2 = depo(), k2 = kutu(); let t = createInvites(d2, k2); await t.typed('EVLAT2'); t.socialStart();
    t = createInvites(d2, olay === 'sekme' ? kutu() : k2); if (olay === 'iptal') t.socialEnd(); if (olay === 'yeni') t.socialStart();
    t.socialBack(); await gir(t, baska); ask = soran(false); await t.take(baska, ask); assert.equal(ask.kodlar.length, 1, olay);
  }
});
test('okuma sürerken gelen uzman bağlantısı ezilmez ve silinmez', async () => {
  const d = depo(), s = createInvites(d, kutu()); await s.typed('EVLAT2'); const g = gir(s, ben), al = s.take(ben), yeni = s.fromLink(BAG), sil = s.clear('EVLAT2');
  await Promise.all([g, al, yeni, sil]); assert.equal(await s.peek(), BAG); assert.equal(await s.take(baska), BAG);
});
test('sorulmadan alma (kayıt tamamlama): bağlı değilse beklemede kalır', async () => {
  const s = createInvites(depo(), kutu()); await s.typed('EVLAT2'); s.leave(); assert.equal(await s.take(ben), null); assert.equal(await s.peek(), 'EVLAT2');
});
test('geç gelen giriş yanıtı sonradan yazılan kodu sahiplenmez', async () => {
  const s = createInvites(depo(), kutu()); let bitir; const g = s.enter(() => new Promise((r) => { bitir = r; }), (r) => r.id);
  await s.typed('EVLAT2'); bitir(ben); await g; const ask = soran(false); await s.take(ben, ask); assert.deepEqual(ask.kodlar, ['EVLAT2']);
});
test('yazılamayan kod eski kayda yenilmez, sahibi korunur ve çıkışta silinir', async () => {
  const d = depo(); await d.set('ESKI12');
  d.set = async () => { throw new Error('dolu'); };
  const s = createInvites(d, kutu());
  await s.typed('EVLAT2');
  assert.equal(await s.canRedirect(), false);
  await gir(s, ben);
  assert.equal(await s.take(baska), null);
  assert.equal(await s.take(ben), 'EVLAT2');
  await s.clear('ESKI12'); assert.equal(await s.peek(), 'EVLAT2');
  await s.clear(); assert.equal(await s.peek(), null);
  assert.equal(await s.canRedirect(), true);
});
test('okuma hatasında sahip bellekte kalır, kullanım sonrası kod geri gelmez', async () => {
  const d = depo(), s = createInvites(d, kutu());
  await s.typed('EVLAT2'); await gir(s, ben);
  assert.equal(await s.canRedirect(), true);
  d.get = async () => { throw new Error('okunamadı'); };
  assert.equal(await s.take(baska), null);
  assert.equal(await s.take(ben), 'EVLAT2');
  await s.clear('EVLAT2'); assert.equal(await s.peek(), null); assert.equal(d.oku(), null);
});
