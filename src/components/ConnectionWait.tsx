import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, pageBg } from '../theme';
import { useAuth } from '../lib/auth';
import LoadFailed from './LoadFailed';

/** Açılışta internet yok: hesap duruyor, giriş istenmez. Bağlantı gelince ekran kendiliğinden kapanır (auth.tsx `offline`). */
export default function ConnectionWait({ onRetry }: { onRetry?: () => void }) {
  const { retryOpen, reopening } = useAuth();
  const { top, bottom } = useSafeAreaInsets();
  return (
    <View style={[{ flex: 1, justifyContent: 'center', paddingTop: top, paddingBottom: bottom }, pageBg]}>
      <StatusBar style="dark" />
      {reopening
        ? <ActivityIndicator color={colors.muted} accessibilityLabel="Bağlanılıyor" />
        : <LoadFailed onRetry={onRetry ?? retryOpen} text="Şu an bağlanılamıyor. İnternet bağlantını kontrol et. Bağlantı gelince hesabın kendiliğinden açılır." />}
    </View>
  );
}
