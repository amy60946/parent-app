import { useCallback, useRef } from 'react';

// Aynı işlem sürerken ikinci dokunuş yok sayılır (25 Aralık 2026 taraması): bağlantı yavaşken Kaydet'e iki kez basınca aynı
// çocuk, ödül ya da rutin iki kez ekleniyordu. `busy` durumu yetmez: düğme ancak yeniden çizilince kapanır.
export function createOnce() {
  const running = new Set<string>();
  return async <T,>(key: string, fn: () => Promise<T> | T): Promise<T | undefined> => {
    if (running.has(key)) return undefined;
    running.add(key);
    try { return await fn(); } finally { running.delete(key); }
  };
}

export function useOnce() {
  const ref = useRef<ReturnType<typeof createOnce>>(undefined);
  ref.current ??= createOnce();
  return useCallback(<T,>(key: string, fn: () => Promise<T> | T) => ref.current!(key, fn), []);
}

// Ekranı kapatan işlem (ekle ve kapan): kapanma hareketi sürerken gelen ikinci dokunuş yeniden eklemesin
export function useOneShot() {
  const fired = useRef(false);
  return useCallback((fn: () => void) => { if (fired.current) return; fired.current = true; fn(); }, []);
}
