import test from 'node:test';
import assert from 'node:assert/strict';
import { NO_SUPPORT, canAsk, supportState, toSupport } from '../src/lib/childSupportRule.ts';
import { CHILD_SUPPORT, CHILD_SUPPORT_LINK, childSupportText, childSupportWhy } from '../src/data/childSupport.ts';

const V = CHILD_SUPPORT;
const s = (children = [], over = {}) => ({ available: true, version: V, children, ...over });
const mine = (over = {}) => ({ childId: 'c1', version: V, at: '2026-12-25T10:00:00Z', active: true, ...over });

test('bayrak ya da sunucu kapalıyken izin sorulmaz', () => {
  assert.equal(supportState('c1', undefined, true, V), 'hidden');
  assert.equal(supportState('c1', NO_SUPPORT, true, V), 'hidden');
  assert.equal(supportState('c1', s(), false, V), 'hidden');
  assert.equal(supportState('c1', s(), true, V), 'off');
});
test('sunucudaki metin uygulamadakinden farklıysa izin sorulmaz (ebeveyn görmediği metne onay vermez)', () => {
  assert.equal(canAsk(s([], { version: 'cocuk-analiz-v2' }), true, V), false);
  assert.equal(supportState('c1', s([], { version: 'cocuk-analiz-v2' }), true, V), 'hidden');
  assert.equal(supportState('c1', s([mine()], { version: 'cocuk-analiz-v2' }), true, V), 'given');
});
test('izin çocuk başına; öteki ebeveyn eksikse bekler', () => {
  assert.equal(supportState('c1', s([mine()]), true, V), 'on');
  assert.equal(supportState('c2', s([mine()]), true, V), 'off');
  assert.equal(supportState('c1', s([mine({ active: false })]), true, V), 'waiting');
});
test('eski metne verilen izin yeniden sorulur', () => {
  assert.equal(supportState('c1', s([mine({ version: 'cocuk-analiz-v0', active: false })]), true, V), 'renew');
});
test('geri alma yolu kapanmaz: verilmiş izin bayrak ve sunucu kapalıyken de görünür', () => {
  assert.equal(supportState('c1', s([mine()]), false, V), 'on');
  assert.equal(supportState('c1', { available: false, version: null, children: [mine({ active: false })] }, false, V), 'given');
});
test('sunucu yanıtı', () => {
  assert.deepEqual(toSupport(null), NO_SUPPORT);
  assert.deepEqual(toSupport({ available: true, version: V, children: [{ child_id: 'c1', version: V, at: 't', active: true }, { child_id: 5 }] }),
    { available: true, version: V, children: [{ childId: 'c1', version: V, at: 't', active: true }] });
});
test('metin: rıza cümlesi tek yerden bölünür, ad ekini alır', () => {
  assert.equal(childSupportText('Nazlı').split(CHILD_SUPPORT_LINK).length, 2);
  assert.match(childSupportText('Nazlı'), /^Nazlı'nın Moyo'daki gidişinin, /);
  assert.equal(childSupportWhy('Arven'), 'Ekibimiz Arven\'in rutin gidişine bakıp zorlandığında sana öneri sunabilir.');
});
