import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Directory, File, Paths } from 'expo-file-system';
import { todayISO } from '../dates';
import { PrintDoc, pdfName, reportPage } from './reportHtml';

// Telefon ve tablet: rapor cihazda A4 PDF olur, yazıcıya ya da paylaşma penceresine gider (rutin çizelgesiyle aynı yol).
// PDF önbellekte kendi klasöründedir. iOS'ta iş bitince silinir; Android penceresi dosyayı sonradan okur, orada bir saatten
// eskiler sonraki kullanımda silinir. Web karşılığı reportPrint.web.ts.
export const CAN_SHARE = true;
const HOUR = 3600000;
const folder = () => new Directory(Paths.cache, 'rapor');
export function cleanReports() {
  try {
    const d = folder();
    if (d.exists) d.list().forEach((f) => { if (Platform.OS === 'ios' || Date.now() - (Number(f.name) || 0) > HOUR) f.delete(); });
  } catch { /* önbelleği sistem de boşaltır */ }
}

export async function printReport(doc: PrintDoc, how: 'print' | 'share') {
  cleanReports();
  const ios = Platform.OS === 'ios';
  const m = 40; // 14 mm
  const made = await Print.printToFileAsync({
    html: reportPage(doc, ios ? 0.75 : 1, !ios), width: 595, height: 842, textZoom: 100,
    ...(ios ? { margins: { top: m, bottom: m, left: m, right: m } } : {}),
  });
  const tmp = new File(made.uri);
  try {
    const d = new Directory(folder(), String(Date.now()));
    d.create({ intermediates: true, idempotent: true });
    const f = new File(d, `${pdfName(todayISO())}.pdf`);
    await tmp.copy(f);
    if (how === 'share') await Sharing.shareAsync(f.uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: 'Rapor' });
    // iOS'ta yazıcı penceresini kapatmak da hata döndürür; vazgeçmek uyarı göstermez
    else await Print.printAsync({ uri: f.uri }).catch((e) => { if (!/did not complete|cancel/i.test(String(e?.message))) throw e; });
  } finally {
    try { if (tmp.exists) tmp.delete(); } catch { /* önbellek */ }
    if (ios) cleanReports();
  }
}
