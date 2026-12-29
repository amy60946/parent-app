import React, { useState } from 'react';
import { Platform, StyleProp, View, ViewStyle } from 'react-native';

// Yan yana iki tarih / saat alanı. iPhone'da çark alanın içinde açılır; dar sütuna sığmadığı için açıkken alanlar
// alt alta ve tam genişlikte durur (Android'de sistem penceresi, web'de tarayıcının seçicisi: düzen değişmez).
type Field = (onOpenChange: (open: boolean) => void) => React.ReactNode;

export default function FieldPair({ first, second, firstStyle = { flex: 1 }, secondStyle = { flex: 1 }, gap = 8, children }: {
  first: Field; second: Field; firstStyle?: ViewStyle; secondStyle?: ViewStyle; gap?: number;
  children?: React.ReactNode; // satırın sonundaki düğme; çark açıkken görünmez
}) {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const stacked = Platform.OS === 'ios' && (a || b);
  const row: StyleProp<ViewStyle> = stacked ? { gap } : { flexDirection: 'row', alignItems: 'center', gap };
  return (
    <View style={row}>
      <View style={stacked ? undefined : firstStyle}>{first(setA)}</View>
      <View style={stacked ? undefined : secondStyle}>{second(setB)}</View>
      {!stacked && children}
    </View>
  );
}
