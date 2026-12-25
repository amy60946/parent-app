import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme';
import { screenError } from '../lib/appErrors';

// Bir ekran çizilirken hata verirse yalnız o ekran durur: uygulama kapanmaz, web'de sayfa bembeyaz kalmaz, öteki sekmeler
// çalışır. "Yeniden dene" ekranı baştan kurar. Hata geliştirici günlüğüne yazılır; `app_errors` bayrağı açıksa
// kimliksiz ve iletisiz olarak kendi hata kaydımıza da gider (src/lib/appErrors.ts).
type Props = { children: React.ReactNode; name?: string }; // name: rota adı
export default class ScreenGuard extends React.Component<Props, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown, info: React.ErrorInfo) { console.error('[ekran]', error); screenError(error, info.componentStack, this.props.name); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <View style={s.wrap}>
        <Text style={s.title} accessibilityRole="header">Bu ekran açılamadı</Text>
        <Text style={s.text}>Kayıtların duruyor. Yeniden dene; yine açılmazsa uygulamayı kapatıp aç.</Text>
        <Pressable style={s.button} accessibilityRole="button" onPress={() => this.setState({ failed: false })}>
          <Text style={s.buttonText}>Yeniden dene</Text>
        </Pressable>
      </View>
    );
  }
}

const s = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12, backgroundColor: colors.card },
  title: { fontSize: 20, fontWeight: '700', color: colors.text, textAlign: 'center' },
  text: { fontSize: 15, lineHeight: 22, color: colors.muted, textAlign: 'center', maxWidth: 360 },
  button: { marginTop: 8, minHeight: 48, paddingHorizontal: 28, borderRadius: radius.md, backgroundColor: colors.cta, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: 16, fontWeight: '700', color: colors.onCta },
});
