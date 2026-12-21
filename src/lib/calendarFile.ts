import { Platform, Share } from 'react-native';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';

// .ics dosyasını paylaşım sayfasıyla aç (iOS: Takvim'e ekle / dosyayı kaydet). Web sürümü: calendarFile.web.ts (indirir).
// Android'de Share({ url }) dosya göndermez (yalnız iOS); expo-sharing dosyayı text/calendar olarak verir.
export async function shareCalendarFile(name: string, ics: string) {
  const f = new File(Paths.cache, name);
  if (f.exists) f.delete();
  f.create();
  f.write(ics);
  if (Platform.OS === 'android') {
    if (!(await Sharing.isAvailableAsync())) throw new Error('Bu cihazda paylaşım kullanılamıyor.');
    await Sharing.shareAsync(f.uri, { mimeType: 'text/calendar', dialogTitle: 'Takvime ekle' });
    return;
  }
  await Share.share({ url: f.uri, title: 'Takvime ekle' });
}
