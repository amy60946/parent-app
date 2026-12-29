// Adımın hangi günlere düştüğü (saf; içe aktarma yok, node testinden de çalışır: tests/taskSchedule.test.mjs).
// Kural sunucudaki task_occurs_on ile aynı (ortak/sozlesme/akislar.md 3): oyun (child_tasks) ve Rutinler takvimi aynı günleri görür.

export type ScheduleKind = 'daily' | 'weekly' | 'monthly';
export type Schedule = {
  startDate: string; // ISO gün
  recurring: boolean;
  repeatKind: ScheduleKind;
  repeatDays: number[]; // weekly: 1 = Pzt … 7 = Paz, monthly: 1 … 31
  endDate?: string;
};

const fromISO = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nextDay = (iso: string) => { const d = fromISO(iso); d.setDate(d.getDate() + 1); return toISO(d); };
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const longDate = (iso: string) => { const d = fromISO(iso); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };

export function taskOccursOn(task: Schedule, date: string) {
  if (date < task.startDate) return false;
  if (!task.recurring) return date === task.startDate;
  if (task.endDate && date > task.endDate) return false;
  const d = fromISO(date);
  if (task.repeatKind === 'weekly') {
    const dow = ((d.getDay() + 6) % 7) + 1; // 1 = Pzt … 7 = Paz
    const days = task.repeatDays.length ? task.repeatDays : [((fromISO(task.startDate).getDay() + 6) % 7) + 1];
    return days.includes(dow);
  }
  if (task.repeatKind === 'monthly') {
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const days = task.repeatDays.length ? task.repeatDays : [fromISO(task.startDate).getDate()];
    // Ayda olmayan günler (ör. 31) ayın son gününe düşer
    return days.some((x) => Math.min(x, last) === d.getDate());
  }
  return true;
}

// `from` gününden (dahil) sonraki ilk gün; en çok bir yıl ileriye bakar. Yoksa undefined.
export function firstOccurrence(task: Schedule, from: string): string | undefined {
  let day = from < task.startDate ? task.startDate : from;
  for (let i = 0; i < 400; i++) {
    if (task.recurring && task.endDate && day > task.endDate) return undefined;
    if (!task.recurring && day > task.startDate) return undefined;
    if (taskOccursOn(task, day)) return day;
    day = nextDay(day);
  }
  return undefined;
}

// Yeni adım eklenince Rutinler'in açılacağı gün: bugünden itibaren ilk gün; hepsi geçmişteyse geçmişteki ilk günü.
export const dayToShow = (task: Schedule, today: string) => firstOccurrence(task, today) ?? firstOccurrence(task, task.startDate) ?? task.startDate;

// Kaydetmeden önce denetim: sorun varsa kullanıcıya gösterilecek metin (başlık + açıklama), yoksa null.
// iOS tarih çarkında ay Aralık'tan Ocak'a döner ama yıl kendiliğinden ilerlemez: "31 Ocak" seçen "31 Ocak 2026" kaydeder
// (geri bildirim 7 Aralık 2026). O yüzden son tarih hatasında iki tarih yılıyla yazılır.
export function scheduleProblem(task: Schedule): { title: string; message?: string } | null {
  if (task.recurring && task.endDate && task.endDate < task.startDate) {
    return {
      title: 'Son tarih başlangıçtan önce',
      message: `Başlangıç ${longDate(task.startDate)}, son tarih ${longDate(task.endDate)}. Son tarihin yılını kontrol et.`,
    };
  }
  if (task.recurring && task.repeatKind !== 'daily' && task.repeatDays.length === 0) {
    return { title: task.repeatKind === 'weekly' ? 'Haftanın en az bir gününü seç' : 'Ayın en az bir gününü seç' };
  }
  if (task.recurring && task.endDate && !firstOccurrence(task, task.startDate)) {
    return {
      title: 'Adım hiçbir güne düşmüyor',
      message: `${longDate(task.startDate)} ile ${longDate(task.endDate)} arasında seçtiğin günlerden biri yok. Günleri ya da tarihleri değiştir.`,
    };
  }
  return null;
}
