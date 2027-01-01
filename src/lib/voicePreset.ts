import { Platform } from 'react-native';
import { RecordingPresets, type RecordingOptions } from 'expo-audio';

// Sesli mesaj ve davranış kaydı sesi. Telefonda M4A (AAC). Web'de hazır ayar WebM üretir; iPhone'daki Moyo ve
// iPad'deki Moyo Mercek WebM çalamaz, 'mail' kovası da WebM kabul etmez. Bu yüzden web'de MP4 (AAC) kaydedilir;
// tarayıcı MP4 kaydedemiyorsa kayıt hiç başlatılmaz (webVoiceProblem).
const MP4_TYPES = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4'];

function webMp4Type(): string | null {
  const MR = (globalThis as { MediaRecorder?: { isTypeSupported?: (t: string) => boolean } }).MediaRecorder;
  if (!MR?.isTypeSupported) return null;
  return MP4_TYPES.find((t) => MR.isTypeSupported!(t)) ?? null;
}

export const VOICE_PRESET: RecordingOptions = Platform.OS === 'web'
  ? { ...RecordingPresets.HIGH_QUALITY, web: { ...RecordingPresets.HIGH_QUALITY.web, mimeType: webMp4Type() ?? 'audio/mp4' } }
  : RecordingPresets.HIGH_QUALITY;

// Web'de kayıt başlatılamıyorsa kullanıcıya gösterilecek metin; yoksa null.
export function webVoiceProblem(): string | null {
  if (Platform.OS !== 'web' || webMp4Type()) return null;
  return 'Bu tarayıcı uygulamanın çalabileceği biçimde ses kaydedemiyor. Safari ya da güncel Chrome ile dene, ya da telefondaki Leikki\'yi kullan.';
}
