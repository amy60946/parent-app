# Bugün › "Hedef davranışlar" kartı · sade alternatifler

Kullanıcı isteği 7 Aralık 2026: "Bugün menüsündeki hedef davranış içeriği daha minimal nasıl sunulabilir (yuvarlaklı olan gösterim)."
Durum: **önizleme, karar bekliyor.** İşlev ve sunucu aynı: bugün "olmadı" işaretleme ve geri alma, geçmiş 7 günü sonradan işaretleme,
"Olay bildir", üç durumun ayrımı (kayıt yok ≠ olmadı ≠ olay bildirildi). Seri, puan, hatırlatma, iyi / kötü rengi yok; mor yalnız
bağlantıda ve (K2'de) seçili günde.
Benchmark ve kaynaklar: `docs/arastirma/gorunum-benchmark-2026-12.md` (Kalıp A, B, C).
Kod: `src/components/BehaviorDaysCard.tsx` (dört düzen tek dosyada; önizleme kabuğu `<html data-kart>` ile seçer).

## Ortak kurallar

- Veri ve işlemler bugünkü kartla aynı: `Props { links, days, mark(linkId, behaviorId, day, on), onReport(linkId, behaviorId) }`,
  `stripDays()` (7 gün, eskiden bugüne), `DayMark = 'none' | 'incident'`, hata `Alert.alert('Kaydedilemedi', noneError(e))`,
  olay `track('behavior.none', { on, today })` (önizleme için yeni alan eklenmedi; ortak `akislar.md` 9 aynı). Aynı anda tek işlem (`busy`).
- Durum işaretleri **biçimle** ayrılır, renkle değil (hepsi `ink` / `faint`); büyük ve küçük işaret aynı mantıkla:
  - **olmadı** = dolu: büyük dairede `ink` dolgu + `onInk` tik; küçükte dolu `ink` daire
  - **olay bildirildi** = halka + nokta: 1,5 px `ink` halka, ortada `ink` nokta (büyükte dokunulmaz)
  - **kayıt yok** = boş: büyükte 1,5 px halka, içi boş (soluk tik denendi, "işaretlenmiş" gibi okunduğu için kalktı); dokunulacak daire
    (bugün, K2'de seçili gün) `muted` halka (zeminle en az 3:1), öteki boş günler `faint`; küçükte 6 × 2 pt `faint` çizgi
  - büyük daire 32 pt (K3'te 28 pt), dokunma alanı en az 44 pt; küçük işaret 10 pt, yalnız gösterir
- Üç yeni düzende bölüm başlığının yanında (i): üç işaretin açıklaması + o düzenin tek cümlelik kullanımı (`Info`). Kartta açıklama satırı yok.
- Üç yeni düzende kartın altında tek **"Olay bildir"** bağlantısı (`link`): tek davranış varsa doğrudan, birden çoksa "Hangi davranış?" sayfası.
- Erişilebilirlik: her dokunulan öğede `accessibilityRole="button"` + etiket ("Bugün: kayıt yok" / "5 Aralık 2026: olmadı") + ipucu;
  küçük işaret dizisi başlıkla tek öğe olarak okunur ("…. Önceki 6 gün: 2 gün olmadı, 1 gün olay bildirildi, 3 gün kayıt yok").
- Birden çok çocuk paylaşılıyorsa başlığın altında çocuğun adı (bugünkü gibi `many`).
- iOS pencere kuralı: alt sayfa (`Sheet`) açıkken ekran açılmaz; sayfadaki "Olay bildir" önce sayfayı kapatır, sonra `afterModal(() => onReport(…))`.

## K1 · Tek satır (öneri)

Her davranış tek satır (3 davranışta kart ≈ 260 pt; bugünkü ≈ 520 pt):

    Önceki 6 gün   Bugün          ← kartın ilk satırı: sağa yaslı, 11 pt `muted` sütun başlıkları
    Ekranı kapatırken ağlama      –  ●  ●  ◉  –  ●    ( )
    ────────────────────────────────────────────────
    Olay bildir

- Sol: başlık (15 / 700, en çok 2 satır). Orta: önceki 6 günün küçük işaretleri (eskiden yeniye). Sağ: bugünün büyük dairesi.
- Daireye dokun = "olmadı"; yeniden dokun = geri al. Bugün olay bildirildiyse dokunulmaz.
- Başlığa ya da küçük işaretlere dokununca alt sayfa (başlık = davranışın adı): 7 günün büyük daireleri gün adlarıyla
  (geçmiş günü işaretleme / geri alma), üç işaretin açıklaması, altta "Olay bildir" düğmesi (`ink` hap, o davranış seçili açılır).
- Satırlar arasında `line` ayırıcı, yazının hizasından başlar.

## K2 · Ortak gün şeridi

Kartın üstünde **bir kez** 7 günlük seçici; altında her davranış için seçili günün tek dairesi (3 davranışta ≈ 300 pt).

    Pzt  Sal  Çar  Per  Cum  Cmt  [Bugün]     ← seçili gün `sel` dolgu + `onSel` yazı (hap; "Bugün" 11 pt sığsın diye)
    Ekranı kapatırken ağlama           (✓)
    Olmadı                                     ← başlığın altında 12 pt `muted` durum yazısı (seçili gün için)
    Kardeşine vurma                    ( )
    ────────────────────────────────────
    Olay bildir

- Varsayılan seçili gün bugün. Geçmiş günü işaretlemek = şeritte güne dokun, sonra daireye. Alt sayfa yok.
- Eksi: geçmiş, davranış davranış bir bakışta görünmez (gün gün dolaşmak gerekir).

## K3 · Sade şerit

Bugünkü düzenin kısaltılmışı (3 davranışta ≈ 370 pt): düğme satırları ve açıklama satırı yok.

    Ekranı kapatırken ağlama
    Çar  Per  Cum  Cmt  Paz  Pzt  Bugün
    ( )  (✓)  (✓)  (◉)  ( )  (✓)  ( )                       ← 28 pt daireler; her biri dokunulur (bugün dahil)
    ────────────────────────────────────
    Olay bildir

## Önizlemede seçim

`src/lib/previewOption.ts` (yerelde hep `undefined`) / `previewOption.web.ts` (`<html data-kart="simdi|k1|k2|k3">` özniteliğini izler).
`BehaviorDaysCard` uygulamada karara kadar `simdi` (bugünkü düzen) çizer; önizleme kabuğu özniteliği değiştirir. Karardan sonra seçilen
kalır, ötekiler ve `previewOption` silinir.

## Denetim (8 Aralık 2026, ekran görüntüleri alt ajanda incelendi)

İlk tur bulguları ve yapılanlar: bugünkü düzende başlık gün adlarının üstüne biniyordu (düzeltildi); büyük dairede "olay" gri dolgu + nokta,
küçükte "olmadı" dolu nokta olduğu için karışıyordu (ikisi aynı mantığa getirildi); boş dairedeki soluk tik kalktı; K3'te tek harfli gün
adları belirsizdi (üç harfli oldu) ve her satırdaki "Olay bildir" bağlantısı moru çoğaltıyordu (kartın altında tek bağlantı); K2'de
"Bugün" hapı dardı (iç boşluk azaldı); açıklama üç düzende (i) düğmesine alındı. İkinci tur: K2'de günlerin altındaki "kayıt var"
noktası K1'deki "olmadı" işaretiyle karıştığı için kalktı, seçili "Bugün" 11 pt (kesilmesin), dokunulacak boş dairenin halkası `muted`.
