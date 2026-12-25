import React, { useState } from 'react';
import { View, Text, StyleSheet, LayoutChangeEvent, Platform } from 'react-native';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { colors } from '../theme';
import { ReportSection, SeriesKind, SeriesLine } from '../lib/reports';
import { isColumns, labelWeeks, phaseLabels, textWidth } from '../lib/seriesLayout';

// Uzmandan gelen raporun grafik bölümleri (içerik biçimi v2, rapor Aşama 1b; ortak rapor.md §6.3, grafik standardı §2.5):
// series = hedef davranışta haftalık sütun (nötr gri; Oguz'un kararı 25 Aralık 2026, uzman raporuyla aynı, §16.2), rutin yüzdesinde
// (kind rate) nötr çizgi, desenle ayrılır; bars = pay çubukları, dumbbell = ilk → son dönem.
// Radar, pasta, çift eksen, renkli risk ölçeği yok. Her grafiğin ekran okuyucu metni var (series'te uzmanın `alt` metni).

type Series = Extract<ReportSection, { type: 'series' }>;
type Bars = Extract<ReportSection, { type: 'bars' }>;
type Dumbbell = Extract<ReportSection, { type: 'dumbbell' }>;

// Bütün renkler nötr jeton; SVG'de dinamik renk olarak verilir, üzerinde hesap yapılmaz.
const C = {
  neutral: colors.muted, axis: colors.text, grid: colors.line, track: colors.inset, median: colors.faint, dim: colors.faint, muted: colors.muted,
};
const DASH: Record<SeriesLine['style'], string | undefined> = { solid: undefined, dash: '6 4', dot: '1 5' };
// SVG yazısı web'de sayfanın yazı tipini almaz (tarayıcı serif'e düşer); uygulamanın sistem yazı tipi verilir
const FONT = Platform.OS === 'web' ? '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' : undefined;
const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

