// Davette uzmanın yazdığı çocuk adı, ailede kayıtlı bir çocukla aynı mı (büyük/küçük harf ve baş/son boşluk fark etmez; Türkçe İ/ı).
// Eşleştirmeyi uygulama yapmaz: aynı ad varsa o çocuk hazır seçili gelir, yoksa ebeveyn kayıtlı çocuğu ya da "yeni"yi kendisi seçer.
import { trLower } from './trCase.ts';
const key = (s: string) => trLower(s.trim().replace(/\s+/g, ' '));

export function inviteSelection(children: { id: string; name: string }[], suggested?: string): { picked: string[]; newOn: boolean } {
  if (children.length === 0) return { picked: [], newOn: true };
  const same = suggested ? children.filter((c) => key(c.name) === key(suggested)) : [];
  return { picked: same.length === 1 ? [same[0].id] : [], newOn: false };
}
