import type { ReportSection } from './reportContent';
import type { ReportGroup } from './reportLayout';
import { isColumns } from './seriesLayout.ts';
import { DASH, SHADE, fmtNum, seriesDraw } from './seriesDraw.ts';
import type { Mark, Role } from './seriesDraw';

// Yazdırılan rapor (A4): raporun içeriğinden kurulan tek sayfa metni. Dış ağa çıkmaz, betik yoktur; uzmanın yazdığı her söz kaçışlanır.
// Kart, satır ve grafik sayfa ortasında bölünmez. Testi tests/reportHtml.test.mjs; yazdırma yolu reportPrint.ts / reportPrint.web.ts.
export type PrintDoc = { title: string; lines: string[]; groups: ReportGroup[]; footer?: string };

export const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const INK: Record<Role, string> = { neutral: '#5F5F66', axis: '#171717', grid: '#D9D9DE', median: '#9A9AA0', card: '#FFFFFF' };
const TRACK = '#EDEDF0';
const W = 600; // grafiğin çizildiği genişlik; kâğıtta sütuna yayılır

const n1 = (n: number) => String(Math.round(n * 10) / 10);
function mark(m: Mark): string {
  const line = (s: Role | undefined, w = 0, dash?: string, round?: boolean) =>
    `${s && w ? ` stroke="${INK[s]}" stroke-width="${w}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}${round ? ' stroke-linecap="round" stroke-linejoin="round"' : ''}`;
  if (m.t === 'line') return `<line x1="${n1(m.x1)}" y1="${n1(m.y1)}" x2="${n1(m.x2)}" y2="${n1(m.y2)}"${line(m.stroke, m.w, m.dash, m.round)}/>`;
  if (m.t === 'path') return `<path d="${m.d}" fill="${m.fill ? INK[m.fill] : 'none'}"${line(m.stroke, m.w, m.dash, m.round)}${m.opacity !== undefined ? ` opacity="${m.opacity}"` : ''}/>`;
  if (m.t === 'circle') return `<circle cx="${n1(m.cx)}" cy="${n1(m.cy)}" r="${m.r}" fill="${INK[m.fill]}"${line(m.stroke, m.w)}/>`;
  if (m.t === 'poly') return `<polygon points="${m.points}" fill="${INK[m.fill]}"/>`;
  const at = `x="${n1(m.x)}" y="${n1(m.y)}" font-size="${m.size}" text-anchor="${m.anchor}"${m.halo ? ' font-weight="700"' : ''}`;
  return `${m.halo ? `<text ${at} fill="#FFFFFF" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round">${esc(m.text)}</text>` : ''}<text ${at} fill="${INK[m.fill]}">${esc(m.text)}</text>`;
}

const p = (t: string | undefined, cls = '') => (t ? `<p${cls ? ` class="${cls}"` : ''}>${esc(t).replace(/\n/g, '<br>')}</p>` : '');
const pc = (v: number | null) => (v === null ? '—' : `%${fmtNum(v)}`);
const svg = (h: number, body: string, label = '') =>
  `<svg viewBox="0 0 ${W} ${h}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${body}</svg>`;
const rect = (w: number, fill: string) => `<rect x="0" y="2" width="${n1(w)}" height="8" rx="4" fill="${fill}"/>`;

