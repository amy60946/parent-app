import React, { useRef, useState } from 'react';
import { View, Text, Pressable, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { stateProps } from '../lib/a11y';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, glass } from '../theme';
import { useStore } from '../store';
import { DECIDED, Suggestion, decideSuggestion, linkSuggestionTask, pendingIds, suggestionsDecided } from '../lib/clinic';
import { suggestionTask } from './SuggestionCard';
import { WEEKDAYS } from '../data/routines';
import { track } from '../lib/track';
import { errorText } from '../lib/errors';
import { tick, tap } from '../lib/haptics';

// Günlük rutin paketi (kullanıcı kararı B, 28 Ekim 2026; ortak akislar.md 5.4 v2 adım 5–6): uzmanın aynı rutinle önerdiği
// görevler tek kart. "Hepsini ekle" ya da "Düzenle" (görev çıkar, tekrarı değiştir) → seçilenler ayrı görev olur ve rutinine
// bağlanır; çıkarılanlar reddedilir. Onay ve coin görev görev kalır. "Şimdilik değil" paketin hepsini kapatır.
type Repeat = 'as' | 'weekdays' | 'daily';
const REPEATS: { id: Repeat; label: string }[] = [{ id: 'as', label: 'Önerildiği gibi' }, { id: 'weekdays', label: 'Hafta içi' }, { id: 'daily', label: 'Her gün' }];
const DAY = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

function repeatText(s: Suggestion) {
  if (!s.recurring) return 'Bir kez';
  if (s.repeatKind === 'daily') return 'Her gün';
  const d = [...s.repeatDays].sort((a, b) => a - b);
  if (s.repeatKind === 'weekly' && d.join() === WEEKDAYS.join()) return 'Hafta içi';
  if (s.repeatKind === 'weekly' && d.length === 7) return 'Her gün';
  return s.repeatKind === 'weekly' ? d.map((x) => DAY[x - 1]).filter(Boolean).join(', ') : 'Ayın belirli günleri';
}

