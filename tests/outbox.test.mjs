import test from 'node:test';
import assert from 'node:assert/strict';
import { createOutbox, sendResult } from '../src/lib/outbox.ts';

// Sahte saat: bekleyen tek zamanlayıcı elle ilerletilir
function clock() {
  const list = [];
  return {
    list,
    set(fn, ms) { const t = { fn, ms }; list.push(t); return t; },
    clear(t) { const i = list.indexOf(t); if (i >= 0) list.splice(i, 1); },
    async fire() { const t = list.shift(); t.fn(); await new Promise((r) => setImmediate(r)); return t.ms; },
  };
}
const tickle = () => new Promise((r) => setImmediate(r));

test('ağ yokken 500 olay: olay başına istek yok, tek zamanlayıcı, aralık 5 dakikaya kadar açılır', async () => {
  const c = clock(); let calls = 0;
  const box = createOutbox(async () => { calls++; throw new Error('ağ yok'); }, c);
  for (let i = 0; i < 500; i++) { box.push(i); await tickle(); }
  assert.ok(calls <= 1, `istek: ${calls}`);
  assert.equal(c.list.length, 1);
  assert.equal(box.size(), 200);
  const waits = [];
  for (let i = 0; i < 7; i++) { waits.push(await c.fire()); assert.equal(c.list.length, 1); }
  assert.deepEqual(waits, [30_000, 60_000, 120_000, 240_000, 300_000, 300_000, 300_000]);
});

test('ağ gelince sıra korunur, olay ne kaybolur ne iki kez gider', async () => {
  const c = clock(); let down = true; const got = [];
  const box = createOutbox(async (b) => { if (down) return 'retry'; got.push(...b); return 'ok'; }, c);
  for (let i = 0; i < 120; i++) { box.push(i); await tickle(); }
  down = false;
  while (c.list.length) await c.fire();
  assert.deepEqual(got, Array.from({ length: 120 }, (_, i) => i));
  assert.equal(box.size(), 0);
});

test('gönderim sürerken gelen olaylar ikinci istek açmaz', async () => {
  const c = clock(); let open = 0, most = 0; const free = [];
  const box = createOutbox(() => { open++; most = Math.max(most, open); return new Promise((r) => free.push(() => { open--; r('ok'); })); }, c);
  for (let i = 0; i < 90; i++) box.push(i);
  box.flush(); box.flush();
  while (free.length || c.list.length) { if (free.length) { free.shift()(); await tickle(); } else await c.fire(); }
  assert.equal(most, 1); assert.equal(box.size(), 0);
});

test('sunucunun reddettiği paket atılır, sonsuza dek denenmez', async () => {
  const c = clock(); let calls = 0;
  const box = createOutbox(async () => { calls++; return sendResult(400, true); }, c);
  box.push('x'); await c.fire();
  assert.equal(calls, 1); assert.equal(c.list.length, 0); assert.equal(box.size(), 0);
  assert.deepEqual([0, 500, 503, 401, 429, 404, 422].map((s) => sendResult(s, true)), ['retry', 'retry', 'retry', 'retry', 'retry', 'drop', 'drop']);
  assert.equal(sendResult(200, false), 'ok');
});

test('gönderim sürerken "hemen gönder" istenirse kalanlar beklemeden gider (uygulama arka plana geçiyor)', async () => {
  const c = clock(); const got = []; const free = [];
  const box = createOutbox((b) => new Promise((r) => free.push(() => { got.push(...b); r('ok'); })), c);
  box.push(1); box.flush(); box.push(2); box.flush();
  free.shift()(); await tickle();
  assert.equal(free.length, 1);          // zamanlayıcı beklenmedi
  free.shift()(); await tickle();
  assert.deepEqual(got, [1, 2]); assert.equal(c.list.length, 0);
});
