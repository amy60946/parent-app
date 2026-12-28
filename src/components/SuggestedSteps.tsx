import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, glass, radius } from '../theme';
import { useStore } from '../store';
import { templates } from '../data/templates';
import { suggestAgeBand } from '../data/ageBands';
import type { TemplateAge } from '../data/templates';
import { suggestSteps, type CatalogStep, type RecommendInput } from '../lib/recommendCore';
import { stateProps } from '../lib/a11y';
import { tick } from '../lib/haptics';

const CATALOG: CatalogStep[] = templates.map((t) => ({ id: t.id, title: t.title, ages: t.ages ?? [] }));

// "Nazlı için öneriler": en çok üç adım, her birinin altında tek satır neden. Dokunmak yalnız seçer; ekleme listedeki gibi "Devam" ile.
export default function SuggestedSteps({ inputs, picked, onToggle }: {
  inputs: Record<string, RecommendInput>; picked: string[]; onToggle: (id: string) => void;
}) {
  const { children, tasks } = useStore();
  const [childId, setChildId] = useState<string | null>(null);
  const lists = children.flatMap((c) => {
    if (!inputs[c.id]) return [];
    const existing = tasks.filter((t) => t.assignments.some((a) => a.childId === c.id)).map((t) => t.title);
    const steps = suggestSteps(inputs[c.id], (c.ageBand ?? suggestAgeBand(c.birthday)) as TemplateAge, CATALOG, existing);
    return steps.length ? [{ child: c, steps }] : [];
  });
  const current = lists.find((l) => l.child.id === childId) ?? lists[0];
  if (!current) return null;
  return (
    <View style={{ marginTop: 16, paddingHorizontal: 20 }}>
      <Text style={styles.section}>{current.child.name} için öneriler</Text>
      {lists.length > 1 && (
        <View style={styles.chips}>
          {lists.map(({ child }) => {
            const on = child.id === current.child.id;
            return (
              <Pressable key={child.id} accessibilityRole="button" {...stateProps({ selected: on })} hitSlop={4}
                onPress={() => { if (!on) { tick(); setChildId(child.id); } }} style={[styles.chip, on && { backgroundColor: colors.sel }]}>
                <Text numberOfLines={1} style={{ fontSize: 14, fontWeight: '600', color: on ? colors.onSel : colors.text }}>{child.name}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
      <View style={styles.card}>
        {current.steps.map((s, i) => {
          const on = picked.includes(s.id);
          const title = CATALOG.find((c) => c.id === s.id)!.title;
          return (
            <Pressable key={s.id} accessibilityRole="button" {...stateProps({ selected: on })} accessibilityLabel={`${title}. ${s.why}`}
              onPress={() => { tick(); onToggle(s.id); }} style={[styles.row, i > 0 && styles.line]}>
              <View style={[styles.radio, on && { backgroundColor: colors.sel, borderColor: colors.sel }]}>
                {on && <Ionicons name="checkmark" size={14} color={colors.onSel} />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>{title}</Text>
                <Text style={{ fontSize: 13, color: colors.muted, marginTop: 2 }}>{s.why}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 13, fontWeight: '700', color: colors.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  chip: { height: 36, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.inset, maxWidth: 180 },
  card: { marginTop: 8, borderRadius: radius.md, backgroundColor: colors.card, ...glass.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12, minHeight: 56 },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: colors.faint, alignItems: 'center', justifyContent: 'center' },
});
