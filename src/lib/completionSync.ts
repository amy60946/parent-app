// "Yaptım" kayıtlarının canlı eşitlemesi (25 Aralık 2026 taraması). Önceden her canlı olayda ailenin bütün geçmişi sayfa sayfa
// yeniden okunuyordu (bir yıllık ailede her dokunuşta 10-20 istek). Artık olayın taşıdığı satır doğrudan işlenir; tam okuma
// yalnız açılışta, öne gelişte ve bağlantı yeniden kurulunca yapılır.

export type SyncRow = { id: string; task_id: string; child_id: string; date: string; status: string };
export type SyncEvent = { type: 'set'; row: SyncRow } | { type: 'delete'; id: string };
type State = Record<string, any>;
export type Change = { key: string; status: string | null };

const keyOf = (r: SyncRow) => `${r.task_id}|${r.child_id}|${r.date}`;

// Değişiklikleri duruma işler; değişen yoksa aynı nesneyi döndürür (ekranlar boşuna çizilmez)
export function patchCompletions<S extends State>(state: S, changes: Change[]): S {
  let next: State = state;
  for (const { key, status } of changes) {
    if (status === null ? !(key in next) : next[key] === status) continue;
    if (next === state) next = { ...state };
    if (status === null) delete next[key]; else next[key] = status;
  }
  return next as S;
}

export function createCompletionSync() {
  let byId = new Map<string, string>();   // satır kimliği → anahtar
  let byKey = new Map<string, string>();  // anahtar → satır kimliği (aynı adım silinip yeniden işaretlenince yeni kimlik)
  let ticket = 0;
  let applied = 0;                                    // durumu en son yazan okuma
  let recent: { at: number; e: SyncEvent }[] = [];   // süren okuma başladıktan sonra gelen olaylar
  const open = new Set<number>();                     // süren okumalar

  const learn = (r: SyncRow) => { if (r.id) { byId.set(r.id, keyOf(r)); byKey.set(keyOf(r), r.id); } };

  // Olaylar → değişen anahtarlar (status null: silindi). Kimlik haritasını günceller, olay başına bir kez çağrılır
  const resolve = (events: SyncEvent[]): Change[] => events.flatMap((e): Change[] => {
    if (e.type === 'set') { learn(e.row); return [{ key: keyOf(e.row), status: e.row.status }]; }
    const key = byId.get(e.id);
    if (key === undefined) return [];               // başka ailenin satırı (silme olayı süzgeçsiz gelir)
    byId.delete(e.id);
    if (byKey.get(key) !== e.id) return [];         // bu arada yeniden işaretlendi: yeni satır geçerli
    byKey.delete(key);
    return [{ key, status: null }];
  });

  return {
    knows: (id: string) => byId.has(id),
    busy: () => open.size > 0,
    resolve,
    // Okuma sürerken gelen olay, eski anlık görüntüyle ezilmesin diye ayrıca tutulur
    note: (e: SyncEvent) => { if (open.size) recent.push({ at: ticket, e }); },
    begin: () => { open.add(++ticket); return ticket; },
    // Okuma bitti: satırlardan yeni durum. Daha yeni bir okuma yazdıysa ya da okuma başarısızsa null (durum değişmez).
    // Yenisi yalnız başladıysa beklenmez: o başarısız olursa bu okumanın sonucu da kaybolurdu
    finish: (mine: number, rows: SyncRow[] | null): State | null => {
      open.delete(mine);
      const since = recent.filter((x) => x.at >= mine).map((x) => x.e);
      if (!open.size) recent = [];
      if (!rows || mine < applied) return null;
      applied = mine;
      byId = new Map(); byKey = new Map();
      const state: State = {};
      for (const r of rows) { learn(r); state[keyOf(r)] = r.status; }
      return patchCompletions(state, resolve(since));
    },
    reset: () => { byId = new Map(); byKey = new Map(); recent = []; open.clear(); applied = ++ticket; },
  };
}
