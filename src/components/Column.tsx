import React, { useState } from 'react';
import { Platform, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors, pageBg } from '../theme';
import ScreenGuard from './ScreenGuard';
import { Gutter } from './PageScroll';

// iPad ve geniş ekran (kullanıcı isteği 3 Kasım 2026): ekran içeriği ortada en çok COLUMN nokta genişlikte bir sütunda;
// telefonda etkisiz (ekran zaten dar). Ağaç her genişlikte aynı kalır: iPad döndürülünce ekran yeniden kurulmaz, durum kaybolmaz.
// Ana sayfa yatay iPad'de iki sütun kullanır (WIDE_COLUMN). Arka plan, ekranın kendi zemin rengiyle aynı.
export const COLUMN = 720;
export const WIDE_COLUMN = 1100;

export default function Column({ children, max = COLUMN, card }: { children: React.ReactNode; max?: number; card?: boolean }) {
  const { width: win } = useWindowDimensions();
  const [own, setOwn] = useState<number | null>(null); // pencere olarak açılan ekran iPad'de uygulama penceresinden dardır
  const gutter = Math.max(0, Math.floor(((own ?? win) - max) / 2));
  return (
    <View onLayout={(e) => setOwn(e.nativeEvent.layout.width)} style={[{ flex: 1, alignItems: 'center' }, card ? { backgroundColor: colors.card } : pageBg]}>
      <View style={{ flex: 1, width: '100%', maxWidth: max }}><Gutter.Provider value={gutter}>{children}</Gutter.Provider></View>
    </View>
  );
}

// Gezinme düzeni (screenLayout): ekran adına göre sütun genişliği ve zemin; FULL ekranlar tam genişlik (kendi düzenleri var)
const FULL = new Set(['Tabs', 'Welcome']); // Tabs: sekme çubuğu tam genişlik, sekmeler kendi sütununda
const WIDE = new Set(['Ben', 'RoutineChart']);
const CARD = new Set(['Chat']); // beyaz zeminli ekran: sütunun iki yanı da beyaz
// iOS'ta pencere olarak açılan ekran (presentation) kendi güvenli alanını ölçer: ölçmezse üst boşluk 0 kalıyor, içerik saatin
// ve çentiğin altına giriyordu (Cihaz kurulumu; 27 Aralık 2026, iPhone 17)
export function columnLayout({ route, options, children }: { route: { name: string }; options?: object; children: React.ReactElement }) {
  const guard = <ScreenGuard name={route.name}>{children}</ScreenGuard>; // ekran hata verirse yalnız o ekran durur
  const screen = Platform.OS === 'ios' && (options as { presentation?: string } | undefined)?.presentation ? <SafeAreaProvider>{guard}</SafeAreaProvider> : guard;
  if (FULL.has(route.name)) return screen;
  return <Column max={WIDE.has(route.name) ? WIDE_COLUMN : COLUMN} card={CARD.has(route.name)}>{screen}</Column>;
}
