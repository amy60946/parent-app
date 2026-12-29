// Liste sunucudan yeniden okunurken gelen canlı değişiklikler eski yanıtla ezilmez (bildirimler, sohbet).
// Saf; testi tests/mergeReload.test.mjs. initial = okuma başlarken ekrandaki liste, current = okuma bitince ekrandaki liste.
export function mergeReload<T extends { id: string | number }>(loaded: T[], initial: T[], current: T[]): T[] {
  if (current === initial) return loaded;
  const before = new Map(initial.map((x) => [x.id, x]));
  const after = new Set(current.map((x) => x.id));
  const out = new Map(loaded.map((x) => [x.id, x]));
  for (const x of initial) if (!after.has(x.id)) out.delete(x.id); // okuma sürerken silindi
  for (const x of current) if (before.get(x.id) !== x) out.set(x.id, x); // okuma sürerken geldi ya da değişti
  return [...out.values()];
}
