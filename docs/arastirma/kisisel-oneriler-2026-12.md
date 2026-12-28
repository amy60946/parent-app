# Tanışma yanıtları önerileri iyileştiriyor mu? (28 Aralık 2026)

Soru (Oguz): dokuz hassas yanıt rutin ve adım önerisine katılırsa öneriler gerçekten daha kişisel olur mu?

**Yöntem.** 28 kurgusal çocuk (4–13 yaş), kuralları görmeyen bir yazar tarafından anlatım ve tanışma yanıtlarıyla yazıldı. Üç yöntemin ilk üç rutini ve ilk üç adımı, adları gizlenip karıştırılarak ayrı bir değerlendiriciye verildi: "bu ebeveynin anlattığına ne kadar uyuyor?" (1–5).

| Yöntem | Rutin | Adım |
|---|---|---|
| Bugün | 3,5 | 1,7 |
| Hedef ve günlük düzen yanıtlarıyla (izin gerekmez) | 3,9 | 3,6 |
| + sekiz sıklık yanıtı (izinle) | 4,4 | 4,2 |

Sıklık yanıtları eklenince adımlar 17 çocukta daha iyi, 8'inde aynı, 3'ünde daha kötü; rutinler 13 / 14 / 1.

**Okuma.** En büyük artış izin gerektirmeyen yanıtlardan geliyor: bugün adım listesi herkese aynı. Sıklık yanıtları asıl, zorluk hedefler arasında yazılmadığında işe yarıyor (kaygı, öfke, geçişler). Dokuzuncu soru (hangi uzmanla görüşüyor) öneriyi iyileştirmediği için hiç okunmaz.

**Sınır.** Çocuklar kurgusal, değerlendirici tek ve insan değil; bugünkü liste hiç değişmediği için tanınabiliyor. 1 puanlık farklar kesin sayılmaz. Gerçek ailelerde ölçü: önerilen adımın eklenme ve bir hafta sonra sürme oranı.

**Uygulama.** Kural `src/lib/recommendCore.ts`, okuma `src/lib/recommend.ts`, ekran `src/components/SuggestedSteps.tsx`. Hedefler ve günlük düzen herkeste çalışır (Oguz, 28 Aralık 2026); sekiz sıklık `intake_recommendations` açılana kadar okunmaz. Değerlendirmede yaşa uymayan dört adım ilgili yaşta öneriden çıkarıldı (`NOT_FOR`).
