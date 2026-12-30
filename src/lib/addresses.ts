// Moyo'nun adı 28 Aralık 2026'da Leikki oldu (Oguz). Uygulamanın gösterdiği ve ürettiği bütün adresler buradan gelir.
// Gelen bağlantıda (davet /d/*, /auth, QR) alan adına bakılmaz, yalnız yola bakılır: eski moyoapp.com.tr bağlantıları da açılır.
// app.json'daki associatedDomains ve intentFilters eski ve yeni adresleri birlikte taşır (testi tests/adresler.test.mjs).
export const SITE_HOST = 'leikki.com.tr';
export const SITE_URL = `https://${SITE_HOST}`;
export const SUPPORT_MAIL = `destek@${SITE_HOST}`;
export const WEB_APP_URL = `https://ebeveyn.${SITE_HOST}`;
