import React, { useState } from 'react';
import { View, Text, StyleSheet, LayoutChangeEvent, Platform } from 'react-native';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { colors } from '../theme';
import { ReportSection, SeriesKind, SeriesLine } from '../lib/reports';

// Uzmandan gelen raporun grafik bölümleri (içerik biçimi v2, rapor Aşama 1b; ortak rapor.md §6.3, grafik standardı §2.5):
// series = haftalık çizgi, bars = pay çubukları, dumbbell = ilk → son dönem. Kayıt türü renkleri yalnız kayıt türünü kodlar ve
// her zaman şekil + adla gösterilir (sıklık mavi ●, ABC turuncu ◆, süre mor ■); rutin / oran çizgileri nötr renkte, desenle ayrılır.
// Radar, pasta, çift eksen, renkli risk ölçeği yok. Her grafiğin ekran okuyucu metni var (series'te uzmanın `alt` metni).

type Series = Extract<ReportSection, { type: 'series' }>;
type Bars = Extract<ReportSection, { type: 'bars' }>;
type Dumbbell = Extract<ReportSection, { type: 'dumbbell' }>;

// Kayıt türü renkleri ortak rapor.md §2.5'teki değerlerdir (jeton kindFreq / kindAbc / kindDur, açık + koyu); öteki her şey nötr jeton.
// SVG'de dinamik renk olarak verilir, üzerinde hesap yapılmaz.
const C = {
  frequency: colors.kindFreq, abc: colors.kindAbc, duration: colors.kindDur,
  neutral: colors.muted, axis: colors.text, grid: colors.line, track: colors.inset, median: colors.faint, dim: colors.faint, muted: colors.muted,
};
const KIND_COLOR: Record<SeriesKind, string> = { frequency: C.frequency, abc: C.abc, duration: C.duration, rate: C.neutral };
const DASH: Record<SeriesLine['style'], string | undefined> = { solid: undefined, dash: '6 4', dot: '1 5' };
// SVG yazısı web'de sayfanın yazı tipini almaz (tarayıcı serif'e düşer); uygulamanın sistem yazı tipi verilir
const FONT = Platform.OS === 'web' ? '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' : undefined;
// İçi boş nokta açıklamasında çizginin kendi şekli
const HOLLOW: Record<SeriesKind, string> = { frequency: '○', abc: '◇', duration: '□', rate: '○' };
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

function Marker({ kind, x, y, color, hollow, r = 4 }: { kind: SeriesKind; x: number; y: number; color: string; hollow?: boolean; r?: number }) {
  const fill = hollow ? colors.card : color;
  const sw = hollow ? 1.6 : 0;
  if (kind === 'abc') return <Polygon points={`${x},${y - r - 1} ${x + r + 1},${y} ${x},${y + r + 1} ${x - r - 1},${y}`} fill={fill} stroke={color} strokeWidth={sw} />;
  if (kind === 'duration') return <Rect x={x - r} y={y - r} width={r * 2} height={r * 2} fill={fill} stroke={color} strokeWidth={sw} />;
  return <Circle cx={x} cy={y} r={kind === 'rate' ? r - 0.5 : r} fill={fill} stroke={color} strokeWidth={sw} />;
}

// Lejant: kayıt türünde şekil + ad; oran çizgisinde desen + ad
function Legend({ lines }: { lines: SeriesLine[] }) {
  return (
    <View style={s.legend}>
      {lines.map((l, i) => (
        <View key={i} style={s.legendItem}>
          <Svg width={26} height={12}>
            <Line x1={1} y1={6} x2={25} y2={6} stroke={KIND_COLOR[l.kind]} strokeWidth={2} strokeDasharray={DASH[l.style]} strokeLinecap="round" />
            <Marker kind={l.kind} x={13} y={6} color={KIND_COLOR[l.kind]} r={3.5} />
          </Svg>
          <Text style={s.legendText}>{l.name}</Text>
        </View>
      ))}
    </View>
  );
}

