import type { ReportSection, SeriesLine } from './reportContent';
import { isColumns, labelWeeks, phaseLabels, textWidth } from './seriesLayout.ts';

// Haftalık grafiğin çizimi, saf: genişlikten çizim parçaları (Mark) üretir. Aynı parçaları ekranda ReportCharts.tsx (react-native-svg),
// yazdırılan raporda reportHtml.ts (SVG metni) çizer; ikisi bu yüzden hep aynıdır. Renk yerine jeton adı verilir.
// series = hedef davranışta haftalık sütun (nötr gri), rutin yüzdesinde (kind rate) desenle ayrılan nötr çizgi (rapor.md §2.5, §16.2).
export type Series = Extract<ReportSection, { type: 'series' }>;
export type Role = 'neutral' | 'axis' | 'grid' | 'median' | 'card';
export type Mark =
  | { t: 'line'; x1: number; y1: number; x2: number; y2: number; stroke: Role; w: number; dash?: string; round?: boolean }
  | { t: 'path'; d: string; fill?: Role; stroke?: Role; w?: number; dash?: string; round?: boolean; opacity?: number }
  | { t: 'circle'; cx: number; cy: number; r: number; fill: Role; stroke: Role; w: number }
  | { t: 'poly'; points: string; fill: Role }
  | { t: 'text'; x: number; y: number; size: number; anchor: 'start' | 'middle' | 'end'; text: string; fill: Role; halo?: boolean };

export const DASH: Record<SeriesLine['style'], string | undefined> = { solid: undefined, dash: '6 4', dot: '1 5' };
// Aynı grafikte birden çok davranış varsa (Mercek göndermez, biçim izin verir) sütunlar yan yana, koyudan açığa
export const SHADE = [1, 0.6, 0.4, 0.25];
const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

