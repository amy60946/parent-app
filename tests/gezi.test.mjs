import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

// Denemelerin (tests/gezi) hiçbir ekranı ve bildirim türünü atlamaması: yeni ekran ya da tür eklenince burası kırılır
const EKRANLAR = createRequire(import.meta.url)('./gezi/ekranlar.cjs');
const denenen = new Set([...EKRANLAR, ...EKRANLAR.cikis].map((e) => e.ekran).concat(Object.keys(EKRANLAR.akista)));
const app = fs.readFileSync('App.tsx', 'utf8');
const kayitli = new Set([...app.matchAll(/<Stack\.Screen name="(\w+)"/g)].map((m) => m[1]));

test('App.tsx içindeki her ekran denemelerde var', () => {
  assert.ok(kayitli.size > 25);
  assert.deepEqual([...kayitli].filter((e) => !denenen.has(e)), []);
  assert.deepEqual([...denenen].filter((e) => !kayitli.has(e)), [], 'kaldırılan ekran listede kalmış');
});
test('ayrı akışta denenen ekranın akış dosyası var ve o ekranı açıyor', () => {
  for (const [ekran, [dosya, yazi]] of Object.entries(EKRANLAR.akista)) assert.ok(fs.readFileSync(`tests/gezi/akislar/${dosya}.cjs`, 'utf8').includes(yazi), `${ekran}: "${yazi}" ${dosya}.cjs içinde yok`);
});
test('Bildirimler ekranının tanıdığı her tür bildirim denemesinde var', () => {
  const kod = fs.readFileSync('src/screens/NotificationsScreen.tsx', 'utf8');
  const simge = kod.slice(kod.indexOf('const icon'), kod.indexOf('};', kod.indexOf('const icon')));
  const turler = [...new Set([...simge.matchAll(/(\w+): '[\w-]+'/g)].map((m) => m[1]).concat([...kod.matchAll(/n\.kind === '(\w+)'/g)].map((m) => m[1])))];
  const deneme = fs.readFileSync('tests/gezi/akislar/bildirim.cjs', 'utf8');
  assert.ok(turler.length > 15, `yalnız ${turler.length} tür okundu`);
  assert.deepEqual(turler.filter((t) => !new RegExp(`\\b${t}\\b`).test(deneme)), []);
});
