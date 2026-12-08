# "A · Döngü" panoramasını 7 kareye böler: saydamlık yok (RGB), tam boyut denetimi, yarım boyutlu önizleme JPEG.
# Girdi: store/out/dongu/panorama-<iphone|iphone69|ipad>.png (render.js). Çıktı: store/out/dongu/<cihaz>/01–07.png, onizleme/<cihaz>_01–07.jpg
# iphone = 6,3" (1206x2622), iphone69 = 6,9" (1320x2868; panorama 2870 px yüksek, üstten ve alttan birer satır kırpılır), ipad = 13" (2064x2752).
# Kullanım: python3 store/dongu/slice.py [iphone iphone69 ipad]
import os, sys
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'out', 'dongu')
SIZE = {'iphone': (1206, 2622), 'iphone69': (1320, 2868), 'ipad': (2064, 2752)}  # Apple: iPhone 6.3", iPhone 6.9", iPad 13"
N = 7
os.makedirs(os.path.join(OUT, 'onizleme'), exist_ok=True)
for dev in (sys.argv[1:] or list(SIZE)):
    w, h = SIZE[dev]
    pano = Image.open(os.path.join(OUT, f'panorama-{dev}.png')).convert('RGB')
    top = (pano.size[1] - h) // 2
    assert pano.size[0] == w * N and 0 <= pano.size[1] - h <= 2, (dev, pano.size)
    os.makedirs(os.path.join(OUT, dev), exist_ok=True)
    for i in range(N):
        im = pano.crop((i * w, top, (i + 1) * w, top + h))
        f = os.path.join(OUT, dev, f'{i + 1:02d}.png')
        im.save(f, optimize=True)
        chk = Image.open(f)
        assert chk.size == (w, h) and chk.mode == 'RGB', (f, chk.size, chk.mode)
        im.resize((w // 2, h // 2), Image.LANCZOS).save(os.path.join(OUT, 'onizleme', f'{dev}_{i + 1:02d}.jpg'), quality=84)
    print('✓', dev, f'{N} kare {w}x{h} RGB')
