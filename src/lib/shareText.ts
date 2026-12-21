import { Alert, Platform, Share } from 'react-native';
import { errorText } from './errors';

export async function shareMessage(message: string) {
  try {
    if (Platform.OS !== 'web') {
      await Share.share({ message });
      return;
    }
    if (navigator.share) {
      await navigator.share({ text: message });
      return;
    }
    await navigator.clipboard.writeText(message);
    Alert.alert('Kopyalandı');
  } catch (e) {
    if ((e as { name?: string } | null)?.name === 'AbortError') return;
    Alert.alert('Paylaşılamadı', errorText(e, 'Biraz sonra tekrar dene.'));
  }
}
