# Hazır profil resimleri

Oyunun beş arkadaşı: Seki, Okti, Çıt, Tını, Kömür (26 Aralık 2026, Oguz isteği: "oyunla ilişkili olarak güncelleyelim"). Resimler oyundaki modellerden ve oyundaki takılardan çizildi: `tools/profil-resimleri/ciz.py` (Blender; game-app'i yalnız okur). 384×384 JPG, kendi pastel zeminli; uygulamada yuvarlak kırpılır.

| Kim için | Dosyalar |
|---|---|
| Çocuk, sade | `seki`, `okti`, `cit`, `tini`, `komur` |
| Çocuk, takılı | `okti_kiz_1` … `okti_kiz_6`, `okti_erkek_1` … `okti_erkek_6` |
| Ebeveyn | `okti_anne_1` … `okti_anne_3`, `okti_baba_1` … `okti_baba_3` |

- Adlar ve sıra `src/data/avatars.ts`'te. `okti_*` kimlikleri veritabanında saklı olduğu için değişmedi; "kiz", "erkek", "anne", "baba" yalnız eski addır, resim herhangi bir karakter olabilir.
- Ebeveyn resimlerini oyun da gösterir (game-app `Resources/UI/Avatars/`): biri değişirse öteki de değişmeli (ortak `sozlesme/durumlar.md` §6a).
- Eski `kadın` / `erkek` ve hayvan kimlikleri (`martı` …) `src/data/avatars.ts`'teki eşlemeyle gösterilir, veri değişmez.
