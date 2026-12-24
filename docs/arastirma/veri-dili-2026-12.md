# Moyo'da veri cümlelerinin dili (24 Aralık 2026)

İstek (Oguz, 24 Aralık 2026): Moyo'daki bütün veri içeriklerinde, ilgili literatüre göre ebeveynin kolay anlayacağı en uygun metin. Moyo Mercek'teki "40 yüzde puan arttı" örneğinden çıktı.

## Kaynaklar ne diyor

Aşağıdaki kaynaklar arama özetlerinden okundu; makalelerin tam metni ayrıca incelenmedi.

| Konu | Bulgu | Kaynak | Güç |
|---|---|---|---|
| "40 adımın 32'si" mi, "%80" mi | Doğal sıklık (şu kadarın şu kadarı) tanı ve tarama testlerinde yüzdeden daha iyi anlaşılıyor; kanıtın kesinliği düşük. Başka bir derleme karşılaştırmayı sonuçsuz buluyor. | [Cochrane CD006776](https://www.cochrane.org/CD006776), [Ann Intern Med 2014 derlemesi](https://pubmed.ncbi.nlm.nih.gov/25133362/) | Orta; çocuk rutinleri üzerinde değil |
| Yüzdeden kaçınma | Harvard sağlık iletişimi ipuçları yüzde yerine daha basit gösterim öneriyor. Avustralya kaynağı hesabı okuyucuya bırakmamayı öneriyor, ama yüzdeyi dışlamıyor. | [Harvard](https://hsph.harvard.edu/research/health-communication/resources/tips-for-using-numbers), [NNSW Health Literacy](https://healthliteracy.nnswlhd.health.nsw.gov.au/communicating-numbers-and-risks/) | Uygulama önerisi; kaynaklar tam uyuşmuyor |
| Farklı paydalar | Payda değişince kıyas zorlaşıyor; okuyucuya hesap yaptırılmamalı. | [CDC Clear Communication Index](https://www.cdc.gov/ccindex/tool/page-17.html) | Resmî kılavuz |
| "Yüzde puan" | Yüzde değişimi ile yüzde puan sık karıştırılıyor; iki ham değeri birlikte vermek öneriliyor. | [Journalist's Resource](https://journalistsresource.org/?p=72733), [GIJN](https://gijn.org/stories/4-tips-for-avoiding-math-errors-when-reporting/) | Gazetecilik kılavuzu |
| Aile raporunun dili | Önce yapabildikleri, sade dil, yargı yerine gözlem. | [RCSLT](https://www.rcslt.org/members/delivering-quality-services/writing-professional-advice-on-children-with-slcn-guidance/), [ASHA AJSLP 2017](https://pubs.asha.org/doi/full/10.1044/2017_AJSLP-16-0117) | Meslek kılavuzu ve tek klinik çalışması |
| Yön | "Yüksek = daha iyi" gösterimi bir çalışmada daha doğru okunmuş, sonraki çalışmada fark çıkmamış. | [PMC5419857](https://pmc.ncbi.nlm.nih.gov/articles/PMC5419857), [PMC5770492](https://pmc.ncbi.nlm.nih.gov/articles/PMC5770492) | Karışık |

Benzer uygulamalar: Apple Sağlık öne çıkanları "ölçü + dönem" kurar ve düşüşte somut bir öneri verir; Apple Ekran Süresi ebeveyne haftalık özet ve günlük ortalama gösterir. Greenlight, Homey, S'moresUp ve Joon'un haftalık özet metinleri bu taramada bulunamadı; önceki inceleme `ProgressScreen.tsx` başındaki notta.

## Kurallar

1. Sayı bütünüyle yazılır: "planlanan 40 adımın 32'sini". Yüzde ve "yüzde puan" Moyo'nun kendi hesapladığı metinlerde yoktur.
2. Dönem açık yazılır: süren haftada "bu hafta bugüne kadar".
3. İki haftanın planı eşitse ve artış varsa fark yazılır. Değilse önceki haftanın kendi sayısı yazılır; "az" denmez, çünkü az plan ya da bitmemiş gün düşüş gibi okunur.
4. Bugünün bitmemiş ya da onay bekleyen adımı "tamamlanmadı" sayılmaz.
5. Olgu ve öneri ayrıdır: "5 günün 2'sinde tamamlandı. Saatini … deneyebilirsin."
6. "Sık aksadı", "başarı", "puan", "iyileşti", "sayesinde" ve tanı sözcükleri yazılmaz (ortak `rapor.md` §2.7).
7. İstatistik terimi yazılmaz: "ortanca" yerine "tipik bir haftanın değeri".

Cümleler `src/lib/progressText.ts` içinde, testi `tests/progressText.test.mjs`. Uzmandan gelen raporun cümlelerini Moyo Mercek üretir.

Moyo Mercek ile karşılaştırma (24 Aralık 2026; clinic-app `docs/arastirma/rapor-literatur-2026-12.md` §6, ortak `rapor.md` §17): aile raporu aynı terimleri kullanır ("tamamlandı", "tamamlama oranı", "en çok desteğe ihtiyacı olan adım", "tipik bir haftanın değeri"). Bilerek farklı tek yer aile raporundaki haftalık grafik ve adım tablosudur: haftaların plan sayısı farklı olduğu için yüzde yazılır, açıklaması grafiğin altındadır. Moyo'da sabit yazılmış "onay oranı" yoktur.
