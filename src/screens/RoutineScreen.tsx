import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Platform, Alert } from 'react-native';
import { ScrollView } from '../components/PageScroll';
import { stateProps } from '../lib/a11y';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateField from '../components/DateField';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass, PAGE_BOTTOM } from '../theme';
import { Avatar, IconButton, Segmented, Toggle } from '../components/ui';
import Info from '../components/Info';
import { useStore, RepeatKind } from '../store';
import { DAY_SHORT, formatTR, todayISO } from '../dates';
import { taskDayPartOf } from '../data/dayParts';
import { routineById, routineTasks, WEEKDAYS, WEEKEND } from '../data/routines';
import { uuid } from '../lib/uuid';
import { track } from '../lib/track';
import { tick, tap } from '../lib/haptics';
import { useOnce } from '../lib/once';
import { fetchChildPush } from '../lib/childPushData';
import { ChildPush, quietConflicts } from '../lib/childPush';
import { shiftTimes } from '../lib/shiftTimes';
import ShiftTimes from '../components/ShiftTimes';

type Row = { on: boolean; title: string; time: string };

// Hazır rutin (ortak/sozlesme/akislar.md 3 adım 1a): seçili görevler tek seferde, her biri ayrı görev olarak eklenir.
export default function RoutineScreen({ navigation, route }: any) {
  const r = routineById(route.params?.id);
  const { children, addTasks } = useStore();
  const items = useMemo(() => (r ? routineTasks(r) : []), [r]);
  const [rows, setRows] = useState<Row[]>(() => items.map((t) => ({ on: true, title: t.title, time: t.time })));
  const [kids, setKids] = useState<string[]>(() => children.map((c) => c.id));
  // Hızlı atama: üç seçenek; gün gün seçim yok, eklendikten sonra görev düzenlemesinden değişir (kullanıcı kararı 27 Ekim 2026)
  const [when, setWhen] = useState<'weekdays' | 'weekend' | 'daily'>(r?.repeat === 'daily' ? 'daily' : 'weekdays');
  const [timed, setTimed] = useState(true);
  // Takvimde ileri bir gün seçiliyken açıldıysa rutin o günden başlar; geçmiş gün seçiliyse bugünden
  const from: string | undefined = route.params?.date;
  const start = from && from > todayISO() ? from : undefined;
  const once = useOnce();
  const [busy, setBusy] = useState(false);
  const live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  // Çocuğa bildirim ayarları: saat sessiz saatlere denk gelirse adımın altında uyarı (ortak akislar.md "Çocuğa hatırlatma")
  const [push, setPush] = useState<Record<string, ChildPush>>({});
  useEffect(() => {
    let live = true;
    // Çocuk çocuk: birinin ayarı okunamazsa ötekilerin uyarısı yine görünür
    children.forEach((c) => fetchChildPush(c.id).then((v) => { if (live) setPush((p) => ({ ...p, [c.id]: v })); }).catch(() => {}));
    return () => { live = false; };
  }, [children]);
  if (!r) return null;
  const quietFor = (time: string, days?: number[]) => {
    const weekday = days?.length ? days.some((d) => d <= 5) : when !== 'weekend';
    return quietConflicts(time, children.filter((c) => kids.includes(c.id)).map((c) => ({ name: c.name, push: push[c.id] })), weekday);
  };

  const set = (i: number, patch: Partial<Row>) => setRows((p) => p.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const shifted = (min: number) => shiftTimes(rows.map((x) => x.time), min);
  const shiftAll = (min: number) => { const t = shifted(min); if (t) setRows((p) => p.map((x, i) => ({ ...x, time: t[i] }))); };
  const toggleKid = (id: string) => setKids((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const count = rows.filter((x, i) => x.on && x.title.trim() && items[i]).length;

  // Kimlikler ekran boyunca aynı: yanıt kaybolunca yeniden Ekle rutini çoğaltmaz
  const newIds = useRef(new Map<string, string>());
  const newId = (key: string) => { const m = newIds.current; if (!m.has(key)) m.set(key, uuid()); return m.get(key)!; };
  const add = () => {
    if (!kids.length) return Alert.alert('En az bir çocuk seç');
    if (!count) return Alert.alert('En az bir adım seç');
    tap();
    // Görevler rutinine bağlanır (ortak akislar.md 5.4 v2 adım 6): onay ve coin yine görev görev
    const routineId = newId('rutin');
    let pos = 0;
    const ids: string[] = [];
    const list = items.flatMap((t, i) => {
      const row = rows[i];
      if (!row.on || !row.title.trim()) return [];
      const kind: RepeatKind = r.repeat === 'weekly' || when !== 'daily' ? 'weekly' : 'daily';
      ids.push(newId(String(i)));
      return [{
        title: row.title.trim(), emoji: t.emoji, skill: t.skill, description: '',
        assignments: kids.map((childId) => ({ childId, difficulty: t.difficulty, coins: t.coins })),
        startDate: start ?? todayISO(), recurring: true, repeatKind: kind,
        repeatDays: r.repeat === 'weekly' ? t.days ?? [] : when === 'weekdays' ? WEEKDAYS : when === 'weekend' ? WEEKEND : [],
        reminder: timed ? row.time : undefined, dayPart: taskDayPartOf(row.time), requiresReview: true,
        routine: { id: routineId, title: r.title, icon: r.icon, position: pos++ },
      }];
    });
    track('routine.add', { id: r.id, n: list.length, kids: kids.length, timed });
    // Yazılınca kapanır; yazılamazsa uyarı çıkar, seçimler ekranda kalır
    once('ekle', async () => {
      setBusy(true);
      const ok = await addTasks(list, undefined, { stay: true, ids });
      if (!live.current) return;
      setBusy(false);
      if (ok) navigation.popToTop();
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.top}>
        <IconButton name="chevron-back" label="Geri" onPress={() => navigation.goBack()} />
        <Text style={styles.topTitle}>Hazır rutin</Text>
        <IconButton name="close" label="Kapat" onPress={() => navigation.popToTop()} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 140, gap: 16 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" automaticallyAdjustKeyboardInsets>
        <View style={[styles.hero, { backgroundColor: colors.card }]}>
          <Ionicons name={r.icon} size={30} color={colors.ink} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{r.title}</Text>
            <Text style={styles.cap}>{r.subtitle} · {items.length} adım</Text>
          </View>
          <Info title="Hazır rutin" text="Rutin, birkaç adımı tek seferde ekler. İstemediğin adımın işaretini kaldır, adını ya da saatini değiştir. Her adım ayrı kaydedilir; sonra Rutinler'den tek tek düzenleyebilir ya da silebilirsin." />
        </View>

        <View style={{ gap: 8 }}>
          <Text style={styles.h}>Kimin için?</Text>
          {children.length === 0 ? (
            <Text style={styles.cap}>Önce Aile sekmesinden bir çocuk ekle.</Text>
          ) : (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {children.map((c) => {
                const on = kids.includes(c.id);
                return (
                  <Pressable key={c.id} onPress={() => { tick(); toggleKid(c.id); }} style={[styles.kid, on && styles.kidOn]} accessibilityRole="checkbox" {...stateProps({ checked: on })}>
                    <Avatar id={c.avatar} size={26} />
                    <Text style={{ fontSize: 14, fontWeight: '600', color: on ? colors.onSel : colors.text }}>{c.name}</Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>

        {r.repeat !== 'weekly' && (
          <View style={{ gap: 8 }}>
            <Text style={styles.h}>Hangi günler?</Text>
            <Segmented options={[{ id: 'weekdays', label: 'Hafta içi' }, { id: 'weekend', label: 'Hafta sonu' }, { id: 'daily', label: 'Her gün' }]} value={when} onChange={setWhen} />
          </View>
        )}

        {!!start && <Text style={{ fontSize: 13, color: colors.muted }}>Rutin {formatTR(start)} gününden başlar.</Text>}

        <View style={styles.timed}>
          <View style={styles.timedRow}>
            <Text style={[styles.h, { flex: 1 }]}>Saatleri ekle</Text>
            <Info title="Saatler" text="Her rutin için günde tek hatırlatma gider. Yaptığı adım hatırlatılmaz. Saatinden önce yaparsa küçük bir ek ödül alır. Çocuğa bildirim açık olmalı." />
            <Toggle label="Saatleri ekle" value={timed} onChange={setTimed} />
          </View>
          {timed && (
            <View style={styles.shiftRow}>
              <ShiftTimes label="Bütün saatleri kaydır" can={(min) => !!shifted(min)} onShift={shiftAll} />
            </View>
          )}
        </View>

        <View style={{ gap: 8 }}>
          {items.map((t, i) => {
            const row = rows[i];
            return (
              <View key={t.id} style={[styles.item, !row.on && { opacity: 0.5 }]}>
                <Pressable onPress={() => { tick(); set(i, { on: !row.on }); }} hitSlop={8} accessibilityRole="checkbox" {...stateProps({ checked: row.on })}
                  accessibilityLabel={row.title} style={[styles.check, row.on && styles.checkOn]}>
                  {row.on && <Ionicons name="checkmark" size={14} color={colors.onSel} />}
                </Pressable>
                <View style={{ flex: 1 }}>
                  {/* Uzun ad alt satıra geçer: rutin tek bakışta okunur */}
                  <TextInput value={row.title} onChangeText={(v) => set(i, { title: v.replace(/\n/g, ' ').slice(0, 80) })} editable={row.on}
                    multiline scrollEnabled={false} submitBehavior="blurAndSubmit" returnKeyType="done"
                    style={styles.itemTitle} accessibilityLabel="Adım adı" />
                  {t.days && <Text style={styles.cap}>{t.days.map((d) => DAY_SHORT[d - 1]).join(', ')}</Text>}
                  {timed && row.on && (() => {
                    const names = quietFor(row.time, t.days);
                    return names.length ? (
                      <Text style={styles.quiet}>Sessiz saatlere denk geliyor ({names.join(', ')}): hatırlatma gitmez.</Text>
                    ) : null;
                  })()}
                </View>
                {timed && <TimePill value={row.time} onChange={(v) => set(i, { time: v })} />}
              </View>
            );
          })}
        </View>
      </ScrollView>
      <View style={styles.bottom}>
        <Pressable needsOffscreenAlphaCompositing onPress={add} disabled={busy} {...stateProps({ disabled: busy })} style={[styles.cta, (busy || !count || !kids.length) && { opacity: 0.5 }]} accessibilityRole="button">
          <Text style={styles.ctaText}>{busy ? 'Ekleniyor…' : `Rutini ekle · ${count} adım`}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const toDate = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); const d = new Date(); d.setHours(h, m, 0, 0); return d; };
const fmt = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

// Satır içi saat: iOS'ta küçük yerel seçici, Android'de sistem penceresi; web önizlemede yalnız gösterilir
function TimePill({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  if (Platform.OS === 'web') {
    return <DateField mode="time" compact placeholder="Saat" value={value} onChange={(v) => v && onChange(v)} />;
  }
  if (Platform.OS === 'ios') {
    return <DateTimePicker value={toDate(value)} mode="time" display="compact" locale="tr-TR" themeVariant="light"
      onChange={(_, d) => d && onChange(fmt(d))} />;
  }
  return (
    <>
      <Pressable onPress={() => setOpen(true)} style={styles.pill} accessibilityRole="button" accessibilityLabel={`Saat ${value}`}>
        <Ionicons name="time-outline" size={13} color={colors.ink} />
        <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text }}>{value}</Text>
      </Pressable>
      {open && Platform.OS === 'android' && (
        <DateTimePicker value={toDate(value)} mode="time" is24Hour
          onChange={(e, d) => { setOpen(false); if (e.type === 'set' && d) onChange(fmt(d)); }} />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 18, paddingBottom: 6 },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: radius.lg, padding: 16, ...glass.cardEdge },
  title: { fontSize: 18, fontWeight: '800', color: colors.text },
  cap: { fontSize: 12, color: colors.muted },
  quiet: { fontSize: 12, color: colors.amber, marginTop: 2 },
  h: { fontSize: 14, fontWeight: '700', color: colors.text },
  kid: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 4, paddingRight: 12, height: 36, borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1, borderColor: 'transparent' },
  kidOn: { backgroundColor: colors.sel },
  timed: { backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 14, ...glass.card },
  timedRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10 },
  shiftRow: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  item: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: 12, paddingVertical: 10, ...glass.card },
  check: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
  checkOn: { backgroundColor: colors.sel, borderColor: colors.sel },
  itemTitle: { fontSize: 15, lineHeight: 20, fontWeight: '600', color: colors.text, padding: 0, paddingTop: 0, letterSpacing: 0, textAlignVertical: 'top' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.inset, borderRadius: radius.pill, paddingHorizontal: 10, height: 30 },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: PAGE_BOTTOM, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 28 },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
});
