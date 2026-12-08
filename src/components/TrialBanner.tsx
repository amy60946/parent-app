import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, radius } from '../theme';
import { useBilling } from '../billing';

// Görevler ve Ben ekranında üyelik durumu: yalnız ücretsiz plan bandı. Deneme sayacı yok (kullanıcı kararı 7 Aralık 2026: deneme düzeni kalktı).
// Üyelerde ve bayrak parent_paywall kapalıyken görünmez.
export default function TrialBanner({ style }: { style?: ViewStyle }) {
  const { access, paywall } = useBilling();
  const navigation = useNavigation<any>();
  if (!paywall || !access || access.state !== 'expired' || !access.enforced) return null; // Moyo ücretsiz: bant yok
  const text = 'Ücretsiz plandasın';
  return (
    <Pressable onPress={() => navigation.navigate('Paywall')} style={[styles.bar, { backgroundColor: colors.amberBg }, style]}
      accessibilityLabel={`${text}. Planları gör`}>
      <Ionicons name="lock-open-outline" size={15} color={colors.amber} />
      <Text style={styles.text}>{text}</Text>
      <Text style={styles.link}>Premium'a geç ›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 20, marginTop: 6, marginBottom: 12, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.sm, backgroundColor: colors.inset },
  text: { flex: 1, fontSize: 13, fontWeight: '600', color: colors.text },
  link: { fontSize: 13, fontWeight: '700', color: colors.link },
});
