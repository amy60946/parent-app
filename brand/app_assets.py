#!/usr/bin/env python3
"""Moyo (ParentApp) uygulama görselleri, marka setinden (kullanıcı kararı 18 Kasım 2026: "%60 ve 6 ile ilerle, seti üret,
ürünlere (web app) ve app ikonlarına uygula"; set Marketing penceresinde üretildi: marketing marka/moyo-set-2026-11-18).

Kaynak: brand/svg/moyo/ (yazı "moyo" seçenek 6; işaret 1E yalnız simgede ve profil resminde, yazıyla yan yana kullanılmaz).
Oranlar (işaret genişliği / kare): iOS ve site simgesi %60, Android uyarlanır ön plan %46, tarayıcı sekmesi %68 (köşe yuvarlak).
Renk: simge lacivert #16113A zemin + yeşil #0FD354 işaret; yazı koyu zeminde beyaz (açılış, davet kartı).

    python3 brand/app_assets.py

Yazdığı dosyalar (depo kökünden):
  assets/icon.png                     1024 × 1024, saydamlıksız (App Store ve iPhone simgesi)
  assets/favicon.png                  48 × 48 (web uygulaması sekme simgesi, köşesi yuvarlak)
  assets/android-icon-background.png  1024 × 1024 düz lacivert
  assets/android-icon-foreground.png  1024 × 1024 saydam, yeşil işaret %46
  assets/android-icon-monochrome.png  1024 × 1024 saydam, beyaz işaret %46
  assets/splash-icon.png              1024 × 1024 saydam; beyaz "moyo" tuvalin %64'ü (zemin app.json'da #16113A)
  assets/brand-mark.png               360 × 132 saydam, beyaz "moyo" (Aile davet et kartı)
  assets/brand-wordmark.png           360 × 132 saydam, lacivert "moyo" (açık zeminli karşılama ve giriş ekranı, 24 Kasım 2026)
  site/public/img/parentapp-simge.png 256 × 256 (tanıtım sitesi; sitenin geri kalanı Moyo Mercek penceresinde)
Depodaki PNG'ler Marketing setinin piksel denetiminden geçmiş dosyalarıdır (birebir kopya); bu betik aynı SVG'lerden üretir,
fark yalnız kenar yumuşatmasındadır (%0,4'ten az piksel).
Gerekenler: pip install cairosvg pillow

Uygulama simgesi 1 Aralık 2026'dan beri "M1" (kullanıcı kararı, Moyo Mercek penceresinde: "Simge: 10.1 ve M1 mevcuttakiler";
30112026 listesi; çizim clinic-app tools/tasarim-alternatif/kaynak3.html `moyo-m1`, Moyo Mercek'in 10.1'iyle aynı yol):
  zemin dikey #6670EE → #4C57D9; ışık kenarı (0,0) → (1,1) #B8BDFF → #6A74E4, kalınlık genişliğin %2,2'si, iOS maskesini izler;
  işaret 1E karenin %60'ı, dolgu x .1→.9, y 0→1: #FFFFFF → (.55) #ECEBFC → #CFCCF5; gölge dy %1,6, σ %1,3, #0B0830 %35.
  M1'den üretilenler: assets/icon.png, assets/favicon.png (%68, köşesi yuvarlak), Android ön plan ve zemin,
  brand/svg/moyo/moyo-simge-m1.svg (kitte başvuru). Açılış ve davet kartı yazıdır (işaret yok), değişmedi.
  Tanıtım sitesinin simgesi (site/public/img/parentapp-simge.png) henüz eski: tanıtım sayfaları en son (koordinatör, 1 Aralık).
"""
import io
import math
import os

import cairosvg
from PIL import Image, ImageChops, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SET = os.path.join(HERE, 'svg', 'moyo')
LAC = '#16113A'


def svg(name):
    return open(os.path.join(SET, name), encoding='utf-8').read()


def png(text, w, h=None):
    return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=text.encode('utf-8'), output_width=w, output_height=h or w))).convert('RGBA')


def flat(im):
    bg = Image.new('RGB', im.size, LAC)
    bg.paste(im, mask=im.split()[3])
    return bg


def save(img, rel):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, optimize=True)
    return '%s %s %s' % (rel, img.size, img.mode)


def wordmark_on_canvas(size, width_pct):
    """Beyaz yazı kare saydam tuvalin ortasında, genişliği tuvalin width_pct'i kadar."""
    t = svg('moyo-yazi-beyaz.svg')
    vb = [float(v) for v in t.split('viewBox="', 1)[1].split('"', 1)[0].split()]
    w = size * width_pct / 100.0
    h = w * vb[3] / vb[2]
    mark = png(t, round(w), round(h))
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
    return canvas


# M1 (1 Aralık 2026)
M1_DEFS = ('<defs><linearGradient id="z" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6670EE"/><stop offset="1" stop-color="#4C57D9"/></linearGradient>'
           '<linearGradient id="k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B8BDFF"/><stop offset="1" stop-color="#6A74E4"/></linearGradient>'
           '<linearGradient id="i" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#ECEBFC"/>'
           '<stop offset="1" stop-color="#CFCCF5"/></linearGradient></defs>')
MARK = svg('moyo-isaret-yesil.svg')
MARK_PATHS = MARK[MARK.index('<path'):MARK.rindex('</g>')]
MW, MH = 200, 180


