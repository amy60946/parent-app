import React from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors } from '../theme';

/* Cam malzeme (kullanıcı kararı 8 Aralık 2026, Moyo Mercek penceresinde: G6 A "açık cam, simge + ad" ve G6.b "iPhone'da
 * gerçek cam bulanıklığı"). İki uygulamada aynı malzeme (Moyo Mercek: clinic-app/src/components/Glass.tsx; değerler eşit tutulur).
 *   - web: tarayıcının bulanıklığı (`backdrop-filter`) + yarı saydam beyaz dolgu
 *   - iOS: sistemin bulanıklığı (expo-blur → UIVisualEffectView) + üstünde ince beyaz ton. YEREL PAKET: görmek için
 *     TestFlight derlemesi gerekir.
 * 21 Aralık 2026: iOS 26 cam kenarı (tam çevre iç ışık halkası RING) ve daha yumuşak gölge; Moyo Mercek ile eşit tutulur.
 * Kullanım: yüzen yüzeyin stiline `glassSurface`, ilk çocuğu olarak `<GlassFill radius={…} />`.
 * Gölge yüzeyin kendisinde (içeriği kırpmaz), bulanıklık kendi yuvarlak katmanında kırpılır. */

const WEB = Platform.OS === 'web';
const ANDROID = Platform.OS === 'android';
const BLUR = 'blur(22px) saturate(180%)';
const EDGE = 'rgba(0,0,0,0.05)';
const SHINE = 'rgba(255,255,255,0.95)';
const RING = 'rgba(255,255,255,0.55)';
const SHADOW = '0 6px 22px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)';

export const GLASS_CAPSULE = 'rgb(118,118,128)'; // seçili sekmenin arkasındaki kapsül; saydamlığı çubuk verir (0,16)

export const glassSurface: ViewStyle = WEB
  ? ({
      backgroundColor: 'rgba(255,255,255,0.72)', borderWidth: 1, borderColor: EDGE,
      backdropFilter: BLUR, WebkitBackdropFilter: BLUR,
      boxShadow: `inset 0 0 0 1px ${RING}, inset 0 1px 0 ${SHINE}, ${SHADOW}`,
    } as unknown as ViewStyle)
  : { backgroundColor: 'transparent', borderWidth: 1, borderColor: EDGE, boxShadow: SHADOW };

export function GlassFill({ radius }: { radius: number }) {
  if (WEB) return null; // web'de bulanıklık ve dolgu yüzeyin kendi stilinde
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: 'hidden' }]}>
      {ANDROID ? (
        // Android: expo-blur'un bulanıklığı deneysel ve yavaş; aynı açık camı yarı saydam düz dolguyla çizer
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.86)' }]} />
      ) : (
        <>
          <BlurView tint="systemUltraThinMaterialLight" intensity={80} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.38)' }]} />
        </>
      )}
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius, borderWidth: 1, borderColor: RING }]} />
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius, borderTopWidth: 1, borderColor: SHINE }]} />
    </View>
  );
}

/* Alt kenar zemine doğru solar: içerik çubuğun altından geçerken yazılar çubuğun ardında üst üste binmiş görünmesin.
 * Dokunuş almaz. Web'de tek degrade; iOS'ta aynı geçiş ince şeritlerle (ek paket gerekmesin). */
const STRIPS = 28;
const FULL_AT = 0.78; // yüksekliğin bu oranında zemin rengine ulaşır
const MAX = 0.9;

export function BottomFade({ height, color = colors.bg }: { height: number; color?: string }) {
  if (WEB) {
    return (
      <View pointerEvents="none" style={[styles.fade, { height, opacity: MAX },
        { backgroundImage: `linear-gradient(to bottom, transparent, ${color} ${FULL_AT * 100}%)` } as unknown as ViewStyle]} />
    );
  }
  return (
    <View pointerEvents="none" style={[styles.fade, { height }]}>
      {Array.from({ length: STRIPS }, (_, i) => (
        <View key={i} style={{ flex: 1, backgroundColor: color, opacity: MAX * Math.min(1, (i + 0.5) / STRIPS / FULL_AT) }} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});
