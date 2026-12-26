import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { NOT_COUNTED, SCREEN_NAME, createScreenLog } from '../src/lib/screenLog.ts';

const app = readFileSync(new URL('../App.tsx', import.meta.url), 'utf8');
const named = [...app.matchAll(/<\w+\.Screen\s+name=["{']+([^"'}]+)/g)].map((m) => m[1]);
const routes = [...new Set(named)];

test('gezinmedeki her ekranın sayım adı var', () => {
  assert.equal(named.length, [...app.matchAll(/<\w+\.Screen\b/g)].length); // adı okunamayan ekran kalmasın
  const missing = routes.filter((r) => !SCREEN_NAME[r] && !NOT_COUNTED.includes(r));
  assert.deepEqual(missing, [], 'yeni ekranın adını src/lib/screenLog.ts içine yaz');
});

test('listede artık olmayan ekran kalmaz', () => {
  assert.deepEqual([...Object.keys(SCREEN_NAME), ...NOT_COUNTED].filter((r) => !routes.includes(r)), []);
});

test('adlar sunucunun kabul ettiği biçimde', () => {
  for (const n of Object.values(SCREEN_NAME)) assert.match(`screen.${n}`, /^[a-z][a-z0-9_.]{1,59}$/);
});

const run = () => { const out = []; return [createScreenLog((e) => out.push(e)), out]; };

test('aynı ekran üst üste yazılmaz, eğitimin alt ekranları tek ad', () => {
  const [s, out] = run();
  s.show('Ben'); s.show('Ben'); s.show('Training'); s.show('TrainingTask'); s.show('Ben');
  assert.deepEqual(out, ['screen.me', 'screen.training', 'screen.me']);
});

test('öne gelince açık ekran bir kez yeniden yazılır', () => {
  const [s, out] = run();
  s.show('Gelişim'); s.resume(); s.show('Gelişim');
  assert.deepEqual(out, ['screen.progress', 'screen.progress']);
});

test('açık ekran yokken ya da çıkıştan sonra önceki ekran yazılmaz', () => {
  const [s, out] = run();
  s.resume(); s.show('Aile'); s.reset(); s.resume(); s.show('Ben');
  assert.deepEqual(out, ['screen.family', 'screen.me']);
});
