import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import { BehaviorDays, BehaviorLink, DayMark, noneError, stripDays } from '../lib/incidents';
import { DAY_SHORT, formatTR, fromISO } from '../dates';
import { track } from '../lib/track';
import { tick, tap } from '../lib/haptics';

// "Bugün olmadı" (rapor Aşama 2 adım 7, ortak akislar.md 24; kullanıcı kararı 2 Aralık 2026: ana ekranda kart, düğme bütün gün).
// Her hedef davranış için son 7 günün şeridi: boş = kayıt yok, ✓ = "olmadı" (dokununca geri alınır), ● = o gün olay bildirildi.
// Uzmanın grafiğinde "kayıt yok" ile "olmadı" böyle ayrılır. Benchmark: Migraine Journal ve Migraine0 (tek dokunuşla "bugün yok",
// geçmiş günü sonradan işaretleme), Loop Habit Tracker (bilinmeyen gün ile "hayır" günü ayrı). Seri / puan / renkli iyi-kötü yok.
type Props = {
  links: BehaviorLink[];
  days: BehaviorDays;
  mark: (linkId: string, behaviorId: string, day: string, on: boolean) => Promise<void>;
  onReport: (linkId: string, behaviorId: string) => void;
};

const dayName = (iso: string) => DAY_SHORT[(fromISO(iso).getDay() + 6) % 7];
const STATE_TEXT: Record<DayMark | 'empty', string> = { none: 'olmadı', incident: 'olay bildirildi', empty: 'kayıt yok' };

