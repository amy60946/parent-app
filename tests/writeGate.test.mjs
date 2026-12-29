import test from 'node:test';
import assert from 'node:assert/strict';
import { createWriteGate } from '../src/lib/writeGate.ts';

const kur = () => { const x = { n: 0 }; x.g = createWriteGate(() => { x.n++; }); return x; };
const soz = () => { let coz; const p = new Promise((r) => { coz = r; }); return { p, coz }; };

test('yazma yokken okuma kullanılır; sırası geçen eski okuma yenisini ezmez', () => {
  const { g } = kur(); const a = g.begin(), b = g.begin();
  assert.equal(g.accept(b), true); assert.equal(g.accept(a), false);
  const c = g.begin(), d = g.begin(); assert.equal(g.accept(c), true); assert.equal(g.accept(d), true); // önce eskisi dönerse ikisi de geçerli
});
test('yazmadan önce başlayan okuma, yazma bittikten sonra dönerse kullanılmaz ve yeniden okunur', async () => {
  const x = kur(); const t = x.g.begin(); await x.g.write(async () => {}); assert.equal(x.n, 0);
  assert.equal(x.g.accept(t), false); assert.equal(x.n, 1); assert.equal(x.g.accept(x.g.begin()), true);
});
test('okuma yazma sürerken dönerse yeniden okuma yazmanın bitmesini bekler, bir kez olur', async () => {
  const x = kur(); const w1 = soz(), w2 = soz(); const t = x.g.begin(); const a = x.g.write(() => w1.p), b = x.g.write(() => w2.p);
  assert.equal(x.g.accept(t), false); assert.equal(x.g.accept(x.g.begin()), false); assert.equal(x.n, 0);
  w1.coz(); await a; assert.equal(x.n, 0); w2.coz(); await b; assert.equal(x.n, 1);
});
test('yazma hata verse de kapı açılır', async () => {
  const x = kur(); await assert.rejects(x.g.write(async () => { throw new Error('x'); })); assert.equal(x.g.accept(x.g.begin()), true);
});
test('hesap değişince yoldaki okuma düşer, yeniden okuma başlatmaz', () => {
  const x = kur(); const t = x.g.begin(); x.g.reset(); assert.equal(x.g.accept(t), false); assert.equal(x.n, 0);
});
