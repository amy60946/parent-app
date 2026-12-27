import React, { useRef, useState } from 'react';
import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { colors, radius, difficultyMeta, glass } from '../theme';
import { useStore, Task } from '../store';
import { formatTR, todayISO } from '../dates';
import { DECIDED, Suggestion, decideSuggestion, linkSuggestionTask, pendingIds, suggestionsDecided } from '../lib/clinic';
import { errorText } from '../lib/errors';
import { Pearl } from './ui';
import { tap } from '../lib/haptics';

// Kabul edilen öneri → görev: alanlar birebir taşınır, başlangıç yoksa ya da geçmişse bugün (akislar.md 5.4, 3a).
// Rutin paketindeyse görev rutinine bağlanır (5.4 v2 adım 6); override: paket düzenlemesinde seçilen tekrar.
export function suggestionTask(s: Suggestion, override?: Pick<Suggestion, 'recurring' | 'repeatKind' | 'repeatDays'>): Omit<Task, 'id' | 'sortOrder'> {
  const start = s.startDate && s.startDate > todayISO() ? s.startDate : todayISO();
  const rep = override ?? s;
  return {
    title: s.title, emoji: s.emoji, skill: s.skill, description: s.description,
    assignments: [{ childId: s.childId, difficulty: s.difficulty, coins: s.coins ?? difficultyMeta[s.difficulty].coins }],
    startDate: start, recurring: rep.recurring, repeatKind: rep.repeatKind, repeatDays: rep.repeatDays,
    endDate: s.endDate && s.endDate >= start ? s.endDate : undefined, reminder: s.reminder, requiresReview: s.requiresReview,
    routine: s.routine ? { id: s.routine.group, title: s.routine.title, icon: s.routine.icon, position: s.routine.position } : undefined,
  };
}

// Uzmanın tek görev önerisi: "Görevlere ekle" ya da "Şimdilik değil" (öneriyi kapatır; uzman görür).
export default function SuggestionCard({ s, childName, onDecided }: { s: Suggestion; childName: string; onDecided: (id: string) => void }) {
  const { addTasks, tasks, refresh } = useStore();
  const [busy, setBusy] = useState(false);
  // Adım yazıldı ama karar uzmana gitmedi: yalnız yeniden iletme kalır (eklenen adım "eklenmedi" sayılamaz)
  // Adımın kimliği önerinin kimliğidir: ekran kapanıp açılsa da eklendiği bilinir, yeniden denemede ya da iki ebeveyn birden kabul edince çoğalmaz
  const added = tasks.some((t) => t.id === s.id);
  const decide = async (accept: boolean) => {
    setBusy(true);
    try {
      const task = suggestionTask(s);
      const start = task.startDate;
      // Önce adım yazılır, sonra öneri "kabul edildi" olur: yazılamayan adım uzmana eklenmiş görünmesin. İkinci denemede adım yinelenmez.
      if (!(await pendingIds([s.id])).size) { Alert.alert(DECIDED.title, DECIDED.body); refresh(); onDecided(s.id); return; }
      if (accept && !added && !(await addTasks([task], undefined, { ids: [s.id] }))) return;
      if (accept) await linkSuggestionTask(s.id, s.id);
      await decideSuggestion(s.id, accept);
      suggestionsDecided();
      onDecided(s.id);
      if (accept) Alert.alert('Adım eklendi', `"${s.title}" ${start === todayISO() ? 'bugünden' : formatTR(start) + ' tarihinden'} itibaren ${childName} için Rutinler'de.`);
    } catch (e) {
      Alert.alert('Kaydedilemedi', errorText(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <View style={styles.card}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Text style={{ fontSize: 24 }}>{s.emoji}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.h}>{s.title}</Text>
          {/* "coin" yazılmaz: sayı + inci simgesi (ortak ekonomi.md §0) */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }} accessible
            accessibilityLabel={`${childName}, ${difficultyMeta[s.difficulty].label}, ${s.coins ?? difficultyMeta[s.difficulty].coins} tane inci`}>
            <Text style={styles.cap}>{childName} · {difficultyMeta[s.difficulty].label} · {s.coins ?? difficultyMeta[s.difficulty].coins}</Text>
            <Pearl />
          </View>
        </View>
      </View>
      <Text style={styles.cap}>{scheduleText(s)}</Text>
      {!!s.description && <Text style={styles.body}>{s.description}</Text>}
      {!!s.note && <Text style={[styles.body, { fontStyle: 'italic' }]}>Uzmanın notu: {s.note}</Text>}
      {added && !busy && <Text style={styles.cap}>Adım Rutinler'e eklendi ama uzmanına henüz iletilemedi.</Text>}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {!added && (
          <Pressable style={[styles.ghost, { flex: 1 }]} disabled={busy} onPress={() => decide(false)} accessibilityRole="button">
            <Text style={{ color: colors.text, fontWeight: '600' }}>Şimdilik değil</Text>
          </Pressable>
        )}
        <Pressable needsOffscreenAlphaCompositing style={[styles.cta, { flex: 1 }, busy && { opacity: 0.6 }]} disabled={busy} onPress={() => { tap(); decide(true); }} accessibilityRole="button">
          <Text style={styles.ctaText}>{!added ? 'Rutinlere ekle' : 'Yeniden ilet'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

// "Pzt, Çar, Cum · 18:00'de hatırlat · 30 Kasım'a kadar · İnceleme gerekli"
const weekDays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
export function scheduleText(s: Suggestion) {
  const when = !s.recurring ? 'Bir kez'
    : s.repeatKind === 'weekly' && s.repeatDays.length ? [...s.repeatDays].sort((a, b) => a - b).map((d) => weekDays[d - 1]).filter(Boolean).join(', ')
    : s.repeatKind === 'monthly' && s.repeatDays.length ? `Her ay ${[...s.repeatDays].sort((a, b) => a - b).join(', ')}. gün`
    : 'Her gün';
  return [
    when,
    s.startDate && s.startDate > todayISO() ? `${formatTR(s.startDate)} başlar` : '',
    s.endDate ? `${formatTR(s.endDate)} tarihine kadar` : '',
    s.reminder ? `${s.reminder} hatırlatma` : '',
    s.requiresReview ? 'Onayınla tamamlanır' : 'Onaysız tamamlanır',
  ].filter(Boolean).join(' · ');
}

const styles = StyleSheet.create({
  card: { gap: 12, backgroundColor: colors.card, borderRadius: radius.md, padding: 16, ...glass.card },
  h: { fontSize: 15, fontWeight: '600', color: colors.text },
  cap: { fontSize: 12, color: colors.muted },
  body: { fontSize: 13, color: colors.text, lineHeight: 19 },
  cta: { height: 48, borderRadius: radius.pill, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: colors.onInk, fontSize: 15, fontWeight: '700' },
  ghost: { height: 48, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
});