def _layer(T, inner):
    return png('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d">%s%s</svg>' % (T, T, M1_DEFS, inner), T)


def m1(T, f, ios=True, base=True, edge=True):
    """M1 simgesi T × T: zemin + ışık kenarı + işaretin gölgesi + işaret (%f genişlik). ios: kenar süperelips maskeyi izler
    (n ≈ 5; maske biraz farklı olsa da kenarla maske arasında koyu şerit kalmasın diye dışı kenar rengiyle dolar),
    değilse köşesi yuvarlak (%22) kare. base=False: yalnız işaret ve gölgesi (Android ön planı)."""
    u = T / 100.0
    kal = 2.2 * u
    w = f / 100.0 * T
    sc = w / MW
    h = MH * sc
    yer = 'transform="translate(%.2f %.2f) scale(%.5f)"' % ((T - w) / 2, (T - h) / 2, sc)
    out = Image.new('RGBA', (T, T), (0, 0, 0, 0))
    if base:
        if ios:
            n, a, c, pts = 5.0, T / 2, T / 2, []
            for k in range(720):
                t = 2 * math.pi * k / 720
                ct, sn = math.cos(t), math.sin(t)
                pts.append('%.2f %.2f' % (c + a * math.copysign(abs(ct) ** (2 / n), ct), c + a * math.copysign(abs(sn) ** (2 / n), sn)))
            sup = 'M%sZ' % ' L'.join(pts)
            zemin = '<rect width="%d" height="%d" fill="url(#z)"/>' % (T, T)
            kenar = ('<path d="M0 0H%d V%d H0Z %s" fill="url(#k)" fill-rule="evenodd"/><path d="%s" fill="none" stroke="url(#k)" stroke-width="%.2f"/>'
                     % (T, T, sup, sup, 2 * kal))
        else:
            rx = 22 * u
            zemin = '<rect width="%d" height="%d" rx="%.2f" fill="url(#z)"/>' % (T, T, rx)
            kenar = ('<rect x="%.2f" y="%.2f" width="%.2f" height="%.2f" rx="%.2f" fill="none" stroke="url(#k)" stroke-width="%.2f"/>'
                     % (kal / 2, kal / 2, T - kal, T - kal, rx - kal / 2, kal))
        out.alpha_composite(_layer(T, zemin + (kenar if edge else '')))
    sil = _layer(T, '<g fill="#000" %s>%s</g>' % (yer, MARK_PATHS))
    al = sil.getchannel('A').filter(ImageFilter.GaussianBlur(1.3 * u)).point(lambda v: int(v * 0.35))
    golge = Image.new('RGBA', (T, T), (0x0B, 0x08, 0x30, 0))
    golge.putalpha(ImageChops.offset(al, 0, round(1.6 * u)))
    out.alpha_composite(golge)
    out.alpha_composite(_layer(T, '<g fill="url(#i)" %s>%s</g>' % (yer, MARK_PATHS)))
    return out


def m1_svg():
    """Kitte başvuru için SVG (iOS maskesi yok; köşesi yuvarlak)."""
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Moyo simgesi">%s'
            '<filter id="g" x="-20%%" y="-20%%" width="140%%" height="150%%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.3" flood-color="#0B0830" flood-opacity=".35"/></filter>'
            '<rect width="100" height="100" rx="22" fill="url(#z)"/><rect x="1.1" y="1.1" width="97.8" height="97.8" rx="21.3" fill="none" stroke="url(#k)" stroke-width="2.2"/>'
            '<g fill="url(#i)" filter="url(#g)" transform="translate(20 23) scale(0.3)">%s</g></svg>\n' % (M1_DEFS, MARK_PATHS))


def main():
    out = [
        save(m1(1024, 60, ios=True).convert('RGB'), 'assets/icon.png'),                 # iOS: saydamlık yok
        save(m1(192, 68, ios=False).reduce(4), 'assets/favicon.png'),                     # sekme: köşesi yuvarlak, %68
        save(_layer(1024, '<rect width="1024" height="1024" fill="url(#z)"/>').convert('RGB'), 'assets/android-icon-background.png'),
        save(m1(1024, 46, base=False), 'assets/android-icon-foreground.png'),
        save(png(svg('moyo-android-tek-renk.svg'), 1024), 'assets/android-icon-monochrome.png'),
        save(wordmark_on_canvas(1024, 64), 'assets/splash-icon.png'),
        save(png(svg('moyo-yazi-beyaz.svg'), 360, 132), 'assets/brand-mark.png'),
        save(png(svg('moyo-yazi-lacivert.svg'), 360, 132), 'assets/brand-wordmark.png'),
        # Tanıtım sitesinin simgesi şimdilik eski işaretle (tanıtım sayfaları en son; M1'e geçince: m1(256, 60).convert('RGB'))
        save(flat(png(svg('moyo-simge-1024.svg'), 256)), 'site/public/img/parentapp-simge.png'),
    ]
    with open(os.path.join(SET, 'moyo-simge-m1.svg'), 'w', encoding='utf-8') as fh:
        fh.write(m1_svg())
    out.append('brand/svg/moyo/moyo-simge-m1.svg')
    print('\n'.join(out))


if __name__ == '__main__':
    main()
