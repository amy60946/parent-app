import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { stateProps } from '../lib/a11y';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, Difficulty, difficultyMeta, glass } from '../theme';
import { findAvatar } from '../data/avatars';
import { isPhoto, usePhotoUrl } from '../lib/avatarPhoto';
import { tick } from '../lib/haptics';

export function Avatar({ id, size = 44, ring = false }: { id: string; size?: number; ring?: boolean }) {
  const a = findAvatar(id);
  const photo = usePhotoUrl(id);
  if (isPhoto(id)) {
    return (
      <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: colors.inset,
        borderWidth: ring ? 2 : 0, borderColor: colors.sel }}>
        {photo ? <Image source={{ uri: photo }} style={{ width: '100%', height: '100%' }} resizeMode="cover" /> : null}
      </View>
    );
  }
  return (
    <View
      style={{
        width: size, height: size, borderRadius: size / 2, backgroundColor: colors.inset,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: ring ? 2 : 0, borderColor: colors.sel,
      }}
    >
      {a.image && a.full ? (
        <Image source={a.image} style={{ width: '100%', height: '100%', borderRadius: size / 2 }} resizeMode="cover" />
      ) : a.image ? (
        <Image source={a.image} style={{ width: size * 0.8, height: size * 0.8 }} resizeMode="contain" />
      ) : (
        <Text style={{ fontSize: size * 0.5 }}>{a.emoji}</Text>
      )}
    </View>
  );
}

export function IconButton({
  name, onPress, size = 20, style, color = colors.ink, label,
}: {
  name: keyof typeof Ionicons.glyphMap; onPress?: () => void; size?: number;
  style?: ViewStyle; color?: string; label: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      style={[{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' }, style]}
    >
      <Ionicons name={name} size={size} color={color} />
    </Pressable>
  );
}

// İnci simgesi (ortak ekonomi.md §0): açık krem-beyaz, parlak yuvarlak. Sarı / altın kullanılmaz (o Güneş Taşı'nın).
// Ekranda "coin" yazılmaz: sayaçta yalnız sayı + bu simge. Kenar, sarı "Orta" rozetinde de seçilsin diye koyu tutuldu.
export function Pearl({ size = 9 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#FFFDF8', borderWidth: 1, borderColor: '#9C917B' }}
      accessibilityElementsHidden importantForAccessibility="no">
      <View style={{ position: 'absolute', top: size * 0.12, left: size * 0.16, width: size * 0.3, height: size * 0.3, borderRadius: size, backgroundColor: colors.card }} />
    </View>
  );
}

export function DifficultyBadge({ d, coins }: { d: Difficulty; coins: number }) {
  const c = d === 'easy' ? colors.easy : d === 'medium' ? colors.medium : colors.hard;
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]} accessible accessibilityLabel={`${difficultyMeta[d].label}, ${coins} tane inci`}>
      <Text style={{ fontSize: 11, fontWeight: '600', color: c.fg }}>
        {difficultyMeta[d].label} · {coins}
      </Text>
      <Pearl />
    </View>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Segmented<T extends string>({
  options, value, onChange,
}: { options: { id: T; label: string }[]; value: T | undefined; onChange: (v: T) => void }) {
  return (
    <View style={styles.seg}>
      {options.map((o) => (
        <Pressable accessibilityRole="button" {...stateProps({ selected: value === o.id })} key={o.id} onPress={() => { if (o.id !== value) tick(); onChange(o.id); }} style={[styles.segItem, value === o.id && styles.segActive]}>
          <Text style={{ fontSize: 13, fontWeight: value === o.id ? '700' : '500', color: value === o.id ? colors.text : colors.muted }}>
            {o.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

// label: ekran okuyucunun okuduğu ad; yanındaki yazı düğmeye bağlı olmadığı için zorunlu
export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable
      onPress={() => { tick(); onChange(!value); }}
      style={{ width: 46, height: 28, borderRadius: 14, backgroundColor: value ? colors.sel : colors.faint, padding: 3, justifyContent: 'center' }}
      accessibilityRole="switch" accessibilityLabel={label} {...stateProps({ checked: value })}
    >
      <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: value ? colors.onSel : colors.white, alignSelf: value ? 'flex-end' : 'flex-start' }} />
    </Pressable>
  );
}

export const Label = ({ children }: { children: string }) => (
  <Text style={{ fontSize: 13, fontWeight: '600', color: colors.muted, marginTop: 22, marginBottom: 10 }}>
    {children}
  </Text>
);

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.pill },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 16, ...glass.card },
  seg: { flexDirection: 'row', backgroundColor: colors.inset, borderRadius: radius.sm, padding: 3 },
  segItem: { flex: 1, alignItems: 'center', paddingVertical: 11, borderRadius: 8 },
  segActive: { backgroundColor: colors.raised },
});
