// Uzman raporunun içeriği (biçim v1, v2): tür tanımları ve sunucudan gelen JSON'un güvenli okunması. Saf; testi tests/reportContent.test.mjs.
export type SeriesKind = 'frequency' | 'abc' | 'duration' | 'rate';
export type SeriesLine = { name: string; kind: SeriesKind; style: 'solid' | 'dash' | 'dot'; values: (number | null)[]; hollow: number[] };
export type ReportSection =
  | { type: 'text'; title?: string; body: string }
  | { type: 'kv'; title?: string; rows: [string, string][] }
  | { type: 'table'; title?: string; columns: string[]; rows: string[][] }
  | { type: 'list'; title?: string; items: string[] }
  | { type: 'series'; title?: string; unit: string; direction?: 'down_good' | 'up_good'; weeks: string[]; lines: SeriesLine[];
      phases: { index: number; label: string }[]; medians: boolean; sessions: number[]; caption?: string; alt: string }
  | { type: 'bars'; title?: string; columns: string[]; ref: number | null; refLabel?: string;
      rows: { label: string; pct: number | null; values: string[]; dim: boolean }[]; note?: string }
  | { type: 'dumbbell'; title?: string; columns: string[]; rows: { label: string; from: number | null; to: number | null }[]; note?: string }
  | { type: 'unknown'; title?: string; alt?: string };
export type ReportContent = { v: number; childName?: string; period?: { start?: string; end?: string }; sections: ReportSection[]; footer?: string };

const str = (v: unknown) => (typeof v === 'string' ? v : '');
const strs = (v: unknown) => (Array.isArray(v) ? v.map(str) : []);
const arr = (v: unknown): any[] => (Array.isArray(v) ? v : []);
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const pct = (v: unknown): number | null => { const n = num(v); return n === null ? null : Math.max(0, Math.min(100, n)); };
// Hafta indeksleri: tam sayı, 0 ≤ i < n, tekil ve artan (sunucu da böyle denetler; burada bozuk veri çizimi bozmasın)
const idx = (v: unknown, n: number) => [...new Set(arr(v).filter((i) => Number.isInteger(i) && i >= 0 && i < n) as number[])].sort((a, b) => a - b);
const KINDS: SeriesKind[] = ['frequency', 'abc', 'duration', 'rate'];

function chartSection(s: any, title: string | undefined): ReportSection | null {
  if (s?.type === 'series') {
    const weeks = strs(s.weeks).filter((w) => /^\d{4}-\d{2}-\d{2}$/.test(w));
    const n = weeks.length;
    const lines: SeriesLine[] = arr(s.lines).slice(0, 4).map((l: any) => ({
      name: str(l?.name), kind: KINDS.includes(l?.kind) ? l.kind : 'rate',
      style: l?.style === 'dash' || l?.style === 'dot' ? l.style : 'solid',
      values: Array.from({ length: n }, (_, i) => num(arr(l?.values)[i])), hollow: idx(l?.hollow, n),
    }));
    if (n < 2 || !lines.length) return null;
    return {
      type: 'series', title, unit: str(s.unit), direction: s.direction === 'up_good' || s.direction === 'down_good' ? s.direction : undefined,
      weeks, lines, medians: s.medians === true, sessions: idx(s.sessions, n),
      phases: arr(s.phases).filter((p: any) => Number.isInteger(p?.index) && p.index > 0 && p.index < n).slice(0, 3)
        .map((p: any) => ({ index: p.index, label: str(p.label) })),
      caption: str(s.caption) || undefined, alt: str(s.alt),
    };
  }
  if (s?.type === 'bars') {
    const rows = arr(s.rows).slice(0, 20).map((r: any) => ({ label: str(r?.label), pct: pct(r?.pct), values: strs(r?.values), dim: r?.dim === true }));
    if (!rows.length) return null;
    return { type: 'bars', title, columns: strs(s.columns).slice(0, 4), ref: pct(s.ref), refLabel: str(s.ref_label) || undefined, rows, note: str(s.note) || undefined };
  }
  if (s?.type === 'dumbbell') {
    const rows = arr(s.rows).slice(0, 20).map((r: any) => ({ label: str(r?.label), from: pct(r?.from), to: pct(r?.to) }));
    if (!rows.length) return null;
    return { type: 'dumbbell', title, columns: strs(s.columns).slice(0, 2), rows, note: str(s.note) || undefined };
  }
  return null;
}

export function toContent(c: any): ReportContent | null {
  if (!c || typeof c !== 'object' || typeof c.v !== 'number') return null;
  const sections: ReportSection[] = [];
  for (const s of Array.isArray(c.sections) ? c.sections : []) {
    const title = str(s?.title) || undefined;
    if (s?.type === 'text') sections.push({ type: 'text', title, body: str(s.body) });
    else if (s?.type === 'kv') sections.push({ type: 'kv', title, rows: (Array.isArray(s.rows) ? s.rows : []).map((r: unknown) => strs(r)).filter((r: string[]) => r.length === 2) as [string, string][] });
    else if (s?.type === 'table') sections.push({ type: 'table', title, columns: strs(s.columns), rows: (Array.isArray(s.rows) ? s.rows : []).map((r: unknown) => strs(r)) });
    else if (s?.type === 'list') sections.push({ type: 'list', title, items: strs(s.items) });
    else {
      // v2 grafik türleri; çizilemeyen ya da bilinmeyen tür başlığı ve metin karşılığıyla (alt) görünür
      const chart = c.v >= 2 ? chartSection(s, title) : null;
      if (chart) sections.push(chart);
      else if (title || str(s?.alt)) sections.push({ type: 'unknown', title, alt: str(s?.alt) || undefined });
    }
  }
  return { v: c.v, childName: str(c.child?.name) || undefined, period: c.period ? { start: str(c.period.start) || undefined, end: str(c.period.end) || undefined } : undefined,
    sections, footer: str(c.footer) || undefined };
}
