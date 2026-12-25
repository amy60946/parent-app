import test from 'node:test';
import assert from 'node:assert/strict';
import { appError, createRecorder, dayOf, placeOf, screenOf, serverClass, serverPlace } from '../src/lib/appErrorsCore.ts';

const T = Date.UTC(2026, 11, 25, 9);
const row = (o = {}) => ({ version: '1.0.0', build: 280, os: 27, screen: 'Routine', kind: 'screen', cls: 'TypeError', place: 'RoutineCard', ...o });
const disk = (value = null) => ({ value, writes: 0, async read() { return this.value; }, async write(s) { this.writes++; this.value = s; }, async clear() { this.value = null; } });
const make = (store, answer = true) => { const sent = []; const r = createRecorder({ store, now: () => T, send: async (b) => { sent.push(b); return typeof answer === 'function' ? answer() : answer; } }); return { r, sent }; };

test('kapalıyken hiçbir şey birikmez ve gitmez; bekleyen kuyruk silinir', async () => {
  const d = disk(); const { r, sent } = make(d);
  await r.add(row()); await r.flush();                       // bayrak hiç açılmamış cihaz
  assert.equal(d.writes, 0); assert.equal(sent.length, 0);
  await r.setOn(false); await r.add(row({ place: 'x' })); await r.flush();
  assert.equal(d.value, null); assert.equal(sent.length, 0); assert.equal(r.off(), true);
  const e = disk(JSON.stringify([{ day: dayOf(T), ...row() }])); const b = make(e);
  await b.r.setOn(false); await b.r.flush();
  assert.equal(e.value, null); assert.equal(b.sent.length, 0);
});

test('aynı hata bir açılışta bir kez gider', async () => {
  const d = disk(); const { r, sent } = make(d);
  await r.setOn(true);
  await r.add(row()); await r.flush();
  await r.add(row()); await r.add(row({ build: 281 })); await r.flush();
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0], [{ day: '2026-12-25', ...row() }]);
  await r.add(row({ screen: 'Review' })); await r.flush();
  assert.equal(sent.length, 2);
  assert.equal(d.value, '[]');
});

test('bağlantı yokken cihazda kalır, sonraki açılışta gider; 7 günden eski ve 20 üstü atılır', async () => {
  const d = disk(); const a = make(d, false);
  await a.r.setOn(true); await a.r.add(row()); await a.r.flush();
  assert.equal(JSON.parse(d.value).length, 1);
  const old = [{ day: '2026-12-17', ...row({ place: 'eski' }) }, { day: '2026-12-18', ...row({ place: 'sinir' }) }];
  d.value = JSON.stringify([...old, ...JSON.parse(d.value)]);
  const b = make(d);
  await b.r.add(row({ place: 'erken' }));                    // ayar okunmadan önceki hata
  await b.r.setOn(true);
  assert.deepEqual(b.sent[0].map((x) => x.place), ['sinir', 'RoutineCard', 'erken']);
  assert.equal(d.value, '[]');
  const c = make(disk(), false); await c.r.setOn(true);
  for (let i = 0; i < 30; i++) await c.r.add(row({ place: `f${i}` }));
  await c.r.flush();
  assert.equal(c.sent[0].length, 20); assert.equal(c.sent[0][19].place, 'f29');
});

test('gönderim sırasında bayrak kapanırsa kuyruk geri gelmez', async () => {
  const d = disk(); let done; const { r } = make(d, () => new Promise((ok) => { done = ok; }));
  await r.setOn(true); await r.add(row()); const p = r.flush(); await new Promise((x) => setImmediate(x));
  await r.setOn(false); done(false); await p;
  assert.equal(d.value, null);
});

test('satırda ileti, yığın, adres yok', () => {
  const e = new TypeError('Ayşe Yılmaz ayse@ornek.com undefined is not a function');
  e.stack = `TypeError: ${e.message}\n    at RoutineCard (https://ebeveyn.moyoapp.com.tr/_expo/x.js?token=gizli:1:2)`;
  const s = appError(e);
  assert.deepEqual(s, { cls: 'TypeError', place: 'RoutineCard' });
  const ozel = new Error('x'); ozel.name = 'Ayşe'; ozel.stack = '';
  assert.deepEqual(appError(ozel), { cls: 'other', place: 'other' });
});

