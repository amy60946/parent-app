// Biriken kayıtları toplu gönderen kuyruk (React'siz; tests/outbox.test.mjs).
// Aynı anda tek gönderim; ağ yokken aralık açılır (15 sn → 5 dk), sunucunun kabul etmediği paket atılır.
export type SendResult = 'ok' | 'retry' | 'drop';
type Timer = ReturnType<typeof setTimeout>;
type Clock = { set: (fn: () => void, ms: number) => Timer; clear: (t: Timer) => void };

const WAIT = 15_000;
const MAX_WAIT = 300_000;
const BATCH = 50; // sunucu sınırı (track_events)
const KEEP = 200; // ağ yokken en çok bu kadar saklanır; en eskisi düşer
const FULL = 20; // bu kadar birikince beklemeden gönder

export function createOutbox<T>(
  send: (batch: T[]) => Promise<SendResult>,
  clock: Clock = { set: (fn, ms) => setTimeout(fn, ms), clear: (t) => clearTimeout(t) },
) {
  let queue: T[] = [];
  let timer: Timer | undefined;
  let sending = false;
  let again = false;   // gönderim sürerken istendi (uygulama arka plana geçiyor): bitince beklemeden kalanlar da gider
  let fails = 0;

  const wait = () => Math.min(MAX_WAIT, WAIT * 2 ** fails);
  const plan = () => { if (!timer && queue.length) timer = clock.set(() => { timer = undefined; flush(); }, wait()); };

  async function flush(): Promise<void> {
    if (sending) { again = true; return; }
    if (timer) { clock.clear(timer); timer = undefined; }
    if (!queue.length) return;
    sending = true;
    const batch = queue.splice(0, BATCH);
    const result = await send(batch).catch(() => 'retry' as const);
    sending = false;
    if (result === 'retry') { queue = [...batch, ...queue].slice(-KEEP); fails = Math.min(fails + 1, 5); }
    else fails = 0;
    const now = again && result !== 'retry';
    again = false;
    if (now && queue.length) return flush();
    plan();
  }

  return {
    push(item: T) {
      queue.push(item);
      if (queue.length > KEEP) queue = queue.slice(-KEEP);
      // Ağ yokken (fails > 0) dolu kuyruk her olayda istek atmaz; sıradaki denemeyi bekler
      if (queue.length >= FULL && !fails && !sending) void flush();
      else if (!sending) plan();
    },
    flush,
    size: () => queue.length,
  };
}

// Yanıt durumuna göre: ağ yok / sunucu geçici olarak meşgul → sonra; istek hatalı → at (sonsuza dek denenmez)
export const sendResult = (status: number, failed: boolean): SendResult =>
  !failed ? 'ok' : !status || status >= 500 || status === 401 || status === 408 || status === 429 ? 'retry' : 'drop';
