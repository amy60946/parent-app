import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors, radius } from '../theme';

/** İlk okuma başarısız: boş liste ya da bitmeyen bekleme göstergesi yerine açık söz ve yeniden deneme. */
export default function LoadFailed({ onRetry, text = 'Bilgiler yüklenemedi. İnternet bağlantını kontrol edip yeniden dene.' }: { onRetry: () => void; text?: string }) {
  return (
    <View style={{ alignItems: 'center', gap: 12, paddingVertical: 32, paddingHorizontal: 20 }}>
      <Text style={{ fontSize: 14, lineHeight: 20, color: colors.muted, textAlign: 'center' }}>{text}</Text>
      <Pressable onPress={onRetry} accessibilityRole="button" style={{ minHeight: 44, paddingHorizontal: 20, borderRadius: radius.pill, backgroundColor: colors.inset, justifyContent: 'center' }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text }}>Tekrar dene</Text>
      </Pressable>
    </View>
  );
}
