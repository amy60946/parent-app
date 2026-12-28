# Başka aileye erişim taraması

Soru: girişli ama yabancı bir ebeveyn, çocuk, uzman ya da girişsiz biri başka bir ailenin verisini okuyabilir, değiştirebilir, silebilir mi?

`ortak` deposunun göçleri bellekteki boş PostgreSQL'e (PGlite) kurulur, ortak test senaryosuyla bir aile oluşturulur. `tablo.mjs` her tabloyu dört saldırganla ve girişsiz okumayı, değiştirmeyi, silmeyi dener. `islev.mjs` girişli kullanıcıya açık her sunucu işlevini kurban ailenin gerçek kimlikleriyle çağırır (yaklaşık 24.000 çağrı); yanıtta kurbana ait bir kimlik, boş olmayan bir yanıt ya da değişen satır varsa bulgudur. Canlı sunucuya bağlanmaz.

```bash
mkdir -p /tmp/guv && cp tests/guvenlik/* /tmp/guv/ && cd /tmp/guv && npm init -y && npm install --ignore-scripts @electric-sql/pglite@0.6.4
ORTAK=<ortak deposu> HAZIR=/tmp/guv/hazir.tar KARSI=1 node islev.mjs   # denemenin çalıştığının kanıtı: ailenin kendisi veriyi görür
ORTAK=<ortak deposu> HAZIR=/tmp/guv/hazir.tar node islev.mjs           # saldırganlar: yeni bulgu varsa hata
```

`bilinen.json`: elle incelenmiş, zararsız bulunan satırlar ve nedeni. Yeni bulgu incelenmeden buraya eklenmez. Her gün `.github/workflows/denetim-gunluk.yml` çalıştırır.
