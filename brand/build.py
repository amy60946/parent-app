#!/usr/bin/env python3
"""Marka kitini üretir: brand/svg/ (logo, kilit, icon), brand/tokens.css + tokens.json ve önizleme sayfası.

  python3 brand/build.py                 # SVG'ler ve değişkenler
  python3 brand/build.py <çıktı klasörü>  # ayrıca önizleme (index.html; Artifact için); çıktı depoya girmez
"""
import json
import os
import re
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
NOTES = {
    'a': ('Kıvrım', 'Kuyruk aşağı iner, sola döner ve içe kıvrılır. İstediğin harekete en yakın olan.', True),
    'b': ('Gülüş', 'Kuyruk sola doğru uzanıp hafifçe yükselir; sözcüğün altında bir gülüş. Referanstan en uzak olan.', False),
    'c': ('Top', 'Kısa bir kanca ve ucunda ayrı duran top. Oyunla bağ kurar; küçük boyda da seçilir.', False),
    'd': ('Top, ayarlı', 'C’nin kuyruğu, daha sıkı harf aralığı; ürün adı büyük harfle. Logo atölyesinde kaydedildi (12 Kasım 2026).', False),
}
FAMILY_NOTES = {'1': 'Sözcüğün tamamı. Adı doğrudan okutur; küçük boyda harfler incelir.',
                '2': 'Yalnız “y”. En sade ve en iri; ad okunmaz, şekil tanınır.',
                '3': '“mo” üstte, “yo” altta. Kareyi doldurur, küçük boyda da okunur.'}


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf8') as f:
        f.write(text)


def inner(svg):
    """<svg …>içerik</svg> → (viewBox, içerik)"""
    m = re.match(r'<svg[^>]*viewBox="([^"]+)"[^>]*>(.*)</svg>\s*$', svg, re.S)
    return m.group(1), re.sub(r'<title>.*?</title>', '', m.group(2))


def variants():
    """Üretilecek logo alternatifleri: seçildiyse yalnız o."""
    return [kit.SELECTED['logo']] if kit.SELECTED['logo'] else list(kit.VARIANTS)


def build_files():
    n = 0
    for sub in ('logo', 'icon'):                                     # seçilmeyenlerden dosya kalmasın (svg/moyo/ hazır set, dokunulmaz)
        shutil.rmtree(os.path.join(HERE, 'svg', sub), ignore_errors=True)
    for v in variants():
        for ink in kit.INKS:
            for suffix in (('mercek', 'oyun') if getattr(kit, 'MOYO_SET', None) else (None, 'mercek', 'oyun')):   # Moyo'nun yazısı svg/moyo/'da
                svg, _, _ = kit.wordmark(v, ink, suffix)
                write(os.path.join(HERE, 'svg', 'logo', 'moyo%s-%s-%s.svg' % ('-' + suffix if suffix else '', v, ink)), svg); n += 1
        for fam in ([kit.SELECTED['icon']] if kit.SELECTED['icon'] else kit.FAMILIES):
            for p in kit.PRODUCTS:
                if p == 'moyo' and getattr(kit, 'MOYO_SET', None):
                    continue                      # Moyo simgesi svg/moyo/moyo-simge-1024.svg
                write(os.path.join(HERE, 'svg', 'icon', '%s-%s%s.svg' % (p, fam, v)), kit.icon(p, fam, v)); n += 1
    css = ['/* Moyo marka değişkenleri (brand/build.py üretir; elle düzenlenmez). */', ':root{']
    css += ['  --moyo-%s:%s; /* %s */' % (var, val, use) for _, var, val, use in kit.PALETTE]
    css += ['  --moyo-yazi:"Outfit","Avenir Next","Segoe UI",system-ui,sans-serif;', '  --moyo-baslik-kalinlik:800;', '  --moyo-govde-kalinlik:400;',
            '  --moyo-kose:999px; /* düğmeler hap biçiminde */', '  --moyo-kart-kose:20px;', '  --moyo-bolum-boslugu:120px;', '  --moyo-icerik-genisligi:1120px;', '}']
    write(os.path.join(HERE, 'tokens.css'), '\n'.join(css) + '\n')
    write(os.path.join(HERE, 'tokens.json'), json.dumps({
        'renkler': {var: {'ad': ad, 'deger': val, 'kullanim': use} for ad, var, val, use in kit.PALETTE},
        'yazi': {'aile': 'Outfit', 'lisans': 'SIL OFL 1.1', 'secilen': kit.SELECTED['yazi'], 'baslik': 800, 'ara': 600, 'govde': 400, 'ince': 300,
                 'olcek_px': {'h1': 58, 'h2': 50, 'h3': 32, 'giris': 24, 'govde': 18, 'kucuk': 14}},
        'moyo': {'yazi': '"leikki", seçenek 6 harfleri (svg/moyo/leikki-yazi-*.svg)', 'isaret': '1E (svg/moyo/moyo-isaret-*.svg; yalnız simge ve profil)', 'oran_yuzde': kit.MOYO_SET['oran'], 'karar': '18 Kasım 2026'},
        'logo': {'harfler': 'Poppins ExtraBold (SIL OFL 1.1) dış çizgisi; "y" özgün', 'alternatifler': kit.VARIANTS, 'secilen': kit.SELECTED['logo'], 'kapsam': 'Moyo Mercek ve Moyo Oyun kilitleri'},
        'icon': {'aileler': kit.FAMILIES, 'urunler': {k: {x: p[x] for x in ('ad', 'bg', 'fg', 'accent')} for k, p in kit.PRODUCTS.items()}, 'secilen': kit.SELECTED['icon']},
    }, ensure_ascii=False, indent=2) + '\n')
    return n


