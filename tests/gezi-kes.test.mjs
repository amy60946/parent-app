import test from 'node:test';
import assert from 'node:assert/strict';
import { yazmaHatasi, uyariDenetimi } from './gezi/kes.cjs';

test('Ödül sayısı ve KVKK listesi okunurken aynı dokunuştaki yazma hatası saklanmaz', () => {
  const rpc = (ad) => ({ tur: 'rpc', ad, hata: 'Failed to fetch' });
  const tablo = (ad) => ({ tur: 'tablo', ad, hata: 'Failed to fetch' });
  const okumalar = [tablo('reward_requests:select'), rpc('my_kvkk_requests')];
  assert.equal(okumalar.some(yazmaHatasi), false);
  for (const islem of [tablo('reward_requests:update'), rpc('decide_reward_request'), rpc('kvkk_request_create'), rpc('family_session_change_request'), rpc('create_invite_code')]) {
    assert.equal([...okumalar, islem].some(yazmaHatasi), true, islem.ad);
    assert.equal(yazmaHatasi({ ...islem, hata: null }), false);
  }
});

test('Cihaz kurulumunda uzun açıklamadan sonraki yeni uyarı sayılır, eski uyarı sayılmaz', () => {
  const metin = ['Arven için Leikki Oyun', 'x'.repeat(210)];
  const uyari = 'İnternet bağlantını kontrol et ve tekrar dene.';
  const satirlar = [...metin, 'Kod üretilemedi', uyari];
  const sonuc = uyariDenetimi(new Set(), satirlar);
  assert.equal(sonuc.uyarili, true);
  assert.equal(sonuc.yazi.length, 200);
  assert.equal(uyariDenetimi(new Set([uyari]), [...metin, uyari]).uyarili, false);
  assert.equal(uyariDenetimi(new Set(), metin).uyarili, false);
});
