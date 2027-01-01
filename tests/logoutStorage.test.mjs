import test from 'node:test';
import assert from 'node:assert/strict';
import { logoutStorage, sessionOnOpen } from '../src/lib/logoutStorage.ts';
import cikis from './gezi/akislar/cikis.cjs';

function device() {
  const data = new Map([['session', 'old']]);
  const open = () => logoutStorage({
    async getItem(k) { return data.get(k) ?? null; },
    async setItem(k, v) { data.set(k, v); },
    async removeItem(k) { data.delete(k); },
  }, 'session');
  return { data, open };
}

test('ilk ağ çağrısında kapanırsa yenileme de eski hesabı geri getiremez', async () => {
  const { data, open } = device();
  const app = open();
  await app.withLogout(async () => {
    assert.equal(await app.storage.getItem('session'), 'old');
    await app.storage.setItem('session', 'refreshed');
    assert.ok(data.has('session'));
    assert.equal(sessionOnOpen(data.get('session')), null);
    const next = open();
    assert.equal(await next.storage.getItem('session'), null);
    assert.equal(data.has('session'), false);
  });
});

test('çevrimdışı hata işareti bırakmaz, yeni giriş kalıcıdır', async () => {
  const { data, open } = device();
  const app = open();
  await assert.rejects(app.withLogout(async () => { throw Error('offline'); }), /offline/);
  assert.equal(data.has('session'), false);
  await app.storage.setItem('session', 'new');
  assert.equal(await open().storage.getItem('session'), 'new');
});

test('çıkış olayı sırasında başlayan yeni giriş silinmez', async () => {
  const { open } = device();
  const app = open();
  await app.withLogout(async () => {
    await app.storage.removeItem('session');
    await app.storage.setItem('session', 'new');
  });
  assert.equal(await open().storage.getItem('session'), 'new');
});

test('örnek oturum yenilemede geri gelirse gezi başarısız olur', async () => {
  let parent = null;
  const { cikisSonrasiYenile } = cikis({ db: async () => ({ sessions: { parent } }), dogru: assert.ok });
  await assert.rejects(cikisSonrasiYenile({ reload() { parent = {}; } }), /yenilemeden sonra/);
  await assert.rejects(cikisSonrasiYenile({}), /yenilemeden önce/);
});

test('işaret yazılamazsa ağ işlemi başlamaz ve sonraki deneme engellenmez', async () => {
  let value = 'old', fail = true, calls = 0;
  const app = logoutStorage({
    async getItem() { return value; },
    async setItem(_, v) { if (fail) throw Error('disk'); value = v; },
    async removeItem() { value = null; },
  }, 'session');
  const action = async () => { calls++; };
  await assert.rejects(app.withLogout(action), /disk/);
  assert.equal(calls, 0);
  assert.equal(sessionOnOpen(value), 'old');
  fail = false;
  await app.withLogout(action);
  assert.equal(calls, 1);
  assert.equal(value, null);
});
