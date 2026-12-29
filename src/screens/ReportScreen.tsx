import React, { useEffect, useRef, useState } from 'react';
import { Alert, View, Text, StyleSheet, ActivityIndicator, Pressable, useWindowDimensions } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCached } from '../lib/cached';
import { colors, radius, glass } from '../theme';
import { IconButton } from '../components/ui';
import { COLUMN } from '../components/Column';
import { Report, familyReport } from '../lib/reports';
import { ReportSection } from '../lib/reportContent';
import { BarsChart, DumbbellChart, SeriesChart } from '../components/ReportCharts';
import Sheet from '../components/Sheet';
import { errorText } from '../lib/errors';
import { tap } from '../lib/haptics';
import { afterModal } from '../lib/modal';
import { ReportCard, reportLayout } from '../lib/reportLayout';
import { CAN_SHARE, cleanReports, printReport } from '../lib/reportPrint';
import { formatTR, toISO } from '../dates';

// Uzmandan gelen rapor, uygulama içi sayfa (kullanıcı kararı 23 Kasım 2026; içerik şeması v1, ortak öneri 20261123100000).
// Telefonda büyük yazı; tablo dar ekranda satır kartlarına dönüşür (her satır: sütun adı · değer). İlk açılışta "görüldü" yazılır.
// v2 (rapor Aşama 1b, 2 Aralık 2026; ortak rapor.md §6.3): grafik bölümleri ReportCharts ile; bilinmeyen bölüm başlık + metin karşılığı.
// Düzen (26 Aralık 2026): sıra ve kartlar src/lib/reportLayout.ts; "Yazdır / PDF" aynı düzeni A4'e basar (reportHtml.ts, reportPrint.ts).
export const reportPeriod = (start: string | null | undefined, end: string | null | undefined) =>
  start && end ? (start === end ? formatTR(start) : `${formatTR(start)} – ${formatTR(end)}`) : '';
export const reportDate = (createdAt: string) => formatTR(toISO(new Date(createdAt)));

