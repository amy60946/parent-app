# Moyo marka kiti

Kullanıcı isteği (11 Kasım 2026): küçük harf "moyo" sözcük logosu ("y" harfinde hareket), uzman ürününde yanında ince, düz
"mercek"; renk ve yazı tipi için verilen referans temel alınır; üç uygulama iconu (Moyo, Moyo Mercek, Moyo Oyun) tek aile.
Kitin tek sahibi bu depodur (Ebeveyn penceresi); Moyo Mercek ve Oyun pencereleri seçimden sonra buradan alır.

**Uygulama simgesi (1 Aralık 2026): M1.** Kullanıcı kararı (Moyo Mercek penceresinde, 30112026 listesi): "Simge: 10.1 ve M1 mevcuttakiler". Mavi zemin (#6670EE → #4C57D9), açık mavi ışık kenarı (#B8BDFF → #6A74E4, iOS maskesini izler), işaret 1E beyazdan açık leylaka (%60), yumuşak gölge. `app_assets.py` `m1()` üretir: `assets/icon.png`, `assets/favicon.png`, Android ön plan ve zemin; başvuru SVG'si `svg/moyo/moyo-simge-m1.svg`. Açılış ve davet kartı (yazı) değişmedi; tanıtım sitesinin simgesi tanıtım sayfalarıyla en son. Aşağıdaki "lacivert zemin + yeşil işaret" simge için artık geçerli değil.

**Durum (18 Kasım 2026):** Moyo'nun yazısı **seçenek 6** (yalnız "moyo"; m ve y köşeleri yuvarlak, y'de top yok) ve uygulama simgesindeki **işaret 1E** (yalnız simgede ve profil resminde; yazıyla yan yana kullanılmaz). Kullanıcı: "%60 ve 6 ile ilerle, seti üret, ürünlere (web app) ve app ikonlarına uygula." Set Marketing penceresinde üretildi (marketing deposu `marka/moyo-set-2026-11-18/`), kaynak SVG'ler `svg/moyo/`; uygulama görselleri `app_assets.py`. Renk: simge lacivert zemin + yeşil işaret; yazı koyu zeminde beyaz, açık zeminde siyah #171717 (8 Aralık 2026 kararı); yazıda yeşil kullanılmaz. Oranlar: iOS ve site simgesi %60, Android ön plan %46, sekme simgesi %68, profil %56. Önceki "C Top, ayarlı" (D) ve iki satırlı "mo / yo" simge Moyo için kalktı; **Moyo Mercek ve Moyo Oyun kilit ve simgeleri hâlâ D / aile 3** (`kit.py` `SELECTED`, ayrı karar). Yazı tipi seçim bekliyor.

