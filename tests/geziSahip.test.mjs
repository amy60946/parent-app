import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import ilkAcilis from './gezi/ilk-acilis.cjs';
import sahip from './gezi/akislar/sahip.cjs';

test('yenileme örnek oturumu geri yazmaz, bırakılan davet kodunu korur', async () => {
  const depo = new Map();
  const window = {};
  window.top = window;
  let kur;
  const sayfa = {
    addInitScript(fn, veri) {
      kur = () => vm.runInNewContext('(' + fn + ')(veri)', { window, veri, localStorage: { setItem: (k, v) => depo.set(k, v) } });
      return { dispose() { kur = null; } };
    },
    goto() { kur?.(); },
  };
  await ilkAcilis(sayfa, 'app.html', { oturum: 'örnek' });
  assert.equal(depo.get('oturum'), 'örnek');
  depo.delete('oturum');
  depo.set('kod', 'EVLAT2');
  sayfa.goto();
  assert.deepEqual([...depo], [['kod', 'EVLAT2']]);
});

test('öteki cihazda aile değişimi için ebeveyn koşulları önceden onaylıdır', () => {
  let veri;
  sahip({ akis(ad, _, ayar) { if (ad.startsWith('sahip: öteki cihazda')) veri = ayar.veri; } });
  const d = { invite_codes: [], families: [], users: [], profiles: [], children: [], tasks: [], task_assignments: [],
    legal_documents: [{ apps: ['parent'], key: 'kosul', version: 'v2' }], legal_acceptances: [] };
  new Function('d', veri)(d);
  const kisi = d.users.find(x => x.email === 'cocuksuz@ornek.test');
  assert.ok(d.legal_acceptances.some(x => x.user_id === kisi.id && x.app === 'parent' && x.doc_key === 'kosul' && x.version === 'v2'));
});