export default function ReportScreen({ navigation, route }: any) {
  const id: string | undefined = route.params?.reportId;
  const wide = Math.min(useWindowDimensions().width, COLUMN) >= 600; // sütun genişliği (iPad'de en çok 720)
  // Önce eldeki rapor, öne gelişte arkada yenileme ("Moyo Mercek: G2"). Rapor gönderildikten sonra değişmez; açılış yine sunucuya
  // gider. Okunamazsa ve elde rapor yoksa hata metni + "Tekrar dene".
  const r = useCached<Report>(id ? `report:${id}` : null, () => familyReport(id!));
  const failed = r.data === undefined && !!r.error && !r.refreshing;
  const report: Report | null | undefined = !id || failed ? null : r.data;
  const error = !id ? 'Rapor bulunamadı.' : failed ? errorText(r.error, 'Rapor açılamadı. Biraz sonra tekrar dene.') : '';
  const load = r.reload;

  const c = report?.content;
  const ready = !!report && !!c && c.v >= 1;
  const groups = ready ? reportLayout(c.v, c.sections) : [];
  const lines = report ? [
    [c?.childName || report.childName, reportPeriod(c?.period?.start ?? report.periodStart, c?.period?.end ?? report.periodEnd)].filter(Boolean).join(' · '),
    [report.clinicianName, reportDate(report.createdAt)].filter(Boolean).join(' · '),
  ] : [];

  const [ask, setAsk] = useState(false);
  const [making, setMaking] = useState(false);
  const busy = useRef(false);
  useEffect(() => cleanReports, []);
  const print = async (how: 'print' | 'share') => {
    if (busy.current || !report || !c) return;
    busy.current = true; setMaking(true);
    try {
      await printReport({ title: report.title, lines, groups, footer: c.footer }, how);
    } catch {
      Alert.alert('PDF hazırlanamadı', 'Biraz sonra yeniden dene.');
    } finally { busy.current = false; setMaking(false); }
  };
  const choose = (how: 'print' | 'share') => { tap(); setAsk(false); afterModal(() => { print(how); }); }; // iOS: önce sayfa kapanır
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}><IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        {ready && (
          <Pressable onPress={() => { tap(); if (CAN_SHARE) setAsk(true); else print('print'); }} disabled={making} style={styles.print}
            accessibilityRole="button" accessibilityLabel="Yazdır ya da PDF olarak kaydet" {...stateProps({ disabled: making, busy: making })}>
            {making ? <ActivityIndicator size="small" color={colors.ink} /> : <Ionicons name="print-outline" size={18} color={colors.ink} />}
            <Text style={styles.printText}>Yazdır / PDF</Text>
          </Pressable>
        )}
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.pad}>
        {report === undefined && <ActivityIndicator color={colors.ink} style={{ marginTop: 40 }} />}
        {!!error && (
          <View style={{ gap: 12, alignItems: 'flex-start' }}>
            <Text style={styles.body}>{error}</Text>
            {!!id && <Pressable onPress={load} style={styles.retry} accessibilityRole="button"><Text style={styles.retryText}>Tekrar dene</Text></Pressable>}
          </View>
        )}
        {report && (
          <>
            <View style={{ gap: 6 }}>
              <Text style={styles.title} accessibilityRole="header">{report.title}</Text>
              {lines.map((l, i) => !!l && <Text key={i} style={styles.meta}>{l}</Text>)}
            </View>
            {!c || c.v < 1 ? (
              <Text style={styles.body}>Bu rapor Leikki'nin yeni bir sürümünde açılabiliyor. Uygulamayı güncelleyip yeniden dene.</Text>
            ) : (
              <>
                {groups.map((g, i) => (
                  <React.Fragment key={i}>
                    {!!g.title && <Text style={styles.group} accessibilityRole="header">{g.title}</Text>}
                    {g.cards.map((k, j) => <Card key={j} c={k} wide={wide} />)}
                  </React.Fragment>
                ))}
                {!!c.footer && <Text style={styles.footer}>{c.footer}</Text>}
              </>
            )}
          </>
        )}
      </ScrollView>
      <Sheet visible={ask} title="Yazdır / PDF" onClose={() => setAsk(false)}>
        <Pressable onPress={() => choose('share')} style={[styles.choice, styles.main]} accessibilityRole="button">
          <Ionicons name="document-outline" size={20} color={colors.onInk} />
          <Text style={[styles.choiceText, { color: colors.onInk }]}>PDF kaydet ya da paylaş</Text>
        </Pressable>
        <Pressable onPress={() => choose('print')} style={styles.choice} accessibilityRole="button">
          <Ionicons name="print-outline" size={20} color={colors.ink} />
          <Text style={styles.choiceText}>Yazdır</Text>
        </Pressable>
      </Sheet>
    </SafeAreaView>
  );
}

function Card({ c, wide }: { c: ReportCard; wide: boolean }) {
  return (
    <View style={styles.card}>
      {(!!c.title || !!c.sub) && (
        <View style={{ gap: 2 }}>
          {!!c.title && <Text style={styles.h} accessibilityRole="header">{c.title}</Text>}
          {!!c.sub && <Text style={styles.label}>{c.sub}</Text>}
        </View>
      )}
      {c.parts.map((s, i) => <Section key={i} s={s} wide={wide} />)}
    </View>
  );
}

