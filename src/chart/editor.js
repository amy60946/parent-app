/* tools/sync-chart-editor.mjs üretir; kaynağı site/moyo/rutin-kartlari/. Elle düzenleme. */
/* eslint-disable */
/* Resimli rutin çizelgesi (22 Aralık 2026). Resimler resimler.js'ten.
   Her şey tarayıcıda: yazılan ad ve adımlar sunucuya gönderilmez, cihaza kaydedilmez, sayfa kapanınca silinir.
   Önizleme, yazdırma ve PDF aynı tuvalden (canvas) çıkar; görülen kâğıt basılan kâğıttır. */
/* AYAR yalnız Leikki web uygulamasında dolu gelir (tools/sync-chart-editor.mjs bu dosyayı oraya kopyalar); tanıtım sayfasında boştur. */
export default function duzenleyici(AYAR) {
  'use strict';
  var R = AYAR.resim || window.MOYO_RESIM, INK = '#171717', GRI = '#5C5C5C', W = '#FFFFFF';
  /* Resim dosyası inmediyse sayfa sessizce boş kalmaz: boş tablo önerilir */
  if (!R) {
    var uyari = document.getElementById('r-cikis-durum');
    if (uyari) uyari.innerHTML = 'Düzenleyici açılamadı. Sayfayı yenileyin ya da <a href="/c/indir/rutin-tablosu.pdf" download>boş rutin tablosunu (PDF)</a> indirin.';
    return;
  }
  /* rutin: [başlık, başlangıç adımları, bu rutine uyan öteki hazır adımlar] */
  var RUTIN = AYAR.rutin || {
    'okul-sabahi': ['Okul sabahı', ['yuz', 'giyin', 'kahvalti', 'dis', 'canta'], ['uyan', 'tuvalet', 'sac', 'yatak', 'ayakkabi', 'mont', 'servis', 'okul']],
    'okuldan-sonra': ['Okuldan sonra', ['el', 'elma', 'dinlen', 'odev', 'top'], ['su', 'canta', 'disari', 'resim', 'muzik', 'kopek', 'kitap', 'blok']],
    'evde': ['Evde', ['yatak', 'oyuncak', 'sepet', 'cicek', 'sofra'], ['supurge', 'cop', 'kopek', 'yemek', 'ekran', 'resim', 'blok', 'saril']],
    'uyku-zamani': ['Uyku zamanı', ['oyuncak', 'pijama', 'dis', 'kitap', 'isik'], ['ekran', 'banyo', 'tuvalet', 'su', 'canta', 'saril', 'uyu', 'muzik']]
  };
  var YENILE = 'Sayfayı yenileyip yeniden dene.', EN_COK = 8, GUN = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  function adimdan(k) { return { r: k, ad: R[k].ad, ilk: k }; }
  function ilk(k) { return RUTIN[k][1].map(function (d) { return typeof d === 'string' ? adimdan(d) : Object.assign({}, d); }); }
  var veri = AYAR.veri || {}, sakla = AYAR.secim || {}, secili = AYAR.rutin ? (RUTIN[sakla.secili] ? sakla.secili : Object.keys(RUTIN)[0]) : 'okul-sabahi', bicim = sakla.bicim || 'pano', cocuk = sakla.cocuk || '', geri = null, bekleyen = 0, hepsi = false, acik = -1;
  Object.keys(RUTIN).forEach(function (k) { if (!veri[k]) veri[k] = ilk(k); });
  function $(id) { return document.getElementById(id); }
  var tahta = $('r-tahta'), hazir = $('r-hazir'), kagitlar = $('r-kagitlar'), durum = $('r-durum'), pencere = $('r-pencere');

  /* parça = [dolgu, yol, çizgi kalınlığı, döndürme]; dolgu renk ya da geçiş (resimler.js) */
  var gecisNo = 0;
  function svg(k) {
    var tanim = '', ic = R[k].parca.map(function (p) {
      var r = p[0];
      if (r.g) {
        var n = 'rg' + (++gecisNo), g = r.g, ad = g.length === 3 ? 'radial' : 'linear';
        tanim += '<' + ad + 'Gradient id="' + n + '" gradientUnits="userSpaceOnUse" ' + (g.length === 3 ? 'cx="' + g[0] + '" cy="' + g[1] + '" r="' + g[2] + '"' : 'x1="' + g[0] + '" y1="' + g[1] + '" x2="' + g[2] + '" y2="' + g[3] + '"') + '>' +
          r.c.map(function (c, i) { return '<stop offset="' + i / (r.c.length - 1) + '" stop-color="' + c + '"/>'; }).join('') + '</' + ad + 'Gradient>';
        r = 'url(#' + n + ')';
      }
      return '<path ' + (p[3] ? 'transform="rotate(' + p[3].join(' ') + ')" ' : '') + (p[2] ? 'fill="none" stroke="' + r + '" stroke-width="' + p[2] + '"' : 'fill="' + r + '"') + ' d="' + p[1] + '"/>';
    }).join('');
    return '<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" style="background:' + R[k].zemin + '">' + (tanim && '<defs>' + tanim + '</defs>') + ic +
      (R[k].simge ? '<text x="50" y="54" font-size="56" text-anchor="middle" dominant-baseline="central">' + R[k].simge + '</text>' : '') + '</svg>';
  }
  function dugme(sinif, metin, ne) { var b = document.createElement('button'); b.type = 'button'; b.className = sinif; b.textContent = metin; if (ne) b.addEventListener('click', ne); return b; }
  function bildir(metin, onceki) {
    durum.textContent = metin; geri = onceki || null;
    if (geri) { durum.append(' ', dugme('', 'Geri al', function () { var g = geri; veri[g.k] = g.a; if (secili !== g.k) rutinSec(g.k); else ciz(); bildir('Geri alındı.'); odak(Math.min(g.i, veri[g.k].length - 1), 'textarea'); })); }
  }
  function degisti() { if (geri) bildir(''); }   /* sonradan yapılan düzenleme geri almayla silinmesin */
  function kopya(i) { return { k: secili, i: i || 0, a: veri[secili].map(function (a) { return Object.assign({}, a); }) }; }
  function odak(i, sec) { var li = tahta.children[i], e = li && li.querySelector(sec); if (e) e.focus(); }
  /* yalnız sözcük başında arar (geriye bakış eski Safari'de yok, sınır elle) */
  var ARA = {}; Object.keys(R).forEach(function (k) { if (R[k].ara) ARA[k] = new RegExp('(^|[^a-zçğıöşüâîû])(?:' + R[k].ara.source + ')'); });
  function bul(yazi) { var y = yazi.toLocaleLowerCase('tr'), k; for (k in ARA) if (ARA[k].test(y)) return k; return null; }
  function uyar(metin) { if (geri) { var n = durum.firstChild; if (n) n.textContent = metin; } else bildir(metin); }   /* geri alma düğmesi dururken yalnız metin değişir */
  function dolu() { if (veri[secili].length < EN_COK) return false; uyar('Bir çizelgeye en çok ' + EN_COK + ' adım sığar. Önce bir adımı sil.'); return true; }
  function ekle(adim, yer) { if (dolu()) return false; var a = veri[secili]; if (yer == null) yer = a.length; a.splice(yer, 0, adim); bildir((yer + 1) + '. sıraya eklendi.'); ciz(); return true; }
  function sil(i) { var a = veri[secili]; if (a.length === 1) { uyar('Çizelgede en az bir adım kalmalı.'); return; } var o = kopya(i); a.splice(i, 1); bildir('Adım silindi.', o); ciz(); odak(Math.min(i, a.length - 1), '.r-tut'); }
  function tasi(i, j) { var a = veri[secili]; if (j < 0 || j >= a.length) return; a.splice(j, 0, a.splice(i, 1)[0]); bildir((j + 1) + '. sıraya alındı.'); ciz(); }

  /* ---------- tahta: çizelgenin kendisi, kartlar yerinde düzenlenir ---------- */
  function ciz() {
    if (s) { bitir(false); return; }   /* sürüklerken başka yoldan değişiklik: sürükleme biter, tahta yeniden çizilir */
    var a = veri[secili]; tahta.textContent = '';
    a.forEach(function (adim, i) {
      var li = document.createElement('li'); li.className = 'r-ks'; li.adim = adim;
      var tut = dugme('r-tut', '', function () { pencereAc(i); }); 
      function resimle() { tut.innerHTML = svg(adim.r); tut.setAttribute('aria-label', (i + 1) + '. adım, resim: ' + R[adim.r].ad + '. Değiştir ya da taşı'); }
      resimle();
      tut.addEventListener('pointerdown', function (e) { tutBasla(e, li, null); });
      var no = document.createElement('span'); no.className = 'r-no'; no.textContent = i + 1; no.setAttribute('aria-hidden', 'true');
      var x = dugme('r-sil', '', function () { sil(i); }); x.setAttribute('aria-label', (i + 1) + '. adımı sil');
      x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
      var y = document.createElement('textarea'); y.rows = 2; y.maxLength = 40; y.value = adim.ad; y.autocomplete = 'off'; y.placeholder = 'Adımı yaz'; y.setAttribute('aria-label', (i + 1) + '. adımın yazısı');
      y.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); y.blur(); } });
      y.addEventListener('input', function () {
        adim.ad = y.value.replace(/\s*\n\s*/g, ' '); degisti();
        var k = adim.elle ? null : bul(adim.ad) || adim.ilk; if (k && k !== adim.r) { adim.r = k; resimle(); hazirCiz(); }   /* yazıya uyan resim kendiliğinden gelir; elle seçilmişse dokunulmaz */
        kagitCiz();
      });
      li.append(tut, no, x, y); tahta.append(li);
    });
    if (a.length < EN_COK) {
      var son = document.createElement('li'); son.className = 'r-yeni';
      var b = dugme('', '', function () { if (ekle({ r: 'yildiz', ad: '', ilk: 'yildiz' })) { bildir('Adımı yaz; resmi kendiliğinden gelir.'); odak(veri[secili].length - 1, 'textarea'); } });
      b.innerHTML = '<b aria-hidden="true">+</b>Kendi adımını ekle'; son.append(b); tahta.append(son);
    }
    $('r-sayi').textContent = a.length + ' / ' + EN_COK;
    hazirCiz(); kagitCiz();
  }
  function hazirCiz() {
    var var_ = veri[secili].map(function (d) { return d.r; }), t = RUTIN[secili], l = hepsi ? Object.keys(R).filter(function (k) { return k !== 'yildiz' && !R[k].simge; }) : t[1].filter(function (k) { return typeof k === 'string'; }).concat(t[2]);
    hazir.textContent = '';
    l.filter(function (k) { return var_.indexOf(k) < 0; }).forEach(function (k) {
      var b = dugme('r-hz', '', function () { if (ekle(adimdan(k))) odak(veri[secili].length - 1, '.r-tut'); }); b.innerHTML = svg(k); var s = document.createElement('span'); s.textContent = R[k].ad; b.append(s);
      b.addEventListener('pointerdown', function (e) { tutBasla(e, b, k); }); hazir.append(b);
    });
    $('r-hepsi').textContent = hepsi ? 'Daha az göster' : 'Bütün adımlar'; $('r-hepsi').setAttribute('aria-expanded', String(hepsi));
  }

  /* ---------- tut-bırak: fare hemen, dokunmada kısa basılı tutunca (kaydırma bozulmasın) ---------- */
  var s = null;
  function tutBasla(e, oge, hazirAd) {
    if (s || (e.pointerType === 'mouse' && e.button !== 0)) return;
    s = { id: e.pointerId, oge: oge, k: hazirAd, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, fare: e.pointerType === 'mouse', aktif: false };
    if (!s.fare) s.saat = setTimeout(kaldir, 180);
  }
  function kaldir() {
    if (!s || (s.k && dolu())) { s = null; return; }
    var kare = (s.oge.querySelector('svg')).getBoundingClientRect();
    s.aktif = true; s.dx = s.x0 - kare.left; s.dy = s.y0 - kare.top;
    s.hayal = document.createElement('div'); s.hayal.className = 'r-hayal'; s.hayal.style.width = kare.width + 'px'; s.hayal.innerHTML = svg(s.k || s.oge.adim.r); document.body.append(s.hayal);
    if (s.k) { s.kart = document.createElement('li'); s.kart.className = 'r-ks bos'; s.kart.innerHTML = '<div class="r-tut">' + svg(s.k) + '</div><p>' + R[s.k].ad + '</p>'; s.kart.adim = adimdan(s.k); }
    else { s.kart = s.oge; s.kart.classList.add('bos'); }
    document.documentElement.classList.add('r-suruyor'); if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) { /* yoksa olur */ }
    hareket(); s.kare = requestAnimationFrame(kenar);
  }
  function kartlar() { return Array.prototype.filter.call(tahta.children, function (l) { return l.adim; }); }
  function yerlestir(onune) {
    var once = kartlar().filter(function (l) { return l !== s.kart; }).map(function (l) { return [l, l.offsetLeft, l.offsetTop]; });
    tahta.insertBefore(s.kart, onune);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    once.forEach(function (o) { var dx = o[1] - o[0].offsetLeft, dy = o[2] - o[0].offsetTop; if ((dx || dy) && o[0].animate) o[0].animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 160, easing: 'ease-out' }); });
  }
  function hareket() {
    s.hayal.style.transform = 'translate(' + (s.x - s.dx) + 'px,' + (s.y - s.dy) + 'px) scale(1.06)';
    var t = tahta.getBoundingClientRect(), x = s.x - t.left, y = s.y - t.top, ic = x > -20 && y > -20 && x < t.width + 20 && y < t.height + 20;
    s.ic = ic; if (!ic) { if (s.k && s.kart.parentNode) s.kart.remove(); return; }
    var l = kartlar(), su = l.indexOf(s.kart), i;
    for (i = 0; i < l.length; i++) { var o = l[i]; if (x >= o.offsetLeft && x <= o.offsetLeft + o.offsetWidth && y >= o.offsetTop && y <= o.offsetTop + o.offsetHeight) break; }
    if (i < l.length) { if (i !== su) yerlestir(su >= 0 && su < i ? l[i].nextSibling : l[i]); }
    else if (su < 0) yerlestir(tahta.querySelector('.r-yeni'));
  }
  function kenar() {
    if (!s || !s.aktif) return;
    var alan = AYAR.kaydir, k = alan && alan.getBoundingClientRect(), u = (k ? k.top : 0) + 90, h = Math.min(innerHeight, k ? k.bottom : innerHeight) - 70, v = s.y < u ? (s.y - u) / 6 : s.y > h ? (s.y - h) / 6 : 0;
    if (v) { (alan || window).scrollBy({ top: v, behavior: 'instant' }); hareket(); } s.kare = requestAnimationFrame(kenar);
  }
  function bitir(birak) {
    var o = s; s = null; if (!o) return; clearTimeout(o.saat); if (!o.aktif) return;
    cancelAnimationFrame(o.kare); o.hayal.remove(); document.documentElement.classList.remove('r-suruyor');
    var engel = function (e) { e.preventDefault(); e.stopPropagation(); }; if (birak) document.addEventListener('click', engel, true); setTimeout(function () { document.removeEventListener('click', engel, true); }, 60);
    if (birak && o.ic && o.kart.parentNode === tahta) { var yeni = kartlar().map(function (l) { return l.adim; }), fark = yeni.length !== veri[secili].length || yeni.some(function (a, i) { return a !== veri[secili][i]; }); if (fark) { veri[secili] = yeni; bildir((yeni.indexOf(o.kart.adim) + 1) + '. sıraya ' + (o.k ? 'eklendi.' : 'alındı.')); } }
    ciz();
  }
  var durdur = new AbortController();
  function dinle(h, ad, ne) { h.addEventListener(ad, ne, { signal: durdur.signal }); }
  dinle(document, 'pointermove', function (e) {
    if (!s || e.pointerId !== s.id) return; s.x = e.clientX; s.y = e.clientY;
    if (s.aktif) { hareket(); return; }
    if (Math.hypot(s.x - s.x0, s.y - s.y0) > (s.fare ? 5 : 9)) { if (s.fare) kaldir(); else { clearTimeout(s.saat); s = null; } }
  });
  dinle(document, 'pointerup', function (e) { if (s && e.pointerId === s.id) { if (s.aktif) { s.x = e.clientX; s.y = e.clientY; hareket(); } bitir(true); } });
  dinle(document, 'pointercancel', function (e) { if (s && e.pointerId === s.id) bitir(false); });
  dinle(document, 'keydown', function (e) { if (e.key === 'Escape' && s) bitir(false); });
  $('hazirla').addEventListener('touchmove', function (e) { if (s && s.aktif && e.cancelable) e.preventDefault(); }, { passive: false, signal: durdur.signal });
  dinle(window, 'blur', function () { bitir(false); });

  /* ---------- resim penceresi ---------- */
  function pencereAc(i) {
    acik = i; var a = veri[secili], adim = a[i], iz = $('r-resimler');
    $('r-pencere-bas').textContent = (i + 1) + '. adım' + (adim.ad.trim() ? ': ' + adim.ad.trim() : ''); iz.textContent = '';
    Object.keys(R).forEach(function (k) {
      var b = dugme('', '', function () { adim.r = k; adim.elle = true; if (!adim.ad.trim() && k !== 'yildiz') adim.ad = R[k].ad; degisti(); pencere.close(); });
      b.innerHTML = svg(k); b.setAttribute('aria-label', R[k].ad); b.setAttribute('aria-pressed', String(k === adim.r)); iz.append(b);
    });
    $('r-one').disabled = i === 0; $('r-arkaya').disabled = i === a.length - 1; pencere.showModal();
  }
  function kay(yon) { var i = acik + yon; tasi(acik, i); pencereAc2(i); }
  function pencereAc2(i) { acik = i; $('r-pencere-bas').textContent = (i + 1) + '. adım' + (veri[secili][i].ad.trim() ? ': ' + veri[secili][i].ad.trim() : ''); $('r-one').disabled = i === 0; $('r-arkaya').disabled = i === veri[secili].length - 1; }
  $('r-one').addEventListener('click', function () { kay(-1); }); $('r-arkaya').addEventListener('click', function () { kay(1); });
  $('r-kapat').addEventListener('click', function () { pencere.close(); });
  pencere.addEventListener('click', function (e) { if (e.target === pencere) pencere.close(); });
  pencere.addEventListener('close', function () { var i = acik; acik = -1; ciz(); odak(i, '.r-tut'); });

  $('r-hepsi').addEventListener('click', function () { hepsi = !hepsi; hazirCiz(); });
  $('r-sifirla').addEventListener('click', function () { var o = kopya(); veri[secili] = ilk(secili); bildir('Uygulamadaki adımlar geri geldi.', o); ciz(); });
  $('r-cocuk').addEventListener('input', function (e) { cocuk = sakla.cocuk = e.target.value; kagitCiz(); });
  function isaretle(ad, deger) { document.querySelectorAll('[data-' + ad + ']').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset[ad] === deger)); }); }
  function rutinSec(k) { secili = sakla.secili = k; bildir(''); isaretle('rutin', k); ciz(); }
  document.querySelectorAll('[data-rutin]').forEach(function (b) {
    b.addEventListener('click', function () { rutinSec(b.dataset.rutin); if (AYAR.rutin) return; try { history.replaceState(null, '', '#' + secili); } catch (e) { /* adres değişmese de olur */ } });
  });
  document.querySelectorAll('[data-bicim]').forEach(function (b) { b.addEventListener('click', function () { bicim = sakla.bicim = b.dataset.bicim; isaretle('bicim', bicim); kagitCiz(); }); });
  function adresten(kaydir) { var k = location.hash.slice(1); if (Object.prototype.hasOwnProperty.call(RUTIN, k)) { rutinSec(k); if (kaydir) $('hazirla').scrollIntoView(); } }
  if (!AYAR.rutin) dinle(window, 'hashchange', function () { adresten(true); });

  /* ---------- kâğıt: 1000 × 1414 birim (A4), 200 dpi ---------- */
  var EN = 1000, BOY = 1414, OLCEK = 1.654, KENAR = 64, FONT = '"Plus Jakarta Sans", system-ui, sans-serif';
  function kutu(x, k, y, w, h, r, dolgu, cizgi, kal) {
    x.beginPath(); x.moveTo(k + r, y); x.arcTo(k + w, y, k + w, y + h, r); x.arcTo(k + w, y + h, k, y + h, r); x.arcTo(k, y + h, k, y, r); x.arcTo(k, y, k + w, y, r); x.closePath();
    if (dolgu) { x.fillStyle = dolgu; x.fill(); } if (cizgi) { x.strokeStyle = cizgi; x.lineWidth = kal || 2.5; x.stroke(); }
  }
  function resim(x, k, sol, ust, boy) {
    x.save(); kutu(x, sol, ust, boy, boy, boy * .2, R[k].zemin); x.clip(); x.translate(sol, ust); x.scale(boy / 100, boy / 100); x.lineCap = x.lineJoin = 'round';
    R[k].parca.forEach(function (p) {
      var y = new Path2D(p[1]), r = p[0], g = r.g, d = p[3];
      if (g) { var t = g.length === 3 ? x.createRadialGradient(g[0], g[1], 0, g[0], g[1], g[2]) : x.createLinearGradient(g[0], g[1], g[2], g[3]); r.c.forEach(function (c, i) { t.addColorStop(i / (r.c.length - 1), c); }); r = t; }
      x.save(); if (d) { x.translate(d[1], d[2]); x.rotate(d[0] * Math.PI / 180); x.translate(-d[1], -d[2]); }
      if (p[2]) { x.strokeStyle = r; x.lineWidth = p[2]; x.stroke(y); } else { x.fillStyle = r; x.fill(y); } x.restore();
    });
    if (R[k].simge) { x.fillStyle = INK; x.font = '56px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(R[k].simge, 50, 54); } x.restore();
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
  var LOGO = AYAR.logo || (document.querySelector('.ust .logo-svg path') || document.createElement('i')).getAttribute('d');
  function yeniKagit(no, toplam) {
    var t = document.createElement('canvas'); t.width = Math.round(EN * OLCEK); t.height = Math.round(BOY * OLCEK);
    var x = t.getContext('2d'); if (!x) throw new Error('tuval açılamadı'); x.scale(OLCEK, OLCEK); x.fillStyle = W; x.fillRect(0, 0, EN, BOY);
    var ad = cocuk.trim(), baslik = RUTIN[secili][0];
    if (ad) { yazi(x, ad, KENAR, 84, EN - 2 * KENAR, 30, 1, 'left'); yazi(x, baslik, KENAR, 138, EN - 2 * KENAR, 56, 1, 'left'); }
    else yazi(x, baslik, KENAR, 112, EN - 2 * KENAR, 60, 1, 'left');
    if (LOGO) { x.save(); x.translate(KENAR, 1356); x.scale(.027, .027); x.fillStyle = INK; x.fill(new Path2D(LOGO)); x.restore(); }
    x.fillStyle = GRI; x.font = '600 18px ' + FONT; x.textBaseline = 'alphabetic'; x.textAlign = 'right';
    x.fillText((AYAR.rutin ? 'leikki.com.tr' : 'leikki.com.tr/rutin-kartlari') + (toplam > 1 ? '   ' + no + ' / ' + toplam : ''), EN - KENAR, 1356);
    kagitlar.append(t); return x;
  }
  var UST = 200, ALT = 1310;
  function pano(a) {
    var x = yeniKagit(1, 1), s = a.length < 3 ? 1 : 2, sira = Math.ceil(a.length / s), ara = 22;
    var w = (EN - 2 * KENAR - (s - 1) * ara) / s, h = Math.min((ALT - UST - (sira - 1) * ara) / sira, 520);
    a.forEach(function (d, i) {
      var son = s === 2 && a.length % 2 && i === a.length - 1, kol = i % s, k = KENAR + kol * (w + ara), y = UST + Math.floor(i / s) * (h + ara), g = son ? EN - 2 * KENAR : w;
      kutu(x, k, y, g, h, 30, null, INK, 3); sayi(x, i + 1, k + 40, y + 40);
      var b = Math.min(h - 104, 320, g - 100); resim(x, d.r, k + (g - b) / 2, y + 22, b);
      if (d.ad.trim()) yazi(x, d.ad, k + g / 2, y + 24 + b + (h - 24 - b) / 2 - 2, g - 48, 36, 2);
    });
  }
  function hafta(a) {
    var x = yeniKagit(1, 1), kutuB = 66, gunX = EN - KENAR - 7 * kutuB, bas = UST + 44, h = Math.min((ALT - bas) / a.length, 214);
    x.fillStyle = INK; x.font = '800 22px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle';
    GUN.forEach(function (g, i) { x.fillText(g, gunX + (i + .5) * kutuB, UST + 14); });
    a.forEach(function (d, i) {
      var y = bas + i * h, b = Math.min(h - 24, 128);
      x.strokeStyle = '#C9C9CE'; x.lineWidth = 2; x.beginPath(); x.moveTo(KENAR, y); x.lineTo(EN - KENAR, y); x.stroke();
      resim(x, d.r, KENAR, y + (h - b) / 2, b);
      if (d.ad.trim()) yazi(x, d.ad, KENAR + b + 20, y + h / 2, gunX - KENAR - b - 36, 29, 3, 'left');
      for (var g = 0; g < 7; g++) if (!d.gunler || d.gunler.indexOf(g + 1) >= 0) kutu(x, gunX + g * kutuB + 10, y + h / 2 - 23, 46, 46, 11, null, INK, 2.5);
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
      sayi(x, i + 1, k + 42, y + 42); resim(x, d.r, k + (w - 236) / 2, y + 26, 236);
      if (d.ad.trim()) yazi(x, d.ad, k + w / 2, y + 312, w - 56, 36, 2);
    });
  }
  function kagitHemen() {
    if (bekleyen) { cancelAnimationFrame(bekleyen); bekleyen = 0; }
    kagitlar.querySelectorAll('canvas').forEach(function (t) { t.width = t.height = 0; });   /* iOS tuval belleğini hemen bırakır */
    kagitlar.textContent = ''; var a = veri[secili];
    ({ pano: pano, hafta: hafta, kesme: kesme })[bicim](a);
    kagitlar.classList.toggle('iki', kagitlar.children.length > 1);
    kagitlar.setAttribute('aria-label', 'Baskı önizlemesi, ' + { pano: 'pano', hafta: 'haftalık', kesme: 'kesme kartları' }[bicim] + ', ' + kagitlar.children.length + ' sayfa. ' + RUTIN[secili][0] + ': ' + a.map(function (d, i) { return (i + 1) + '. ' + (d.ad.trim() || R[d.r].ad); }).join(', '));
  }
  function kagitCiz() { if (!bekleyen) bekleyen = requestAnimationFrame(function () { bekleyen = 0; try { kagitHemen(); } catch (e) { $('r-cikis-durum').textContent = 'Önizleme çizilemedi. ' + YENILE; } }); }
  /* çizilemeyen kâğıt boş çıktı vermesin: çıktıdan önce yeniden çizilir, yine olmazsa hata yazısı görünür */
  function hazirla() { if (bekleyen || !kagitlar.children.length) kagitHemen(); }

  /* ---------- yazdır ve PDF ---------- */
  $('r-yazdir').addEventListener('click', function () { if (AYAR.cikar) { cikar('yazdir'); return; } try { hazirla(); } catch (e) { $('r-cikis-durum').textContent = 'Çizelge hazırlanamadı. ' + YENILE; return; } window.print(); });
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
  /* telefon uygulaması: PDF'i uygulama yazdırır ya da paylaşır */
  function cikar(is) { try { hazirla(); AYAR.cikar(is, pdf()); } catch (e) { $('r-cikis-durum').textContent = 'Çizelge hazırlanamadı. Ekranı kapatıp yeniden dene.'; } }
  $('r-indir').addEventListener('click', function () {
    if (AYAR.cikar) { cikar('paylas'); return; }
    try {
      hazirla();
      var u = URL.createObjectURL(pdf()), a = document.createElement('a');
      a.href = u; a.download = 'leikki-' + secili + '.pdf';   /* çocuğun adı dosya adına yazılmaz */
      document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
      $('r-cikis-durum').textContent = 'PDF hazırlandı. İnmediyse “Yazdır” düğmesini kullan.';
    } catch (e) { $('r-cikis-durum').textContent = 'PDF hazırlanamadı. “Yazdır” düğmesiyle de PDF olarak kaydedebilirsin.'; }
  });

  if (AYAR.rutin) { isaretle('bicim', bicim); rutinSec(secili); } else adresten(false); if (!tahta.children.length) ciz();
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('800 40px "Plus Jakarta Sans"', 'Aağşıİ'), document.fonts.load('600 18px "Plus Jakarta Sans"', 'Aa')]).then(kagitCiz, function () { });
  /* yalnız uygulamada kullanılır: kapat ekran kapanınca (yeniden çizmeden), tamamla baskıdan önce */
  return {
    kapat: function () { durdur.abort(); if (s) { clearTimeout(s.saat); cancelAnimationFrame(s.kare); if (s.hayal) s.hayal.remove(); s = null; document.documentElement.classList.remove('r-suruyor'); } if (bekleyen) cancelAnimationFrame(bekleyen); bekleyen = 1; },
    tamamla: function () { if (bekleyen) kagitHemen(); }
  };
}