export default function BehaviorDaysCard({ links, days, mark, onReport }: Props) {
  const strip = stripDays();
  const today = strip[strip.length - 1];
  const [busy, setBusy] = useState<string | null>(null); // "davranış:gün"
  const many = links.length > 1;

  const toggle = async (linkId: string, behaviorId: string, day: string, on: boolean) => {
    const key = `${behaviorId}:${day}`;
    if (busy) return;
    setBusy(key);
    try { await mark(linkId, behaviorId, day, on); track('behavior.none', { on, today: day === today }); }
    catch (e) { Alert.alert('Kaydedilemedi', noneError(e)); }
    finally { setBusy(null); }
  };

  const rows = links.flatMap((l) => l.behaviors.map((b) => ({ l, b })));
  return (
    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
        <Text style={styles.section}>Hedef davranışlar</Text>
        <Text style={styles.cap}>son 7 gün</Text>
      </View>
      <View style={styles.card}>
        {rows.map(({ l, b }, i) => {
          const row = days[b.id] ?? {};
          const now = row[today];
          return (
            <View key={b.id} style={[styles.item, i > 0 && styles.sep]}>
              <View style={{ gap: 1 }}>
                <Text style={styles.title} numberOfLines={2}>{b.title}</Text>
                {many && !!l.childName && <Text style={styles.cap}>{l.childName}</Text>}
              </View>
              <View style={styles.strip}>
                {strip.map((d) => {
                  const m = row[d];
                  const isToday = d === today;
                  const label = `${isToday ? 'Bugün' : formatTR(d)}: ${STATE_TEXT[m ?? 'empty']}`;
                  const hint = m === 'incident' ? undefined : m === 'none' ? 'Geri almak için dokun' : '"Olmadı" diye işaretlemek için dokun';
                  return (
                    <Pressable key={d} onPress={() => { tick(); toggle(l.linkId, b.id, d, m !== 'none'); }} disabled={m === 'incident' || !!busy}
                      style={styles.cell} hitSlop={4} accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint}
                      accessibilityState={{ disabled: m === 'incident', selected: m === 'none' }}>
                      <Text style={[styles.day, isToday && styles.dayToday]}>{isToday ? 'Bugün' : dayName(d)}</Text>
                      <View style={[styles.dot, m === 'none' && styles.dotNone, m === 'incident' && styles.dotIncident, !m && isToday && styles.dotToday]}>
                        {busy === `${b.id}:${d}` ? <ActivityIndicator size="small" color={m === 'none' ? '#fff' : colors.navy} />
                          : m === 'none' ? <Ionicons name="checkmark" size={18} color="#fff" />
                          : m === 'incident' ? <View style={styles.pip} /> : null}
                      </View>
                    </Pressable>
                  );
                })}
              </View>
              {now === 'incident' ? (
                <View style={styles.actions}><Text style={styles.state}>Bugün olay bildirildi.</Text></View>
              ) : now === 'none' ? (
                <View style={styles.actions}>
                  <Text style={[styles.state, { flex: 1 }]}>Bugün olmadı diye işaretlendi.</Text>
                  <Pressable onPress={() => toggle(l.linkId, b.id, today, false)} disabled={!!busy} hitSlop={10} accessibilityRole="button">
                    <Text style={styles.link}>Geri al</Text>
                  </Pressable>
                </View>
              ) : (
                <View style={styles.actions}>
                  <Pressable onPress={() => { tap(); toggle(l.linkId, b.id, today, true); }} disabled={!!busy} style={[styles.btn, styles.btnMain]} accessibilityRole="button">
                    <Text style={styles.btnMainText}>Bugün olmadı</Text>
                  </Pressable>
                  <Pressable onPress={() => onReport(l.linkId, b.id)} style={styles.btn} accessibilityRole="button">
                    <Text style={styles.btnText}>Olay bildir</Text>
                  </Pressable>
                </View>
              )}
            </View>
          );
        })}
        <View style={styles.key}>
          <View style={styles.keyRow} accessible accessibilityLabel="İşaretler: tik olmadı, nokta olay bildirildi, boş daire kayıt yok">
            <View style={styles.keyItem}><View style={[styles.dot, styles.mini, styles.dotNone]}><Ionicons name="checkmark" size={11} color="#fff" /></View><Text style={styles.keyText}>olmadı</Text></View>
            <View style={styles.keyItem}><View style={[styles.dot, styles.mini, styles.dotIncident]}><View style={styles.miniPip} /></View><Text style={styles.keyText}>olay bildirildi</Text></View>
            <View style={styles.keyItem}><View style={[styles.dot, styles.mini]} /><Text style={styles.keyText}>kayıt yok</Text></View>
          </View>
          <Text style={styles.keyText}>Geçmiş bir güne dokunarak da işaretleyebilirsin.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 16, fontWeight: '800', color: colors.navy },
  cap: { fontSize: 12, lineHeight: 16, color: colors.muted },
  card: { backgroundColor: '#fff', borderRadius: radius.md, paddingHorizontal: 16 },
  item: { paddingVertical: 14, gap: 12 },
  sep: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  title: { fontSize: 15, fontWeight: '700', color: colors.navy },
  strip: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', maxWidth: 440 }, // geniş ekranda daireler dağılmasın
  cell: { flex: 1, alignItems: 'center', gap: 6, minHeight: 56 },
  day: { fontSize: 12, color: '#5A6178' }, // açık zeminde okunur gri
  dayToday: { color: colors.navy, fontWeight: '700' },
  dot: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: '#9AA1B2', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  dotToday: { borderColor: colors.navy },
  dotNone: { backgroundColor: colors.navy, borderColor: colors.navy, borderStyle: 'solid' },
  dotIncident: { backgroundColor: '#DCE2F2', borderColor: '#B9C2DD', borderStyle: 'solid' },
  pip: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.navy },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, width: '100%', maxWidth: 440 }, // üç durumda aynı yükseklik: dokununca alt satırlar oynamaz
  btn: { flex: 1, height: 44, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  btnText: { fontSize: 14, fontWeight: '700', color: colors.navy },
  btnMain: { backgroundColor: colors.navy, borderColor: colors.navy },
  btnMainText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  state: { fontSize: 14, lineHeight: 20, color: '#4A5165' },
  link: { fontSize: 14, fontWeight: '700', color: colors.navy, textDecorationLine: 'underline' },
  key: { paddingVertical: 12, gap: 6, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  keyRow: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 6 },
  keyItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  keyText: { fontSize: 12, lineHeight: 16, color: '#5A6178' },
  mini: { width: 16, height: 16, borderRadius: 8, borderWidth: 1.2 },
  miniPip: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: colors.navy },
});