function part(s: ReportSection): string {
  switch (s.type) {
    case 'text': return p(s.body);
    case 'list': return `<ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
    case 'kv': return `<table>${s.rows.map(([k, v]) => `<tr><td class="k">${esc(k)}</td><td><b>${esc(v)}</b></td></tr>`).join('')}</table>`;
    case 'table': return `<table><thead><tr>${s.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.rows.map((r) =>
      `<tr>${s.columns.map((_, i) => `<td>${esc(r[i] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    case 'series': {
      const g = seriesDraw(s, W, 100), cols = isColumns(s.lines);
      const legend = s.lines.length > 1 || !cols ? `<p class="leg">${s.lines.map((l, i) => `<span><svg class="i" viewBox="0 0 26 12" aria-hidden="true">${cols
        ? `<rect x="7" width="12" height="12" rx="3" fill="${INK.neutral}" opacity="${SHADE[i]}"/>`
        : `<line x1="1" y1="6" x2="25" y2="6" stroke="${INK.neutral}" stroke-width="2" stroke-linecap="round"${DASH[l.style] ? ` stroke-dasharray="${DASH[l.style]}"` : ''}/><circle cx="13" cy="6" r="3" fill="${INK.neutral}"/>`
      }</svg> ${esc(l.name)}</span>`).join(' ')}</p>` : '';
      return `${legend}${svg(g.height, g.marks.map(mark).join(''), s.alt || s.title)}${g.notes.map((t) => p(t, 'm')).join('')}${p(s.caption)}`;
    }
    case 'bars': {
      const vals = s.columns.slice(1);
      const head = vals.length || s.ref !== null ? `<div class="row m"><span>${esc(s.columns[0] ?? '')}</span>${vals.map((c) => `<span class="v">${esc(c)}</span>`).join('')}</div>` : '';
      const ref = s.ref === null ? '' : `<line x1="${s.ref * W / 100}" x2="${s.ref * W / 100}" y1="0" y2="12" stroke="${INK.axis}" stroke-width="1.6" stroke-dasharray="3 2"/>`;
      return head + s.rows.map((r) => `<div class="bar"><div class="row"><b>${esc(r.label)}</b>${(r.values.length ? r.values : [pc(r.pct)]).map((v) => `<span class="v">${esc(v)}</span>`).join('')}</div>${
        svg(12, rect(W, TRACK) + (r.pct ? rect(Math.max(8, r.pct * W / 100), r.dim ? INK.median : INK.neutral) : '') + ref)}</div>`).join('')
        + (s.ref === null ? '' : p(`Kesikli çizgi: ${[s.refLabel, pc(s.ref)].filter(Boolean).join(' ')}`, 'm')) + p(s.note);
    }
    case 'dumbbell': {
      const [a, b] = [s.columns[0] || 'İlk 4 hafta', s.columns[1] || 'Son 4 hafta'];
      const x = (v: number) => 7 + v * (W - 14) / 100;
      return p(`○ ${a}   ● ${b}`, 'm') + s.rows.map((r) => `<div class="bar"><div class="row"><b>${esc(r.label)}</b><span class="v">${pc(r.from)} → ${pc(r.to)}</span></div>${
        svg(14, `<line x1="7" x2="${W - 7}" y1="7" y2="7" stroke="${INK.grid}" stroke-width="2"/>`
          + (r.from !== null && r.to !== null ? `<line x1="${n1(x(r.from))}" x2="${n1(x(r.to))}" y1="7" y2="7" stroke="${INK.neutral}" stroke-width="3"/>` : '')
          + (r.from !== null ? `<circle cx="${n1(x(r.from))}" cy="7" r="5" fill="#FFFFFF" stroke="${INK.neutral}" stroke-width="1.8"/>` : '')
          + (r.to !== null ? `<circle cx="${n1(x(r.to))}" cy="7" r="5.5" fill="${INK.neutral}"/>` : ''))}</div>`).join('') + p(s.note);
    }
    default: return p(s.alt);
  }
}

// Uzun kart (çok satırlı tablo ya da adım listesi) sayfaya sığmayabilir: o kart satır arasından bölünür, ötekiler bölünmez
const long = (parts: ReportSection[]) => parts.some((s) =>
  s.type === 'text' ? s.body.length > 1500 : s.type === 'list' ? s.items.length > 14 : s.type !== 'series' && s.type !== 'unknown' && s.rows.length > 14);

export function reportBody(d: PrintDoc): string {
  const cards = d.groups.map((g) => g.cards.map((c, i) => {
    const html = `<section class="card${long(c.parts) ? ' long' : ''}">${c.title ? `<h3>${esc(c.title)}</h3>` : ''}${p(c.sub, 'm')}${c.parts.map(part).join('')}</section>`;
    // Bölüm başlığı ilk kartından ayrı sayfada kalmaz
    return i === 0 && g.title ? `<div class="${long(c.parts) ? '' : 'keep'}"><h2>${esc(g.title)}</h2>${html}</div>` : html;
  }).join('')).join('');
  return `<div class="mr"><h1>${esc(d.title)}</h1>${d.lines.filter(Boolean).map((l) => p(l, 'm')).join('')}${cards}${p(d.footer, 'm foot')}</div>`;
}

// u: bir ölçü birimi. iPhone kâğıdı 595 birim, tarayıcı 794 birim sayar; yazı ikisinde de aynı boyda çıksın
export const reportStyle = (u: number) => {
  const z = (n: number) => `${n1(n * u)}px`;
  return `.mr{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:${z(15)};line-height:1.45;color:#171717;background:#FFFFFF;-webkit-print-color-adjust:exact;print-color-adjust:exact;overflow-wrap:anywhere}
.mr *{box-sizing:border-box}
.mr h1{font-size:${z(26)};line-height:1.2;margin:0 0 ${z(6)}}.mr h2{font-size:${z(19)};margin:${z(20)} 0 0;break-after:avoid;page-break-after:avoid}.mr h3{font-size:${z(16)};margin:0 0 ${z(2)};break-after:avoid;page-break-after:avoid}
.mr p{margin:${z(6)} 0 0}.mr .m{color:#5F5F66;font-size:${z(13)};margin-top:${z(2)}}.mr .foot{margin-top:${z(18)};text-align:center}
.mr .card{border:1px solid #D9D9DE;border-radius:${z(10)};padding:${z(12)} ${z(14)};margin-top:${z(10)}}
.mr .card,.mr .keep,.mr .bar,.mr tr,.mr li,.mr svg{break-inside:avoid;page-break-inside:avoid}.mr .long{break-inside:auto;page-break-inside:auto}
.mr svg{display:block;width:100%;height:auto;margin-top:${z(4)}}.mr svg.i{display:inline-block;width:${z(26)};height:${z(12)};margin:0;vertical-align:-1px}.mr .leg span{margin-right:${z(14)};white-space:nowrap}
.mr ul{margin:${z(6)} 0 0;padding-left:${z(20)}}.mr li{margin-top:${z(3)}}
.mr table{width:100%;border-collapse:collapse;margin-top:${z(6)}}.mr th,.mr td{text-align:left;vertical-align:top;padding:${z(5)} ${z(8)} ${z(5)} 0;border-bottom:1px solid #D9D9DE}.mr th{font-size:${z(13)};color:#5F5F66}.mr .k{color:#5F5F66}.mr thead{display:table-header-group}
.mr .bar{margin-top:${z(8)}}.mr .row{display:flex;gap:${z(12)}}.mr .row>:first-child{flex:1}.mr .v{min-width:${z(60)};text-align:right}`;
};

// Telefonda PDF'e çevrilen tam sayfa. pageMargin: Android kenar boşluğunu sayfadan alır, iPhone'da yazdırma ayarından verilir
export const reportPage = (d: PrintDoc, u: number, pageMargin: boolean) => `<!doctype html><html lang="tr"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>Rapor</title>
<style>@page{size:A4${pageMargin ? ';margin:14mm' : ''}}html,body{margin:0;padding:0;background:#FFFFFF}${reportStyle(u)}</style></head><body>${reportBody(d)}</body></html>`;

export const pdfName = (iso: string) => `leikki-rapor-${iso}`; // çocuğun adı yazılmaz
