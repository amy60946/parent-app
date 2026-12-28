import { Platform, Share } from 'react-native';
import * as IntentLauncher from 'expo-intent-launcher';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';

// Randevuyu takvime ekle. iOS: .ics dosyası paylaşım sayfasıyla açılır (Takvim'e ekle / dosyayı kaydet). Web sürümü:
// calendarFile.web.ts (indirir). Android'de takvim uygulamaları paylaşım listesinde çıkmaz; takvimin "yeni etkinlik" ekranı
// bilgiler dolu açılır (Android "Common intents: Calendar"; takvim izni gerekmez, kaydı kullanıcı onaylar). Takvim
// uygulaması yoksa dosya paylaşılır (Share({ url }) Android'de dosya göndermez, expo-sharing gerekir).
type CalendarEvent = { title: string; description: string; location: string; start: Date; end: Date };

export async function shareCalendarFile(name: string, ics: string, event: CalendarEvent) {
  if (Platform.OS === 'android') {
    try {
      await IntentLauncher.startActivityAsync('android.intent.action.INSERT', {
        data: 'content://com.android.calendar/events',
        extra: {
          title: event.title, description: event.description, eventLocation: event.location,
          beginTime: event.start.getTime(), endTime: event.end.getTime(),
        },
      });
      return;
    } catch { /* takvim uygulaması yok */ }
  }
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
