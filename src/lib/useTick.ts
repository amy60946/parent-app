import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/** Verilen anlardan sıradaki gelince ekranı yeniler (ör. teklifin süresi doldu); uygulama öne gelince de bakılır. */
export function useTick(times: number[]) {
  const [, set] = useState(0);
  const next = Math.min(...times.filter((t) => t > Date.now()));
  useEffect(() => {
    if (!Number.isFinite(next)) return;
    const tick = () => set((n) => n + 1);
    const t = setTimeout(tick, Math.min(next - Date.now() + 50, 2 ** 31 - 1));
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') tick(); });
    return () => { clearTimeout(t); sub.remove(); };
  }, [next]);
}
