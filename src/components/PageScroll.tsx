// Sayfanın kaydırma alanı (react-native'in ScrollView / FlatList'i yerine). İki sorunu çözer (28 Aralık 2026, Moyo Mercek'in iPad denemesi):
// 1) Sayfa ortada en çok 720 noktalık sütunda durur (Column); kaydırma alanı da o kadar dar olunca iPad'de ve geniş tarayıcıda
//    yandaki boşluktan sürüklemek / tekerlek sayfayı kaydırmıyordu. Alan kenarlara taşar, içerik aynı yerde kalır (payı dolgu verir).
// 2) resetKey: aynı kaydırma alanında adım ya da sekme değişince sayfa baştan başlar.
// Yatay şeritler ve iç içe alanlar olduğu gibi kalır; uygulama içi pencerede (Modal) kenar payı yoktur.
import React, { createContext, forwardRef, useContext, useEffect, useImperativeHandle, useRef } from 'react';
import { FlatList as RNFlatList, ScrollView as RNScrollView, StyleSheet, type FlatListProps, type ScrollViewProps, type StyleProp, type ViewStyle } from 'react-native';

export const Gutter = createContext(0);

const num = (...v: unknown[]) => { const x = v.find((y) => y !== undefined); return typeof x === 'number' ? x : 0; };
export function widen(gutter: number, style: StyleProp<ViewStyle>, content: StyleProp<ViewStyle>) {
  if (!gutter) return { style, contentContainerStyle: content };
  const c = StyleSheet.flatten(content) ?? {};
  return {
    style: [style, { marginHorizontal: -gutter }] as StyleProp<ViewStyle>,
    contentContainerStyle: [content, {
      paddingLeft: num(c.paddingLeft, c.paddingHorizontal, c.padding) + gutter,
      paddingRight: num(c.paddingRight, c.paddingHorizontal, c.padding) + gutter,
    }] as StyleProp<ViewStyle>,
  };
}

// Kendi listesini kullanan ekranlar için (sürüklenen liste, Animated.FlatList)
export const usePageScroll = (style: StyleProp<ViewStyle>, content: StyleProp<ViewStyle>) => widen(useContext(Gutter), style, content);

type Reset = { resetKey?: string | number };
type Instance = NonNullable<React.RefObject<React.ComponentRef<typeof RNScrollView>>['current']>;
export type ScrollView = Instance;
export const ScrollView = forwardRef<ScrollView, ScrollViewProps & Reset>(function PageScrollView({ resetKey, style, contentContainerStyle, children, ...props }, ref) {
  const outer = useContext(Gutter); const gutter = props.horizontal ? 0 : outer;
  const own = useRef<ScrollView>(null); const first = useRef(true);
  useImperativeHandle(ref, () => own.current as ScrollView);
  useEffect(() => { if (first.current) { first.current = false; return; } own.current?.scrollTo({ y: 0, animated: false }); }, [resetKey]);
  return (
    <RNScrollView ref={own} {...props} {...widen(gutter, style, contentContainerStyle)}>
      <Gutter.Provider value={0}>{children}</Gutter.Provider>
    </RNScrollView>
  );
});

export type FlatList<T = any> = RNFlatList<T>;
export const FlatList = forwardRef(function PageFlatList<T>({ style, contentContainerStyle, ...props }: FlatListProps<T>, ref: React.ForwardedRef<RNFlatList<T>>) {
  const outer = useContext(Gutter);
  return <RNFlatList ref={ref} {...props} {...widen(props.horizontal ? 0 : outer, style, contentContainerStyle)} />;
}) as <T>(props: FlatListProps<T> & { ref?: React.Ref<RNFlatList<T>> }) => React.ReactElement;
