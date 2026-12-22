import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleProp, ViewStyle } from 'react-native';
import { MOTION, useReduceMotion, useReduceMotionState } from '../lib/motion';

// Satır ilk görününce aşağıdan hafifçe gelir (yalnız ilk kez; liste yenilenince yeniden oynamaz).
export function EnterRow({ index = 0, children, style }: { index?: number; children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotionState(); // null: ayar henüz okunmadı
  const v = useRef(new Animated.Value(0)).current;
  const started = useRef(false);
  useEffect(() => {
    if (reduce === null || started.current) return;
    started.current = true;
    if (reduce) { v.setValue(1); return; }
    Animated.timing(v, {
      toValue: 1, duration: MOTION.enter, delay: Math.min(index, MOTION.staggerMax) * MOTION.stagger,
      easing: Easing.out(Easing.cubic), useNativeDriver: true,
    }).start();
  }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  const anim = reduce === false || (reduce === null && !started.current) ? { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] } : null;
  return <Animated.View style={[style, anim]}>{children}</Animated.View>;
}

// Saydamlık değişimi anında değil yumuşak (ör. onaylanan satırın soluklaşması). Dokunuşu etkilemez.
export function FadeTo({ value, children, style }: { value: number; children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotion();
  const v = useRef(new Animated.Value(value)).current;
  useEffect(() => {
    if (reduce) { v.setValue(value); return; }
    Animated.timing(v, { toValue: value, duration: MOTION.fade, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  }, [value, reduce, v]);
  return <Animated.View style={[style, { opacity: v }]}>{children}</Animated.View>;
}

// Yeni beliren küçük işaret yayla yerine oturur (ör. "Onaylandı" ✓).
export function PopIn({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const reduce = useReduceMotionState();
  const v = useRef(new Animated.Value(reduce === false ? 0 : 1)).current;
  const started = useRef(false);
  useEffect(() => {
    if (reduce === null || started.current) return;
    started.current = true;
    if (reduce) { v.setValue(1); return; }
    v.setValue(0);
    Animated.spring(v, { toValue: 1, friction: 6, tension: 160, useNativeDriver: true }).start();
  }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Animated.View style={[style, { opacity: v.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] }), transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }]}>
      {children}
    </Animated.View>
  );
}
