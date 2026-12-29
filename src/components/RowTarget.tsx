import React from 'react';
import { AccessibilityState, Pressable, StyleSheet } from 'react-native';
import { stateProps } from '../lib/a11y';

// İçinde ayrı bir düğme ya da bağlantı olan basılabilir satır. iPhone ve iPad'de ekran okuyucu, erişilebilir bir kutunun içindeki
// düğmeleri hiç göremez. Bu yüzden satırın kendisi `{...rowProps}` ile atlanır, ilk çocuğu bu görünmez hedeftir: satırın adını ve
// işini o söyler, içteki düğmeler ayrı okunur. Dokunma davranışı ve görünüş değişmez. Denetim: tests/a11y.test.mjs.
export const rowProps = { accessible: false, tabIndex: -1 } as const;
export default function RowTarget({ onPress, label, role = 'button', state }: { onPress: () => void; label: string; role?: 'button' | 'checkbox'; state?: AccessibilityState }) {
  return <Pressable style={StyleSheet.absoluteFill} onPress={onPress} accessibilityRole={role} accessibilityLabel={label} {...stateProps(state)} />;
}
