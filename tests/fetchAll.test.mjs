// Sayfa sayfa okuma (17 Aralık 2026: 1000 satırı aşan ailede yeni "Yaptım"lar onay listesinden düşüyordu). Çalıştırma: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchAll } from '../src/lib/fetchAll.ts';

// Sunucu taklidi: satırları sırayla tutar, istenen aralığı döndürür ama tek yanıtta en çok `cap` satır verir (Max rows)
const server = (n, cap) => {
  const all = Array.from({ length: n }, (_, i) => i);
  const calls = [];
  const page = async (from, to) => { calls.push([from, to]); return { data: all.slice(from, Math.min(to + 1, from + cap)), error: null }; };
  return { all, calls, page };
};

test('tek sayfadan az satır: tek istek', async () => {
  const s = server(7, 1000);
  const r = await fetchAll(s.page, 1000);
  assert.deepEqual(r.data, s.all);
  assert.equal(s.calls.length, 1);
});

test('1000 satırı aşan aile: hiçbir satır düşmez (eskiden ilk 1000 geliyordu)', async () => {
  const s = server(2345, 1000);
  const r = await fetchAll(s.page, 1000);
  assert.equal(r.data.length, 2345);
  assert.deepEqual(r.data, s.all);
  assert.deepEqual(s.calls, [[0, 999], [1000, 1999], [2000, 2999]]);
});

test('tam sayfa katı: son boş sayfayla biter', async () => {
  const s = server(2000, 1000);
  const r = await fetchAll(s.page, 1000);
  assert.equal(r.data.length, 2000);
  assert.equal(s.calls.length, 3);
});

test('hata: veri yerine hata döner, eldeki liste bozulmaz', async () => {
  const r = await fetchAll(async (from) => (from === 0 ? { data: [1, 2], error: null } : { data: null, error: { message: 'x' } }), 2);
  assert.equal(r.data, null);
  assert.deepEqual(r.error, { message: 'x' });
});
