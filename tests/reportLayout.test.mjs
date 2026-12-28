import test from 'node:test';
import assert from 'node:assert/strict';
import { reportLayout } from '../src/lib/reportLayout.ts';
import { esc, pdfName, reportPage } from '../src/lib/reportHtml.ts';
import { seriesDraw } from '../src/lib/seriesDraw.ts';

const weeks = ['2026-11-23', '2026-11-30', '2026-12-07', '2026-12-14'];
const series = (kind, title, name, values = [4, 4, 3, 1]) => ({ type: 'series', title, unit: kind === 'rate' ? '%' : 'olay', weeks,
  lines: [{ name, kind, style: 'solid', values, hollow: [] }], phases: [], medians: false, sessions: [0], alt: `${name} alt metni` });
const text = (title, body = 'cümle') => ({ type: 'text', title, body });
const all = [
  { type: 'list', title: 'Kısaca', items: ['a'] },
  text('Ağlama', '4 haftada 12 olay kaydettiniz.'), series('abc', 'Haftalık kayıt · ABC', 'Ağlama'),
  text('Vurma'), series('frequency', 'Haftalık kayıt · Sıklık', 'Vurma', [null, 0, 2, 2]),
  text('Kaydı olmayan hedef davranışlar', 'Isırma'),
  text('Rutin adımları'), series('rate', 'Haftalık tamamlama oranı', 'Sabah', [70, 80, 70, 52]),
  { type: 'bars', title: 'Adımlar', columns: ['Tamamlanan'], ref: null, rows: [{ label: 'Diş', pct: 86, values: [], dim: false }] },
  text('Zaman dağılımı'), text('Strateji ve tepki'),
  { type: 'bars', title: 'Ağlama · uyguladığınız stratejiler', columns: ['Pay', 'Olay'], ref: 47, refLabel: 'Bütün olaylar', rows: [{ label: 'Uyarı', pct: null, values: ['—', '2'], dim: true }] },
  { type: 'unknown', title: 'Yeni bölüm', alt: 'karşılığı' },
  text('Uzmanınızın yorumu'), text('Uzmanınızın notu'),
];

test('grafikli rapor Mercek sırasıyla: not üstte, davranışın cümlesi grafiğiyle tek kartta', () => {
  const g = reportLayout(2, all);
  assert.deepEqual(g.map((x) => [x.title, x.cards.map((c) => c.title)]), [
    [undefined, ['Kısaca', 'Uzmanınızın yorumu', 'Uzmanınızın notu']],
    ['Hedef davranışlar', ['Ağlama', 'Vurma', 'Kaydı olmayan hedef davranışlar']],
    ['Rutinler', ['Rutin adımları', 'Haftalık tamamlama oranı', 'Adımlar']],
    ['Uyguladığınız stratejiler', ['Strateji ve tepki', 'Ağlama']],
    ['Diğer bilgiler', ['Zaman dağılımı', 'Yeni bölüm']],
  ]);
  assert.equal(g[1].cards[0].sub, 'Haftalık kayıt · ABC');
  assert.deepEqual(g[1].cards[0].parts.map((s) => s.type), ['series', 'text']);
});

test('hiçbir bölüm düşmez ve iki kez yazılmaz', () => {
  const parts = reportLayout(2, all).flatMap((g) => g.cards.flatMap((c) => c.parts));
  assert.equal(parts.length, all.length);
  assert.deepEqual(new Set(parts), new Set(all));
});

test('eski rapor ve grafiksiz rapor olduğu sırada kalır', () => {
  for (const [v, s] of [[1, all], [2, [text('Genel'), text('Uzmanınızın notu')]]]) {
    const g = reportLayout(v, s);
    assert.equal(g.length, 1);
    assert.deepEqual(g[0].cards.map((c) => c.parts[0]), s);
  }
});

test('cümlesi gelmeyen davranış kartı adını grafikten alır', () => {
  assert.equal(reportLayout(2, [series('duration', 'Haftalık kayıt · Süre', 'Yatma direnci')])[0].cards[0].title, 'Yatma direnci');
});

const doc = (sections, v = 2) => ({ title: 'Davranış trendi', lines: ['Deniz'], groups: reportLayout(v, sections), footer: 'tanı değildir' });

test('yazdırılan sayfa bütün bölümleri taşır, uzmanın yazdığı söz kod olarak çalışmaz', () => {
  const bad = '<img src=x onerror=alert(1)>"\'&';
  const html = reportPage(doc([...all, text(bad, bad), { type: 'table', title: bad, columns: [bad], rows: [[bad]] }, { ...series('abc', bad, bad), alt: bad, caption: bad, phases: [{ index: 1, label: bad }] }]), 1, true);
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes(esc(bad)));
  for (const t of ['Kısaca', 'Hedef davranışlar', 'Vurma', 'Yeni bölüm', 'karşılığı', 'tanı değildir']) assert.ok(html.includes(t), t);
});

test('yazdırılan sayfa dış adrese çıkmaz, betik taşımaz; bozuk sayı çizmez', () => {
  const html = reportPage(doc(all), 0.75, false);
  assert.ok(!/https?:|<script|url\(|src=|href=/i.test(html));
  assert.ok(!/NaN|undefined|Infinity/.test(html));
  assert.ok(html.includes("default-src 'none'"));
  assert.ok(!/@page\{size:A4;margin/.test(html) && /@page\{size:A4;margin:14mm\}/.test(reportPage(doc(all), 1, true)));
});

test('dosya adında yalnız tarih var', () => assert.equal(pdfName('2026-12-26'), 'leikki-rapor-2026-12-26'));

test('grafik: kayıtsız hafta kısa çizgi, sıfır nokta, notu altta', () => {
  const g = seriesDraw(series('frequency', 't', 'n', [null, 0, 2, 2]), 320);
  assert.equal(g.marks.filter((m) => m.t === 'circle').length, 1);
  assert.equal(g.marks.filter((m) => m.t === 'path').length, 2);
  assert.match(g.notes[0], /seans yapılan hafta · kısa çizgi: kayıt yok · nokta: 0/);
});
