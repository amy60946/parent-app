// Uygulama hata kaydının saf kuralları (ortak akislar.md 9.1, durumlar.md P25; testi tests/appErrors.test.mjs). React ve ağ yok.
// Hata iletisi, yığın, adres, istek içeriği ve kimlik satıra HİÇ girmez: aşağıda yalnız sınıf ve işlev adı üretilir.
import { isOurMessage, NETWORK } from './errors.ts';

export type Kind = 'screen' | 'uncaught' | 'server';
export type Row = { day: string; version: string; build: number; os?: number; screen: string; kind: Kind; cls: string; place: string };
export type Seen = { cls: string; place: string };

// Sunucudaki app_error_screens('parent') ile aynı; yeni ekran eklenince liste SQL ile uzar, o güne dek 'other'
const SCREENS = new Set(['Abc', 'Aile', 'Ben', 'CarePlan', 'Chat', 'Clinician', 'CreateTask', 'DeleteAccount', 'DeviceSetup', 'ExpertAsk',
  'ExpertCode', 'FinishSignUp', 'Forgot', 'Gelisim', 'GiftShop', 'GuestPass', 'Incident', 'Intake', 'Invite', 'Kvkk', 'LegalDocs', 'LegalText',
  'LegalUpdate', 'Lesson', 'Login', 'Maceralar', 'NotificationSettings', 'Notifications', 'PasswordChange', 'Report', 'Review', 'Rewards',
  'Routine', 'RoutineChart', 'Setup', 'SignUp', 'Stones', 'Tabs', 'TaskDetails', 'Training', 'TrainingPlayer', 'TrainingTask', 'TrainingTodo',
  'Uzmanim', 'Welcome']);
export const screenOf = (route?: string) => {
  const s = (route ?? '').replace(/ı/g, 'i').replace(/ş/g, 's');
  return SCREENS.has(s) ? s : 'other';
};

const CLASSES = new Set(['Error', 'TypeError', 'RangeError', 'ReferenceError', 'SyntaxError', 'URIError', 'EvalError', 'AggregateError',
  'NotFoundError', 'QuotaExceededError', 'SecurityError', 'ChunkLoadError']);
const classOf = (name: unknown) => (name === 'Invariant Violation' ? 'Invariant' : typeof name === 'string' && CLASSES.has(name) ? name : 'other');

// Çizim sırasında React'in iç işlevleri: buraya gelindiyse kendi kodumuz bitti
const REACT = /^(renderWithHooks\w*|react_?stack_?bottom_?frame\w*|callComponent\w*|updateFunctionComponent|updateClassComponent|finishClassComponent|updateSimpleMemoComponent|updateMemoComponent|beginWork\w*|performUnitOfWork|workLoop\w*|renderRoot\w*|performWork\w*|performSyncWork\w*|runWithFiberInDEV|commit[A-Z]\w*|recursivelyTraverse\w*|flush[A-Z]\w*|invokeGuardedCallback\w*|callCallback\w*|executeDispatch\w*|processDispatchQueue|batchedUpdates\w*|dispatchEvent\w*)$/;
// Dil yardımcıları, React kancaları ve React Native bileşenleri: hatanın yeri sayılmaz
const SKIP = /^(anonymous|eval|global|Object|Array|Promise|Function|Error|apply|call|bind|next|_next|_throw|throw|step|asyncGeneratorStep|invoke|tryCatch|tryCallOne|tryCallTwo|doResolve|jsx|jsxs|jsxDEV|createElement|_?callTimer|callTimers|emit|metroRequire|guardedLoadModule|loadModuleImplementation|__guard|__callFunction|callFunctionReturnFlushedQueue|use(State|Reducer|Memo|Callback|Effect|LayoutEffect|InsertionEffect|Ref|Context|SyncExternalStore|ImperativeHandle|Id)|ScreenGuard|Suspense|Fragment|View|Text|Image|Pressable|ScrollView|FlatList|SectionList|VirtualizedList|CellRenderer|TextInput|Modal|RCT\w+|RNS\w+|Animated\w*|AnimatedComponent\w*|Svg\w*|TouchableOpacity|SafeAreaView)$/;
const OK = /^[A-Za-z_$][A-Za-z0-9_$]{0,59}$/;

