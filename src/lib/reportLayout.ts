import type { ReportSection } from './reportContent';
import { isColumns } from './seriesLayout.ts';

// Uzman raporunun sayfa düzeni (ekran ve yazdırma ortak; testi tests/reportLayout.test.mjs). Grafikli rapor (v2) uzmanın Mercek'te
// gördüğü sırayla açılır: Kısaca · uzmanın notu · Hedef davranışlar · Rutinler · Uyguladığınız stratejiler · ötekiler. Davranışın
// cümlesi ile grafiği tek kart olur. İçerik değişmez, hiçbir bölüm düşmez; tanınmayan bölüm sonda durur. Eski (v1) rapor olduğu gibi sıralanır.
// Bölümler Mercek'in başlıklarından tanınır (clinic-app src/lib/trendShare.ts).
export type ReportCard = { title?: string; sub?: string; parts: ReportSection[] };
export type ReportGroup = { title?: string; cards: ReportCard[] };

const NOTES = ['Uzmanınızın notu', 'Uzmanınızın yorumu'];
const EMPTY = 'Kaydı olmayan hedef davranışlar';
const STRATEGY = / · uyguladığınız stratejiler$/i;
const card = (s: ReportSection): ReportCard => ({ title: s.title, parts: [s] });
const isBehavior = (s: ReportSection) => s.type === 'series' && isColumns(s.lines);
const isRoutine = (s: ReportSection) =>
  (s.type === 'series' && !isColumns(s.lines)) || /^(Adımlar|Rutin adımları|Haftalık tamamlama oranı)/.test(s.title ?? '');
const isStrategy = (s: ReportSection) => /strateji/i.test(s.title ?? '');
const known = (s: ReportSection) => s.title === 'Kısaca' || s.title === EMPTY || NOTES.includes(s.title ?? '') || isRoutine(s) || isStrategy(s);

export function reportLayout(v: number, sections: ReportSection[]): ReportGroup[] {
  if (v < 2 || !sections.some((s) => s.type === 'series' || s.type === 'bars' || s.type === 'dumbbell')) return [{ cards: sections.map(card) }];
  const brief: ReportCard[] = [], notes: ReportCard[] = [], behaviors: ReportCard[] = [], empty: ReportCard[] = [];
  const routines: ReportCard[] = [], strategies: ReportCard[] = [], other: ReportCard[] = [];
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i], next = sections[i + 1];
    if (s.type === 'text' && s.title && !known(s) && next && isBehavior(next)) {
      behaviors.push({ title: s.title, sub: next.title, parts: [next, s] }); // önce grafik, altında cümle
      i++;
    } else if (s.type === 'series' && isBehavior(s)) {
      const name = s.lines.length === 1 && /^Haftalık kayıt/.test(s.title ?? '') ? s.lines[0].name : '';
      behaviors.push(name ? { title: name, sub: s.title, parts: [s] } : card(s));
    } else if (s.title === 'Kısaca') brief.push(card(s));
    else if (NOTES.includes(s.title ?? '')) notes.push(card(s));
    else if (s.title === EMPTY) empty.push(card(s));
    else if (isRoutine(s)) routines.push(card(s));
    else if (isStrategy(s)) strategies.push({ title: s.title?.replace(STRATEGY, ''), parts: [s] });
    else other.push(card(s));
  }
  const out: ReportGroup[] = [
    { cards: [...brief, ...notes] },
    { title: 'Hedef davranışlar', cards: [...behaviors, ...empty] },
    { title: 'Rutinler', cards: routines },
    { title: 'Uyguladığınız stratejiler', cards: strategies },
  ].filter((g) => g.cards.length);
  if (other.length) out.push({ title: out.some((g) => g.title) ? 'Diğer bilgiler' : undefined, cards: other });
  return out;
}
