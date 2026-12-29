import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { formatTR } from '../dates';
import { incidentLines, localDay, localTime, type IncidentRow } from '../lib/incidentForm';
import LoadFailed from './LoadFailed';

// Bildirilen olaylar (yalnız okunur; 28 Aralık 2026, ortak akislar.md 24): ebeveyn uzmana ne gittiğini görür. Satır kaydın kendi
// değerlerinden yazılır, iki kayıt türü de görünür. Olay formunda son 30 gün, Bugün'deki davranış sayfasında son 7 gün.
export default function IncidentList({ rows, error, onRetry, empty, titles = true }: {
  rows: IncidentRow[] | undefined; error?: unknown; onRetry: () => void; empty: string; titles?: boolean;
}) {
  if (rows === undefined) return error ? <LoadFailed onRetry={onRetry} /> : <ActivityIndicator color={colors.ink} style={{ marginVertical: 24 }} />;
  if (!rows.length) return <Text style={s.empty}>{empty}</Text>;
  return (
    <View>
      {rows.map((r, i) => (
        <View key={r.id} style={[s.row, i > 0 && s.sep]} accessible>
          {titles && <Text style={s.title}>{r.title}</Text>}
          <Text style={titles ? s.when : s.title}>{formatTR(localDay(r.occurredAt))}, {localTime(r.occurredAt)}</Text>
          {incidentLines(r).map((x) => <Text key={x} style={s.line}>{x}</Text>)}
          {!!r.reporter && <Text style={s.when}>Bildiren: {r.reporter}</Text>}
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  row: { gap: 3, paddingVertical: 12 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  title: { fontSize: 15, fontWeight: '700', color: colors.text },
  when: { fontSize: 13, color: colors.muted },
  line: { fontSize: 14, lineHeight: 20, color: colors.text },
  empty: { fontSize: 14, lineHeight: 20, color: colors.muted, paddingVertical: 12 },
});
