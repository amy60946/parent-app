// Bekleyen davet kodunun sahibi (saf; testi tests/inviteOwner.test.mjs). Elle yazılan 6 haneli kod aileyi değiştirebilir, bu yüzden tek kural:
// kod yalnız, yazıldığı sekmede (telefonda bu açılışta) süren ve BAŞARIYLA biten girişin hesabına bağlanır (uid) ve yalnız o hesapta
// kendiliğinden kullanılır. Öteki her durumda (bırakılmış giriş, başka hesap, başka sekme, yarıda kalan kayıt) kişiye sorulur.
export type PendingInviteRecord = { key: string; uid?: string };
export type InviteStore = { get: () => Promise<string | null>; set: (v: string) => Promise<unknown>; del: () => Promise<unknown> };
// Web'de Google girişi sayfayı yeniler: süren giriş yalnız o sekmenin deposunda beklenir. Telefonda sayfa yenilenmez, depo yoktur.
export type TabStore = { get: () => string | null; set: (v: string) => void; del: () => void };

export const isInviteToken = (key: string) => /^[0-9a-f]{32}$/.test(key);

// Önceki sürüm yalnız kodu düz yazıyordu
export function parseRecord(raw: string | null): PendingInviteRecord | null {
  if (!raw) return null;
  if (!raw.startsWith('{')) return { key: raw };
  try {
    const r = JSON.parse(raw);
    return typeof r?.key === 'string' && r.key ? { key: r.key, uid: typeof r.uid === 'string' ? r.uid : undefined } : null;
  } catch { return null; }
}

export function createInvites(store: InviteStore, tab: TabStore) {
  let flow: string | null = null; // süren girişte yazılan kod
  let turn = 0; // akış değişince artar: önceden başlamış girişin geç gelen yanıtı sonradan yazılan kodu sahiplenmez
  const setFlow = (k: string | null) => { flow = k; turn++; };
  let entering: Promise<unknown> = Promise.resolve(); // bu sekmede süren giriş isteği
  let tail: Promise<unknown> = Promise.resolve();
  // Okuyup değiştiren işlemler sırayla: okuma sürerken gelen yeni bağlantı, eski kaydın yazılmasıyla ezilmez.
  // Onay penceresi ve ağ isteği sıranın dışında kalır.
  const inLine = <T>(job: () => Promise<T>): Promise<T> => {
    const p = tail.then(job, job);
    tail = p.catch(() => {});
    return p;
  };
  let memory: PendingInviteRecord | null = null;
  let unsaved = false;
  const read = async () => {
    // Yazılamayan yeni kodu eski kayıt ezmesin. Normalde diğer sekmenin değişikliği geçerli.
    if (!unsaved) {
      try { memory = parseRecord(await store.get()); } catch { /* bu açılıştaki kayıt kalır */ }
    }
    return memory;
  };
  const write = async (r: PendingInviteRecord | null) => {
    memory = r;
    try {
      if (r) await store.set(JSON.stringify(r));
      else await store.del();
      unsaved = false;
    } catch { unsaved = true; }
  };

  // key verilirse yalnız o kod silinir: işlem sürerken gelen yeni bağlantı eski işlemle kaybolmaz
  const clear = (key?: string) => inLine(async () => {
    if (key) { const r = await read(); if (r && r.key !== key) return; }
    setFlow(null); tab.del();
    await write(null);
  });
  // Giriş başarıyla bitti. Kod daha önce başka hesaba bağlandıysa (ör. onay bekleyen kayıt) o kalır, bu hesaba sorulur.
  const own = (uid: string, started: number) => inLine(async () => {
    const r = await read();
    if (r && !isInviteToken(r.key) && turn === started && flow === r.key && !r.uid) await write({ key: r.key, uid });
  });

  return {
    clear,
    peek: async () => (await inLine(read))?.key ?? null,
    // Bağlantıyla geldi: yazılmış sayılmaz
    fromLink: (key: string) => inLine(async () => { setFlow(null); await write({ key }); }),
    typed: (key: string) => inLine(async () => { setFlow(key); await write({ key }); }),
    leave: () => setFlow(null),
    flowKey: async () => { const r = await inLine(read); return r && r.key === flow ? flow : null; },
    canRedirect: () => inLine(async () => !unsaved || !memory),
    socialStart: () => { if (flow) tab.set(flow); else tab.del(); },
    socialBack: () => { flow = flow ?? tab.get(); tab.del(); },
    socialEnd: () => tab.del(),
    // Giriş isteği bunun içinden geçer. uid: başarılı girişin hesabı; yoksa hiçbir şey bağlanmaz.
    enter: <T>(run: () => Promise<T>, uid: (r: T) => string | undefined): Promise<T> => {
      const started = turn;
      const job = (async () => { const r = await run(); const id = uid(r); if (id) await own(id, started); return r; })();
      entering = job.catch(() => {});
      return job;
    },
    // Oturum açıldı. ask: kod bu hesaba bağlı değilse sorulur (yoksa kod beklemede kalır); "hayır" kodu siler.
    take: async (user: { id: string } | undefined, ask?: (key: string) => Promise<boolean>): Promise<string | null> => {
      await entering;
      const r = await inLine(read);
      if (!r || !user) return null;
      if (isInviteToken(r.key)) return r.key; // uzman bağlantısı: davet ekranında ayrıca onaylanır
      if (r.uid !== user.id) {
        if (!ask) return null;
        if (!(await ask(r.key))) { await clear(r.key); return null; }
      }
      return inLine(async () => {
        if ((await read())?.key !== r.key) return null; // bu arada yeni bağlantı geldi: o, kendi sırasında işlenir
        await write({ key: r.key, uid: user.id });
        return r.key;
      });
    },
  };
}
