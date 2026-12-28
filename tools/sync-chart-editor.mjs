// Rutin çizelgesi düzenleyicisi tek kaynaktan: site/moyo/rutin-kartlari/ → src/chart/ (elle düzenlenmez).
// Kullanım: node tools/sync-chart-editor.mjs            (--check: kopya güncel mi, yazmadan denetler)
import fs from 'node:fs';
const S = 'site/moyo/rutin-kartlari/', H = 'src/chart/', oku = (f) => fs.readFileSync(S + f, 'utf8');
const degis = (m, ...l) => l.reduce((s, [a, b]) => { if (s.split(a).length !== 2) throw new Error('Bir kez geçmeli: ' + a); return s.replace(a, () => b); }, m);
const NOT = '/* tools/sync-chart-editor.mjs üretir; kaynağı site/moyo/rutin-kartlari/. Elle düzenleme. */\n/* eslint-disable */\n';
const html = oku('index.html');
const resim = degis(oku('resimler.js'), ['(function () {', 'export default (function () {'], ['window.MOYO_RESIM =', 'return']);
// Uygulama "sen" diliyle konuşur (site "siz")
const js = degis(oku('rutin.js'), ['(function (AYAR) {', 'export default function duzenleyici(AYAR) {'], ['\n})({});', '\n}'],
  ['Önce bir adımı silin.', 'Önce bir adımı sil.'], ['Adımı yazın; resmi', 'Adımı yaz; resmi'], ["y.placeholder = 'Adımı yazın'", "y.placeholder = 'Adımı yaz'"],
  ['Kendi adımınızı ekleyin', 'Kendi adımını ekle'], ['Örnek adımlar geri geldi.', 'Uygulamadaki adımlar geri geldi.'], ['Sayfayı yenileyip yeniden deneyin.', 'Sayfayı yenileyip yeniden dene.'],
  ['Ekranı kapatıp yeniden deneyin.', 'Ekranı kapatıp yeniden dene.'],
  ['“Yazdır” düğmesini kullanın.', '“Yazdır” düğmesini kullan.'], ['PDF olarak kaydedebilirsiniz.', 'PDF olarak kaydedebilirsin.']);
let govde = html.slice(html.indexOf('<div class="r-iki">'), html.indexOf('</div></div></section>', html.indexOf('<div class="r-iki">'))) + '</div>'
  + html.slice(html.indexOf('<dialog class="r-pencere'), html.indexOf('</dialog>') + 9);
govde = degis(govde.replace(/<noscript>.*?<\/noscript>/s, '').replace(/(<div class="r-secim" role="group" aria-label="Rutin">).*?<\/div>/s, '$1</div>'),
  ['Rutini seçin', 'Rutini seç'], ['Çizelgenizi düzenleyin', 'Çizelgeyi düzenle'],
  ['Sırayı değiştirmek için resmi tutup sürükleyin. Resmi değiştirmek için dokunun. Yazının üstüne yazın.', 'Sırayı değiştirmek için resmi tutup sürükle. Resmi değiştirmek için dokun. Yazının üstüne yaz. Uygulamadaki rutinin değişmez.'],
  ['Adım ekleyin', 'Adım ekle'], ['Dokunun, sona eklensin. Ya da tutup istediğiniz yere bırakın.', 'Dokun, sona eklensin. Ya da tutup istediğin yere bırak.'], ['Örneğe dön', 'Uygulamadaki hâline dön'],
  ['Çocuğunuzun adı (isteğe bağlı)', 'Çocuğunun adı (isteğe bağlı)'], ['Yalnız çizelgenin üstünde görünür. Yazdıklarınız bize gönderilmez; sayfayı kapatınca silinir.', 'Yalnız çizelgenin üstünde görünür. Buradaki değişiklikler kaydedilmez.'], ['Kâğıdı seçin', 'Kâğıdı seç']);
const logo = html.match(/class="logo-svg"[^>]*><path[^>]* d="([^"]+)"/)[1];
let css = oku('rutin.css'); css = css.slice(0, css.indexOf('@media print')).replace(/^\.sayfa-r .*\n/gm, '');
const cik = { 'pictures.js': NOT + resim, 'editor.js': NOT + js, 'markup.js': NOT + `export const HTML = ${JSON.stringify(govde)};\nexport const LOGO = ${JSON.stringify(logo)};\nexport const CSS = ${JSON.stringify(css)};\n` };
// Telefon: aynı düzenleyici uygulama içi sayfada (WebView) çalışır; ağa çıkmaz (CSP), veri __VERI__ yerine gömülür
const betik = (m, ad) => m.replace(/export default /, `var ${ad} = `).replace(/<\/script/gi, '<\\/script');
const sayfa = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:"><style>__STIL__</style></head><body><div id="hazirla" class="r-uyg">${degis(govde, ['>PDF indir<', '>PDF paylaş<'])}</div><script>${betik(resim, 'RESIM')};${betik(js, 'DUZENLEYICI')};
(function (V) {
  function de(o) { window.ReactNativeWebView.postMessage(JSON.stringify(o)); }
  var bar = document.querySelector('.r-secim'), rutin = {};
  V.groups.forEach(function (g) { var b = document.createElement('button'); b.type = 'button'; b.className = 'b-cip'; b.dataset.rutin = g.key; b.textContent = g.title; bar.append(b); rutin[g.key] = [g.title, g.steps, V.hazir]; });
  document.getElementById('r-cocuk').value = V.name;
  DUZENLEYICI({ resim: Object.assign({}, RESIM, V.simgeler), rutin: rutin, veri: {}, secim: { cocuk: V.name }, kaydir: null, logo: ${JSON.stringify(logo)},
    cikar: function (is, pdf) { var o = new FileReader(); o.onload = function () { de({ is: is, pdf: String(o.result).split(',')[1] }); }; o.readAsDataURL(pdf); } });
})(__VERI__);</script></body></html>`;
cik['page.js'] = NOT + `export const PAGE = ${JSON.stringify(sayfa)};\n`;
let eski = 0;
for (const [f, m] of Object.entries(cik)) if (process.argv.includes('--check')) { if (!fs.existsSync(H + f) || fs.readFileSync(H + f, 'utf8') !== m) { eski++; console.error('Güncel değil: ' + H + f); } } else fs.writeFileSync(H + f, m);
process.exit(eski ? 1 : 0);
