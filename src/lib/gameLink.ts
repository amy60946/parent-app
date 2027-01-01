// Moyo Oyun'u indirme bağlantısı (ortak akislar.md 32). Tek akıllı adres: telefon / tablet doğru mağazaya gider
// (iPhone / iPad App Store, mağaza yayınından önce TestFlight; Android Google Play ya da "yakında"), bilgisayar QR ve iki
// mağaza rozeti gösterir. Mağaza adresleri yalnız sitede, tek yerde durur (kaynak ortak web/oyun/indir → site/oyun/indir); uygulama
// hep bu adresi verir, QR da paylaşım da.
import { SITE_URL } from './addresses';

export const GAME_LINK = `${SITE_URL}/oyun/indir`;

// Paylaşım menüsüyle giden metin: ebeveyne seslenir, çocuğa doğrudan çağrı yoktur (ortak hukuk/45)
export const GAME_SHARE_TEXT = `Leikki Oyun'u indirme bağlantısı: ${GAME_LINK}`;