// "4 Oca" (hafta başı); Türkçe ondalık virgül
export const shortDay = (iso: string) => { const [, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[(m || 1) - 1]}`; };
export const fmtNum = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace('.', ','));
export const fmtUnit = (n: number, unit: string) => (unit === '%' ? `%${fmtNum(n)}` : unit === 'dk' ? `${fmtNum(n)} dk` : fmtNum(n));

// Y ekseninin üst sınırı: üç ızgara çizgisi (0, yarı, üst) okunur sayılara düşsün
export function niceMax(max: number) {
  if (!(max > 0)) return 2;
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

function useWidth() {
  const [w, setW] = useState(0);
  return [w, (e: LayoutChangeEvent) => { const x = Math.round(e.nativeEvent.layout.width); if (Math.abs(x - w) > 1) setW(x); }] as const;
}

// Lejant: sütunda dolu kare + ad; oran çizgisinde desen + ad
function Legend({ lines, columns }: { lines: SeriesLine[]; columns: boolean }) {
  return (
    <View style={s.legend}>
      {lines.map((l, i) => (
        <View key={i} style={s.legendItem}>
          {columns ? <Svg width={12} height={12}><Rect x={0} y={0} width={12} height={12} rx={3} fill={C.neutral} opacity={SHADE[i]} /></Svg> : (
            <Svg width={26} height={12}>
              <Line x1={1} y1={6} x2={25} y2={6} stroke={C.neutral} strokeWidth={2} strokeDasharray={DASH[l.style]} strokeLinecap="round" />
              <Circle cx={13} cy={6} r={3} fill={C.neutral} />
            </Svg>
          )}
          <Text style={s.legendText}>{l.name}</Text>
        </View>
      ))}
    </View>
  );
}
// Aynı grafikte birden çok davranış varsa (Mercek göndermez, biçim izin verir) sütunlar yan yana, koyudan açığa
const SHADE = [1, 0.6, 0.4, 0.25];

// Yazının arkasında kart rengi kontur: ızgara, ortanca ve evre çizgisi yazıyı kesmez
function HaloText({ x, y, size, anchor, children }: { x: number; y: number; size: number; anchor: 'start' | 'middle' | 'end'; children: string }) {
  const p = { x, y, fontSize: size, fontFamily: FONT, fontWeight: '700' as const, textAnchor: anchor };
  return <><SvgText {...p} fill={colors.card} stroke={colors.card} strokeWidth={4} strokeLinejoin="round">{children}</SvgText><SvgText {...p} fill={C.axis}>{children}</SvgText></>;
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

function Column({ v, hollow, cx, w, y, base, opacity }: { v: number | null; hollow: boolean; cx: number; w: number; y: number; base: number; opacity: number }) {
  if (v === null) return <Line x1={cx - w / 4} x2={cx + w / 4} y1={base - 4} y2={base - 4} stroke={C.neutral} strokeWidth={2} />;
  if (v <= 0) return <Circle cx={cx} cy={base - 4} r={3} fill={hollow ? colors.card : C.neutral} stroke={C.neutral} strokeWidth={hollow ? 1.6 : 0} />;
  const top = Math.min(y, base - 3);
  return (
    <G opacity={opacity}>
      <Path d={column(cx - w / 2, top, w, base)} fill={hollow ? colors.card : C.neutral} stroke={C.neutral} strokeWidth={hollow ? 1.2 : 0} />
      {hollow && <Path d={hatch(cx - w / 2 + 1, top + 1.5, w - 2, base - top - 1.5)} stroke={C.neutral} strokeWidth={1.3} fill="none" />}
    </G>
  );
}

export function SeriesChart({ sec }: { sec: Series }) {
  const [w, onLayout] = useWidth();
  const n = sec.weeks.length;
  const columns = isColumns(sec.lines);
  const unitLabel = !!sec.unit && sec.unit !== '%';
  const L = 36, R = columns ? 14 : 48;
  const pw = Math.max(1, w - L - R);
  const slot = pw / n;
  // Sütunda hafta bir aralıktır (ortası), çizgide bir noktadır
  const x = (i: number) => L + (columns ? (i + 0.5) * slot : n > 1 ? (i * pw) / (n - 1) : pw / 2);
  const phaseX = (i: number) => (x(i - 1) + x(i)) / 2;
  const names = phaseLabels(sec.phases.map((p) => phaseX(p.index)), sec.phases.map((p) => p.label), L, w);
  const ROW = 16;
  const T = 12 + (names.length ? names.length * ROW : unitLabel ? ROW : 0), B = 40, ph = 152, H = T + ph + B;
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
  const labels: { key: string; x: number; y: number; text: string }[] = [];
  if (columns) {
    const widest = Math.max(0, ...all.map((v) => textWidth(fmtNum(v), 13)));
    sec.lines.forEach((l, li) => {
      for (const i of labelWeeks(l.values, widest, slot / sec.lines.length)) {
        labels.push({ key: `${li}-${i}`, x: colX(i, li), y: y(l.values[i] as number) - 5, text: fmtNum(l.values[i] as number) });
      }
    });
    labels.sort((a, b) => b.y - a.y);
    labels.forEach((a, k) => {
      for (const b of labels.slice(0, k)) if (Math.abs(a.x - b.x) < (textWidth(a.text, 13) + textWidth(b.text, 13)) / 2 + 2 && b.y - a.y < 14) a.y = b.y - 14;
    });
  } else {
    sec.lines.forEach((l, li) => {
      let i = n - 1; while (i >= 0 && l.values[i] === null) i--;
      if (i >= 0) labels.push({ key: String(li), x: x(i) + 8, y: y(l.values[i] as number) + 4, text: fmtUnit(l.values[i] as number, sec.unit) });
    });
    labels.sort((a, b) => a.y - b.y);
    for (let k = 1; k < labels.length; k++) if (labels[k].y - labels[k - 1].y < 14) labels[k].y = labels[k - 1].y + 14;
  }

  const paths = columns ? [] : sec.lines.map((l) => {
    let d = '', open = false;
    l.values.forEach((v, i) => { if (v === null) { open = false; return; } d += `${open ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`; open = true; });
    return d;
  });
  const hollow = sec.lines.some((l) => l.hollow.some((i) => l.values[i] !== null));
  const cut = w > 0 ? sec.phases.filter((_, i) => names[i].cut) : [];
  const key = [
    sec.sessions.length ? '▲ seans yapılan hafta' : '',
    hollow ? (columns ? 'çizgili sütun: o hafta kayıt eksik' : '○ içi boş: o hafta kayıt eksik') : '',
    columns && all.length < n * sec.lines.length ? `kısa çizgi: ${sec.lines.some((l) => l.kind === 'duration') ? 'kayıt yok ya da süre yazılmamış' : 'kayıt yok'}` : '',
    columns && all.some((v) => v <= 0) ? 'nokta: 0' : '',
    sec.medians ? 'gri çizgi: o dönemde tipik bir haftanın değeri' : '',
  ].filter(Boolean).join(' · ');

  return (
    <View style={{ gap: 10 }}>
      {(sec.lines.length > 1 || columns) && <Legend lines={sec.lines} columns={columns} />}
      <View onLayout={onLayout} accessible accessibilityRole="image" accessibilityLabel={sec.alt || sec.title} style={{ height: H }}>
        {w > 0 && (
          <Svg width={w} height={H}>
            {[0, top / 2, top].map((g, i) => (
              <G key={i}>
                <Line x1={L} y1={y(g)} x2={L + pw} y2={y(g)} stroke={C.grid} strokeWidth={1} />
                <SvgText x={L - 6} y={y(g) + 4} fontSize={12} fontFamily={FONT} fill={C.muted} textAnchor="end">{sec.unit === '%' ? `%${fmtNum(g)}` : fmtNum(g)}</SvgText>
              </G>
            ))}
            {unitLabel && <SvgText x={L - 6} y={T - 12} fontSize={11} fontFamily={FONT} fill={C.muted} textAnchor="end">{sec.unit}</SvgText>}
            {sec.medians && sec.lines.map((l, li) => segmentMedians(l.values, sec.phases.map((p) => p.index)).map((m, k) => {
              const one = !columns && m.from === m.to ? 8 : 0;
              return <Line key={`${li}-${k}`} x1={x(m.from) - edge - one} x2={x(m.to) + edge + one} y1={y(m.median)} y2={y(m.median)} stroke={C.median} strokeWidth={2} strokeLinecap="round" />;
            }))}
            {columns && sec.lines.map((l, li) => l.values.map((v, i) => (
              <Column key={`${li}-${i}`} v={v} hollow={l.hollow.includes(i)} cx={colX(i, li)} w={sec.lines.length > 1 ? bw - 1 : bw} y={y(v ?? 0)} base={base} opacity={SHADE[li]} />
            )))}
            {paths.map((d, li) => (
              <Path key={li} d={d} fill="none" stroke={C.neutral} strokeWidth={2.2} strokeDasharray={DASH[sec.lines[li].style]} strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {!columns && sec.lines.map((l, li) => l.values.map((v, i) => v === null ? null : (
              <Circle key={`${li}-${i}`} cx={x(i)} cy={y(v)} r={3.5} fill={l.hollow.includes(i) ? colors.card : C.neutral} stroke={C.neutral} strokeWidth={l.hollow.includes(i) ? 1.6 : 0} />
            )))}
            {sec.phases.map((p, i) => (
              <Line key={i} x1={phaseX(p.index)} y1={names[i].row * ROW + 4} x2={phaseX(p.index)} y2={base} stroke={C.neutral} strokeWidth={1.2} strokeDasharray="4 3" />
            ))}
            {names.map((p, i) => (
              <HaloText key={i} x={phaseX(sec.phases[i].index) + (p.side === 'left' ? -5 : 5)} y={p.row * ROW + 14} size={12} anchor={p.side === 'left' ? 'end' : 'start'}>{p.text}</HaloText>
            ))}
            {labels.map((t) => <HaloText key={t.key} x={t.x} y={t.y} size={13} anchor={columns ? 'middle' : 'start'}>{t.text}</HaloText>)}
            {sec.sessions.map((i) => <Polygon key={i} points={`${x(i)},${base + 5} ${x(i) + 4.5},${base + 12} ${x(i) - 4.5},${base + 12}`} fill={C.neutral} />)}
            {ticks.map((i, k) => (
              <SvgText key={i} x={x(i)} y={H - 6} fontSize={12} fontFamily={FONT} fill={C.muted}
                textAnchor={columns ? 'middle' : k === 0 && i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>{shortDay(sec.weeks[i])}</SvgText>
            ))}
          </Svg>
        )}
      </View>
      {!!key && <Text style={s.key}>{key}</Text>}
      {cut.map((p, i) => <Text key={i} style={s.key}>{`${shortDay(sec.weeks[p.index])}: ${p.label}`}</Text>)}
      {!!sec.caption && <Text style={s.caption}>{sec.caption}</Text>}
    </View>
  );
}

function Track({ w, h, pct, color, refPct }: { w: number; h: number; pct: number | null; color: string; refPct: number | null }) {
  return (
    <Svg width={w} height={h}>
      <Rect x={0} y={2} width={w} height={h - 4} rx={(h - 4) / 2} fill={C.track} />
      {pct !== null && pct > 0 && <Rect x={0} y={2} width={Math.max(h - 4, (pct / 100) * w)} height={h - 4} rx={(h - 4) / 2} fill={color} />}
      {refPct !== null && <Line x1={(refPct / 100) * w} x2={(refPct / 100) * w} y1={0} y2={h} stroke={colors.card} strokeWidth={4} />}
      {refPct !== null && <Line x1={(refPct / 100) * w} x2={(refPct / 100) * w} y1={0} y2={h} stroke={C.axis} strokeWidth={1.6} strokeDasharray="3 2" />}
    </Svg>
  );
}

export function BarsChart({ sec }: { sec: Bars }) {
  const [w, onLayout] = useWidth();
  const vcols = sec.columns.slice(1);
  const label = sec.rows.map((r) => `${r.label}: ${r.values.length ? r.values.join(', ') : r.pct === null ? 'veri yok' : `yüzde ${fmtNum(r.pct)}`}`).join('. ');
  return (
    <View style={{ gap: 10 }} accessible accessibilityRole="image" accessibilityLabel={`${sec.title ?? ''}. ${label}`.trim()}>
      {(vcols.length > 0 || sec.ref !== null) && (
        <View style={s.barsHead}>
          <Text style={[s.th, { flex: 1 }]}>{sec.columns[0] ?? ''}</Text>
          {vcols.map((c, i) => <Text key={i} style={[s.th, s.valCol]}>{c}</Text>)}
        </View>
      )}
      <View onLayout={onLayout} style={{ gap: 12 }}>
        {sec.rows.map((r, i) => (
          <View key={i} style={{ gap: 4 }}>
            <View style={s.barsRow}>
              <Text style={[s.rowLabel, r.dim && { color: C.muted, fontWeight: '500' }]}>{r.label}</Text>
              {(r.values.length ? r.values : [r.pct === null ? '—' : `%${fmtNum(r.pct)}`]).map((v, j) => (
                <Text key={j} style={[s.val, s.valCol, r.dim && { color: C.muted }]}>{v}</Text>
              ))}
            </View>
            {w > 0 && <Track w={w} h={14} pct={r.pct} color={r.dim ? C.dim : C.neutral} refPct={sec.ref} />}
          </View>
        ))}
      </View>
      {sec.ref !== null && (
        <View style={s.legendItem}>
          <Svg width={14} height={14}><Line x1={7} x2={7} y1={0} y2={14} stroke={C.axis} strokeWidth={1.4} strokeDasharray="3 2" /></Svg>
          <Text style={s.legendText}>{[sec.refLabel, `%${fmtNum(sec.ref)}`].filter(Boolean).join(': ')}</Text>
        </View>
      )}
      {!!sec.note && <Text style={s.caption}>{sec.note}</Text>}
    </View>
  );
}

export function DumbbellChart({ sec }: { sec: Dumbbell }) {
  const [w, onLayout] = useWidth();
  const [a, b] = [sec.columns[0] || 'İlk 4 hafta', sec.columns[1] || 'Son 4 hafta'];
  const t = (v: number | null) => (v === null ? '—' : `%${fmtNum(v)}`);
  const pad = 6, H = 18;
  const px = (v: number) => pad + (v / 100) * (w - pad * 2);
  const label = sec.rows.map((r) => `${r.label}: ${a} ${t(r.from)}, ${b} ${t(r.to)}`).join('. ');
  return (
    <View style={{ gap: 10 }} accessible accessibilityRole="image" accessibilityLabel={`${sec.title ?? ''}. ${label}`.trim()}>
      <View style={s.legend}>
        <View style={s.legendItem}><Svg width={12} height={12}><Circle cx={6} cy={6} r={4.5} fill={colors.card} stroke={C.neutral} strokeWidth={1.6} /></Svg><Text style={s.legendText}>{a}</Text></View>
        <View style={s.legendItem}><Svg width={12} height={12}><Circle cx={6} cy={6} r={5} fill={C.neutral} /></Svg><Text style={s.legendText}>{b}</Text></View>
      </View>
      <View onLayout={onLayout} style={{ gap: 12 }}>
        {sec.rows.map((r, i) => (
          <View key={i} style={{ gap: 2 }}>
            <View style={s.barsRow}>
              <Text style={s.rowLabel}>{r.label}</Text>
              <Text style={[s.val, { flexShrink: 0 }]}>{`${t(r.from)} → ${t(r.to)}`}</Text>
            </View>
            {w > 0 && (
              <Svg width={w} height={H}>
                <Line x1={pad} x2={w - pad} y1={H / 2} y2={H / 2} stroke={C.grid} strokeWidth={2} strokeLinecap="round" />
                {r.from !== null && r.to !== null && <Line x1={px(r.from)} x2={px(r.to)} y1={H / 2} y2={H / 2} stroke={C.neutral} strokeWidth={3} />}
                {r.from !== null && <Circle cx={px(r.from)} cy={H / 2} r={5} fill={colors.card} stroke={C.neutral} strokeWidth={1.8} />}
                {r.to !== null && <Circle cx={px(r.to)} cy={H / 2} r={5.5} fill={C.neutral} />}
              </Svg>
            )}
          </View>
        ))}
      </View>
      {w > 0 && (
        <Svg width={w} height={16} style={{ marginTop: -6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {[0, 50, 100].map((v) => (
            <SvgText key={v} x={px(v)} y={12} fontSize={13} fontFamily={FONT} fill={C.muted} textAnchor={v === 0 ? 'start' : v === 100 ? 'end' : 'middle'}>{`%${v}`}</SvgText>
          ))}
        </Svg>
      )}
      {!!sec.note && <Text style={s.caption}>{sec.note}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16, rowGap: 6 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
  legendText: { fontSize: 14, color: colors.text, flexShrink: 1 },
  key: { fontSize: 13, lineHeight: 18, color: C.muted },
  caption: { fontSize: 15, lineHeight: 22, color: colors.text },
  barsHead: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, paddingBottom: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  barsRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 },
  th: { fontSize: 13, fontWeight: '700', color: colors.muted },
  rowLabel: { fontSize: 16, lineHeight: 22, fontWeight: '600', color: colors.text, flex: 1, flexShrink: 1 },
  val: { fontSize: 16, lineHeight: 22, color: colors.text, fontVariant: ['tabular-nums'] },
  valCol: { minWidth: 48, textAlign: 'right' },
});
