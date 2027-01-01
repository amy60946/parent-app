const YAZMA = /insert|update|upsert|delete|_save|respond|review_|_set\b|create_|cancel|request|decide|approve|remove|buy|gift/;
const UYARI = /tekrar dene|kaydedilemedi|gönderilemedi|yüklenemedi|bağlantı|yapılamadı|açılamadı/i;

function yazmaHatasi({ tur, ad, hata }) {
  // "request" içeren bu iki okuma, ödül zili ve kişinin KVKK başvuru listesi.
  if (tur === 'tablo' && ad === 'reward_requests:select') return false;
  if (tur === 'rpc' && ad === 'my_kvkk_requests') return false;
  return !!hata && YAZMA.test(ad);
}

function uyariDenetimi(onceki, satirlar) {
  const yeni = satirlar.filter((x) => !onceki.has(x)).join(' / ');
  // Kurulum açıklaması uyarıdan önce gelebilir. Yalnız raporu kısalt.
  return { uyarili: UYARI.test(yeni), yazi: yeni.slice(0, 200) };
}

module.exports = { yazmaHatasi, uyariDenetimi };
