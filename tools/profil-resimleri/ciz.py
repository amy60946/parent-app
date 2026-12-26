"""Moyo'nun hazır profil resimleri: oyunun beş arkadaşı, oyundaki model ve takılarla (assets/avatars/README.md).

  Blender -b --factory-startup --python tools/profil-resimleri/ciz.py -- <game-app klasörü> <çıktı klasörü> [ad ...]

game-app yalnız okunur (yeni gerçekçi görünüm dalı gerekir). Çıktı: <ad>.jpg (384) ve seffaf/<ad>.png (640, saydam; oyunun kopyası için).
Blender'ın Python'unda Pillow yoksa PILLOW=<site-packages> verilir."""
import sys, os, json, time, math
sys.dont_write_bytecode = True
if os.environ.get('PILLOW'): sys.path.append(os.environ['PILLOW'])
a = sys.argv[sys.argv.index('--') + 1:]; OUT = os.path.abspath(a[1]); SEC = a[2:]; os.makedirs(OUT + '/seffaf', exist_ok=True); os.chdir(a[0])
sys.path[:0] = ['art/arkadas', 'art/code3d/space_wear']
import bpy, numpy as np
from mathutils import Vector as V
from mathutils.bvhtree import BVHTree
import portre as R, space_preview as P, space_kit as K
from PIL import Image
P.flatten = lambda p: None
O = json.load(open('Assets/_Pofi/Resources/Data/esya_oturma.json'))
IT = 'Assets/_Pofi/Resources/Items'
seki, okti, cit, tini, komur, okti_b = 'pet_15', 'yavru', 'pet_14', 'pet_16', 'pet_17', 'genc'
YAW = {seki: 14, okti: 12, okti_b: 12, cit: 12, tini: 12, komur: 18}
# ad: (beden, takılar, zemin rengi)
L = {
 'seki': (seki, [], '#CFE3FF'), 'okti': (okti, [], '#FFE3B8'), 'cit': (cit, [], '#D6EFD0'),
 'tini': (tini, [], '#D3F0EC'), 'komur': (komur, [], '#FFE9A8'),
 'okti_kiz_1': (seki, ['hat_flowers'], '#FFD9DC'), 'okti_kiz_2': (okti, ['hat_flowers'], '#E3DAFB'),
 'okti_kiz_3': (seki, ['hat_crown'], '#DCD8FA'), 'okti_kiz_4': (tini, ['glasses_heart'], '#D3F0EC'),
 'okti_kiz_5': (cit, ['hat_beanie'], '#CFE3FF'), 'okti_kiz_6': (komur, ['headphones'], '#FFE3B8'),
 'okti_erkek_1': (cit, ['hat_cap'], '#D6EFD0'), 'okti_erkek_2': (okti, ['hat_propeller'], '#FFE9A8'),
 'okti_erkek_3': (komur, ['hat_pilot_goggles'], '#D3F0EC'), 'okti_erkek_4': (okti, ['glasses_sun'], '#FFD9DC'),
 'okti_erkek_5': (tini, ['hat_star_antenna'], '#E3DAFB'), 'okti_erkek_6': (seki, ['hat_shark'], '#FFD9DC'),
 'okti_anne_1': (okti_b, ['hat_flowers', 'scarf_knit'], '#D6EFD0'), 'okti_anne_2': (cit, ['hat_straw', 'shirt_stripes'], '#CFE3FF'),
 'okti_anne_3': (tini, ['glasses_round', 'scarf_knit'], '#FFE3B8'), 'okti_baba_1': (okti_b, ['glasses_round', 'vest_explorer'], '#FFE9A8'),
 'okti_baba_2': (seki, ['set_captain_hat', 'set_captain'], '#CFE3FF'), 'okti_baba_3': (komur, ['hat_cap', 'shirt_hawaii'], '#D6EFD0'),
}
def gpu():
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = d.type == 'METAL'
def taki(B, st, i):
    d = f'{IT}/{i}'; deri = f'{d}/skin_{st}.fbx'; yer = O.get(f'{st}:{i}')
    if os.path.exists(deri): objs = K.import_fbx(os.path.abspath(deri)); yol = 'deri'
    elif yer: objs = K.import_fbx(os.path.abspath(f'{d}/{i}.fbx')); yol = 'oturma'
    else: print('>> YOK', st, i); return []
    ms = [o for o in objs if o.type == 'MESH']; c = next((f'{d}/{i}_basecolor{u}' for u in ('.png', '.jpg') if os.path.exists(f'{d}/{i}_basecolor{u}')), None)
    if c:
        m = P.tex_mat(i, os.path.abspath(c))
        for o in ms: o.data.materials.clear(); o.data.materials.append(m)
    bpy.context.view_layer.update()
    kose = lambda: np.array([tuple(o.matrix_world @ V(q)) for o in ms for q in o.bound_box])
    if yol == 'oturma':
        bone, size, left, front, up = yer; k = kose(); w = max(np.ptp(k[:, 0]), np.ptp(k[:, 1])); s = size * B.H / w
        kok = [o for o in objs if o.parent is None]
        for o in kok: o.matrix_world = __import__('mathutils').Matrix.Scale(s, 4) @ o.matrix_world
        bpy.context.view_layer.update(); k = kose(); o0 = V((k.max(0) + k.min(0)) / 2)
        hedef = B.bones[bone][0] + V((left, -front, up)) * B.H
        for o in kok: o.matrix_world = __import__('mathutils').Matrix.Translation(hedef - o0) @ o.matrix_world
        bpy.context.view_layer.update()
    k = kose(); print('>>', st, i, yol, 'z', round(k[:, 2].min() / B.H, 2), round(k[:, 2].max() / B.H, 2)); return ms
