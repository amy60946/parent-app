import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import Info from './Info';
import CodeEntry, { CodeResult, CODE_SOURCE } from './CodeEntry';
import { track } from '../lib/track';
import { useModalOpen } from '../lib/modal';
import { Modal } from './KeyboardSpace';

// Kayıttan hemen sonra tek ekran: "Kodun var mı?" (Life360 düzeni; kullanıcı kararı 26 Ekim 2026, "B").
// Uzman kodu → davet ekranı, eşin kodu → aileye katılım, kod yok → ilk kullanım rehberi.
export default function CodeStep({ visible, onResult, onSkip }: {
  visible: boolean; onResult: (r: CodeResult) => void; onSkip: () => void;
}) {
  const [busy, setBusy] = useState(false);
  useModalOpen(visible); // açıkken modal ekran açılamaz (lib/modal whenNoModal)
  return (
    <Modal visible={visible} animationType="fade" onRequestClose={() => { if (!busy) onSkip(); }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.body}>
            <View style={styles.icon}><Ionicons name="key-outline" size={30} color={colors.ink} /></View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={styles.title} accessibilityRole="header">Kodun var mı?</Text>
              <Info title="Hangi kod?" text={'Uzmanın Leikki Uzman\'dan ya da eşin Leikki\'den 6 haneli bir kod gönderdiyse buraya yaz. Uygulama kodun kimden geldiğini kendisi anlar:\n\n• Uzman kodu: uzmanın davet ekranı açılır, onaylarsan çocuğunun rutinleri onunla paylaşılır.\n• Eşinin kodu: aynı aileye katılırsın, çocuklar ve rutinler ortak olur.' + '\n\nKodun yoksa devam et; sonra Aile › Hesap › Kod gir bölümünden de yazabilirsin.'} />
            </View>
            <Text style={styles.sub}>{CODE_SOURCE}</Text>
            <View style={{ alignSelf: 'stretch', marginTop: 8, gap: 10 }}>
              <CodeEntry onResult={onResult} onBusy={setBusy} />
              {/* Kodu olmayan çoğunluk: düğme Devam'ın hemen altında (kullanıcı geri bildirimi 27 Ekim 2026) */}
              <Pressable needsOffscreenAlphaCompositing disabled={busy} onPress={() => { track('code.skip'); onSkip(); }} style={[styles.skip, busy && { opacity: 0.5 }]} accessibilityRole="button">
                <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text }}>Kodum yok, devam</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, gap: 8 },
  icon: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text },
  sub: { fontSize: 15, color: colors.muted, textAlign: 'center' },
  skip: { height: 52, borderRadius: radius.pill, backgroundColor: colors.inset, alignItems: 'center', justifyContent: 'center' },
});
