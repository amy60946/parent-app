import React, { useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, radius, shadow } from '../theme';
import { Tip } from '../data/rewardTips';
import { afterModal, useModalOpen } from '../lib/modal';
import { Modal } from './KeyboardSpace';

const KEY = (k: string) => `tip-${k}`;

// İlk kullanımda ipucu: gate(anahtar, ipucu, işlem) ipucu daha önce görüldüyse işlemi hemen yapar;
// görülmediyse ipucunu gösterir, "Anladım" denince bir daha göstermez ve işleme devam eder.
// Kapatılırsa (geri tuşu / dışına dokunma) işlem yapılmaz, ipucu sonra yine çıkar.
export function useFirstTip() {
  const [tip, setTip] = useState<Tip | null>(null);
  useModalOpen(!!tip); // açıkken modal ekran açılamaz (lib/modal whenNoModal)
  const pending = useRef<{ key: string; run: () => void } | null>(null);

  const gate = async (key: string, t: Tip, run: () => void) => {
    let seen = false;
    try { seen = !!(await AsyncStorage.getItem(KEY(key))); } catch {}
    if (seen) return run();
    pending.current = { key, run };
    setTip(t);
  };

  const accept = () => {
    const p = pending.current;
    pending.current = null;
    setTip(null);
    if (!p) return;
    AsyncStorage.setItem(KEY(p.key), '1').catch(() => {});
    afterModal(p.run); // işlem çoğu kez bir sayfa açar: ipucu penceresi kapanınca
  };
  const dismiss = () => { pending.current = null; setTip(null); };

  const element = (
    <Modal visible={!!tip} transparent animationType="fade" onRequestClose={dismiss}>
      <View style={styles.backdrop}>
        <Pressable accessibilityRole="button" style={StyleSheet.absoluteFill} onPress={dismiss} accessibilityLabel="Kapat" />
        {tip && (
          <View style={styles.card} accessibilityRole="alert">
            <View style={styles.icon}><Ionicons name={tip.icon} size={24} color={colors.amber} /></View>
            <Text style={styles.title}>{tip.title}</Text>
            <View style={{ gap: 8 }}>
              {tip.lines.map((l) => (
                <View key={l} style={{ flexDirection: 'row', gap: 8 }}>
                  <View style={styles.dot} />
                  <Text style={styles.line}>{l}</Text>
                </View>
              ))}
            </View>
            <Pressable accessibilityRole="button" style={styles.cta} onPress={accept}><Text style={styles.ctaText}>{tip.ok}</Text></Pressable>
          </View>
        )}
      </View>
    </Modal>
  );
  return { gate, element };
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: colors.scrim, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 420, backgroundColor: colors.card, borderRadius: radius.lg, padding: 22, gap: 14, ...shadow.float },
  icon: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.amberBg, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 19, fontWeight: '800', color: colors.text },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.gold, marginTop: 8 },
  line: { flex: 1, fontSize: 15, lineHeight: 21, color: colors.text },
  cta: { height: 52, borderRadius: radius.pill, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  ctaText: { color: colors.onCta, fontSize: 15, fontWeight: '700' },
});
