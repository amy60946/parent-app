// Çocuğun gidişinin izlenmesi izni: ekran metni (ortak hukuk/30 bölüm 4 ile birebir aynı; TASLAK, yayımlanınca yeniden karşılaştırılır).
// Yayından sonra metin değişirse CHILD_SUPPORT sürümü de değişir; sunucu eski sürümle verilen izinle çocuğu okumaz.
// Rıza cümlesi CHILD_SUPPORT_LINK'ten bölünür (altı çizili, dokunulur).
import { genitive } from '../lib/tr.ts';

export const CHILD_SUPPORT = 'cocuk-analiz-v1';
export const CHILD_SUPPORT_LINK = 'açık rıza';

export const childSupportTitle = (child: string) => `${child} için destek`;
export const childSupportWhy = (child: string) => `Ekibimiz ${genitive(child)} rutin gidişine bakıp zorlandığında sana öneri sunabilir.`;
export const childSupportText = (child: string) =>
  `${genitive(child)} Moyo'daki gidişinin, bana öneri ve destek sunmak için Moyo ekibince adıyla izlenmesine ${CHILD_SUPPORT_LINK} veriyorum.`;
export const childSupportWaiting = (child: string) => `${child} için izlemenin başlaması için öteki ebeveynin de izni gerekiyor.`;
export const CHILD_SUPPORT_FOOT = 'Reddetmen uygulamayı kullanmanı engellemez.';

export const CHILD_SUPPORT_DETAILS: { title: string; text: string }[] = [
  { title: 'Neye bakılır', text: 'Rutinlerin ne kadarının yapıldığı, "Yapamam" yanıtları, onay bekleyen adımlar, davranış günlüğündeki kayıtların sayısı (yazıları değil); son 12 hafta.' },
  { title: 'Neye bakılmaz', text: 'Yazılar, mesajlar, ses ve fotoğraflar, tanışma yanıtları, uzmanla ilgili kayıtlar ve uzman bağlantısı.' },
  { title: 'Ne yapılmaz', text: 'Puan, tanı ya da risk derecesi; reklam, fiyat ya da erişim farkı; dışa aktarma. Sonuçlar saklanmaz, her bakışta yeniden hesaplanır.' },
  { title: 'Kim görür', text: 'Moyo ekibinde yalnız yetkili tek kişi, gerekçe yazarak; her bakış kayda geçer.' },
  { title: 'Ne kadar', text: 'Sen geri alana ya da hesabını veya çocuğun profilini silene kadar. Aynı ekrandan ya da Aile › Hesap\'tan istediğin an geri alırsın; geri alınca izleme hemen durur.' },
];
