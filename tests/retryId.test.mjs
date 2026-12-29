// Yanıtı kaybolan istek aynı kimlikle yinelenir, ikinci kez taş düşmez
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { errorText } from '../src/lib/errors.ts';
import { createRetryIds, RETRY_MS, sendWithId, unanswered } from '../src/lib/retryId.ts';

const kur = () => { let n = 0, t = 0; const ids = createRetryIds(() => `id-${++n}`, () => t); return { ids, ileri: (ms) => { t += ms; } }; };
const kopuk = { error: { message: 'TypeError: Network request failed', code: '' } }, tamam = { error: null }, red = { error: { message: 'Yeterli Güneş Taşı yok', code: 'P0001' } };
const dene = async (ids, key, yanitlar) => { const giden = []; const r = await sendWithId(ids, key, async (id) => { giden.push(id); return yanitlar.shift(); }, async () => {}); return [giden, r]; };

test('bağlantı koparsa aynı kimlikle bir kez daha dener', async () => {
  const { ids } = kur(); assert.deepEqual(await dene(ids, 'a', [kopuk, tamam]), [['id-1', 'id-1'], tamam]);
  assert.deepEqual((await dene(ids, 'a', [tamam]))[0], ['id-2']); // sonuçlandı: sonraki aynı seçim yeni iş
});
test('yanıt hiç gelmezse kimlik sonraki denemeye kalır, on dakika sonra yenilenir', async () => {
  const { ids, ileri } = kur(); assert.equal((await dene(ids, 'a', [kopuk, kopuk]))[1], kopuk);
  assert.deepEqual((await dene(ids, 'a', [kopuk, kopuk]))[0], ['id-1', 'id-1']); ileri(RETRY_MS);
  assert.deepEqual((await dene(ids, 'a', [tamam]))[0], ['id-2']);
});
test('sunucunun reddi yinelenmez; başka tutar, not ya da çocuk ayrı kimlik alır', async () => {
  const { ids } = kur(); assert.deepEqual(await dene(ids, 'a', [red]), [['id-1'], red]);
  assert.notEqual(ids.take('deduct|c1|3|not'), ids.take('deduct|c1|4|not')); assert.equal(unanswered(red.error), false); assert.equal(unanswered(null), false);
});
test('sunucunun yeni ret sözleri ekranda kısa ve anlaşılır', () => {
  for (const m of ['Bu adım o gün yok', 'Ödülün fiyatı değişti: 5 Güneş Taşı', 'Rutin, önerinin yapıldığı çocuğa atanmalı',
    'Planın hazırlandığı çocuk seçilmedi ya da bu uzmanla zaten paylaşılıyor; plan başka çocuğa uygulanmaz']) assert.equal(errorText({ message: m, code: 'P0001' }), m);
  assert.equal(errorText({ message: 'Bu işlem kimliği başka bir düşmede kullanıldı', hint: 'tx_mismatch' }), 'Bu işlem tamamlanamadı. Yeniden dene.');
});
