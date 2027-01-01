import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Platform, StyleSheet } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Directory, File, Paths } from 'expo-file-system';
import ChartFrame, { ChartData, READY } from '../components/ChartFrame';
import { PAGE } from '../chart/page';
import { STYLE } from '../chart/style';
import { colors } from '../theme';

// Telefon ve tablet: düzenleyici uygulama içi sayfada çalışır. Sayfa ağa çıkmaz (CSP), başka adrese gitmez;
// yalnız hazır PDF'i verir. PDF önbellekte kendi klasöründedir. iOS'ta iş bitince silinir; Android yazdırma / paylaşma
// penceresi dosyayı sonradan okur, bu yüzden orada her PDF ayrı klasördedir (adı oluşturulma anı) ve bir saatten eskiler sonraki açılışta silinir.
const HOUR = 3600000;
const folder = () => new Directory(Paths.cache, 'rutin-cizelgesi');
function clean() {
  try {
    const d = folder();
    if (d.exists) d.list().forEach((f) => { if (Platform.OS === 'ios' || Date.now() - (Number(f.name) || 0) > HOUR) f.delete(); });
  } catch { /* önbelleği sistem de boşaltır */ }
}

function Editor({ data }: { data: ChartData }) {
  const busy = useRef(false);
  const [deneme, setDeneme] = useState(0); // sistem sayfayı bellekten atarsa ekran boş kalmasın: yeniden kurulur
  useEffect(clean, []);
  const html = useMemo(() => {
    const json = JSON.stringify({ ...data, hazir: READY }).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ');
    return PAGE.replace('__STIL__', () => `${STYLE} body { margin: 0; padding: 4px 16px calc(32px + env(safe-area-inset-bottom, 0px)); background: transparent; -webkit-text-size-adjust: 100%; }`).replace('__VERI__', () => json);
  }, [data]);
  const onMessage = async (e: WebViewMessageEvent) => {
    if (busy.current) return;
    busy.current = true;
    try {
      const m = JSON.parse(e.nativeEvent.data) as { is: 'yazdir' | 'paylas'; pdf: string };
      clean();
      const d = new Directory(folder(), String(Date.now()));
      d.create({ intermediates: true, idempotent: true });
      const f = new File(d, 'leikki-rutin-cizelgesi.pdf'); // dosya adında çocuğun adı yok
      f.create(); f.write(m.pdf, { encoding: 'base64' });
      if (m.is === 'yazdir') {
        // iOS'ta yazıcı penceresini kapatmak da hata döndürür; vazgeçmek uyarı göstermez
        await Print.printAsync({ uri: f.uri }).catch((err) => { if (!/did not complete|cancel/i.test(String(err?.message))) throw err; });
      } else {
        await Sharing.shareAsync(f.uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: 'Rutin çizelgesi' });
      }
    } catch {
      Alert.alert('Çizelge açılamadı', 'Biraz sonra yeniden dene. Yazdırma olmazsa “PDF kaydet” ile kaydedip yazdırabilirsin.');
    } finally {
      if (Platform.OS === 'ios') clean();
      busy.current = false;
    }
  };
  return (
    <WebView
      key={deneme}
      onContentProcessDidTerminate={() => setDeneme((n) => n + 1)}
      onRenderProcessGone={() => setDeneme((n) => n + 1)}
      source={{ html }}
      originWhitelist={['about:*']}
      onShouldStartLoadWithRequest={(r) => r.url.startsWith('about:')}
      onMessage={onMessage}
      style={{ flex: 1, backgroundColor: 'transparent' }}
      startInLoadingState
      renderLoading={() => <ActivityIndicator style={StyleSheet.absoluteFill} color={colors.muted} accessibilityLabel="Çizelge hazırlanıyor" />}
      setSupportMultipleWindows={false}
      allowsLinkPreview={false}
      dataDetectorTypes={['none']} // dizi olmalı: düz yazı Android'de uygulamayı kapatıyor
      hideKeyboardAccessoryView={false}
      incognito={Platform.OS === 'ios'} // Android'de bütün WebView çerezlerini siler
    />
  );
}

export default function RoutineChartScreen(props: any) {
  return <ChartFrame {...props}>{(data: ChartData) => <Editor data={data} />}</ChartFrame>;
}