| Yol | Ne |
|---|---|
| `build.py` | Hepsini üretir. `python3 brand/build.py` → `svg/`, `tokens.css`, `tokens.json`. `python3 brand/build.py <klasör>` → ayrıca önizleme sayfası. |
| `kit.py`, `geom.py` | Çizim: sözcük logo, "y" kuyruğu, kilitler, iconlar, renk listesi. |
| `svg/moyo/` | **Güncel set (18 Kasım 2026; yazı 28 Aralık 2026'dan beri "leikki", aynı harf biçimi, çizim clinic-app `tools/logo/kaynak/leikki-yazi.svg`):** `leikki-yazi-{siyah,beyaz}.svg` (sıkı kutu), `moyo-isaret-{yesil,lacivert}.svg` (200 × 180), `moyo-simge-1024.svg`, `moyo-android-{on-plan,tek-renk}.svg`, `moyo-favicon.svg`, `moyo-profil.svg`. Hazır set, `build.py` dokunmaz. |
| `svg/logo/` | `moyo-<a\|b\|c>-<renk>.svg`, `moyo-mercek-…`, `moyo-oyun-…`. Renk: `lacivert` (açık zemin), `yesil` (koyu zemin), `beyaz`. |
| `svg/icon/` | `<moyo\|mercek\|oyun>-<aile><logo>.svg` (ör. `moyo-3a.svg`). 1024 × 1024, köşesiz, saydam alan yok. |
| `tokens.css`, `tokens.json` | **Kasım 2026 kimliği, tarihçe: güncel renkler `src/theme.ts`.** Renk ve yazı değişkenleri (`--moyo-…`). Üretilir, elle düzenlenmez. |
| `fonts/` | Outfit (sayfa ve uygulama yazısı) ve Poppins 300 / 800 (yalnız logo çizimi için). İkisi de SIL OFL 1.1 (`OFL-*.txt`). |
| `onizleme.html` | Önizleme sayfasının kalıbı. |
| `app_assets.py` | Uygulama ve site görselleri: `assets/icon.png` (1024, saydamlıksız), `favicon.png`, Android katmanları, `splash-icon.png`, `brand-wordmark.png`, `site/public/img/parentapp-simge.png`. `python3 brand/app_assets.py` (cairosvg gerekir). |

Gerekenler: `pip install fonttools brotli uharfbuzz cairosvg`.

## Seçenekler

- **Sözcük logo:** A Kıvrım (kuyruk içe kıvrılır) · B Gülüş (kuyruk sola uzanıp yükselir) · C Top (kısa kanca + ayrı duran top).
  m ve o harfleri Poppins ExtraBold'un dış çizgisi; "y" özgün çizim ("u" gövdesi + `kit.tail()`). Dosyalarda yazı tipi yok, yalnız yol.
- **D "C Top, ayarlı"** (12 Kasım 2026): Moyo Mercek penceresinin logo atölyesinde kaydedilen ayar ("Moyo c top adjusted"): C'nin kuyruğu,
  harfler arası mürekkep boşluğu x yüksekliğinin m–o %7,9 · o–y %8,1 · y–o %8,8'i (`INK_GAPS`), ürün adı büyük harfle ("Mercek"),
  Poppins 300, −0,03 em, son "o"dan 0,5 x yüksekliği uzakta (`SUFFIX`). Mercek penceresi bunun A'nın yerine geçtiğini iletti;
  kullanıcı onayı bekleniyor, onaylanırsa `SELECTED['logo'] = 'd'`.
- **Icon ailesi:** 1 Sözcük · 2 y işareti · 3 İki satır ("mo" / "yo"). Ürün rengi: Moyo lacivert zemin, yeşil harf; Moyo Mercek
  beyaz zemin, lacivert harf, yeşil mercek sapı; Moyo Oyun yeşil zemin, lacivert harf.
- **Yazı tipi:** referans sitenin yazısı Galano Grotesque (René Bieder, ücretli: aile 250–300 USD liste fiyatı, web ve uygulama
  lisansı ayrıca ve yıllık). Ona en yakın açık lisanslı yazı Outfit; on aday aynı metinle yan yana karşılaştırıldı (tek katlı "a",
  düz kuyruklu "y", yuvarlak gövdeler). Önizleme ve yeni tanıtım sayfası Outfit ile yazıldı. Outfit'te ₺ işareti yok: fiyat "TL" yazılır.

## Kurallar

- Yeşil açık zeminde yazı rengi olmaz (kontrast 1,6 : 1); düğme ve dolgu rengidir, üstüne lacivert yazılır.
- Logo çizimi özgündür; referans markanın harfi, görseli, metni kopyalanmaz (ortak `CLAUDE.md` kural 7). Renk + yazı tipi + kıvrım
  birlikte referansa yakın durur: marka tescilinde avukata sorulur.
- Seçimden sonra: seçilmeyen alternatifler `svg/`'den silinir, `tokens.json` `secilen` alanları doldurulur, uygulama iconu
  (`assets/icon.png`, Android katmanları, açılış görseli) `app_assets.py` ile seçilen icondan üretilir (13 Kasım 2026 yapıldı). Uygulama içi renkler ayrı iş.
