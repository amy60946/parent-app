import React, { useEffect, useMemo, useRef } from 'react';
import { Alert } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';
import ChartFrame, { ChartData, READY } from '../components/ChartFrame';
import { PAGE } from '../chart/page';
import { STYLE } from '../chart/style';

// Telefon ve tablet: düzenleyici uygulama içi sayfada çalışır. Sayfa ağa çıkmaz (CSP), başka adrese gitmez;
// yalnız hazır PDF'i verir. PDF önbellekte durur, ekran kapanınca silinir.
function Editor({ data }: { data: ChartData }) {
  const busy = useRef(false);
  const file = useRef<File | null>(null);
  const drop = () => { try { if (file.current?.exists) file.current.delete(); } catch { /* önbelleği sistem de boşaltır */ } file.current = null; };
  useEffect(() => drop, []);
  const html = useMemo(() => {
    const json = JSON.stringify({ ...data, hazir: READY }).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ');
    return PAGE.replace('__STIL__', () => `${STYLE} body { margin: 0; padding: 4px 16px calc(32px + env(safe-area-inset-bottom, 0px)); background: transparent; -webkit-text-size-adjust: 100%; }`).replace('__VERI__', () => json);
  }, [data]);
  const onMessage = async (e: WebViewMessageEvent) => {
    if (busy.current) return;
    busy.current = true;
    try {
      const m = JSON.parse(e.nativeEvent.data) as { is: 'yazdir' | 'paylas'; pdf: string };
      drop();
      const f = new File(Paths.cache, 'moyo-rutin-cizelgesi.pdf'); // dosya adında çocuğun adı yok
      if (f.exists) f.delete();
      f.create(); f.write(m.pdf, { encoding: 'base64' });
      file.current = f;
      if (m.is === 'yazdir') {
        // iOS'ta yazıcı penceresini kapatmak da hata döndürür; vazgeçmek uyarı göstermez
        await Print.printAsync({ uri: f.uri }).catch((err) => { if (!/did not complete|cancel/i.test(String(err?.message))) throw err; });
      } else {
        await Sharing.shareAsync(f.uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: 'Rutin çizelgesi' });
      }
    } catch {
      Alert.alert('Çizelge açılamadı', 'Biraz sonra yeniden dene. Yazdırma olmazsa “PDF paylaş” ile kaydedip yazdırabilirsin.');
    } finally {
      busy.current = false;
    }
  };
  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:*']}
      onShouldStartLoadWithRequest={(r) => r.url.startsWith('about:')}
      onMessage={onMessage}
      style={{ flex: 1, backgroundColor: 'transparent' }}
      setSupportMultipleWindows={false}
      allowsLinkPreview={false}
      dataDetectorTypes="none"
      hideKeyboardAccessoryView={false}
      incognito
    />
  );
}

export default function RoutineChartScreen(props: any) {
  return <ChartFrame {...props}>{(data: ChartData) => <Editor data={data} />}</ChartFrame>;
}
