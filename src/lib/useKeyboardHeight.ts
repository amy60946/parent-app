import { useEffect, useState } from 'react';
import { Keyboard, KeyboardEvent, Platform, useWindowDimensions } from 'react-native';

// iOS'ta açık klavyenin yüksekliği (kapalıyken 0). Android'de ekranı components/KeyboardSpace
// kısalttığı için orada her zaman 0 döner.
export function useKeyboardHeight() {
  const { height: windowHeight } = useWindowDimensions();
  const [frame, setFrame] = useState<KeyboardEvent['endCoordinates'] | null>(null);
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    const update = (e: KeyboardEvent) => setFrame(e.endCoordinates);
    const show = Keyboard.addListener('keyboardWillShow', update);
    const change = Keyboard.addListener('keyboardWillChangeFrame', update);
    const hide = Keyboard.addListener('keyboardWillHide', () => setFrame(null));
    return () => { show.remove(); change.remove(); hide.remove(); };
  }, []);
  if (!frame) return 0;
  if (Platform.OS !== 'ios' || !Platform.isPad) return frame.height;
  // Alt kenara ulaşmayan yüzen klavye için boşluk bırakma.
  if (frame.screenY + frame.height < windowHeight) return 0;
  return Math.max(0, windowHeight - frame.screenY);
}
