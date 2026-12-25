// Çocuğun gidişinin izlenmesi izni, saf kural (ortak admin.md "İki kararın A ve B hâlleri", 1B; testi tests/childSupport.test.mjs).
// `active`: ailedeki BÜTÜN ebeveynler güncel metne izin verdi (sunucu hesaplar).
export type ChildSupport = { available: boolean; version: string | null; children: { childId: string; version: string; at: string; active: boolean }[] };
export const NO_SUPPORT: ChildSupport = { available: false, version: null, children: [] };

export function toSupport(d: any): ChildSupport {
  if (!d || !Array.isArray(d.children)) return NO_SUPPORT;
  return {
    available: d.available === true,
    version: typeof d.version === 'string' ? d.version : null,
    children: d.children.filter((c: any) => typeof c?.child_id === 'string')
      .map((c: any) => ({ childId: c.child_id, version: String(c.version ?? ''), at: String(c.at ?? ''), active: c.active === true })),
  };
}

// hidden: kart görünmez · off: izin yok · renew: eski metne verilmiş izin, yeniden sorulur
// waiting: öteki ebeveynin izni eksik · on: izleme açık · given: izin duruyor ama özellik şu an kapalı (geri alınabilir)
export type SupportState = 'hidden' | 'off' | 'renew' | 'waiting' | 'on' | 'given';

// Sorulabilir mi: bayrak açık, metin sunucuda yayında ve uygulamadaki metinle aynı sürüm. Değilse izin sorulmaz.
export const canAsk = (s: ChildSupport, flag: boolean, textVersion: string) => flag && s.available && s.version === textVersion;

export function supportState(childId: string, s: ChildSupport | undefined, flag: boolean, textVersion: string): SupportState {
  if (!s) return 'hidden';
  const mine = s.children.find((c) => c.childId === childId);
  const ask = canAsk(s, flag, textVersion);
  if (!mine) return ask ? 'off' : 'hidden';
  // Verilmiş izin, bayrak kapansa da görünür: geri alma yolu hiç kapanmaz
  if (s.available && mine.version !== s.version) return ask ? 'renew' : 'given';
  if (!s.available) return 'given';
  return mine.active ? 'on' : 'waiting';
}
