import React from 'react';
import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { ScrollView } from './PageScroll';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, shadow } from '../theme';
import { IconButton } from './ui';
import { useKeyboardHeight } from '../lib/useKeyboardHeight';
import { useModalOpen } from '../lib/modal';
import { Modal, useAndroidKeyboard } from './KeyboardSpace';

// Alttan açılan sayfa. Klavye açılınca sayfa klavyenin üstüne çıkar ve içerik
// kaydırılabilir kalır; yazılan alan her zaman görünür.
export default function Sheet({ visible, title, onClose, children, header, footer }: {
  visible: boolean; title: string; onClose: () => void; children: React.ReactNode; header?: React.ReactNode;
  footer?: React.ReactNode; // kaydırılan içeriğin altında sabit (ör. karar düğmeleri)
}) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const kb = useKeyboardHeight();
  const android = useAndroidKeyboard();
  const maxScroll = Math.max(160, height - (kb || android) - insets.top - (footer ? 270 : 190));

  useModalOpen(visible); // açıkken modal ekran açılamaz (lib/modal whenNoModal)
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1 }}>
        {/* Karartma bütün ekranı kaplar: iPad'de sayfa en çok 640 nokta olduğundan iki yanı karartılmadan kalıyordu
            (21 Kasım 2026, mağaza görselleri denetiminde görüldü). Üstteki boşluk dokunuşu arkadaki karartmaya bırakır. */}
        <Pressable accessibilityRole="button" style={[StyleSheet.absoluteFill, { backgroundColor: colors.scrim }]} onPress={onClose} accessibilityLabel="Kapat" />
        <View style={{ flex: 1 }} pointerEvents="none" />
        <View style={[styles.sheet, { paddingBottom: kb ? kb + 12 : Math.max(insets.bottom, 20) + 14 }]}>
          <View style={styles.head}>
            <Text style={styles.title}>{title}</Text>
            <IconButton name="close" label="Kapat" onPress={onClose} style={{ backgroundColor: colors.inset }} />
          </View>
          {header}
          <ScrollView
            style={{ maxHeight: maxScroll }}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
            contentContainerStyle={{ paddingTop: header ? 16 : 0, gap: 14 }}
          >
            {children}
          </ScrollView>
          {footer}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  // iPad'de ortada en çok 640 nokta (telefonda tam genişlik)
  sheet: { width: '100%', maxWidth: 640, alignSelf: 'center', backgroundColor: colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, ...shadow.sheet },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
});