export default function RoutinePackCard({ items, childName, onDecided, highlight }: {
  items: Suggestion[]; childName: string; onDecided: (ids: string[]) => void;
  highlight?: boolean; // bildirimden bu pakete gelindi (ortak akislar.md 7.1)
}) {
  const { addTasks, tasks, refresh } = useStore();
  const list = [...items].sort((a, b) => (a.routine?.position ?? 0) - (b.routine?.position ?? 0));
  const r = list[0].routine!;
  const [edit, setEdit] = useState(false);
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(list.map((s) => [s.id, true])));
  const [repeat, setRepeat] = useState<Repeat>('as');
  const [busy, setBusy] = useState(false);
  // Adımlar yazıldıktan sonra seçim sabittir: tekrar denemede yalnız kalan bağlantı ve kararlar gönderilir (eklenen adım "eklenmedi" sayılmaz)
  // Adımın kimliği önerinin kimliğidir (SuggestionCard ile aynı): ekran kapanıp açılsa da hangilerinin eklendiği bilinir
  const written = list.filter((s) => tasks.some((t) => t.id === s.id));
  const added = written.length ? written : null;
  const times = list.map((s) => s.reminder).filter(Boolean).sort() as string[];
  const span = times.length ? (times[0] === times[times.length - 1] ? times[0] : `${times[0]}–${times[times.length - 1]}`) : '';
  const kept = added ? added : edit ? list.filter((s) => on[s.id]) : list;
  const override = !edit || repeat === 'as' ? undefined
    : repeat === 'daily' ? { recurring: true, repeatKind: 'daily' as const, repeatDays: [] }
    : { recurring: true, repeatKind: 'weekly' as const, repeatDays: WEEKDAYS };

  const add = async () => {
    if (!kept.length) return Alert.alert('En az bir adım seç');
    tap();
    setBusy(true);
    try {
      const dropped = list.filter((s) => !kept.includes(s));
      // Önce adımlar yazılır, sonra öneriler kapanır (SuggestionCard ile aynı sıra)
      // Yarıda kalan iletimde yalnız kalanlar gönderilir; hiç eklenmemişken biri yanıtlanmışsa öteki ebeveyn yanıtlamıştır
      const open = await pendingIds(list.map((s) => s.id));
      if (!open.size || (!added && open.size < list.length)) {
        Alert.alert(DECIDED.title, DECIDED.body); refresh();
        return onDecided(list.filter((s) => !open.has(s.id)).map((s) => s.id));
      }
      if (!added) {
        if (!(await addTasks(kept.map((s) => suggestionTask(s, override)), undefined, { ids: kept.map((s) => s.id) }))) return;
        setEdit(false);
      }
      await Promise.all(kept.filter((s) => open.has(s.id)).map((s) => linkSuggestionTask(s.id, s.id)));
      await Promise.all(list.filter((s) => open.has(s.id)).map((s) => decideSuggestion(s.id, kept.includes(s))));
      suggestionsDecided(); // paketin bütün kararları bitti: uzmana tek bildirim
      track('routine.pack_accept', { n: kept.length, dropped: dropped.length, repeat });
      onDecided(list.map((s) => s.id));
      Alert.alert('Rutin eklendi', `${r.title}: ${kept.length} adım ${childName} için Rutinler'de. Her adım ayrı onaylanır.`);
    } catch (e) {
      Alert.alert('Kaydedilemedi', errorText(e));
    } finally {
      setBusy(false);
    }
  };
  const declineAll = () => Alert.alert(`${r.title} eklenmesin mi?`, 'Rutindeki adımların hepsi kapanır; uzmanın görür.', [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Şimdilik değil', onPress: async () => {
      setBusy(true);
      try {
        await Promise.all(list.map((s) => decideSuggestion(s.id, false)));
        suggestionsDecided();
        track('routine.pack_decline', { n: list.length });
        onDecided(list.map((s) => s.id));
      } catch (e) { Alert.alert('Kaydedilemedi', errorText(e)); } finally { setBusy(false); }
    } },
  ]);

  return (
    <View style={[styles.card, highlight && styles.hl]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={styles.icon}><Ionicons name={(r.icon as keyof typeof Ionicons.glyphMap) || 'repeat-outline'} size={20} color={colors.ink} /></View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={styles.h}>{r.title}</Text>
          <Text style={styles.cap}>{[childName, `${list.length} adım`, span, repeatText(list[0])].filter(Boolean).join(' · ')}</Text>
        </View>
      </View>

      <View style={{ gap: 2 }}>
        {list.map((s) => (
          <Pressable key={s.id} disabled={!edit} onPress={() => { tick(); setOn((p) => ({ ...p, [s.id]: !p[s.id] })); }} style={styles.row}
            accessibilityRole={edit ? 'checkbox' : undefined} {...stateProps(edit ? { checked: !!on[s.id] } : undefined)}>
            {edit && <Ionicons name={on[s.id] ? 'checkbox' : 'square-outline'} size={20} color={on[s.id] ? colors.sel : colors.muted} />}
            <Text style={{ fontSize: 18 }}>{s.emoji}</Text>
            <Text style={[styles.item, edit && !on[s.id] && { color: colors.faint, textDecorationLine: 'line-through' }]} numberOfLines={1}>{s.title}</Text>
            {!!s.reminder && <Text style={styles.cap}>{s.reminder}</Text>}
          </Pressable>
        ))}
      </View>

      {edit && (
        <View style={{ gap: 6 }}>
          <Text style={styles.cap}>Tekrar</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {REPEATS.map((x) => (
              <Pressable key={x.id} onPress={() => { if (repeat !== x.id) tick(); setRepeat(x.id); }} style={[styles.chip, repeat === x.id && styles.chipOn]} accessibilityRole="button" {...stateProps({ selected: repeat === x.id })}>
                <Text style={[styles.chipText, repeat === x.id && { color: colors.onSel }]}>{x.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      {busy ? <ActivityIndicator color={colors.ink} style={{ marginVertical: 8 }} /> : edit ? (
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Pressable style={[styles.ghost, { flex: 1 }]} onPress={() => { setEdit(false); setRepeat('as'); setOn(Object.fromEntries(list.map((s) => [s.id, true]))); }} accessibilityRole="button">
            <Text style={styles.ghostText}>Vazgeç</Text>
          </Pressable>
          <Pressable needsOffscreenAlphaCompositing style={[styles.cta, { flex: 1.4 }, !kept.length && { opacity: 0.45 }]} onPress={add} accessibilityRole="button">
            <Text style={styles.ctaText}>{kept.length} adımı ekle</Text>
          </Pressable>
        </View>
      ) : added ? (
        <View style={{ gap: 8 }}>
          <Text style={styles.cap}>Adımlar Rutinler'e eklendi ama uzmanına henüz iletilemedi.</Text>
          <Pressable style={styles.cta} onPress={add} accessibilityRole="button"><Text style={styles.ctaText}>Yeniden ilet</Text></Pressable>
        </View>
      ) : (
        <View style={{ gap: 8 }}>
          <Pressable style={styles.cta} onPress={add} accessibilityRole="button"><Text style={styles.ctaText}>Hepsini ekle</Text></Pressable>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Pressable style={[styles.ghost, { flex: 1 }]} onPress={declineAll} accessibilityRole="button"><Text style={styles.ghostText}>Şimdilik değil</Text></Pressable>
            <Pressable style={[styles.ghost, { flex: 1 }]} onPress={() => setEdit(true)} accessibilityRole="button"><Text style={styles.ghostText}>Düzenle</Text></Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14, backgroundColor: colors.card, borderRadius: radius.md, padding: 16, ...glass.card },
  hl: { borderWidth: 2, borderColor: colors.gold },
  icon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  h: { fontSize: 16, fontWeight: '700', color: colors.text },
  cap: { fontSize: 12, color: colors.muted },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
  item: { flex: 1, fontSize: 14, color: colors.text },
  chip: { paddingHorizontal: 12, height: 32, borderRadius: 16, borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: colors.sel },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.text },
  cta: { height: 48, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
  ghost: { height: 48, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
  ghostText: { color: colors.text, fontWeight: '600' },
});
