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

## Düzeltmeden sonraki deneme (28 Aralık 2026)

İlk 28 örnekte adım önerisi üç çocukta dokuz yanıtla kötüleşmişti. Nedenler: zorluk hedefle aynı adımı istediğinde hedefin ikinci adımının yerini zayıf bir adım alıyordu; "Bir yapbozu vazgeçmeden bitir" 11–13 yaşa da geliyordu. İkisi düzeltildi ve kurala hiç bakmadan yazılan 14 yeni örnekle yeniden puanlandı (1–5, kör, yapay zekâ hakem):

| | Bugünkü sıra | Hedeflerle | Sıklık yanıtlarıyla |
|---|---|---|---|
| Adım (14 yeni) | 1,5 | 3,6 | 3,9 |
| Rutin (14 yeni) | 3,6 | 3,8 | 3,9 |

Sıklık yanıtlarıyla adımlar 6 çocukta daha iyi, 7'sinde aynı, 1'inde (geçiş zorluğu, 8 yaş: ekran kapatma adımı) bir puan daha düşüktü; geçişler için ilk adım "Yarını planla" yapıldı, bu son değişiklik ayrıca puanlanmadı. Eski dört örnekten üçü düzeldi; birinde ikinci hedefin rutini hâlâ üçüncü sıraya iniyor (bir puan). Örnekler kurgusal, hakem tek: sonuç yön gösterir, gerçek ailelerle ölçüm yerine geçmez.

## Karar (28 Aralık 2026, Oguz)

İlk mağaza sürümünde yalnız hedefler ve günlük düzen kullanılır; dokuz soru uygulamadan çıkarıldı (`docs/KAPALI_OZELLIKLER.md`).