def ciz(ad):
    st, tk, renk = L[ad]; t0 = time.time(); B = P.stage_scene(st); sc = bpy.context.scene; P.setup(sc, (640, 640)); gpu(); sc.cycles.device = 'GPU'; sc.cycles.samples = 96
    n = B.name; yz = json.load(open(f'Assets/_Pofi/Resources/Pets/{n}/{n}_yuz.json')); ger = yz.get('gercek')
    (R.gercek if ger else R.islak)(B.body, n); sk = B.body.data.shape_keys
    for k, v in (dict(agY=.6, ahA=.35) if ger else R.YUZ).items():
        if sk and k in sk.key_blocks: sk.key_blocks[k].value = v
    ms = [o for i in tk for o in taki(B, st, i)]; bpy.context.view_layer.update()
    if os.path.exists(f'Assets/_Pofi/Resources/Pets/{n}/{n}_kurk.png'):
        R.tuy(B.body, n, B.H); tuy = bpy.data.objects['tuy']
        if ms:   # takının altında kalan teller çizilmez
            dg = bpy.context.evaluated_depsgraph_get(); ag = []
            for o in ms:
                e = o.evaluated_get(dg); m = e.to_mesh(); ag.append(BVHTree.FromPolygons([o.matrix_world @ v.co for v in m.vertices], [p.vertices[:] for p in m.polygons])); e.to_mesh_clear()
            c = tuy.data; q = np.zeros(len(c.points) * 3, np.float32); c.position_data.foreach_get('vector', q); q = q.reshape(-1, 5, 3)
            sil = [j for j in range(len(q)) if any(b.ray_cast(V(q[j, 0]), V(q[j, 2] - q[j, 0]).normalized(), .10 * B.H)[0] for b in ag)]
            q[sil] = q[sil][:, :1] - 0; c.position_data.foreach_set('vector', q.ravel()); print('>> silinen tel', len(sil))
    kk = [tuple(o.matrix_world @ V(q)) for o, i in ((o, i) for o in ms for i in [0]) for q in o.bound_box]
    ust = max([B.head_top] + [k[2] for k in kk]); alt = B.rim_z - .13 * B.H; hd = B.P[B.W[:, K.CI['head']] > .5]; en = np.ptp(hd[:, 0])
    boy = max((ust - alt) * 1.12, en * (1.32 if st in (seki, komur) else .98 if st in (okti, okti_b) else 1.16)); c = V((0, 0, max((ust + alt) / 2 + .01 * B.H, ust + .05 * boy - boy / 2))); P.lights(sc, V((0, 0, B.H * .55)), B.H)
    ham = f'{OUT}/seffaf/{ad}.png'; P.shoot(sc, ham, c, boy, YAW[st], pitch=3, lens=75, fill=1.0)
    im = Image.open(ham).convert('RGBA'); r = np.array([int(renk[j:j + 2], 16) for j in (1, 3, 5)], float); y, x = np.mgrid[0:640, 0:640] / 640; u = np.clip(1 - np.hypot(x - .5, y - .4) / .8, 0, 1)[..., None]
    z = Image.fromarray(np.uint8(np.clip(r * .93 + (255 - r * .93) * .55 * u, 0, 255))).convert('RGBA'); z.alpha_composite(im); z.convert('RGB').resize((384, 384), Image.LANCZOS).save(f'{OUT}/{ad}.jpg', quality=90)
    print('>> bitti', ad, round(time.time() - t0, 1), 'sn')
if __name__ == '__main__':
    for ad in SEC or L:
        try: ciz(ad)
        except Exception as e: import traceback; print('>> HATA', ad); traceback.print_exc()