// "4 Oca" (hafta başı); Türkçe ondalık virgül
export const shortDay = (iso: string) => { const [, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[(m || 1) - 1]}`; };
export const fmtNum = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ','));
export const fmtUnit = (n: number, unit: string) => (unit === '%' ? `%${fmtNum(n)}` : unit === 'dk' ? `${fmtNum(n)} dk` : fmtNum(n));

// Y ekseninin üst sınırı: üç ızgara çizgisi (0, yarı, üst) okunur sayılara düşsün
export function niceMax(max: number) {
  if (!(max > 0)) return 2;
  if (max <= 10) return [2, 4, 6, 8, 10].find((m) => m >= max) as number; // orta çizgi tam sayı kalsın ("2,5 olay" olmaz)
  const p = 10 ** Math.floor(Math.log10(max));
  for (const m of [1, 2, 4, 5, 10]) if (m * p >= max) return m * p;
  return 10 * p;
}
// Evrelere bölünmüş dönemlerde ortanca (boş haftalar sayılmaz)
export function segmentMedians(values: (number | null)[], phases: number[]) {
  const cuts = [0, ...phases, values.length];
  const out: { from: number; to: number; median: number }[] = [];
  for (let k = 0; k < cuts.length - 1; k++) {
    const xs = values.slice(cuts[k], cuts[k + 1]).filter((v): v is number => v !== null).sort((a, b) => a - b);
    if (!xs.length) continue;
    const m = xs.length % 2 ? xs[(xs.length - 1) / 2] : (xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2;
    out.push({ from: cuts[k], to: cuts[k + 1] - 1, median: m });
  }
  return out;
}

// Eksik kayıt haftası: taralı sütun (45° çizgiler elle; desen dolgusu telefonda ve web'de farklı çalışır)
function hatch(x0: number, y0: number, w: number, h: number) {
  let d = '';
  for (let c = Math.ceil((x0 + y0) / 5) * 5; c < x0 + w + y0 + h; c += 5) {
    const a = Math.max(x0, c - y0 - h), b = Math.min(x0 + w, c - y0);
    if (b - a > 0.5) d += `M${a.toFixed(1)} ${(c - a).toFixed(1)}L${b.toFixed(1)} ${(c - b).toFixed(1)}`;
  }
  return d;
}
// Üstü yuvarlak, tabanı düz sütun
const column = (x: number, y: number, w: number, base: number) => {
  const r = Math.min(3, w / 2, base - y);
  return `M${x} ${base}V${y + r}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}V${base}Z`;
};
function columnMarks(v: number | null, hollow: boolean, cx: number, w: number, y: number, base: number, opacity: number): Mark[] {
  if (v === null) return [{ t: 'line', x1: cx - w / 4, x2: cx + w / 4, y1: base - 4, y2: base - 4, stroke: 'neutral', w: 2 }];
  if (v <= 0) return [{ t: 'circle', cx, cy: base - 4, r: 3, fill: hollow ? 'card' : 'neutral', stroke: 'neutral', w: hollow ? 1.6 : 0 }];
  const top = Math.min(y, base - 3);
  const out: Mark[] = [{ t: 'path', d: column(cx - w / 2, top, w, base), fill: hollow ? 'card' : 'neutral', stroke: 'neutral', w: hollow ? 1.2 : 0, opacity }];
  if (hollow) out.push({ t: 'path', d: hatch(cx - w / 2 + 1, top + 1.5, w - 2, base - top - 1.5), stroke: 'neutral', w: 1.3, opacity });
  return out;
}

// ph: çizim alanının yüksekliği (kâğıtta daha alçak, bir sayfaya üç grafik sığsın)
export function seriesDraw(sec: Series, w: number, ph = 152): { height: number; marks: Mark[]; notes: string[] } {
  const n = sec.weeks.length;
  const columns = isColumns(sec.lines);
  const unitLabel = !!sec.unit && sec.unit !== '%';
  const L = sec.unit === '%' ? 42 : 36, R = columns ? 14 : 48;
  const pw = Math.max(1, w - L - R);
  const slot = pw / n;
  // Sütunda hafta bir aralıktır (ortası), çizgide bir noktadır
  const x = (i: number) => L + (columns ? (i + 0.5) * slot : n > 1 ? (i * pw) / (n - 1) : pw / 2);
  const phaseX = (i: number) => (x(i - 1) + x(i)) / 2;
  const names = phaseLabels(sec.phases.map((p) => phaseX(p.index)), sec.phases.map((p) => p.label), L, w);
  const ROW = 16;
  const T = 12 + (names.length ? names.length * ROW : unitLabel ? ROW : 0), B = 40, H = T + ph + B;
  const base = T + ph;
  const all = sec.lines.flatMap((l) => l.values.filter((v): v is number => v !== null));
  const max = Math.max(0, ...all);
  const top = sec.unit === '%' ? 100 : niceMax(max);
  const y = (v: number) => base - (Math.max(0, Math.min(top, v)) / top) * ph;

  // X ekseni: ilk hafta, evre haftaları, son hafta (çakışan ara etiket düşer)
  const ticks: number[] = [];
  for (const i of [0, ...sec.phases.map((p) => p.index), n - 1]) {
    if (ticks.includes(i)) continue;
    const prev = ticks[ticks.length - 1];
    if (prev !== undefined && x(i) - x(prev) < 46) { if (i === n - 1 && ticks.length > 1) ticks.pop(); else if (i !== n - 1) continue; }
    ticks.push(i);
  }

  const gw = Math.min(26, slot * 0.68), bw = gw / sec.lines.length;   // bir haftanın sütun(lar)ı
  const colX = (i: number, li: number) => x(i) - gw / 2 + (li + 0.5) * bw;
  const edge = columns ? gw / 2 : 0;

  // Değer yazıları. Sütun: üstünde, sığmıyorsa en yüksek ve son; yan yana iki yazı üst üste binmesin. Çizgi: son değer, sağında
  const labels: { x: number; y: number; text: string }[] = [];
  if (columns) {
    const widest = Math.max(0, ...all.map((v) => textWidth(fmtNum(v), 13)));
    sec.lines.forEach((l, li) => {
      for (const i of labelWeeks(l.values, widest, slot / sec.lines.length)) {
        labels.push({ x: colX(i, li), y: y(l.values[i] as number) - 5, text: fmtNum(l.values[i] as number) });
      }
    });
    labels.sort((a, b) => b.y - a.y);
    labels.forEach((a, k) => {
      for (const b of labels.slice(0, k)) if (Math.abs(a.x - b.x) < (textWidth(a.text, 13) + textWidth(b.text, 13)) / 2 + 2 && b.y - a.y < 14) a.y = b.y - 14;
    });
  } else {
    sec.lines.forEach((l) => {
      let i = n - 1; while (i >= 0 && l.values[i] === null) i--;
      if (i >= 0) labels.push({ x: x(i) + 8, y: y(l.values[i] as number) + 4, text: fmtUnit(l.values[i] as number, sec.unit) });
    });
    labels.sort((a, b) => a.y - b.y);
    for (let k = 1; k < labels.length; k++) if (labels[k].y - labels[k - 1].y < 14) labels[k].y = labels[k - 1].y + 14;
  }

  const m: Mark[] = [];
  for (const g of [0, top / 2, top]) {
    m.push({ t: 'line', x1: L, y1: y(g), x2: L + pw, y2: y(g), stroke: 'grid', w: 1 });
    m.push({ t: 'text', x: L - 6, y: y(g) + 4, size: 12, anchor: 'end', fill: 'neutral', text: sec.unit === '%' ? `%${fmtNum(g)}` : fmtNum(g) });
  }
  if (unitLabel) m.push({ t: 'text', x: L - 6, y: T - 12, size: 11, anchor: 'end', fill: 'neutral', text: sec.unit });
  if (sec.medians) for (const l of sec.lines) for (const s of segmentMedians(l.values, sec.phases.map((p) => p.index))) {
    const one = !columns && s.from === s.to ? 8 : 0;
    m.push({ t: 'line', x1: x(s.from) - edge - one, x2: x(s.to) + edge + one, y1: y(s.median), y2: y(s.median), stroke: 'median', w: 2, round: true });
  }
  if (columns) sec.lines.forEach((l, li) => l.values.forEach((v, i) => {
    m.push(...columnMarks(v, l.hollow.includes(i), colX(i, li), sec.lines.length > 1 ? bw - 1 : bw, y(v ?? 0), base, SHADE[li]));
  }));
  else {
    for (const l of sec.lines) {
      let d = '', open = false;
      l.values.forEach((v, i) => { if (v === null) { open = false; return; } d += `${open ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`; open = true; });
      if (d) m.push({ t: 'path', d, stroke: 'neutral', w: 2.2, dash: DASH[l.style], round: true });
    }
    for (const l of sec.lines) l.values.forEach((v, i) => {
      const h = l.hollow.includes(i);
      if (v !== null) m.push({ t: 'circle', cx: x(i), cy: y(v), r: 3.5, fill: h ? 'card' : 'neutral', stroke: 'neutral', w: h ? 1.6 : 0 });
    });
  }
  sec.phases.forEach((p, i) => m.push({ t: 'line', x1: phaseX(p.index), y1: names[i].row * ROW + 4, x2: phaseX(p.index), y2: base, stroke: 'neutral', w: 1.2, dash: '4 3' }));
  names.forEach((p, i) => m.push({ t: 'text', x: phaseX(sec.phases[i].index) + (p.side === 'left' ? -5 : 5), y: p.row * ROW + 14, size: 12,
    anchor: p.side === 'left' ? 'end' : 'start', fill: 'axis', halo: true, text: p.text }));
  for (const t of labels) m.push({ t: 'text', x: t.x, y: t.y, size: 13, anchor: columns ? 'middle' : 'start', fill: 'axis', halo: true, text: t.text });
  for (const i of sec.sessions) m.push({ t: 'poly', points: `${x(i)},${base + 5} ${x(i) + 4.5},${base + 12} ${x(i) - 4.5},${base + 12}`, fill: 'neutral' });
  ticks.forEach((i, k) => m.push({ t: 'text', x: x(i), y: H - 6, size: 12, fill: 'neutral',
    anchor: columns ? 'middle' : k === 0 && i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle', text: shortDay(sec.weeks[i]) }));

  const hollow = sec.lines.some((l) => l.hollow.some((i) => l.values[i] !== null));
  const key = [
    sec.lines.some((l) => l.kind === 'duration') ? 'sütun: o hafta bir olayın tipik süresi' : '',
    sec.sessions.length ? '▲ seans yapılan hafta' : '',
    hollow ? (columns ? 'çizgili sütun: o hafta kayıt eksik' : '○ içi boş: o hafta kayıt eksik') : '',
    columns && all.length < n * sec.lines.length ? `kısa çizgi: ${sec.lines.some((l) => l.kind === 'duration') ? 'kayıt yok ya da süre yazılmamış' : 'kayıt yok'}` : '',
    columns && all.some((v) => v <= 0) ? 'nokta: 0' : '',
    sec.medians ? 'gri çizgi: o dönemde tipik bir haftanın değeri' : '',
  ].filter(Boolean).join(' · ');
  // Grafiğe sığmayan müdahale adının tamamı altta yazılır
  const cut = sec.phases.filter((_, i) => names[i].cut).map((p) => `${shortDay(sec.weeks[p.index])}: ${p.label}`);
  return { height: H, marks: m, notes: [key, ...cut].filter(Boolean) };
}