export function SeriesChart({ sec }: { sec: Series }) {
  const [w, onLayout] = useWidth();
  const n = sec.weeks.length;
  const unitLabel = !!sec.unit && sec.unit !== '%';
  const H = 204, L = 36, R = 48, T = sec.phases.length || unitLabel ? 28 : 12, B = 40;
  const pw = Math.max(1, w - L - R), ph = H - T - B;
  const all = sec.lines.flatMap((l) => l.values.filter((v): v is number => v !== null));
  const top = sec.unit === '%' ? 100 : niceMax(Math.max(0, ...all));
  const x = (i: number) => L + (n > 1 ? (i * pw) / (n - 1) : pw / 2);
  const y = (v: number) => T + ph - (Math.max(0, Math.min(top, v)) / top) * ph;
  const phaseX = (i: number) => (x(i - 1) + x(i)) / 2;

  // X ekseni: ilk hafta, evre haftaları, son hafta (çakışan ara etiket düşer)
  const ticks: number[] = [];
  for (const i of [0, ...sec.phases.map((p) => p.index), n - 1]) {
    if (ticks.includes(i)) continue;
    const prev = ticks[ticks.length - 1];
    if (prev !== undefined && x(i) - x(prev) < 46) { if (i === n - 1) ticks.pop(); else continue; }
    ticks.push(i);
  }
  // Son değer etiketleri: üst üste binmesin
  const lastLabels = sec.lines.map((l, li) => {
    let i = l.values.length - 1; while (i >= 0 && l.values[i] === null) i--;
    return i < 0 ? null : { li, i, v: l.values[i] as number, y: y(l.values[i] as number) };
  }).filter(Boolean).sort((a, b) => a!.y - b!.y) as { li: number; i: number; v: number; y: number }[];
  for (let k = 1; k < lastLabels.length; k++) if (lastLabels[k].y - lastLabels[k - 1].y < 14) lastLabels[k].y = lastLabels[k - 1].y + 14;

  const hollowKind = sec.lines.find((l) => l.hollow.length)?.kind;
  const paths = sec.lines.map((l) => {
    let d = '', open = false;
    l.values.forEach((v, i) => { if (v === null) { open = false; return; } d += `${open ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`; open = true; });
    return d;
  });

  return (
    <View style={{ gap: 10 }}>
      {(sec.lines.length > 1 || sec.lines[0].kind !== 'rate') && <Legend lines={sec.lines} />}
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
            {sec.phases.map((p, i) => (
              <G key={i}>
                <Line x1={phaseX(p.index)} y1={T - 6} x2={phaseX(p.index)} y2={T + ph} stroke={C.neutral} strokeWidth={1.2} strokeDasharray="4 3" />
                <SvgText x={phaseX(p.index) + 4} y={T - 12} fontSize={12} fontFamily={FONT} fontWeight="600" fill={C.axis}>
                  {p.label.length > 26 ? `${p.label.slice(0, 25)}…` : p.label}
                </SvgText>
              </G>
            ))}
            {sec.medians && sec.lines.map((l, li) => segmentMedians(l.values, sec.phases.map((p) => p.index)).map((m, k) => (
              <Line key={`${li}-${k}`} x1={x(m.from) - (m.from === m.to ? 8 : 0)} x2={x(m.to) + (m.from === m.to ? 8 : 0)} y1={y(m.median)} y2={y(m.median)}
                stroke={C.median} strokeWidth={2} strokeLinecap="round" />
            )))}
            {sec.lines.map((l, li) => (
              <Path key={li} d={paths[li]} fill="none" stroke={KIND_COLOR[l.kind]} strokeWidth={2.2} strokeDasharray={DASH[l.style]}
                strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {sec.lines.map((l, li) => l.values.map((v, i) => v === null ? null : (
              <Marker key={`${li}-${i}`} kind={l.kind} x={x(i)} y={y(v)} color={KIND_COLOR[l.kind]} hollow={l.hollow.includes(i)} />
            )))}
            {lastLabels.map((t) => (
              <SvgText key={t.li} x={x(t.i) + 8} y={t.y + 4} fontSize={13} fontFamily={FONT} fontWeight="700" fill={C.axis}>{fmtUnit(t.v, sec.unit)}</SvgText>
            ))}
            {sec.sessions.map((i) => <Polygon key={i} points={`${x(i)},${T + ph + 5} ${x(i) + 4.5},${T + ph + 12} ${x(i) - 4.5},${T + ph + 12}`} fill={C.neutral} />)}
            {ticks.map((i, k) => (
              <SvgText key={i} x={x(i)} y={H - 6} fontSize={12} fontFamily={FONT} fill={C.muted}
                textAnchor={k === 0 && i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>{shortDay(sec.weeks[i])}</SvgText>
            ))}
          </Svg>
        )}
      </View>
      {(sec.sessions.length > 0 || !!hollowKind || sec.medians) && (
        <Text style={s.key}>
          {[sec.sessions.length ? '▲ seans yapılan hafta' : '', hollowKind ? `${HOLLOW[hollowKind]} içi boş: o hafta kayıt eksik` : '',
            sec.medians ? 'gri çizgi: o dönemde tipik bir haftanın değeri' : ''].filter(Boolean).join(' · ')}
        </Text>
      )}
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
