// Uzman raporu uçtan uca: ham kayıtlardan bağımsız sayılan değerler ↔ raporda okunan sayılar ↔ çizilen sütunlar ↔ yazdırılan sayfa.
// Örnek: tests/ornek/mercek-rapor.json (uydurma veri; Mercek'in gerçek üretim koduyla oluşturuldu).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { toContent } from '../src/lib/reportContent.ts';
import { reportLayout } from '../src/lib/reportLayout.ts';
import { reportBody, esc } from '../src/lib/reportHtml.ts';
import { fmtNum, niceMax, seriesDraw } from '../src/lib/seriesDraw.ts';

const o = JSON.parse(fs.readFileSync(new URL('./ornek/mercek-rapor.json', import.meta.url), 'utf8'));
const c = toContent(o.rapor);
const plus = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const series = c.sections.filter((s) => s.type === 'series');
const inWeek = (day, w) => day >= w && day <= plus(w, 6);
const planned = (a, days) => days.filter((d) => d >= a.basla && (!a.bitis || d <= a.bitis)); // örnekteki adımların hepsi her gün
const rate = (steps, days) => { let p = 0, k = 0; for (const a of steps) for (const d of planned(a, days)) { p++; if (a.onay.includes(d)) k++; } return { p, pct: p ? Math.round((k / p) * 100) : null }; };
const weekDays = (w) => Array.from({ length: 7 }, (_, k) => plus(w, k));

test('davranış grafikleri: haftalık değer ham kayıtla aynı (sıklık toplamı, sürede ortanca)', () => {
  o.davranislar.forEach((ad, i) => {
    const s = series[i];
    assert.equal(s.lines[0].name, ad);
    s.weeks.forEach((w, k) => {
      const xs = o.olaylar.filter((e) => e[0] === i && inWeek(e[1], w));
      const want = !xs.length ? null : s.lines[0].kind === 'duration' ? Math.round(median(xs.map((e) => e[3])) * 2) / 2 : xs.reduce((a, e) => a + (e[2] ?? 1), 0);
      if (want !== null) assert.equal(s.lines[0].values[k], want, `${ad} ${w}`);
    });
  });
});

test('rutin grafiği: haftalık yüzde onaylanan / planlanan adım-gün', () => {
  const s = series.find((x) => x.lines[0].kind === 'rate');
  for (const l of s.lines) s.weeks.forEach((w, k) => assert.equal(l.values[k], rate(o.adimlar.filter((a) => a.rutin === l.name), weekDays(w)).pct, `${l.name} ${w}`));
});

test('adımlar: ilk 4 ve son 4 hafta; strateji payı: tepki 4 ya da 5', () => {
  const weeks = series[0].weeks;
  const d = c.sections.find((s) => s.type === 'dumbbell');
  for (const r of d.rows) {
    const a = o.adimlar.find((x) => x.ad === r.label);
    if (r.from !== null) assert.equal(r.from, rate([a], weeks.slice(0, 4).flatMap(weekDays)).pct, r.label);
    if (r.to !== null) assert.equal(r.to, rate([a], weeks.slice(-4).flatMap(weekDays)).pct, r.label);
  }
  const b = c.sections.find((s) => s.type === 'bars');
  const share = (xs) => { const t = xs.filter((e) => e[5] !== null); return Math.round((t.filter((e) => e[5] >= 4).length / t.length) * 100); };
  const all = o.olaylar.filter((e) => e[0] === 0 && e[1] >= c.period.start && e[1] <= c.period.end);
  for (const r of b.rows) {
    const xs = all.filter((e) => (e[4] || 'Strateji yazılmadı') === r.label);
    assert.deepEqual([r.pct, r.values], [share(xs), [`%${share(xs)}`, String(xs.length)]], r.label);
  }
  assert.equal(b.ref, share(all));
});

