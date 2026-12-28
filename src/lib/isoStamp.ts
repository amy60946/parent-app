// Canlı kanaldan gelen "2026-12-27 10:05:00+00" biçimini okumayla gelen "2026-12-27T10:05:00+00:00" biçimine çevirir:
// metin sırası bozulmasın, telefonda tarih okunabilsin. Saf; testi tests/mergeReload.test.mjs.
export const isoStamp = (v: string): string =>
  v.replace(/^(\d{4}-\d\d-\d\d) /, '$1T').replace(/([+-]\d\d)$/, (m, z, at: number) => (at > 10 ? `${z}:00` : m));
