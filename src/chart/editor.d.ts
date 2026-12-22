import type { Picture } from './pictures';
import type { ChartStep } from '../lib/routineChart';
export type Drafts = Record<string, (ChartStep & { elle?: boolean })[]>;
export type Choice = { cocuk?: string; bicim?: string; secili?: string };
export default function duzenleyici(ayar: { resim: Record<string, Picture>; rutin: Record<string, [string, ChartStep[], string[]]>; veri: Drafts; secim: Choice; kaydir: HTMLElement | null; logo: string }): { kapat: () => void; tamamla: () => void };
