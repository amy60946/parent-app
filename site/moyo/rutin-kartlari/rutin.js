/* Resimli rutin çizelgesi (22 Aralık 2026).
   Her şey tarayıcıda: yazılan ad ve adımlar sunucuya gönderilmez, cihaza kaydedilmez, sayfa kapanınca silinir.
   Önizleme, yazdırma ve PDF aynı tuvalden (canvas) çıkar; görülen kâğıt basılan kâğıttır. Resimler Moyo için çizildi. */
(function () {
  'use strict';
  var Y = '#FFD976', B = '#A9C4FF', G = '#A5DDB4', K = '#FFB3A3', L = '#CFC5FA', W = '#FFFFFF', N = '#EBC79E', T = '#FFE3C8', INK = '#171717', GRI = '#5C5C5C';
  function c(x, y, r) { return 'M' + x + ' ' + (y - r) + 'a' + r + ' ' + r + ' 0 1 1 0 ' + 2 * r + 'a' + r + ' ' + r + ' 0 1 1 0-' + 2 * r + 'z'; }
  /* ad: [okunan ad, [dolgu ('' = yalnız çizgi), yol] …], 64 × 64 */
  var R = {
    gunes: ['Güneş', [Y, c(32, 32, 12)], ['', 'M32 6v6M32 52v6M6 32h6M52 32h6M13.6 13.6l4.3 4.3M46.1 46.1l4.3 4.3M13.6 50.4l4.3-4.3M46.1 17.9l4.3-4.3']],
    saat: ['Çalar saat', ['', 'M19 50l-4 6M45 50l4 6M10 21a9 9 0 0 1 11-10M54 21a9 9 0 0 0-11-10'], [B, c(32, 35, 19)], ['', 'M32 24v11l7 5']],
    yuz: ['Yüz yıkama', [T, c(32, 29, 19)], ['', 'M22 27c2-3 5-3 7 0M35 27c2-3 5-3 7 0M27 35c3 3 7 3 10 0'], [W, c(15, 38, 6) + c(49, 38, 6)], [W, c(24, 46, 7) + c(40, 46, 7)], [W, c(32, 50, 6.5)], [B, c(54, 13, 4) + c(9, 16, 3.5) + c(56, 26, 2.5)]],
    el: ['Musluk', ['', 'M24 18v-8M16 10h16'], [L, 'M8 18h28a12 12 0 0 1 12 12v4H38v-3a3 3 0 0 0-3-3H8z'], [B, 'M43 41c4 5 5 7 5 9a5 5 0 0 1-10 0c0-2 1-4 5-9z']],
    dis: ['Diş fırçası', [W, 'M36 9c4-4 7-1 10-1s6-3 10 1c4 4 2 10 0 14c-1 4-1 9-4 9s-3-9-6-9s-3 9-6 9s-3-5-4-9c-2-4-4-10 0-14z'], [K, 'M8 30c-2-5 2-8 5-6c1-5 8-5 9 0c4-1 6 2 4 6z'], [W, 'M7 30h20v11H7z'], ['', 'M12 30v11M17 30v11M22 30v11'], [B, 'M7 41h22l6 3h20a4 4 0 0 1 0 8H33l-6-2H7a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z']],
    tarak: ['Tarak', ['', 'M11 30v16M18 30v16M25 30v16M32 30v16M39 30v16M46 30v16M53 30v16'], [K, 'M10 18h44a3 3 0 0 1 3 3v10H7V21a3 3 0 0 1 3-3z']],
    tuvalet: ['Tuvalet', [W, 'M23 44h17l2 12H21z'], [W, 'M13 8h14v22H13z'], [L, 'M13 30h39c0 10-7 16-16 16H23c-6 0-10-6-10-16z']],
    banyo: ['Küvet', ['', 'M18 54v4M46 54v4M12 34V16a6 6 0 0 1 12 0v2'], [W, c(34, 28, 6) + c(45, 25, 8)], [B, 'M6 34h52v4a16 16 0 0 1-16 16H22A16 16 0 0 1 6 38z']],
    giysi: ['Tişört', [G, 'M22 10L7 18l5 12l8-3v28h24V27l8 3l5-12l-15-8c-2 5-5 7-10 7s-8-2-10-7z']],
    pijama: ['Pijama', [L, 'M19 36h26l3 22H36l-4-12l-4 12H16z'], [L, 'M24 6L11 13L6 31l8 2l4-9v13h28V24l4 9l8-2l-5-18L40 6l-8 7z'], ['', 'M32 13v24M37 20v.1M37 28v.1M22 27h5']],
    ayakkabi: ['Ayakkabı', [K, 'M8 20c4 4 10 4 14 0l12 13c4 3 10 4 16 5c5 1 7 5 7 9H8z'], [W, 'M6 47h52v7H6z'], ['', 'M27 25l-5 4M32 31l-5 4']],
    kahvalti: ['Kahvaltı', [N, 'M12 23c-4-8 4-13 12-13h16c8 0 16 5 12 13c-1 2-2 3-4 4v23a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V27c-2-1-3-2-4-4z'], [W, 'M24 30c4-5 11-4 14-1c5 1 5 8 2 11c-1 5-9 6-13 3c-6 0-7-8-3-13z'], [Y, c(32, 36, 4)]],
    elma: ['Elma', [K, 'M32 20c-6-5-20-3-20 14c0 12 8 22 14 22c3 0 4-1 6-1s3 1 6 1c6 0 14-10 14-22c0-17-14-19-20-14z'], ['', 'M32 20c0-5 1-8 3-11'], [G, 'M37 13c3-5 8-6 12-5c-1 5-6 8-12 5z']],
    su: ['Su bardağı', [W, 'M15 9h34l-4 45a3 3 0 0 1-3 2H22a3 3 0 0 1-3-2z'], [B, 'M16.700 27h30.600l-2.400 27a3 3 0 0 1-3 2H22a3 3 0 0 1-3-2z']],
    yemek: ['Sıcak yemek', ['', 'M25 23c-3-4 3-6 0-11M36 23c-3-4 3-6 0-11M48 30l7-18M23 54h18'], [Y, 'M8 30h48c0 15-9 23-24 23S8 45 8 30z']],
    sofra: ['Sofra', ['', 'M4 12v9a4 4 0 0 0 8 0v-9M8 12v40M58 52V12c-4 3-5 11-5 21h5'], [W, c(32, 32, 16)], [G, c(32, 32, 9)]],
    canta: ['Okul çantası', ['', 'M25 12v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2'], [L, 'M14 27a18 16 0 0 1 36 0v25a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z'], [Y, 'M21 37h22v19H21z'], ['', 'M21 44h22M26 24h12']],
    otobus: ['Otobüs', [Y, 'M7 16a5 5 0 0 1 5-5h40a5 5 0 0 1 5 5v33H7z'], [W, 'M13 18h10v12H13zM27 18h10v12H27zM41 18h10v12H41z'], ['', 'M7 38h50'], [B, c(19, 49, 6) + c(45, 49, 6)]],
    ev: ['Ev', [W, 'M13 28L32 12l19 16v27H13z'], [K, 'M26 55V39h12v16z'], ['', 'M6 34L32 11l26 23']],
    odev: ['Defter ve kalem', [W, 'M10 8h36v48H10z'], ['', 'M18 19h20M18 28h16M18 37h8'], [Y, 'M32 46l19-20l8 8L40 53l-10 3z']],
    kitap: ['Kitap', [B, 'M32 18c-6-5-14-6-25-5v36c11-1 19 0 25 5c6-5 14-6 25-5V13c-11-1-19 0-25 5z'], ['', 'M32 18v36M14 23c4 0 8 .5 11 2M14 33c4 0 8 .5 11 2M50 23c-4 0-8 .5-11 2M50 33c-4 0-8 .5-11 2']],
    top: ['Top', [W, c(32, 32, 23)], [L, 'M32 22l10 7.300l-3.800 11.700h-12.400L22 29.300z'], ['', 'M32 22V9M42 29.300l12-4.300M38.200 41l7.500 10M25.800 41l-7.500 10M22 29.300L10 25']],
    oyuncak: ['Oyuncak bloklar', [Y, 'M21 9h22v23H21z'], [K, 'M8 32h23v23H8z'], [B, 'M33 32h23v23H33z'], ['', 'M19.500 39v9M15 43.500h9' + c(44.5, 43.5, 4.5) + 'M27 25l5-9l5 9z']],
    ayicik: ['Oyuncak ayı', [N, c(16, 18, 8) + c(48, 18, 8)], [N, c(32, 35, 20)], [W, c(32, 42, 9)], ['', 'M24 29v2M40 29v2M27.500 45c3 2.500 6 2.500 9 0'], [INK, 'M29.500 37.500h5l-2.500 3z']],
    boya: ['Boya', [N, 'M32 9C18 9 6 19 6 32s10 23 23 23c5 0 5-4 3-7s0-8 5-8h9c7 0 12-4 12-11C58 18 46 9 32 9z'], [K, c(19, 27, 4)], [B, c(32, 20, 4)], [G, c(45, 26, 4)], [W, c(19, 40, 4)]],
    muzik: ['Müzik', ['', 'M27 48V16l27-6v32M27 27l27-6'], [L, c(20, 48, 7) + c(47, 42, 7)]],
    agac: ['Ağaç', ['', 'M12 57h40'], [N, 'M28 38h8v19h-8z'], [G, 'M32 6c-12 0-18 8-16 16c-9 3-8 18 4 18h24c12 0 13-15 4-18c2-8-4-16-16-16z']],
    kopek: ['Köpek', [T, 'M15 20c0-6 8-9 17-9s17 3 17 9v16c0 12-8 19-17 19s-17-7-17-19z'], [N, 'M15 19c-9-2-12 7-10 20c4 4 9 0 10-7zM49 19c9-2 12 7 10 20c-4 4-9 0-10-7z'], ['', 'M25 29v2M39 29v2M32 43v3M26 47c3 2 9 2 12 0'], [INK, 'M29 39h6l-3 4z']],
    cicek: ['Saksı', ['', 'M32 40V22'], [G, 'M32 28c-2-10-10-15-21-13c1 10 9 16 21 13zM32 23c2-9 9-14 19-13c0 9-7 16-19 13z'], [K, 'M17 39h30l-4 17H21z']],
    yatak: ['Yatak', [W, 'M10 24h14a4 4 0 0 1 4 4v7H10z'], [B, 'M6 35h40a12 12 0 0 1 12 12H6z'], ['', 'M6 14v42M58 47v9']],
    sepet: ['Çamaşır sepeti', [K, 'M23 7L9 14l4 10l7-3v18h24V21l7 3l4-10l-14-7c-2 4-5 6-9 6s-7-2-9-6z'], [Y, 'M8 34h48l-4 21a3 3 0 0 1-3 2H15a3 3 0 0 1-3-2z'], ['', 'M20 42v7M28 42v7M36 42v7M44 42v7']],
    supurge: ['Süpürge', ['', 'M52 7L33 33'], [Y, 'M23 28l18 12l-9 17L8 44z'], ['', 'M19 50l9-13M26 54l8-13']],
    dinlen: ['Koltuk', ['', 'M12 50v6M52 50v6'], [L, 'M13 40V20a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v20z'], [B, 'M6 32a5 5 0 0 1 10 0v7h32v-7a5 5 0 0 1 10 0v18H6z']],
    ekran: ['Ekran', ['', 'M32 45v10M22 55h20'], [B, 'M11 11h42a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V15a4 4 0 0 1 4-4z']],
    lamba: ['Lamba', ['', 'M32 32v23M20 55h24M42 32v9'], [Y, 'M23 9h18l9 23H14z']],
    ay: ['Ay', [Y, 'M42 45A22 22 0 0 1 25 9a24 24 0 1 0 30 30a22 22 0 0 1-13 6z'], ['', 'M46 12v10M41 17h10']],
    kalp: ['Kalp', [K, 'M32 55C10 41 5 28 9 19c4-9 17-9 23 2c6-11 19-11 23-2c4 9-1 22-23 36z']],
    yildiz: ['Yıldız', [Y, 'M32 7l7.700 15.700l17.300 2.500l-12.500 12.200l3 17.200L32 46.500l-15.500 8.100l3-17.200L7 25.200l17.300-2.500z']]
  };
  var RUTIN = {
    'okul-sabahi': ['Okul sabahı', [['yuz', 'Yüzünü yıka'], ['giysi', 'Giyin'], ['kahvalti', 'Kahvaltını yap'], ['dis', 'Dişlerini fırçala'], ['canta', 'Çantanı al']]],
    'okuldan-sonra': ['Okuldan sonra', [['el', 'Ellerini yıka'], ['elma', 'Bir şeyler ye'], ['dinlen', 'Dinlen'], ['odev', 'Ödevini yap'], ['top', 'Oyun oyna']]],
    'evde': ['Evde', [['yatak', 'Yatağını topla'], ['oyuncak', 'Oyuncaklarını topla'], ['sepet', 'Kirlileri sepete at'], ['cicek', 'Çiçeği sula'], ['sofra', 'Sofrayı kur']]],
    'uyku-zamani': ['Uyku zamanı', [['oyuncak', 'Oyuncaklarını topla'], ['pijama', 'Pijamanı giy'], ['dis', 'Dişlerini fırçala'], ['kitap', 'Kitap oku'], ['lamba', 'Işığı kapat']]]
  };
  var EN_COK = 8, GUN = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  function ilk(k) { return RUTIN[k][1].map(function (a) { return { r: a[0], ad: a[1] }; }); }
  var veri = {}, secili = 'okul-sabahi', bicim = 'pano', cocuk = '', acik = -1, geri = null, bekleyen = 0;
  Object.keys(RUTIN).forEach(function (k) { veri[k] = ilk(k); });
  function $(id) { return document.getElementById(id); }
  var liste = $('r-adimlar'), kagitlar = $('r-kagitlar'), durum = $('r-durum');

  /* ---------- düzenleme ---------- */
  function svg(k) {
    return '<svg viewBox="0 0 64 64" aria-hidden="true" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
      R[k].slice(1).map(function (p) { return '<path fill="' + (p[0] || 'none') + '" d="' + p[1] + '"/>'; }).join('') + '</svg>';
  }
  function dugme(sinif, metin, ne) { var b = document.createElement('button'); b.type = 'button'; b.className = sinif; b.textContent = metin; b.addEventListener('click', ne); return b; }
  function bildir(metin, onceki) {
    durum.textContent = metin; geri = onceki || null;
    if (geri) { durum.append(' ', dugme('', 'Geri al', function () { var g = geri; veri[g.k] = g.a; acik = -1; if (secili !== g.k) rutinSec(g.k); else ciz(); bildir('Geri alındı.'); odak(Math.min(g.i, veri[g.k].length - 1), 'input'); })); }
  }
  function degisti() { if (geri) bildir(''); }   /* sonradan yapılan düzenleme geri almayla silinmesin */
  function kopya(i) { return { k: secili, i: i || 0, a: veri[secili].map(function (a) { return { r: a.r, ad: a.ad }; }) }; }
  function odak(i, sec) { var li = liste.children[i], e = li && li.querySelector(sec); if (e) e.focus(); }
  function tasi(i, yon) {
    var a = veri[secili], j = i + yon; if (j < 0 || j >= a.length) return;
    var t = a[i]; a[i] = a[j]; a[j] = t; acik = j; bildir((j + 1) + '. sıraya alındı.'); ciz();
    odak(j, yon < 0 ? (j > 0 ? '.r-yukari' : '.r-asagi') : (j < a.length - 1 ? '.r-asagi' : '.r-yukari'));
  }
  function ciz() {
    var a = veri[secili]; liste.textContent = '';
    a.forEach(function (adim, i) {
      var li = document.createElement('li'); li.className = 'r-adim';
      var s = document.createElement('div'); s.className = 'r-satir';
      function ac() { acik = acik === i ? -1 : i; ciz(); odak(i, '.r-duzenle'); }
      var res = dugme('r-resim', '', ac); res.innerHTML = svg(adim.r); res.setAttribute('aria-label', (i + 1) + '. adımın resmini değiştir (' + R[adim.r][0] + ')');
      var g = document.createElement('input'); g.type = 'text'; g.maxLength = 40; g.value = adim.ad; g.autocomplete = 'off'; g.setAttribute('aria-label', (i + 1) + '. adım');
      g.addEventListener('input', function () { adim.ad = g.value; degisti(); kagitCiz(); });
      var d = dugme('r-duzenle', acik === i ? 'Kapat' : 'Düzenle', ac); d.setAttribute('aria-expanded', String(acik === i)); d.setAttribute('aria-label', (i + 1) + '. adım: ' + d.textContent);
      d.innerHTML = '<span>' + d.textContent + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      s.append(res, g, d); li.append(s);
      if (acik === i) {
        var p = document.createElement('div'); p.className = 'r-panel'; var rb = document.createElement('p'); rb.textContent = 'Resim';
        var iz = document.createElement('div'); iz.className = 'r-resimler';
        Object.keys(R).forEach(function (k) {
          var b = dugme('', '', function () { adim.r = k; degisti(); ciz(); odak(i, '[data-r="' + k + '"]'); });
          b.dataset.r = k; b.innerHTML = svg(k); b.setAttribute('aria-label', R[k][0]); b.setAttribute('aria-pressed', String(k === adim.r)); iz.append(b);
        });
        var is = document.createElement('div'); is.className = 'r-islem';
        var y = dugme('r-dugme r-yukari', 'Yukarı taşı', function () { tasi(i, -1); }); y.disabled = i === 0;
        var as = dugme('r-dugme r-asagi', 'Aşağı taşı', function () { tasi(i, 1); }); as.disabled = i === a.length - 1;
        var sil = dugme('r-dugme r-sil', 'Adımı sil', function () { var o = kopya(i); a.splice(i, 1); acik = -1; bildir('Adım silindi.', o); ciz(); $('r-ekle').focus(); }); sil.disabled = a.length === 1;
        is.append(y, as, sil); p.append(is, rb, iz); li.append(p);
      }
      liste.append(li);
    });
    $('r-sayi').textContent = a.length + ' / ' + EN_COK + ' adım';
    $('r-ekle').disabled = a.length >= EN_COK;
    kagitCiz();
  }
  $('r-ekle').addEventListener('click', function () {
    var a = veri[secili]; if (a.length >= EN_COK) return;
    a.push({ r: 'yildiz', ad: '' }); acik = a.length - 1; bildir('Adım eklendi. Adını yazın, resmini seçin.'); ciz(); odak(acik, 'input');
  });
  $('r-sifirla').addEventListener('click', function () { var o = kopya(); veri[secili] = ilk(secili); acik = -1; bildir('Örnek adımlar geri geldi.', o); ciz(); });
  $('r-cocuk').addEventListener('input', function (e) { cocuk = e.target.value; kagitCiz(); });
  function isaretle(ad, deger) { document.querySelectorAll('[data-' + ad + ']').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset[ad] === deger)); }); }
  function rutinSec(k) { secili = k; acik = -1; bildir(''); isaretle('rutin', k); ciz(); }
  document.querySelectorAll('[data-rutin]').forEach(function (b) {
    b.addEventListener('click', function () { rutinSec(b.dataset.rutin); try { history.replaceState(null, '', '#' + secili); } catch (e) { /* adres değişmese de olur */ } });
  });
  document.querySelectorAll('[data-bicim]').forEach(function (b) { b.addEventListener('click', function () { bicim = b.dataset.bicim; isaretle('bicim', bicim); kagitCiz(); }); });
  function adresten(kaydir) { var k = location.hash.slice(1); if (Object.prototype.hasOwnProperty.call(RUTIN, k)) { rutinSec(k); if (kaydir) $('hazirla').scrollIntoView(); } }
  addEventListener('hashchange', function () { adresten(true); });

  /* ---------- kâğıt: 1000 × 1414 birim (A4), 200 dpi ---------- */
  var EN = 1000, BOY = 1414, OLCEK = 1.654, KENAR = 64, FONT = '"Plus Jakarta Sans", system-ui, sans-serif';
  function kutu(x, k, y, w, h, r, dolgu, cizgi, kal) {
    x.beginPath(); x.moveTo(k + r, y); x.arcTo(k + w, y, k + w, y + h, r); x.arcTo(k + w, y + h, k, y + h, r); x.arcTo(k, y + h, k, y, r); x.arcTo(k, y, k + w, y, r); x.closePath();
    if (dolgu) { x.fillStyle = dolgu; x.fill(); } if (cizgi) { x.strokeStyle = cizgi; x.lineWidth = kal || 2.5; x.stroke(); }
  }
  function resim(x, k, sol, ust, boy) {
    x.save(); x.translate(sol, ust); x.scale(boy / 64, boy / 64); x.lineWidth = 2.4; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = INK;
    R[k].slice(1).forEach(function (p) { var y = new Path2D(p[1]); if (p[0]) { x.fillStyle = p[0]; x.fill(y); } x.stroke(y); }); x.restore();
  }
  /* Yazıyı alana sığdırır: önce satıra böler, sığmazsa küçültür; tek uzun sözcük harften bölünür. */
  function satirlar(x, metin, en, px) {
    x.font = '800 ' + px + 'px ' + FONT; var cik = [], s = '';
    metin.trim().split(/\s+/).forEach(function (w) {
      if (x.measureText(s ? s + ' ' + w : w).width <= en) { s = s ? s + ' ' + w : w; return; }
      if (s) cik.push(s); s = w;
      while (x.measureText(s).width > en && s.length > 1) { var n = s.length - 1; while (n > 1 && x.measureText(s.slice(0, n)).width > en) n--; cik.push(s.slice(0, n)); s = s.slice(n); }
    });
    if (s) cik.push(s); return cik;
  }
  function yazi(x, metin, sol, orta, en, px, enCokSatir, hiza) {
    var taban = 9, sz = metin.trim().split(/\s+/), ls;
    for (; ; px -= 1) {
      ls = satirlar(x, metin, en, px);
      var genis = Math.max.apply(null, sz.map(function (w) { return x.measureText(w).width; }));
      if ((ls.length <= enCokSatir && genis <= en) || px <= taban) break;
    }
    ls = ls.slice(0, enCokSatir); x.fillStyle = INK; x.textAlign = hiza || 'center'; x.textBaseline = 'middle';
    var ara = px * 1.2; ls.forEach(function (l, i) { x.fillText(l, sol, orta + (i - (ls.length - 1) / 2) * ara); });
  }
  function sayi(x, n, sol, ust) {
    x.beginPath(); x.arc(sol, ust, 21, 0, 7); x.fillStyle = INK; x.fill();
    x.fillStyle = W; x.font = '800 24px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(n), sol, ust + 1);
  }
  var LOGO = document.querySelector('.ust .logo-svg path');
  function yeniKagit(no, toplam) {
    var t = document.createElement('canvas'); t.width = Math.round(EN * OLCEK); t.height = Math.round(BOY * OLCEK);
    var x = t.getContext('2d'); if (!x) throw new Error('tuval açılamadı'); x.scale(OLCEK, OLCEK); x.fillStyle = W; x.fillRect(0, 0, EN, BOY);
    var ad = cocuk.trim(), baslik = RUTIN[secili][0];
    if (ad) { yazi(x, ad, KENAR, 84, EN - 2 * KENAR, 30, 1, 'left'); yazi(x, baslik, KENAR, 138, EN - 2 * KENAR, 56, 1, 'left'); }
    else yazi(x, baslik, KENAR, 112, EN - 2 * KENAR, 60, 1, 'left');
    if (LOGO) { x.save(); x.translate(KENAR, 1356); x.scale(.027, .027); x.fillStyle = INK; x.fill(new Path2D(LOGO.getAttribute('d'))); x.restore(); }
    x.fillStyle = GRI; x.font = '600 18px ' + FONT; x.textBaseline = 'alphabetic'; x.textAlign = 'right';
    x.fillText('moyoapp.com.tr/rutin-kartlari' + (toplam > 1 ? '   ' + no + ' / ' + toplam : ''), EN - KENAR, 1356);
    kagitlar.append(t); return x;
  }
  var UST = 200, ALT = 1310;
  function pano(a) {
    var x = yeniKagit(1, 1), s = a.length < 3 ? 1 : 2, sira = Math.ceil(a.length / s), ara = 22;
    var w = (EN - 2 * KENAR - (s - 1) * ara) / s, h = Math.min((ALT - UST - (sira - 1) * ara) / sira, 520);
    a.forEach(function (d, i) {
      var son = s === 2 && a.length % 2 && i === a.length - 1, kol = i % s, k = KENAR + kol * (w + ara), y = UST + Math.floor(i / s) * (h + ara), g = son ? EN - 2 * KENAR : w;
      kutu(x, k, y, g, h, 30, null, INK, 3); sayi(x, i + 1, k + 40, y + 40);
      var b = Math.min(h - 118, 300, g - 110); resim(x, d.r, k + (g - b) / 2, y + 24, b);
      if (d.ad.trim()) yazi(x, d.ad, k + g / 2, y + 24 + b + (h - 24 - b) / 2 - 2, g - 48, 36, 2);
    });
  }
  function hafta(a) {
    var x = yeniKagit(1, 1), kutuB = 66, gunX = EN - KENAR - 7 * kutuB, bas = UST + 44, h = Math.min((ALT - bas) / a.length, 190);
    x.fillStyle = INK; x.font = '800 22px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle';
    GUN.forEach(function (g, i) { x.fillText(g, gunX + (i + .5) * kutuB, UST + 14); });
    a.forEach(function (d, i) {
      var y = bas + i * h, b = Math.min(h - 30, 104);
      x.strokeStyle = '#C9C9CE'; x.lineWidth = 2; x.beginPath(); x.moveTo(KENAR, y); x.lineTo(EN - KENAR, y); x.stroke();
      resim(x, d.r, KENAR, y + (h - b) / 2, b);
      if (d.ad.trim()) yazi(x, d.ad, KENAR + b + 20, y + h / 2, gunX - KENAR - b - 36, 29, 3, 'left');
      for (var g = 0; g < 7; g++) kutu(x, gunX + g * kutuB + 10, y + h / 2 - 23, 46, 46, 11, null, INK, 2.5);
    });
  }
  function kesme(a) {
    var top = Math.ceil(a.length / 6), w = (EN - 2 * KENAR) / 2, h = (ALT - UST) / 3, x;
    a.forEach(function (d, i) {
      var n = i % 6; if (!n) x = yeniKagit(i / 6 + 1, top);
      var k = KENAR + (n % 2) * w, y = UST + Math.floor(n / 2) * h;
      x.save(); x.setLineDash([12, 9]); x.strokeStyle = '#77777D'; x.lineWidth = 2; x.beginPath();   /* ortak kenar bir kez çizilir: iki kesik çizgi üst üste düz çizgi olur */
      x.moveTo(k, y + h); x.lineTo(k + w, y + h); x.moveTo(k + w, y); x.lineTo(k + w, y + h);
      if (n < 2) { x.moveTo(k, y); x.lineTo(k + w, y); } if (n % 2 === 0) { x.moveTo(k, y); x.lineTo(k, y + h); }
      x.stroke(); x.restore();
      sayi(x, i + 1, k + 42, y + 42); resim(x, d.r, k + (w - 218) / 2, y + 28, 218);
      if (d.ad.trim()) yazi(x, d.ad, k + w / 2, y + 300, w - 56, 38, 2);
    });
  }
  function kagitHemen() {
    if (bekleyen) { cancelAnimationFrame(bekleyen); bekleyen = 0; }
    kagitlar.querySelectorAll('canvas').forEach(function (t) { t.width = t.height = 0; });   /* iOS tuval belleğini hemen bırakır */
    kagitlar.textContent = ''; var a = veri[secili];
    ({ pano: pano, hafta: hafta, kesme: kesme })[bicim](a);
    kagitlar.classList.toggle('iki', kagitlar.children.length > 1);
    kagitlar.setAttribute('aria-label', 'Baskı önizlemesi, ' + { pano: 'pano', hafta: 'haftalık', kesme: 'kesme kartları' }[bicim] + ', ' + kagitlar.children.length + ' sayfa. ' + RUTIN[secili][0] + ': ' + a.map(function (d, i) { return (i + 1) + '. ' + (d.ad.trim() || R[d.r][0]); }).join(', '));
  }
  function kagitCiz() { if (!bekleyen) bekleyen = requestAnimationFrame(function () { bekleyen = 0; kagitHemen(); }); }

  /* ---------- yazdır ve PDF ---------- */
  $('r-yazdir').addEventListener('click', function () { try { if (bekleyen) kagitHemen(); } catch (e) { $('r-cikis-durum').textContent = 'Çizelge hazırlanamadı. Sayfayı yenileyip yeniden deneyin.'; return; } window.print(); });
  function pdf() {
    var parca = [], yer = 0, adres = [], n = kagitlar.children.length;
    function ekle(p) { if (typeof p === 'string') { var u = new Uint8Array(p.length); for (var i = 0; i < p.length; i++) u[i] = p.charCodeAt(i) & 255; p = u; } parca.push(p); yer += p.length; }
    function nesne(no, f) { adres[no] = yer; ekle(no + ' 0 obj\n'); f(); ekle('\nendobj\n'); }
    ekle('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    nesne(1, function () { ekle('<< /Type /Catalog /Pages 2 0 R >>'); });
    var cocuklar = []; for (var s = 0; s < n; s++) cocuklar.push(3 + s * 3 + ' 0 R');
    nesne(2, function () { ekle('<< /Type /Pages /Count ' + n + ' /Kids [' + cocuklar.join(' ') + '] >>'); });
    Array.prototype.forEach.call(kagitlar.children, function (t, i) {
      var no = 3 + i * 3, url = t.toDataURL('image/jpeg', .92), jpg = /^data:image\/jpeg;base64,./.test(url) ? atob(url.split(',')[1]) : '', cizim = 'q 595.28 0 0 841.89 0 0 cm /R Do Q';
      if (!jpg) throw new Error('görüntü boş');
      nesne(no, function () { ekle('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /R ' + (no + 1) + ' 0 R >> >> /Contents ' + (no + 2) + ' 0 R >>'); });
      nesne(no + 1, function () { ekle('<< /Type /XObject /Subtype /Image /Width ' + t.width + ' /Height ' + t.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n'); ekle(jpg); ekle('\nendstream'); });
      nesne(no + 2, function () { ekle('<< /Length ' + cizim.length + ' >>\nstream\n' + cizim + '\nendstream'); });
    });
    var x = yer; ekle('xref\n0 ' + adres.length + '\n0000000000 65535 f \n');
    for (var i = 1; i < adres.length; i++) ekle(('0000000000' + adres[i]).slice(-10) + ' 00000 n \n');
    ekle('trailer\n<< /Size ' + adres.length + ' /Root 1 0 R >>\nstartxref\n' + x + '\n%%EOF');
    return new Blob(parca, { type: 'application/pdf' });
  }
  $('r-indir').addEventListener('click', function () {
    try {
      if (bekleyen) kagitHemen();
      var u = URL.createObjectURL(pdf()), a = document.createElement('a');
      a.href = u; a.download = 'moyo-' + secili + '.pdf';   /* çocuğun adı dosya adına yazılmaz */
      document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
      $('r-cikis-durum').textContent = 'PDF hazırlandı. İnmediyse “Yazdır” düğmesini kullanın.';
    } catch (e) { $('r-cikis-durum').textContent = 'PDF hazırlanamadı. “Yazdır” düğmesiyle de PDF olarak kaydedebilirsiniz.'; }
  });

  adresten(false); if (!liste.children.length) ciz();
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('800 40px "Plus Jakarta Sans"', 'Aağşıİ'), document.fonts.load('600 18px "Plus Jakarta Sans"', 'Aa')]).then(kagitCiz, function () { });
})();