test('yer: kendi işlevimiz; dil, React ve adsız olanlar atlanır', () => {
  assert.equal(placeOf('E: x\n    at map (native)\n    at anonymous (address at main.jsbundle:1:9)\n    at saveTask (address at main.jsbundle:1:123)'), 'saveTask');
  assert.equal(placeOf('E\n    at Array.map (<anonymous>)\n    at async Object.saveTask (https://a/b.js:1:2)'), 'saveTask');
  assert.equal(placeOf('@https://a/b.js:1:2\nRoutineCard@https://a/b.js:1:2\nrenderWithHooks@https://a/b.js:3:4'), 'RoutineCard');
  assert.equal(placeOf('E\n    at renderWithHooks (https://a/b.js:1:2)\n    at sonraki (https://a/b.js:1:2)', '\n    at View\n    at RewardList (https://a/b.js:1:2)'), 'RewardList');
  assert.equal(placeOf(undefined), 'other');
});

test('bağlantı yokluğu, bilerek yazılan ileti ve sunucu hatası uygulama hatası sayılmaz', () => {
  assert.equal(appError(new TypeError('Failed to fetch')), null);
  assert.equal(appError(new TypeError('Network request failed')), null);
  assert.equal(appError(Object.assign(new Error('Bu kod kullanılmış'), { code: 'P0001' })), null);
  assert.equal(appError(Object.assign(new Error('x'), { code: 'PGRST202' })), null);
  const iv = new Error('x'); iv.name = 'Invariant Violation';
  assert.equal(appError(iv).cls, 'Invariant');
});

test('sunucu çağrısı: ad ve sınıf', () => {
  const u = 'https://p.supabase.co';
  assert.equal(serverPlace(`${u}/rest/v1/rpc/review_completion`), 'review_completion');
  assert.equal(serverPlace(`${u}/rest/v1/tasks?family_id=eq.123`), 'tasks');
  assert.equal(serverPlace(`${u}/functions/v1/invite-info?t=abc`), 'edge_invite_info');
  assert.equal(serverPlace(`${u}/rest/v1/rpc/track_app_errors`), null);
  assert.equal(serverPlace(`${u}/auth/v1/token?grant_type=password`), null);
  const c = (s, code, message = 'x', edge = false) => serverClass(s, { code, message }, edge);
  assert.equal(c(400, 'P0001', 'Kota doldu'), null);
  assert.equal(c(403, '42501', 'Giriş gerekli'), null);
  assert.equal(c(403, '42501', 'new row violates row-level security policy for table "tasks"'), 'permission');
  assert.equal(c(500, '57014'), 'timeout'); assert.equal(c(404, 'PGRST202'), 'missing');
  assert.equal(c(409, '23505', 'duplicate key value violates unique constraint "a_b"'), 'invalid');
  assert.equal(c(400, '22023', 'session_closed'), null); assert.equal(c(403, '42501', 'link_not_active'), null);   // anahtarlı ret
  assert.equal(c(409, '23505', 'request_pending'), null); assert.equal(c(500, 'XX000', 'session_closed'), 'server');
  assert.equal(c(403, '42501', 'permission denied for table profiles'), 'permission');
  assert.equal(c(429), 'rate_limit'); assert.equal(serverClass(502, null, false), 'server');
  assert.equal(c(400, undefined, 'x', true), null); assert.equal(serverClass(500, null, true), 'server');
});

test('ekran adı listeden', () => {
  assert.equal(screenOf('Uzmanım'), 'Uzmanim'); assert.equal(screenOf('Gelişim'), 'Gelisim');
  assert.equal(screenOf('Paywall'), 'other'); assert.equal(screenOf(undefined), 'other');
});
