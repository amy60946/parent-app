import test from 'node:test';
import assert from 'node:assert/strict';
import { createSaveLine } from '../src/lib/saveLine.ts';

const setup = () => {
  const server = { a: true, b: true }; const shown = []; let errors = 0;
  const line = createSaveLine((x) => shown.push(x), () => { errors++; });
  line.loaded({ ...server });
  const send = (k, v, ms, fail) => () => new Promise((ok, no) => setTimeout(() => { if (fail) no(new Error('ağ')); else { server[k] = v; ok({ ...server }); } }, ms));
  return { server, shown, line, send, errors: () => errors };
};
test('yavaş ilk kayıt, hızlı ikincinin üstüne yazmaz', async () => {
  const s = setup();
  s.line.save(s.send('a', false, 20)); await s.line.save(s.send('b', false, 1));
  assert.deepEqual(s.shown, [{ a: false, b: false }]);
});
test('ilki başarısız olursa ikincinin kaydı ekranda kalır', async () => {
  const s = setup();
  s.line.save(s.send('a', false, 5, true)); await s.line.save(s.send('b', false, 1));
  assert.deepEqual(s.shown.at(-1), { a: true, b: false });
  assert.equal(s.errors(), 1);
});
test('ikisi de başarısızsa sunucudaki hâle dönülür', async () => {
  const s = setup();
  s.line.save(s.send('a', false, 1, true)); await s.line.save(s.send('b', false, 1, true));
  assert.deepEqual(s.shown.at(-1), { a: true, b: true });
});