def build_preview(out):
    defs, logos, locks, icons = [], [], [], []
    def sym(sid, svg):
        vb, body = inner(svg)
        defs.append('<symbol id="%s" viewBox="%s">%s</symbol>' % (sid, vb, body))
        return vb
    def use(sid, vb, label):          # dış viewBox 0 0 g y: <use> sembolü (0, 0)'a yerleştirir, sembolün kendi viewBox'ı ölçekler
        w, h = vb.split()[2:]
        return '<svg viewBox="0 0 %s %s" role="img" aria-label="%s"><use href="#%s" width="%s" height="%s"/></svg>' % (w, h, label, sid, w, h)
    sel = kit.SELECTED['logo']
    for v, (name, note, rec) in NOTES.items():
        if sel and v != sel:
            continue
        vb_l = sym('wm-%s-l' % v, kit.wordmark(v, 'lacivert')[0]); vb_d = sym('wm-%s-d' % v, kit.wordmark(v, 'yesil')[0])
        tag = ('<span class="tag">seçildi</span>' if v == sel else '') if sel else ('<span class="tag">önerilen</span>' if rec else '')
        logos.append('<div class="opt%s"><div class="swatch on-light">%s</div><div class="swatch on-dark">%s</div><h3>%s %s%s</h3><p class="muted small">%s</p></div>'
                     % (' dim' if sel and v != sel else '', use('wm-%s-l' % v, vb_l, 'moyo, ' + name), use('wm-%s-d' % v, vb_d, 'moyo, ' + name), v.upper(), name, tag, note))
        if v not in variants():
            continue
        cells = []
        for suffix in ('mercek', 'oyun'):
            for ink, cls in (('lacivert', 'on-light'), ('yesil', 'on-dark')):
                sid = 'lk-%s-%s-%s' % (v, suffix, ink)
                vb = sym(sid, kit.wordmark(v, ink, suffix)[0])
                cells.append('<div class="swatch %s">%s</div>' % (cls, use(sid, vb, 'moyo ' + suffix)))
        locks.append('<div class="locks" data-variant="%s"%s>%s</div>' % (v, '' if v == (sel or 'a') else ' hidden', ''.join(cells)))
        rows = []
        for fam, fname in kit.FAMILIES.items():
            if kit.SELECTED['icon'] and fam != kit.SELECTED['icon']:
                continue
            ids = {}
            for p in kit.PRODUCTS:
                ids[p] = 'ic-%s-%s%s' % (p, fam, v)
                sym(ids[p], kit.icon(p, fam, v))
            def app(p, size):
                return '<span class="ic %s"><svg viewBox="0 0 1024 1024" role="img" aria-label="%s iconu"><use href="#%s"/></svg></span>' % (size, kit.PRODUCTS[p]['ad'], ids[p])
            big = ''.join('<div class="app">%s<span>%s</span></div>' % (app(p, 's112'), kit.PRODUCTS[p]['ad']) for p in kit.PRODUCTS)
            def wall(cls):
                return ('<div class="wall %s"><div class="row">%s</div><div class="tiny">%s</div></div>'
                        % (cls, ''.join('<div class="app">%s<span>%s</span></div>' % (app(p, 's60'), kit.PRODUCTS[p]['ad']) for p in kit.PRODUCTS),
                           ''.join(app(p, 's40') for p in kit.PRODUCTS) + ''.join(app(p, 's29') for p in kit.PRODUCTS)))
            ftag = ('<span class="tag">seçildi</span>' if kit.SELECTED['icon'] else '<span class="tag">önerilen</span>') if fam == '3' else ''
            rows.append('<div class="fam"><div class="opt"><h3>%s. %s%s</h3><p class="muted small">%s</p><div class="big">%s</div></div><div class="phones">%s%s</div></div>'
                        % (fam, fname, ftag, FAMILY_NOTES[fam], big, wall('l'), wall('d')))
        icons.append('<div data-variant="%s"%s>%s</div>' % (v, '' if v == (sel or 'a') else ' hidden', ''.join(rows)))
    colors = ''.join('<div class="color"><i style="background:%s"></i><b>%s</b><code>%s</code><span class="muted small">%s</span></div>' % (val, ad, val, use_) for ad, _, val, use_ in kit.PALETTE)
    C = kit.C
    pairs = [('Lacivert yazı, beyaz zemin', C['lacivert'], C['beyaz'], 'Açık bölümlerde başlık ve gövde'),
             ('Beyaz yazı, lacivert zemin', C['beyaz'], C['lacivert'], 'Koyu bölümlerde başlık ve gövde'),
             ('Lacivert yazı, yeşil zemin', C['lacivert'], C['yesil'], 'Ana düğme'),
             ('Marka yeşili, lacivert zemin', C['yesil-marka'], C['lacivert'], 'Koyu zeminde logo ve bağlantı'),
             ('Yazı 2, beyaz zemin', C['yazi-2'], C['beyaz'], 'İkincil yazı'),
             ('Yazı 3, beyaz zemin', C['yazi-3'], C['beyaz'], 'Açıklama; küçük gövde yazısında kullanma'),
             ('Yeşil yazı, beyaz zemin', C['yesil'], C['beyaz'], 'Kullanılmaz: okunmaz')]
    def row(label, fg, bg, use_):
        r = kit.contrast(fg, bg)
        verdict = 'yeterli' if r >= 4.5 else ('yalnız büyük yazı' if r >= 3 else 'yetersiz')
        return '<tr><td>%s</td><td><span class="pair" style="background:%s;color:%s;box-shadow:0 0 0 1px rgba(128,128,128,.35)">Moyo Aa</span></td><td class="num">%.1f : 1 · %s</td><td>%s</td></tr>' % (label, bg, fg, r, verdict, use_)
    html = open(os.path.join(HERE, 'onizleme.html'), encoding='utf8').read()
    if sel:            # seçim yapıldı: seçici kalkar, karar kutusu sonucu söyler
        html, k = re.subn(r'\n  <div class="pick".*?\n  </div>\n', '\n', html, flags=re.S); assert k == 1
        old = '<div><b>1. Sözcük logo</b><span class="muted small">A Kıvrım, B Gülüş ya da C Top. Önerim A.</span></div>'
        assert old in html
        html = html.replace(old, '<div class="done"><b>1. Sözcük logo: %s seçildi</b><span class="muted small">%s Aşağıdaki kilitler ve iconlar bu logoyla.</span></div>' % (kit.VARIANTS[sel] if sel == 'd' else sel.upper() + ' ' + kit.VARIANTS[sel], '12 Kasım 2026, logo atölyesinde.' if sel == 'd' else '12 Kasım 2026.'))
        html = html.replace('<div class="grid3"><!--LOGOS--></div>', '<div class="grid1"><!--LOGOS--></div>')
        html = re.sub(r'(<h2>1\. Sözcük logo</h2><p class="muted">)[^<]*', r'\1Seçilen logo. m ve o harfleri Poppins ExtraBold’un çizimi, “y” özgün: “u” gövdesi, kısa kanca ve ayrı duran top.', html)
    if kit.SELECTED['icon']:
        old = '<div><b>2. Icon ailesi</b><span class="muted small">1 Sözcük, 2 y işareti ya da 3 İki satır. Önerim 3.</span></div>'
        assert old in html
        html = html.replace(old, '<div class="done"><b>2. Icon ailesi: %s %s seçildi</b><span class="muted small">13 Kasım 2026. Moyo koyu zemin + yeşil harf, Moyo Mercek açık zemin + lacivert harf. Moyo Oyun için karar yok.</span></div>' % (kit.SELECTED['icon'], kit.FAMILIES[kit.SELECTED['icon']]))
    for key, val in (('<!--DEFS-->', ''.join(defs)), ('<!--LOGOS-->', ''.join(logos)), ('<!--LOCKS-->', ''.join(locks)), ('<!--ICONS-->', ''.join(icons)),
                     ('<!--COLORS-->', colors), ('<!--PAIRS-->', ''.join(row(*p) for p in pairs))):
        assert key in html, key
        html = html.replace(key, val)
    write(os.path.join(out, 'index.html'), html)
    return len(html)


if __name__ == '__main__':
    print('svg dosyası:', build_files())
    if len(sys.argv) > 1:
        print('önizleme:', build_preview(sys.argv[1]), 'bayt')
