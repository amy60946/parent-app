import test from 'node:test';
import assert from 'node:assert/strict';
import { inviteSelection } from '../src/lib/inviteMatch.ts';

const kids = [{ id: 'n', name: 'Nazlı' }, { id: 'i', name: 'İrem' }];
test('ailede çocuk yoksa uzmanın yazdığı çocuk yeni olarak açık gelir', () => {
  assert.deepEqual(inviteSelection([], 'Efe'), { picked: [], newOn: true });
  assert.deepEqual(inviteSelection([]), { picked: [], newOn: true });
});
test('aynı ad varsa kayıtlı çocuk seçili gelir, yeni çocuk açılmaz', () => {
  assert.deepEqual(inviteSelection(kids, ' nazlı '), { picked: ['n'], newOn: false });
  assert.deepEqual(inviteSelection(kids, 'irem'), { picked: ['i'], newOn: false });
});
test('ad farklıysa ya da iki çocuk aynı addaysa seçimi ebeveyn yapar', () => {
  assert.deepEqual(inviteSelection(kids, 'Nazlı Su'), { picked: [], newOn: false });
  assert.deepEqual(inviteSelection(kids), { picked: [], newOn: false });
  assert.deepEqual(inviteSelection([...kids, { id: 'n2', name: 'Nazlı' }], 'Nazlı'), { picked: [], newOn: false });
});
