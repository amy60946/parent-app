import React, { useState } from 'react';
import { View, Text, StyleSheet, LayoutChangeEvent, Platform } from 'react-native';
import Svg, { Circle, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { colors } from '../theme';
import { ReportSection, SeriesLine } from '../lib/reportContent';
import { isColumns } from '../lib/seriesLayout';
import { DASH, Mark, Role, SHADE, Series, fmtNum, seriesDraw } from '../lib/seriesDraw';

// Uzmandan gelen raporun grafik bölümleri (içerik biçimi v2, rapor Aşama 1b; ortak rapor.md §6.3, grafik standardı §2.5):
// series = haftalık sütun ya da çizgi (çizim kuralı saf: src/lib/seriesDraw.ts, yazdırılan raporla ortak); bars = pay çubukları,
// dumbbell = ilk → son dönem. Radar, pasta, çift eksen, renkli risk ölçeği yok. Her grafiğin ekran okuyucu metni var (`alt`).

type Bars = Extract<ReportSection, { type: 'bars' }>;
type Dumbbell = Extract<ReportSection, { type: 'dumbbell' }>;

// Bütün renkler nötr jeton; SVG'de dinamik renk olarak verilir, üzerinde hesap yapılmaz.
const C = { neutral: colors.muted, axis: colors.text, grid: colors.line, track: colors.inset, dim: colors.faint, muted: colors.muted };
const ROLE: Record<Role, string> = { neutral: colors.muted, axis: colors.text, grid: colors.line, median: colors.faint, card: colors.card };
// SVG yazısı web'de sayfanın yazı tipini almaz (tarayıcı serif'e düşer); uygulamanın sistem yazı tipi verilir
const FONT = Platform.OS === 'web' ? '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' : undefined;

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
function Shape({ m }: { m: Mark }) {
  const cap = 'round' in m && m.round ? 'round' as const : undefined;
  if (m.t === 'line') return <Line x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke={ROLE[m.stroke]} strokeWidth={m.w} strokeDasharray={m.dash} strokeLinecap={cap} />;
  if (m.t === 'path') {
    return <Path d={m.d} fill={m.fill ? ROLE[m.fill] : 'none'} stroke={m.stroke ? ROLE[m.stroke] : undefined} strokeWidth={m.w} strokeDasharray={m.dash}
      strokeLinecap={cap} strokeLinejoin={cap} opacity={m.opacity} />;
  }
  if (m.t === 'circle') return <Circle cx={m.cx} cy={m.cy} r={m.r} fill={ROLE[m.fill]} stroke={ROLE[m.stroke]} strokeWidth={m.w} />;
  if (m.t === 'poly') return <Polygon points={m.points} fill={ROLE[m.fill]} />;
  const p = { x: m.x, y: m.y, fontSize: m.size, fontFamily: FONT, textAnchor: m.anchor };
  if (!m.halo) return <SvgText {...p} fill={ROLE[m.fill]}>{m.text}</SvgText>;
  // Yazının arkasında kart rengi kontur: ızgara, ortanca ve evre çizgisi yazıyı kesmez
  return (
    <>
      <SvgText {...p} fontWeight="700" fill={colors.card} stroke={colors.card} strokeWidth={4} strokeLinejoin="round">{m.text}</SvgText>
      <SvgText {...p} fontWeight="700" fill={ROLE[m.fill]}>{m.text}</SvgText>
    </>
  );
}

// Tek davranışın sütununda açıklama satırı yok: ad kart başlığında yazar
export function SeriesChart({ sec }: { sec: Series }) {
  const [w, onLayout] = useWidth();
  const g = seriesDraw(sec, w || 320);
  return (
    <View style={{ gap: 10 }}>
      {(sec.lines.length > 1 || !isColumns(sec.lines)) && <Legend lines={sec.lines} columns={isColumns(sec.lines)} />}
      <View onLayout={onLayout} accessible accessibilityRole="image" accessibilityLabel={sec.alt || sec.title} style={{ height: g.height }}>
        {w > 0 && <Svg width={w} height={g.height}>{g.marks.map((m, i) => <Shape key={i} m={m} />)}</Svg>}
      </View>
      {g.notes.map((t, i) => <Text key={i} style={s.key}>{t}</Text>)}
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
