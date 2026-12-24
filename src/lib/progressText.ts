// Gelişim ve Ben ekranlarındaki veri cümleleri (saf; testi tests/progressText.test.mjs).
// Kural (araştırma docs/arastirma/veri-dili-2026-12.md): sayı, parçası olduğu bütünle yazılır ("40 adımın 32'sini"), yüzde ve "yüzde puan"
// yazılmaz; önceki hafta kendi sayısıyla verilir, plan sayısı farklıysa fark hesaplanmaz; olumsuz hüküm, neden-sonuç ve tanı dili yok.

// Sayının iyelik eki: 1'i, 2'si, 3'ü, 6'sı, 10'u, 40'ı …
const ONES = ['ı', 'i', 'si', 'ü', 'ü', 'i', 'sı', 'si', 'i', 'u'];
const TENS = ['', 'u', 'si', 'u', 'ı', 'si', 'ı', 'i', 'i', 'ı'];
function possessive(n: number): string {
  if (n === 0) return ONES[0];
  if (n % 10) return ONES[n % 10];
  if (n % 100) return TENS[(n % 100) / 10];
  return n % 1000 ? 'ü' : 'i'; // yüzü, bini
}
/** 32'sini, 9'unu, 40'ını */
export function ofAcc(n: number): string { const p = possessive(n); return `${n}'${p}n${p[p.length - 1]}`; }
/** 2'sinde, 6'sında, 3'ünde */
export function ofLoc(n: number): string { const p = possessive(n); return `${n}'${p}nd${/[ıu]$/.test(p) ? 'a' : 'e'}`; }

export type Sum = { total: number; done: number };

/** week: 0 bu hafta (bugüne kadar), -1 geçen hafta … ; weekName: "bu hafta", "geçen hafta", "2 Kasım haftası" */
export function weekHeadline(name: string, week: number, weekName: string, now: Sum): string {
  if (now.total === 0) return `${name} için ${weekName} planlı adım yok.`;
  const plan = `${week === 0 ? 'bu hafta bugüne kadar' : weekName} planlanan ${now.total} adım`;
  if (now.done === 0) return `${name} için ${plan}dan ${week === 0 ? 'henüz tamamlanan yok' : 'tamamlanan olmadı'}.`;
  return `${name} ${plan}ın ${now.done >= now.total ? 'hepsini' : ofAcc(now.done)} tamamladı.`;
}

/** Önceki haftayla kıyas; `up`: yeşil gösterilir. Fark yalnız iki haftanın planı eşitken ve artışta yazılır. */
export function weekCompare(week: number, now: Sum, prev: Sum): { text: string; up: boolean } | null {
  if (!now.total || !prev.total) return null;
  const diff = now.done - prev.done;
  if (now.total === prev.total && diff > 0) return { text: `▲ ${week === 0 ? 'Geçen haftanın aynı günlerinden' : 'Önceki haftadan'} ${diff} adım fazla`, up: true };
  if (now.total === prev.total && diff === 0) return { text: `${week === 0 ? 'Geçen haftanın aynı günlerinde de' : 'Önceki hafta da'} ${now.done === 0 ? 'tamamlanan yoktu' : `${now.done} adım tamamlanmıştı`}`, up: false };
  const when = week === 0 ? 'Geçen haftanın aynı günlerinde' : 'Önceki hafta';
  const did = prev.done === 0 ? 'tamamlanan yoktu' : `${prev.done >= prev.total ? 'hepsi' : `${prev.done}'${possessive(prev.done)}`} tamamlanmıştı`;
  return { text: `${when} ${prev.total} ${prev.done === 0 ? 'adımdan' : 'adımın'} ${did}`, up: false };
}

/** "Desteğe ihtiyacı olan" adım için sıradaki adım cümlesi */
export function supportText(title: string, planned: number, done: number): string {
  const fact = done > 0 ? `bu hafta planlandığı ${planned} günün ${ofLoc(done)} tamamlandı` : `bu hafta planlandığı ${planned} günde henüz tamamlanmadı`;
  return `"${title}" ${fact}. Saatini ya da günlerini değiştirmeyi deneyebilirsin.`;
}

/** Ekran okuyucu: "7 günün 6'sında tamamlandı" */
export function stepA11y(title: string, planned: number, done: number): string {
  return `${title}: ${done === 0 ? `${planned} günde tamamlanmadı` : done >= planned ? `${planned} günün hepsinde tamamlandı` : `${planned} günün ${ofLoc(done)} tamamlandı`}`;
}

/** Adım bu haftanın sayımına girer mi: bugünün henüz sonuçlanmamış adımı girmez (gün bitmedi). */
export function countsForWeek(iso: string, todayIso: string, status: string | undefined): boolean {
  return iso < todayIso || (iso === todayIso && (status === 'approved' || status === 'declined'));
}
