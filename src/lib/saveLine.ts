// Arka arkaya değişen ayarlar sırayla kaydedilir: geciken yanıt ya da hata, sonraki seçimin üstüne yazmaz.
// Hata olursa sunucunun son onayladığı hâle dönülür. Saf; testi tests/saveLine.test.mjs.
export function createSaveLine<T>(show: (x: T) => void, failed: () => void) {
  let seq = 0;
  let saved: T | null = null;
  let line: Promise<unknown> = Promise.resolve();
  return {
    loaded: (x: T | null) => { saved = x; },
    save: (send: () => Promise<T>, done?: () => void) => {
      const n = ++seq;
      const run = line.then(async () => {
        try { saved = await send(); done?.(); } catch { failed(); }
        if (n === seq && saved !== null) show(saved);
      });
      line = run;
      return run;
    },
  };
}
