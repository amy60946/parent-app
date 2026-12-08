# Bugün › "Hedef davranışlar" kartı · sade alternatifler

Kullanıcı isteği 7 Aralık 2026: "Bugün menüsündeki hedef davranış içeriği daha minimal nasıl sunulabilir (yuvarlaklı olan gösterim)."
Durum: **önizleme, karar bekliyor.** İşlev ve sunucu aynı: bugün "olmadı" işaretleme ve geri alma, geçmiş 7 günü sonradan işaretleme,
"Olay bildir", üç durumun ayrımı (kayıt yok ≠ olmadı ≠ olay bildirildi). Seri, puan, hatırlatma, iyi / kötü rengi yok; mor yok.
Benchmark ve kaynaklar: `docs/arastirma/gorunum-benchmark-2026-12.md` (Kalıp A, B, C).

## Ortak kurallar

- Veri ve işlemler aynen bugünkü `BehaviorDaysCard` gibi: `Props { links, days, mark(linkId, behaviorId, day, on), onReport(linkId, behaviorId) }`,
  `stripDays()` (7 gün, eskiden bugüne), `DayMark = 'none' | 'incident'`, hata `Alert.alert('Kaydedilemedi', noneError(e))`,
  olay `track('behavior.none', { on, today })` (önizleme için yeni alan eklenmedi; ortak `akislar.md` 9 aynı). Aynı anda tek işlem (`busy`).
- Durum işaretleri **biçimle** ayrılır, renkle değil (hepsi `ink` / `faint` / `inset`):
  - büyük daire (32 pt; dokunma alanı en az 44 pt): kayıt yok = boş daire, 1,5 px `faint` çerçeve; tek başına duran dairede (K1 ve K2'de
    günün dairesi) içinde `faint` tik (dokunulabilir olduğu anlaşılsın), 7'li şeritte tik yok (yedi soluk tik "hepsi işaretli" gibi okunur); olmadı = `ink` dolgu + `onInk` tik; olay bildirildi = `inset` dolgu + ortada 10 pt `ink` nokta (dokunulmaz).
  - küçük işaret (10 pt, yalnız gösterir): kayıt yok = 6 × 2 pt `faint` çizgi; olmadı = dolu `ink` daire; olay bildirildi = 1,5 px `ink` halka +
    ortada 4 pt `ink` nokta.
- Erişilebilirlik: her dokunulan öğede `accessibilityRole="button"` + etiket ("Bugün: kayıt yok" / "5 Aralık Cumartesi: olmadı") + ipucu;
  küçük işaret dizisi tek öğe olarak okunur ("Önceki 6 gün: 2 gün olmadı, 1 gün olay bildirildi, 3 gün kayıt yok").
- Birden çok çocuk paylaşılıyorsa başlığın altında çocuğun adı (bugünkü gibi `many`).
- Bölüm başlığı aynı: "Hedef davranışlar".
- iOS pencere kuralı: alt sayfa (`Sheet`) açıkken ekran açılmaz; "Olay bildir" önce sayfayı kapatır, sonra `afterModal(() => onReport(…))`.

## K1 · Tek satır (öneri)

Her davranış tek satır (yükseklik ≈ 60 pt; bugünkü ≈ 190 pt):

    Önceki 6 gün   Bugün          ← kartın ilk satırı: sağa yaslı, 11 pt `muted` sütun başlıkları
    Ekranı kapatırken ağlama      –  ●  ●  ◉  –  ●    (✓)

- Sol: başlık (15 / 700, en çok 2 satır, `flexShrink: 1`).
- Orta: önceki 6 günün küçük işaretleri (eskiden yeniye, aralık 6 pt).
- Sağ: bugünün büyük dairesi. Dokun = "olmadı"; yeniden dokun = geri al. Bugün olay bildirildiyse dokunulmaz.
- Başlığa ya da küçük işaretlere dokununca alt sayfa (`Sheet`, başlık = davranışın adı): 7 günün büyük daireleri gün adlarıyla
  (geçmiş günü işaretleme / geri alma), üç işaretin açıklaması, altta "Olay bildir" düğmesi (`ink` hap).
- Satırlar arasında `line` ayırıcı, yazının hizasından başlar. Kartta açıklama satırı ve düğme yok.

## K2 · Ortak gün şeridi

Kartın üstünde **bir kez** 7 günlük seçici; altında her davranış için seçili günün tek dairesi.

    Pzt  Sal  Çar  Per  Cum  Cmt  [Bugün]     ← seçili gün `sel` dolgu + `onSel` yazı (hap); kaydı olan günün altında 4 pt `ink` nokta
    Ekranı kapatırken ağlama           (✓)
    Kayıt yok / Olmadı / Olay bildirildi       ← başlığın altında 12 pt `muted` durum yazısı (seçili gün için)
    Kardeşine vurma                    ( )
    ────────────────────────────────────
    Olay bildir                                ← `link`; tek davranış varsa o seçili açılır, birden çoksa "Hangi davranış?" sayfası

- Varsayılan seçili gün bugün. Geçmiş günü işaretlemek = şeritte güne dokun, sonra daireye.
- Daire kuralları ortak (seçili gün için). Alt sayfa yok.

## K3 · Sade şerit

Bugünkü düzenin kısaltılmışı (yükseklik ≈ 96 pt): düğme satırı ve açıklama satırı yok.

    Ekranı kapatırken ağlama                  Olay bildir   ← başlık + sağda `link`
    P   S   Ç   P   C   C   Bugün
    ( ) (✓) (✓) (•) ( ) (✓) ( )                             ← 28 pt daireler; her biri dokunulur (bugün dahil)

- Bugünün dairesi biraz belirgin: boşken çerçevesi `ink`.
- Üç işaretin açıklaması bölüm başlığının yanındaki (i) düğmesinde (`Info` bileşeni).

## Önizlemede seçim

`src/lib/previewOption.ts` (yerelde hep `undefined`) / `previewOption.web.ts` (`<html data-kart="simdi|k1|k2|k3">` özniteliğini izler).
`BehaviorDaysCard` varsayılanı karara kadar `simdi` (bugünkü düzen); önizleme kabuğu özniteliği değiştirir. Karardan sonra seçilen kalır,
ötekiler ve `previewOption` silinir.
