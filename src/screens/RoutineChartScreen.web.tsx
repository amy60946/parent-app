import React, { useEffect, useRef } from 'react';
import { ScrollView } from '../components/PageScroll';
import ChartFrame, { ChartData, READY } from '../components/ChartFrame';
import pictures from '../chart/pictures';
import duzenleyici from '../chart/editor';
import { HTML, LOGO } from '../chart/markup';
import { STYLE } from '../chart/style';

// Web: düzenleyici doğrudan sayfaya kurulur (telefonda RoutineChartScreen.tsx, uygulama içi sayfada)
const PRINT = `#r-baski { display: none; }
@page { size: A4 portrait; margin: 0; }
@media print {
  html, body { height: auto !important; overflow: visible !important; background: #FFFFFF !important; margin: 0 !important; }
  body.r-basiliyor > :not(#r-baski) { display: none !important; }
  body.r-basiliyor > #r-baski { display: block; }
  #r-baski canvas { display: block; width: auto; height: auto; max-width: 100%; max-height: 99vh; margin: 0 auto; break-inside: avoid; }
  #r-baski canvas + canvas { break-before: page; }
}`;

function scrollParent(el: HTMLElement | null): HTMLElement | null {
  for (let p = el?.parentElement ?? null; p; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
}

function Editor({ data }: { data: ChartData }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    el.innerHTML = HTML; // sabit metin (kendi dosyamız); ailenin yazdıkları aşağıda textContent / value ile girer
    const bar = el.querySelector('.r-secim')!;
    data.groups.forEach((g) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'b-cip'; b.dataset.rutin = g.key; b.textContent = g.title; bar.append(b);
    });
    (el.querySelector('#r-cocuk') as HTMLInputElement).value = data.name;
    const rutin = Object.fromEntries(data.groups.map((g) => [g.key, [g.title, g.steps, READY] as [string, typeof g.steps, string[]]]));
    const editor = duzenleyici({ resim: { ...pictures, ...data.simgeler }, rutin, veri: {}, secim: { cocuk: data.name }, kaydir: scrollParent(el), logo: LOGO });

    // Baskıda uygulamanın kendisi değil yalnız kâğıtlar: tuvallerin kopyası gövdenin altına konur, sonra kaldırılır
    const after = () => { document.getElementById('r-baski')?.remove(); document.body.classList.remove('r-basiliyor'); };
    const before = () => {
      after(); editor.tamamla();
      const box = document.createElement('div'); box.id = 'r-baski';
      el.querySelectorAll<HTMLCanvasElement>('#r-kagitlar canvas').forEach((c) => {
        const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d')?.drawImage(c, 0, 0); box.append(k);
      });
      document.body.append(box); document.body.classList.add('r-basiliyor');
    };
    window.addEventListener('beforeprint', before); window.addEventListener('afterprint', after);
    return () => { window.removeEventListener('beforeprint', before); window.removeEventListener('afterprint', after); after(); editor.kapat(); el.textContent = ''; };
  }, [data]);
  return <div ref={host} id="hazirla" className="r-uyg" />;
}

export default function RoutineChartScreen(props: any) {
  return (
    <ChartFrame {...props}>
      {(data: ChartData) => (
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16, paddingBottom: 48 }}>
          <style>{STYLE + PRINT}</style>
          <Editor data={data} />
        </ScrollView>
      )}
    </ChartFrame>
  );
}