// Yığın satırından yalnız işlev adı. V8 / Hermes: "at Nesne.ad (adres)"; Safari / Firefox: "ad@adres"
function frameName(line: string): string | null {
  const v8 = line.match(/^\s*at (?:async )?(?:new )?([^\s(]+)(?: \[as [^\]]+\])? \((.*)\)\s*$/);
  if (v8) return /^(native|<anonymous>)$/.test(v8[2]) ? null : v8[1].split('.').pop()!;
  const at = line.indexOf('@');
  return at > 0 && !/^\s*at /.test(line) ? line.slice(0, at).trim().split(/[./]/).filter((x) => x !== '<').pop() ?? null : null;
}
export function placeOf(stack: unknown, componentStack?: unknown): string {
  for (const line of typeof stack === 'string' ? stack.split('\n') : []) {
    const n = frameName(line);
    if (!n) continue;
    if (REACT.test(n)) break;
    if (OK.test(n) && !SKIP.test(n)) return n;
  }
  for (const line of typeof componentStack === 'string' ? componentStack.split('\n') : []) {
    const n = frameName(line) ?? line.match(/^\s*(?:at|in) ([A-Za-z_$][\w$]*)/)?.[1];
    if (n && OK.test(n) && !SKIP.test(n)) return n;
  }
  return 'other';
}

const message = (e: unknown) => { const m = (e as { message?: unknown } | null)?.message; return typeof m === 'string' ? m : ''; };

