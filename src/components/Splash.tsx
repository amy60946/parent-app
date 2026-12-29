import React, { useEffect, useRef } from 'react';
import { View, Text, Image, Animated, Easing, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../theme';
import { useReduceMotion } from '../lib/motion';

// Açılış ekranı (kullanıcı isteği 28 Ekim 2026: "bizim görsellerimizle, ParentApp olduğu için çocukça olmasın"; görünen ad 9 Kasım 2026'dan beri Moyo):
// yerel açılış görseliyle birebir aynı yerleşim (marka laciverti #16113A zemin, "leikki" sözcük logosu (28 Aralık 2026); assets/splash-icon.png,
// app.json imageWidth 260; 13 Kasım 2026'dan beri brand/app_assets.py üretir), geçiş fark edilmesin diye. Yükleme sürerken altta kısa bir söz ve ince ilerleme çizgisi belirir.
const SIZE = 260;
const BRAND_BG = '#16113A'; // app.json splash backgroundColor ile aynı (brand/tokens.css --moyo-lacivert)

export default function Splash() {
  const fade = useRef(new Animated.Value(0)).current;
  const line = useRef(new Animated.Value(0)).current;
  const reduce = useReduceMotion(); // "Hareketi azalt" açıksa yazı hemen görünür, çizgi akmaz
  useEffect(() => {
    if (reduce) { fade.setValue(1); return; }
    const f = Animated.timing(fade, { toValue: 1, duration: 500, delay: 350, easing: Easing.out(Easing.cubic), useNativeDriver: true });
    const l = Animated.loop(Animated.timing(line, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }));
    f.start(); l.start();
    return () => { f.stop(); l.stop(); };
  }, [fade, line, reduce]);
  return (
    <View style={styles.root} accessibilityLabel="Leikki açılıyor">
      <StatusBar style="light" />
      <Image source={require('../../assets/splash-icon.png')} style={{ width: SIZE, height: SIZE }} resizeMode="contain" accessibilityIgnoresInvertColors />
      <Animated.View style={[styles.foot, { opacity: fade }]}>
        <View style={styles.track}>
          <Animated.View style={[styles.bar, { transform: [{ translateX: line.interpolate({ inputRange: [0, 1], outputRange: [-48, 120] }) }] }]} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BRAND_BG, alignItems: 'center', justifyContent: 'center' },
  foot: { position: 'absolute', bottom: 72, alignItems: 'center', gap: 18 },
  track: { width: 120, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden' },
  bar: { width: 48, height: 3, borderRadius: 2, backgroundColor: colors.gold },
});
