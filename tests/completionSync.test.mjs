// "Yaptım" kayıtlarının canlı eşitlemesi (25 Aralık 2026): olay satırı doğrudan işlenir. Çalıştırma: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCompletionSync as create, patchCompletions } from '../src/lib/completionSync.ts';

const createCompletionSync = () => { const s = create(); return { ...s, apply: (st, ev) => patchCompletions(st, s.resolve(ev)) }; };
const row = (id, task, status = 'pending', child = 'c', date = '2026-12-25') => ({ id, task_id: task, child_id: child, date, status });
const K = (task) => `${task}|c|2026-12-25`;

test('ekleme, durum değişikliği ve silme', () => {
  const s = createCompletionSync();
  let st = s.finish(s.begin(), [row('1', 'a')]);
  assert.deepEqual(st, { [K('a')]: 'pending' });
  st = s.apply(st, [{ type: 'set', row: row('2', 'b') }, { type: 'set', row: row('1', 'a', 'approved') }]);
  assert.deepEqual(st, { [K('a')]: 'approved', [K('b')]: 'pending' });
  st = s.apply(st, [{ type: 'delete', id: '2' }]);
  assert.deepEqual(st, { [K('a')]: 'approved' });
});

test('başka ailenin silme olayı ve değişmeyen satır ekranı yeniden çizdirmez', () => {
  const s = createCompletionSync();
  const st = s.finish(s.begin(), [row('1', 'a')]);
  assert.equal(s.apply(st, [{ type: 'delete', id: 'yabancı' }]), st);
  assert.equal(s.apply(st, [{ type: 'set', row: row('1', 'a') }]), st);
});

test('hızlı kaldır ve yeniden işaretle: eski satırın geç gelen silmesi yeni işareti kaldırmaz', () => {
  const s = createCompletionSync();
  let st = s.finish(s.begin(), [row('1', 'a')]);
  st = s.apply(st, [{ type: 'set', row: row('2', 'a') }, { type: 'delete', id: '1' }]);
  assert.deepEqual(st, { [K('a')]: 'pending' });
});

test('okuma sürerken gelen olay eski anlık görüntüyle ezilmez', () => {
  const s = createCompletionSync();
  const t = s.begin();
  s.note({ type: 'set', row: row('9', 'yeni') });
  assert.deepEqual(s.finish(t, [row('1', 'a')]), { [K('a')]: 'pending', [K('yeni')]: 'pending' });
  // sonraki okumada eski olay yeniden işlenmez
  assert.deepEqual(s.finish(s.begin(), []), {});
});

test('geç dönen eski okuma ve başarısız okuma durumu değiştirmez', () => {
  const s = createCompletionSync();
  const old = s.begin(), now = s.begin();
  assert.deepEqual(s.finish(now, [row('1', 'a', 'approved')]), { [K('a')]: 'approved' });
  assert.equal(s.finish(old, [row('1', 'a')]), null);
  assert.equal(s.finish(s.begin(), null), null);
});

test('hesap değişince yoldaki okuma yazılmaz', () => {
  const s = createCompletionSync();
  const t = s.begin();
  s.reset();
  assert.equal(s.finish(t, [row('1', 'a')]), null);
});

test('stres: rastgele olaylar, tam okumayla aynı sonuç', () => {
  let seed = 7;
  const rnd = (n) => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed % n; };
  const s = createCompletionSync();
  const db = new Map(); let id = 0;
  let st = s.finish(s.begin(), []);
  for (let i = 0; i < 20000; i++) {
    const k = `t${rnd(60)}`;
    const cur = [...db.values()].find((r) => r.task_id === k);
    let e;
    if (!cur) { const r = row(String(++id), k); db.set(r.id, r); e = { type: 'set', row: r }; }
    else if (rnd(3)) { const r = { ...cur, status: ['pending', 'approved', 'rejected'][rnd(3)] }; db.set(r.id, r); e = { type: 'set', row: r }; }
    else { db.delete(cur.id); e = { type: 'delete', id: cur.id }; }
    st = s.apply(st, [e]);
  }
  assert.deepEqual(st, Object.fromEntries([...db.values()].map((r) => [K(r.task_id), r.status])));
});

test('okuma sürerken silinen, henüz bilinmeyen satır geri gelmez', () => {
  const s = createCompletionSync();
  const t = s.begin();
  assert.equal(s.knows('9'), false);
  assert.equal(s.busy(), true);
  s.note({ type: 'delete', id: '9' });
  assert.deepEqual(s.finish(t, [row('1', 'a'), row('9', 'b')]), { [K('a')]: 'pending' });
  assert.equal(s.busy(), false);
});

test('ikinci okuma başarısız olursa birincinin sonucu kaybolmaz', () => {
  const s = createCompletionSync();
  const first = s.begin(); const second = s.begin();
  assert.equal(s.finish(second, null), null);
  assert.deepEqual(s.finish(first, [row('1', 'a')]), { [K('a')]: 'pending' });
});
