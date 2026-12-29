import React from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { colors, glass, PAGE_BOTTOM } from '../theme';

/* Cam malzeme (kullanıcı kararı 8 Aralık 2026, Moyo Mercek penceresinde: G6 A "açık cam, simge + ad" ve G6.b "iPhone'da
 * gerçek cam bulanıklığı"). İki uygulamada aynı malzeme (Moyo Mercek: clinic-app/src/components/Glass.tsx; değerler eşit tutulur).
 *   - web: tarayıcının bulanıklığı (`backdrop-filter`) + yarı saydam beyaz dolgu
 *   - iOS: sistemin bulanıklığı (expo-blur → UIVisualEffectView) + üstünde ince beyaz ton. YEREL PAKET: görmek için
 *     TestFlight derlemesi gerekir.
 * 21 Aralık 2026: iOS 26 buzlu cam için köşe ışığı, iç parıltı, radyal geçiş ve yumuşak dış gölge.
 * Kullanım: yüzen yüzeyin stiline `glassSurface`, ilk çocuğu olarak `<GlassFill radius={…} />`.
 * Gölge yüzeyin kendisinde (içeriği kırpmaz), bulanıklık kendi yuvarlak katmanında kırpılır. */

const WEB = Platform.OS === 'web';
const ANDROID = Platform.OS === 'android';
const BLUR = 'blur(22px) saturate(180%)';
const EDGE = 'rgba(0,0,0,0.05)';
const SHADOW = '0 10px 30px rgba(0,0,0,0.10), 0 1px 3px rgba(0,0,0,0.05)';

export const GLASS_CAPSULE = 'rgb(118,118,128)'; // seçili sekmenin arkasındaki kapsül; saydamlığı çubuk verir (0,16)

export const glassSurface: ViewStyle = WEB
  ? ({
      backgroundColor: 'rgba(255,255,255,0.72)', borderWidth: 1, borderColor: EDGE,
      backdropFilter: BLUR, WebkitBackdropFilter: BLUR,
      ...glass.tab, boxShadow: `${glass.tab.boxShadow}, ${SHADOW}`,
    } as unknown as ViewStyle)
  : { backgroundColor: 'transparent', borderWidth: 1, borderColor: EDGE, boxShadow: SHADOW };

export function GlassFill({ radius }: { radius: number }) {
  if (WEB) return null; // web'de bulanıklık ve dolgu yüzeyin kendi stilinde
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: 'hidden' }]}>
      {ANDROID ? (
        // Android: expo-blur'un bulanıklığı deneysel ve yavaş; bulanıklık olmayınca arkadaki yazı sekme adlarına karışıyordu,
        // dolgu bu yüzden neredeyse opak
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.97)' }]} />
      ) : (
        <>
          <BlurView tint="systemUltraThinMaterialLight" intensity={80} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(255,255,255,0.38)' }]} />
        </>
      )}
      <View style={[StyleSheet.absoluteFill, { borderRadius: radius, ...glass.tab }]} />
    </View>
  );
}

/* Alt kenar zemine doğru solar: içerik çubuğun altından geçerken yazılar çubuğun ardında üst üste binmiş görünmesin.
 * Dokunuş almaz. Web'de tek degrade; iOS'ta aynı geçiş ince şeritlerle (ek paket gerekmesin). */
const STRIPS = 28;
const FULL_AT = 0.78; // yüksekliğin bu oranında zemin rengine ulaşır
const MAX = 0.9;

export function BottomFade({ height, color = PAGE_BOTTOM }: { height: number; color?: string }) {
  if (WEB) {
    return (
      <View pointerEvents="none" style={[styles.fade, { height, opacity: MAX },
        { backgroundImage: `linear-gradient(to bottom, transparent, ${color} ${FULL_AT * 100}%)` } as unknown as ViewStyle]} />
    );
  }
  // Android şeritlerin arasında ince açık çizgi bırakıyor; tek parça geçiş çizilir
  if (Platform.OS === 'android') {
    return (
      <View pointerEvents="none" style={[styles.fade, { height }]}>
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="altSolma" x1="0" y1="0" x2="0" y2="1">
              <Stop offset={0} stopColor={color} stopOpacity={0} />
              <Stop offset={FULL_AT} stopColor={color} stopOpacity={MAX} />
              <Stop offset={1} stopColor={color} stopOpacity={MAX} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#altSolma)" />
        </Svg>
      </View>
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