test('sütunun boyu ve üstündeki sayı değerle aynı', () => {
  for (const s of series.filter((x) => x.lines[0].kind !== 'rate')) {
    const g = seriesDraw(s, 600, 100);
    const grid = g.marks.filter((m) => m.t === 'line' && m.stroke === 'grid').map((m) => m.y1);
    const [base, top] = [Math.max(...grid), niceMax(Math.max(...s.lines[0].values))];
    const cols = g.marks.filter((m) => m.t === 'path' && m.fill === 'neutral');
    assert.equal(cols.length, s.lines[0].values.filter((v) => v > 0).length);
    cols.forEach((m, k) => {
      const y = Number(m.d.match(/V([\d.]+)q/)[1]) - 3; // yuvarlak köşe 3
      assert.ok(Math.abs(((base - y) / 100) * top - s.lines[0].values[k]) < 0.05 * top / 10 + 0.01, `${s.lines[0].name} ${k}`);
    });
    const texts = g.marks.filter((m) => m.t === 'text' && m.anchor === 'middle' && m.size === 13).map((m) => m.text);
    for (const t of texts) assert.ok(s.lines[0].values.map(fmtNum).includes(t), t);
  }
});

test('eksende yarım olay yazmaz; süre grafiği sütunun ne olduğunu söyler', () => {
  for (let m = 1; m <= 60; m++) assert.ok(niceMax(m) >= m && Number.isInteger(niceMax(m) / 2), String(m));
  for (const s of series) assert.equal(/tipik süresi/.test(seriesDraw(s, 340).notes.join(' ')), s.lines[0].kind === 'duration', s.lines[0].name);
});

test('yazdırılan sayfada raporun bütün cümle, satır ve sayıları var', () => {
  const html = reportBody({ title: 'Rapor', lines: [], groups: reportLayout(c.v, c.sections), footer: c.footer });
  const want = c.sections.flatMap((s) => s.type === 'text' ? s.body.split('\n') : s.type === 'list' ? s.items : s.type === 'bars' ? s.rows.flatMap((r) => [r.label, ...r.values])
    : s.type === 'dumbbell' ? s.rows.flatMap((r) => [r.label, ...(r.from === null ? [] : [`%${r.from}`]), ...(r.to === null ? [] : [`%${r.to}`])]) : s.type === 'series' ? [...s.lines.map((l) => l.name), ...s.phases.map((p) => p.label)] : []);
  assert.ok(want.length > 40);
  for (const t of want) assert.ok(html.includes(esc(t)) || html.includes(esc(t).slice(0, 12)), t);
});

test('bozuk ya da eksik içerik uygulamayı düşürmez', () => {
  for (const v of [null, undefined, 5, 'x', [], {}, { v: '2' }]) assert.equal(toContent(v), null);
  const bad = toContent({ v: 2, child: 7, period: 'x', sections: [null, 3, { type: 'series', weeks: ['2026-01-05', 'x', '2026-01-12'], lines: [{ values: ['a', Infinity, 2], hollow: [-1, 0, 0, 9, 1.5] }], phases: [{ index: 0 }, { index: 1 }, {}], sessions: 'x' },
    { type: 'series', title: 'Tek hafta', weeks: ['2026-01-05'], lines: [{}], alt: 'yazıyla' }, { type: 'bars', rows: [{ pct: 900 }, null] }, { type: 'dumbbell', rows: [{ from: -4, to: 'x' }] }, { type: 'kv', rows: [['a'], ['a', 'b']] }, { type: 'yeni', title: 'T' }] });
  const s = bad.sections[0];
  assert.deepEqual([s.weeks.length, s.lines[0].values, s.lines[0].hollow, s.phases.length], [2, [null, null], [0], 1]);
  assert.deepEqual(bad.sections[1], { type: 'unknown', title: 'Tek hafta', alt: 'yazıyla' });
  assert.equal(bad.sections[2].rows[0].pct, 100);
  const html = reportBody({ title: '', lines: [], groups: reportLayout(2, bad.sections) });
  assert.ok(!/NaN|undefined|Infinity/.test(html));
});