// Uygulama içi hata. null = kaydedilmez: bağlantı yok, sunucu yanıtı (server olarak ayrıca kaydedilir), tarayıcı eklentisi
export function appError(e: unknown, componentStack?: unknown): Seen | null {
  const x = e as { name?: unknown; code?: unknown; status?: unknown; stack?: unknown } | null;
  if (x && typeof x === 'object') {
    if (typeof x.code === 'string' && /^([0-9A-Z]{5}|PGRST\w+)$/.test(x.code)) return null;
    if (typeof x.status === 'number' || /^(Auth|Storage|Postgrest|Functions)\w*Error$/.test(String(x.name))) return null;
    if (typeof x.stack === 'string' && /-extension:\/\//.test(x.stack)) return null;
  }
  // İleti yalnız burada, cihazda bakılır; satıra yazılmaz
  const m = typeof e === 'string' ? e : message(e);
  if (NETWORK.test(m) || isOurMessage(m)) return null;
  return { cls: classOf(x?.name), place: placeOf(x?.stack, componentStack) };
}

// Sunucu çağrısının adı: /rest/v1/rpc/<işlev>, /rest/v1/<tablo>, /functions/v1/<ad>. Giriş ve dosya istekleri kapsam dışı
export function serverPlace(url: string): string | null {
  const m = url.match(/^https?:\/\/[^/]+\/(?:rest\/v1\/(?:rpc\/)?([A-Za-z0-9_]+)|functions\/v1\/([A-Za-z0-9_-]+))(?:[/?#]|$)/);
  if (!m) return null;
  const name = m[1] ?? `edge_${m[2].toLowerCase().replace(/-/g, '_')}`;
  return name === 'track_app_errors' || !OK.test(name) ? null : name;   // kaydın kendi hatası kaydedilmez
}
const REFUSAL_KEY = /^[a-z]+(_[a-z0-9]+)+$/;
// null = beklenen yanıt: bizim işlevlerimizin bilerek yazdığı ileti (P0001, Türkçe metin
// ya da 'session_closed' gibi kısa anahtar; Moyo Mercek'le aynı kural), Edge Function'ın 4xx yanıtı
export function serverClass(status: number, body: { code?: unknown; message?: unknown } | null, edge: boolean): string | null {
  const code = typeof body?.code === 'string' ? body.code : '';
  const text = message(body);
  if (/^P0/.test(code) || isOurMessage(text) || (status < 500 && REFUSAL_KEY.test(text))) return null;
  if (code === '57014' || status === 408 || status === 504) return 'timeout';
  if (code === '42501' || status === 401 || status === 403) return 'permission';
  if (['PGRST202', 'PGRST205', '42883', '42P01'].includes(code) || status === 404) return 'missing';
  if (status === 429) return 'rate_limit';
  if (/^2[23]/.test(code) || status === 400 || status === 422) return edge ? null : 'invalid';
  return edge && status < 500 ? null : 'server';
}

export const MAX = 20;
const DAYS = 7;
// Türkiye günü (yaz saati yok: UTC+3)
export const dayOf = (ms: number) => new Date(ms + 3 * 3600e3).toISOString().slice(0, 10);

type Store = { read: () => Promise<string | null>; write: (s: string) => Promise<unknown>; clear: () => Promise<unknown> };
// send: true = sunucu yanıt verdi (ne derse desin satır silinir), false = bağlantı ya da oturum yok (satır kalır)
export function createRecorder(o: { store: Store; send: (rows: Row[]) => Promise<boolean>; now?: () => number }) {
  const now = o.now ?? Date.now;
  let on: boolean | undefined;       // undefined: cihazdaki son bilgi henüz okunmadı
  let queue: Row[] = [];
  const seen = new Set<string>();    // bu açılışta görülenler
  let sending = false;
  let writes: Promise<unknown> = Promise.resolve();

  const fresh = (rows: Row[]) => rows.filter((r) => r && r.day >= dayOf(now() - DAYS * 864e5)).slice(-MAX);
  // Cihazda tek kayıt: varsa bayrak son okumada açıktı. Yazmalar sırayla (silme, önceki yazmanın önüne geçmesin)
  const save = () => {
    const text = on ? JSON.stringify(queue) : null;
    writes = writes.then(() => (text === null ? o.store.clear() : o.store.write(text))).catch(() => {});
    return writes;
  };

  const loaded = o.store.read().catch(() => null).then((s) => {
    if (on === undefined) on = s !== null;   // sunucunun yanıtı daha önce geldiyse o geçerli
    if (!on) { queue = []; return; }
    if (s === null) return save();
    let old: unknown = null;
    try { old = JSON.parse(s!); } catch {}
    const added = queue.length;
    queue = fresh([...(Array.isArray(old) ? old : []), ...queue]);
    if (added) return save();
  });

  async function flush(): Promise<void> {
    await loaded;
    if (!on || sending) return;
    queue = fresh(queue);
    if (!queue.length) return;
    sending = true;
    const batch = queue;
    const done = await o.send(batch).catch(() => false);
    sending = false;
    if (!done || !on) return;
    queue = queue.filter((r) => !batch.includes(r));
    await save();
  }

  return {
    // Kapalı mı (kesin): kapalıyken hata yolunda hiçbir iş yapılmaz
    off: () => on === false,
    // Dönen söz: cihaza yazıldı
    add(row: Omit<Row, 'day'>): Promise<unknown> {
      const key = [row.kind, row.cls, row.place, row.screen].join('|');
      if (on === false || seen.has(key)) return Promise.resolve();
      seen.add(key);
      queue = [...queue, { day: dayOf(now()), ...row }].slice(-MAX);
      return on ? save() : loaded.then(() => writes);
    },
    // client_config yanıtı geldi. Okunamadıysa çağrılmaz: bilinmiyor ≠ kapalı
    async setOn(v: boolean): Promise<void> {
      if (!v) { on = false; queue = []; await save(); return; }
      const first = on === false;
      on = true;
      await loaded;
      if (first) await save();
      await flush();
    },
    flush,
  };
}
