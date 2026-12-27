// Randevu önerisi sunucuda İstanbul saatiyle okunur (ortak session_options_norm); ekran ise cihazın saatini gösterir.
// Yurt dışındaki aile 15.00 seçince uzmana üç saat farklı bir saat gitmesin: gönderirken ve gösterirken çevrilir.
// Türkiye 2016'dan beri hep UTC+3 (yaz saati yok): Intl gerekmez.
const OFFSET = 3 * 3600e3;
export type DayTime = { date: string; time?: string };
const pad = (n: number) => String(n).padStart(2, '0');

/** Türkiye'de bugün (+ n gün), YYYY-AA-GG */
export const istanbulDay = (plus = 0, now = Date.now()) => new Date(now + OFFSET + plus * 864e5).toISOString().slice(0, 10);

/** Cihaz saatiyle seçilen gün ve saat → İstanbul. Saat yoksa gün aynen gider. */
export function toIstanbul<T extends DayTime>(o: T): T {
  if (!o.time) return o;
  const iso = new Date(new Date(`${o.date}T${o.time.slice(0, 5)}:00`).getTime() + OFFSET).toISOString();
  return { ...o, date: iso.slice(0, 10), time: iso.slice(11, 16) };
}

/** Sunucudaki İstanbul günü ve saati → cihaz saati. */
export function fromIstanbul<T extends DayTime>(o: T): T {
  if (!o.time) return o;
  const d = new Date(new Date(`${o.date}T${o.time.slice(0, 5)}:00Z`).getTime() - OFFSET);
  return { ...o, date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, time: `${pad(d.getHours())}:${pad(d.getMinutes())}` };
}