function Section({ s, wide }: { s: ReportSection; wide: boolean }) {
  return (
    <>
      {s.type === 'text' && s.body.split(/\n{2,}/).map((p, i) => <Text key={i} style={styles.body}>{p.trim()}</Text>)}
      {s.type === 'kv' && s.rows.map(([k, v], i) => (
        <View key={i} style={[styles.kv, i > 0 && styles.sep]}>
          <Text style={styles.label}>{k}</Text>
          <Text style={styles.value}>{v}</Text>
        </View>
      ))}
      {s.type === 'list' && s.items.map((it, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
          <Text style={styles.body} accessibilityElementsHidden importantForAccessibility="no">•</Text>
          <Text style={[styles.body, { flex: 1 }]}>{it}</Text>
        </View>
      ))}
      {s.type === 'series' && <SeriesChart sec={s} />}
      {s.type === 'bars' && <BarsChart sec={s} />}
      {s.type === 'dumbbell' && <DumbbellChart sec={s} />}
      {s.type === 'unknown' && (
        <>
          {!!s.alt && <Text style={styles.body}>{s.alt}</Text>}
          <Text style={styles.label}>Bu bölümün görseli Leikki'nin yeni bir sürümünde görünür.</Text>
        </>
      )}
      {s.type === 'table' && (wide ? <Table s={s} /> : s.rows.map((r, i) => (
        // Dar ekranda her satır bir kart: ilk sütun başlık, ötekiler "sütun adı · değer"
        <View key={i} style={[styles.rowCard, i > 0 && { marginTop: 8 }]}>
          <Text style={styles.value}>{r[0] ?? ''}</Text>
          {r.slice(1).map((cell, j) => (
            <View key={j} style={styles.cellLine}>
              <Text style={styles.cellLabel}>{s.columns[j + 1] ?? ''}</Text>
              <Text style={[styles.bodySmall, { flexShrink: 1, textAlign: 'right' }]}>{cell}</Text>
            </View>
          ))}
        </View>
      )))}
    </>
  );
}

function Table({ s }: { s: Extract<ReportSection, { type: 'table' }> }) {
  return (
    <View style={styles.table}>
      <View style={[styles.tr, styles.thRow]}>
        {s.columns.map((col, i) => <Text key={i} style={[styles.th, { flex: i === 0 ? 1.4 : 1 }]}>{col}</Text>)}
      </View>
      {s.rows.map((r, i) => (
        <View key={i} style={[styles.tr, i > 0 && styles.sep]}>
          {s.columns.map((_, j) => <Text key={j} style={[styles.td, { flex: j === 0 ? 1.4 : 1 }, j === 0 && { fontWeight: '600' }]}>{r[j] ?? ''}</Text>)}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  print: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingHorizontal: 16, borderRadius: radius.pill, backgroundColor: colors.card },
  printText: { fontSize: 15, fontWeight: '700', color: colors.ink },
  choice: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 52, paddingHorizontal: 16, borderRadius: radius.pill, backgroundColor: colors.inset },
  main: { backgroundColor: colors.ink },
  choiceText: { fontSize: 16, fontWeight: '700', color: colors.ink, flexShrink: 1 },
  group: { fontSize: 20, lineHeight: 26, fontWeight: '800', color: colors.text, marginTop: 8, marginBottom: -4 },
  pad: { padding: 20, paddingTop: 4, gap: 16, paddingBottom: 48 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '800', color: colors.text },
  meta: { fontSize: 14, color: colors.muted },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 16, gap: 10, ...glass.card },
  h: { fontSize: 18, fontWeight: '700', color: colors.text },
  body: { fontSize: 17, lineHeight: 25, color: colors.text },
  bodySmall: { fontSize: 16, lineHeight: 22, color: colors.text },
  label: { fontSize: 14, color: colors.muted },
  value: { fontSize: 17, lineHeight: 24, fontWeight: '600', color: colors.text },
  kv: { gap: 2, paddingTop: 10 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  rowCard: { backgroundColor: colors.inset, borderRadius: radius.md, padding: 12, gap: 6 },
  cellLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 },
  cellLabel: { fontSize: 15, color: colors.muted }, // satır kartında sütun adı: açık zeminde okunur gri
  table: { borderWidth: StyleSheet.hairlineWidth, borderColor: colors.line, borderRadius: radius.md, overflow: 'hidden' },
  tr: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 10, gap: 10 },
  thRow: { backgroundColor: colors.inset },
  th: { fontSize: 13, fontWeight: '700', color: colors.muted },
  td: { fontSize: 16, lineHeight: 22, color: colors.text },
  footer: { fontSize: 13, lineHeight: 19, color: colors.muted, textAlign: 'center' },
  retry: { backgroundColor: colors.ink, borderRadius: radius.pill, paddingHorizontal: 16, paddingVertical: 10 },
  retryText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
});
