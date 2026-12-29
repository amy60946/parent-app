// Uygulamadaki adımlardan yazdırılabilir rutin çizelgesi (saf; testi tests/routineChart.test.mjs). Yalnız okunan veriyi gruplar, sunucuya bir şey yazmaz.
// Rutine bağlı adımlar kendi rutin adıyla, ötekiler günün bölümüyle ayrı çizelge olur; bir çizelge en çok MAX adım (kâğıda sığan).
import { trLower } from './trCase.ts';
export type ChartStep = { r: string; ad: string; ilk: string; gunler?: number[] }; // gunler: 1 = Pzt … 7 = Paz; yoksa her gün
export type ChartGroup = { key: string; title: string; steps: ChartStep[] };
export type ChartTask = {
  title: string; emoji: string; startDate: string; recurring: boolean; repeatKind: 'daily' | 'weekly' | 'monthly'; repeatDays: number[]; endDate?: string;
  sortOrder: number; assignments: { childId: string }[]; routine?: { id: string; title: string; position?: number };
};
type Part = 'morning' | 'noon' | 'evening';
const MAX = 8;
const PARTS: [Part | undefined, string][] = [['morning', 'Sabah'], ['noon', 'Öğlen'], ['evening', 'Akşam'], [undefined, 'Serbest']];

// Yazıdaki sözcükten resim (editor.js `bul` ile aynı kural: yalnız sözcük başında)
export function pictureFor(title: string, pictures: Record<string, { ara: RegExp | null }>) {
  const t = trLower(title);
  return Object.keys(pictures).find((k) => pictures[k].ara && new RegExp(`(^|[^a-zçğıöşüâîû])(?:${pictures[k].ara!.source})`).test(t));
}
// Gün seçilmemiş haftalık adım başladığı günde yapılır (taskSchedule.ts taskOccursOn ile aynı kural)
const weekday = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay() || 7;
export const emojiKey = (emoji: string) => `simge:${emoji}`;

export function chartGroups<T extends ChartTask>(tasks: T[], childId: string, today: string, partOf: (t: T) => Part | undefined, pictures: Record<string, { ara: RegExp | null }>, next: (t: T, from: string) => string | undefined): ChartGroup[] {
  // Tek seferlik ve ayda bir adımlar haftalık çizelgeye uymaz
  // Önümüzdeki yedi günde sırası gelen adım girer (next = taskSchedule firstOccurrence); biten ve daha sonra başlayacak girmez
  const week = new Date(`${today}T12:00:00Z`); week.setUTCDate(week.getUTCDate() + 6);
  const until = week.toISOString().slice(0, 10);
  const mine = tasks.filter((t) => t.recurring && t.repeatKind !== 'monthly' && t.assignments.some((a) => a.childId === childId) && (next(t, today) ?? '9999') <= until);
  const step = (t: T): ChartStep => {
    const r = pictureFor(t.title, pictures) ?? (t.emoji ? emojiKey(t.emoji) : 'yildiz');
    return { r, ad: t.title, ilk: r, ...(t.repeatKind === 'weekly' ? { gunler: t.repeatDays.length ? t.repeatDays : [weekday(t.startDate)] } : {}) };
  };
  const out: ChartGroup[] = [];
  const add = (title: string, list: T[]) => {
    const n = Math.ceil(list.length / MAX);
    for (let i = 0; i < n; i++) out.push({ key: `rutin-${out.length + 1}`, title: n > 1 ? `${title} ${i + 1}` : title, steps: list.slice(i * MAX, (i + 1) * MAX).map(step) });
  };
  for (const [part, label] of PARTS) {
    const here = mine.filter((t) => !t.routine && partOf(t) === part).sort((a, b) => a.sortOrder - b.sortOrder);
    const ids = [...new Set(mine.filter((t) => t.routine).map((t) => t.routine!.id))];
    for (const id of ids) {
      const list = mine.filter((t) => t.routine?.id === id).sort((a, b) => (a.routine!.position ?? 0) - (b.routine!.position ?? 0) || a.sortOrder - b.sortOrder);
      if (partOf(list[0]) === part) add(list[0].routine!.title, list);
    }
    add(label, here);
  }
  return out;
}
