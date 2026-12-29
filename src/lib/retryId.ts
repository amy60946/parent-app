// Yeniden denenen istek (29 Aralık 2026; ortak 20261228100000 give_reward, 20261228191000 deduct_sun_stones): yanıtı yolda kaybolan istek
// aynı kimlikle yinelenir, sunucu taşı ikinci kez düşürmez. Aynı kimlik farklı tutar, not ya da kişiyle gitmemeli: anahtar hepsini içerir.
// Saf kural; testi tests/retryId.test.mjs.

/** Bu süreden sonra aynı seçim yeni bir iştir (yarın aynı ödülü bilerek yeniden vermek gibi). */
export const RETRY_MS = 10 * 60 * 1000;

export function createRetryIds(newId: () => string, now: () => number = Date.now) {
  const open = new Map<string, { id: string; at: number }>();
  return {
    /** Sonucu bilinmeyen önceki deneme varsa onun kimliği, yoksa yenisi. */
    take(key: string) {
      const old = open.get(key);
      if (old && now() - old.at < RETRY_MS) return old.id;
      const id = newId();
      open.set(key, { id, at: now() });
      return id;
    },
    /** Sunucu yanıt verdi: sonraki istek yeni iş. */
    done(key: string) { open.delete(key); },
  };
}

type Reply = { error: { code?: string | null; message: string } | null };

/** Sunucudan yanıt gelmedi mi (bağlantı koptu)? Sunucunun her yanıtında hata kodu vardır. */
export const unanswered = (e: Reply['error']) => !!e && !e.code;

/** İsteği kimliğiyle gönderir; yanıt gelmezse aynı kimlikle bir kez daha dener. Yanıt yine gelmezse kimlik sonraki deneme için durur. */
export async function sendWithId<T extends Reply>(ids: ReturnType<typeof createRetryIds>, key: string, call: (id: string) => PromiseLike<T>,
  wait: (ms: number) => Promise<unknown> = (ms) => new Promise((r) => setTimeout(r, ms))): Promise<T> {
  const id = ids.take(key);
  let r = await call(id);
  if (unanswered(r.error)) { await wait(800); r = await call(id); }
  if (!unanswered(r.error)) ids.done(key);
  return r;
}
