import { Platform, Share } from 'react-native';
import * as IntentLauncher from 'expo-intent-launcher';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';

// .ics dosyasını paylaşım sayfasıyla aç (iOS: Takvim'e ekle / dosyayı kaydet). Web sürümü: calendarFile.web.ts (indirir).
// Android'de takvim uygulamaları paylaşım listesinde çıkmaz, dosyayı "görüntüle" isteğiyle açar: önce o denenir, takvim
// uygulaması yoksa dosya paylaşılır (Share({ url }) Android'de dosya göndermez, expo-sharing gerekir).
const READ = 1; // FLAG_GRANT_READ_URI_PERMISSION: açan uygulama yalnız bu dosyayı okuyabilir
export async function shareCalendarFile(name: string, ics: string) {
  const f = new File(Paths.cache, name);
  if (f.exists) f.delete();
  f.create();
  f.write(ics);
  if (Platform.OS === 'android') {
    try {
      await IntentLauncher.startActivityAsync('android.intent.action.VIEW', { data: f.contentUri, type: 'text/calendar', flags: READ });
      return;
    } catch { /* takvim uygulaması yok */ }
    if (!(await Sharing.isAvailableAsync())) throw new Error('Bu cihazda paylaşım kullanılamıyor.');
    await Sharing.shareAsync(f.uri, { mimeType: 'text/calendar', dialogTitle: 'Takvime ekle' });
    return;
  }
  await Share.share({ url: f.uri, title: 'Takvime ekle' });
}
