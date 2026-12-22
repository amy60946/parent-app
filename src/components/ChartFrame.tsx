import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { IconButton } from './ui';
import { useStore, Task } from '../store';
import { todayISO } from '../dates';
import { firstOccurrence } from '../lib/taskSchedule';
import { taskDayPartOf } from '../data/dayParts';
import { chartGroups, emojiKey, ChartGroup } from '../lib/routineChart';
import pictures, { Picture } from '../chart/pictures';

// Uygulamadaki rutinlerden hazır gelen, yazdırılabilir çizelge (Oguz onayı 22 Aralık 2026; Aile › çocuk › Rutin çizelgesi yazdır).
// Düzenleyici tanıtım sayfasındakiyle aynı (tools/sync-chart-editor.mjs). Yalnız okur: buradaki değişiklik kaydedilmez,
// uygulamadaki rutini değiştirmez. simgeler: yazısından resim bulunamayan adımın kendi simgesi.
export type ChartData = { groups: ChartGroup[]; name: string; simgeler: Record<string, Picture> };
export const READY = ['yuz', 'dis', 'giyin', 'kahvalti', 'canta', 'el', 'odev', 'kitap'];
const partOf = (t: Task) => t.dayPart ?? (t.reminder ? taskDayPartOf(t.reminder) : undefined);

export default function ChartFrame({ navigation, route, children: body }: any & { children: (data: ChartData) => React.ReactNode }) {
  const { tasks, children } = useStore();
  const child = children.find((c) => c.id === route.params?.childId);
  // Ekran açıldığındaki adımlar: arkada yenilenen liste düzenlemeyi silmesin
  const [snap, setSnap] = useState(tasks);
  useEffect(() => { if (!snap.length && tasks.length) setSnap(tasks); }, [tasks, snap.length]);
  const data = useMemo<ChartData | null>(() => {
    if (!child) return null;
    const groups = chartGroups(snap, child.id, todayISO(), partOf, pictures, firstOccurrence);
    const simgeler: Record<string, Picture> = {};
    groups.forEach((g) => g.steps.forEach((s) => {
      if (!(s.r in pictures)) simgeler[s.r] = { ad: 'Uygulamadaki simge', zemin: '#EAE4FF', ara: null, parca: [], simge: s.r.slice(emojiKey('').length).replace(/[<>&"]/g, '') };
    }));
    return { groups, name: child.name, simgeler };
  }, [snap, child?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <View style={styles.head}>
        <IconButton name="chevron-back" label="Geri" onPress={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Tabs'))} />
        <Text style={styles.title} accessibilityRole="header">Rutin çizelgesi</Text>
      </View>
      {data?.groups.length
        ? body(data)
        : <Text style={styles.empty}>{child ? `${child.name} için tekrar eden adım yok. Rutinler'de adım ekleyince çizelgesi burada hazır gelir. Tek seferlik ve ayda bir yapılan adımlar çizelgeye girmez.` : 'Çocuk bulunamadı. Aile bölümünden yeniden aç.'}</Text>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10 },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  empty: { fontSize: 16, lineHeight: 23, color: colors.text, textAlign: 'center', paddingVertical: 48, paddingHorizontal: 24 },
});
