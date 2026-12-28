// v2 (28 Aralık 2026): yanıtlar artık önerilerde kullanılıyor, "İleride" kalktı. intake_recommendations ile aynı gün açılır.
// Tanışmadaki sıklık sorularının izni: ekran metni (ortak hukuk/30 bölüm 3 ile birebir aynı; Oguz, 24 Aralık 2026: "C ile ilerleyelim").
// Açıklama ve rıza cümlesi telefonda en fazla ikişer satır (Oguz, 24 Aralık 2026: "kısalt, en fazla iki satır").
// Amaç yalnız kişisel öneriler: bu yanıtlar ürün geliştirme için, toplam olarak da, kullanılmaz (Oguz, aynı gün: "Moyo'yu geliştirmek" çıktı).
// Yayından sonra metin ya da soru listesi değişirse INTAKE_CONSENT sürümü de değişir. Rıza cümlesi INTAKE_CONSENT_LINK'ten bölünür (altı çizili, dokunulur).
export const INTAKE_CONSENT = 'tanisma-yanitlari-v2';
export const INTAKE_CONSENT_LINK = 'açık rıza';

export const intakeConsentTitle = (child: string) => `${child} için kişisel öneriler`;
export const INTAKE_CONSENT_WHY =
  'Çocuğuna önerdiğimiz rutin sırası ve adımlar daha kişisel olsun diye, geçen hafta bazı davranışların ne sıklıkta olduğunu soracağız (sekiz soru).';
export const INTAKE_CONSENT_TEXT =
  `Yanıtlarımın, çocuğuma kişisel rutin ve adım önerileri için saklanıp kullanılmasına ${INTAKE_CONSENT_LINK} veriyorum.`;
export const INTAKE_CONSENT_FOOT = 'Reddetmen uygulamayı kullanmanı engellemez; öneriler yine hedeflerine göre gelir.';

export const INTAKE_CONSENT_DETAILS: { title: string; text: string }[] = [
  { title: 'Hangi yanıtlar', text: 'Geçen hafta bazı davranışların ne sıklıkta olduğu (sekiz soru).' },
  { title: 'Ne için', text: 'Yalnız çocuğuna önerdiğimiz rutin sırasını ve adımları kişiselleştirmek. Öneriyi uygulama hesaplar; öneri tanı, puan ya da değerlendirme değildir.' },
  { title: 'Kim görür', text: 'Leikki ekibinden yalnız yetkili tek kişi görebilir; gerekçe yazması gerekir ve yalnız önerilerin doğru çalışıp çalışmadığını denetlemek için bakabilir. Her erişim kayda geçer. Yanıtlar başka bir amaçla (genel istatistik, pazarlama gibi) kullanılmaz. Uzman bu yanıtları görmez.' },
  { title: 'Ne kadar', text: 'Onayını geri alana ya da hesabını silene kadar. Aile › Hesap\'tan istediğin an geri alabilirsin; geri alınca yanıtlar silinir, öneriler hedeflerine göre devam eder.' },
];
